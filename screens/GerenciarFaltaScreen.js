import { useLayoutEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import { AREAS_CONHECIMENTO, SLOTS_DIA } from '../data/areas';
import { useFaltas } from '../store/FaltasContext';

function obterDataHoje() {
  return new Date().toISOString().slice(0, 10);
}

export default function GerenciarFaltaScreen({ navigation, route }) {
  const faltaId = route.params?.faltaId;
  const modoEdicao = Boolean(faltaId);

  const { faltas, adicionarFalta, editarFalta, excluirFalta } = useFaltas();
  const faltaExistente = faltas.find((item) => item.id === faltaId);

  const [data, setData] = useState(
    faltaExistente ? faltaExistente.data : obterDataHoje()
  );
  const [area, setArea] = useState(
    faltaExistente ? faltaExistente.area : AREAS_CONHECIMENTO[0]
  );
  const [disciplina, setDisciplina] = useState(
    faltaExistente ? faltaExistente.disciplina : ''
  );
  const [slotsSelecionados, setSlotsSelecionados] = useState(
    faltaExistente && Array.isArray(faltaExistente.slots)
      ? faltaExistente.slots
      : []
  );
  const [observacao, setObservacao] = useState(
    faltaExistente ? faltaExistente.observacao : ''
  );

  const [erroFormulario, setErroFormulario] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: modoEdicao ? 'Editar falta' : 'Registrar falta',
    });
  }, [navigation, modoEdicao]);

  function alternarSlot(slot) {
    setSlotsSelecionados((atual) =>
      atual.includes(slot)
        ? atual.filter((item) => item !== slot)
        : [...atual, slot]
    );
  }

  function validarFormulario() {
    const dataLimpa = data.trim();
    const disciplinaLimpa = disciplina.trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataLimpa)) {
      return 'Informe a data no formato AAAA-MM-DD (ex: 2026-11-29).';
    }
    if (!area) {
      return 'Selecione uma área de conhecimento.';
    }
    if (disciplinaLimpa.length < 2) {
      return 'Informe o nome da disciplina.';
    }
    if (slotsSelecionados.length === 0) {
      return 'Selecione pelo menos 1 horário (slot) de aula perdida.';
    }

    return null;
  }

  async function salvar() {
    const mensagemErro = validarFormulario();
    if (mensagemErro) {
      setErroFormulario(mensagemErro);
      return;
    }

    setErroFormulario(null);
    setEnviando(true);

    const dadosFalta = {
      data: data.trim(),
      area,
      disciplina: disciplina.trim(),
      slots: slotsSelecionados,
      aulas: slotsSelecionados.length,
      observacao: observacao.trim(),
    };

    try {
      if (modoEdicao) {
        await editarFalta(faltaId, dadosFalta);
      } else {
        await adicionarFalta(dadosFalta);
      }
      navigation.goBack();
    } catch (e) {
      setErroFormulario(e.message || 'Erro ao salvar a falta no servidor.');
      setEnviando(false);
    }
  }

  async function apagar() {
    setErroFormulario(null);
    setEnviando(true);
    try {
      await excluirFalta(faltaId);
      navigation.goBack();
    } catch (e) {
      setErroFormulario(e.message || 'Erro ao remover a falta no servidor.');
      setEnviando(false);
    }
  }

  if (enviando) {
    return <LoadingOverlay mensagem="Salvando alterações no Firebase..." />;
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      {erroFormulario && (
        <View style={styles.caixaErro}>
          <Text style={styles.textoErro}>{erroFormulario}</Text>
        </View>
      )}

      <Text style={styles.rotulo}>Data (AAAA-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="2026-11-29"
        maxLength={10}
      />

      <Text style={styles.rotulo}>Área de conhecimento</Text>
      <View style={styles.grupoOpcoes}>
        {AREAS_CONHECIMENTO.map((item) => {
          const selecionada = area === item;
          return (
            <Pressable
              key={item}
              style={[styles.chip, selecionada && styles.chipSelecionado]}
              onPress={() => setArea(item)}
            >
              <Text
                style={[
                  styles.textoChip,
                  selecionada && styles.textoChipSelecionado,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.rotulo}>Disciplina</Text>
      <TextInput
        style={styles.input}
        value={disciplina}
        onChangeText={setDisciplina}
        placeholder="Ex: Programação Mobile"
      />

      <Text style={styles.rotulo}>
        Horários perdidos ({slotsSelecionados.length} aula(s))
      </Text>
      <View style={styles.grupoOpcoes}>
        {SLOTS_DIA.map((slot) => {
          const selecionado = slotsSelecionados.includes(slot);
          return (
            <Pressable
              key={slot}
              style={[styles.chip, selecionado && styles.chipSelecionado]}
              onPress={() => alternarSlot(slot)}
            >
              <Text
                style={[
                  styles.textoChip,
                  selecionado && styles.textoChipSelecionado,
                ]}
              >
                {slot}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.rotulo}>Observação (opcional)</Text>
      <TextInput
        style={[styles.input, styles.inputMultilinha]}
        value={observacao}
        onChangeText={setObservacao}
        placeholder="Ex: Consulta médica"
        multiline
      />

      <View style={styles.botoes}>
        <Pressable
          style={[styles.botao, styles.botaoCancelar]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.textoCancelar}>Cancelar</Text>
        </Pressable>

        <Pressable
          style={[styles.botao, styles.botaoSalvar]}
          onPress={salvar}
        >
          <Text style={styles.textoSalvar}>
            {modoEdicao ? 'Atualizar' : 'Salvar'}
          </Text>
        </Pressable>
      </View>

      {modoEdicao && (
        <Pressable style={styles.botaoExcluir} onPress={apagar}>
          <Text style={styles.textoExcluir}>Excluir registro</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  conteudo: {
    padding: 16,
  },
  caixaErro: {
    backgroundColor: '#ffebe9',
    borderWidth: 1,
    borderColor: '#cf222e',
    borderRadius: 6,
    padding: 12,
    marginBottom: 14,
  },
  textoErro: {
    color: '#b42318',
    fontSize: 13,
    fontWeight: '600',
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '700',
    color: '#24292f',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d0d7de',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#24292f',
  },
  inputMultilinha: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  grupoOpcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d0d7de',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipSelecionado: {
    backgroundColor: '#1f6feb',
    borderColor: '#1f6feb',
  },
  textoChip: {
    fontSize: 13,
    color: '#24292f',
  },
  textoChipSelecionado: {
    color: '#ffffff',
    fontWeight: '600',
  },
  botoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  botao: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoCancelar: {
    backgroundColor: '#eaeef2',
  },
  textoCancelar: {
    color: '#24292f',
    fontWeight: '600',
  },
  botaoSalvar: {
    backgroundColor: '#1f6feb',
  },
  textoSalvar: {
    color: '#ffffff',
    fontWeight: '700',
  },
  botaoExcluir: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cf222e',
  },
  textoExcluir: {
    color: '#b42318',
    fontWeight: '700',
  },
});

