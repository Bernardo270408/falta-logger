import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useApp } from '../context/AppContext';
import {
  formatarDataBR,
  obterChaveDiaSemana,
  obterNomeDiaSemana,
} from '../util/date';
import { CORES } from '../util/theme';

/**
 * Modal compartilhado "Faltando dia X" (usado pelo Calendário e pela Home).
 *
 * Props:
 * - visivel {boolean}
 * - data {string|null} - data no formato YYYY-MM-DD
 * - onFechar {() => void}
 */
export default function FaltasModal({ visivel, data, onFechar }) {
  const { materias, semana, faltas, salvarFaltasDoDia } = useApp();

  const [selecionados, setSelecionados] = useState([]);
  const [motivo, setMotivo] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const chaveDia = data ? obterChaveDiaSemana(data) : null;
  const slots = (chaveDia && semana?.[chaveDia]) || [];
  const registroExistente = data ? faltas?.[data] : null;
  const modoEdicao = Boolean(registroExistente);

  // Inicializa checkboxes e motivo ao abrir o modal para uma data
  useEffect(() => {
    if (!visivel || !data) return;

    const chave = obterChaveDiaSemana(data);
    const slotsDia = (chave && semana?.[chave]) || [];
    const existente = faltas?.[data];

    if (existente && Array.isArray(existente.registros)) {
      const indicesSalvos = existente.registros
        .map((r) => r.slotIndex)
        .filter((idx) => idx >= 0 && idx < slotsDia.length);
      setSelecionados(indicesSalvos);
      setMotivo(existente.motivo || '');
    } else {
      // Dia sem registro prévio: todos os slots vêm marcados por padrão
      setSelecionados(slotsDia.map((_, idx) => idx));
      setMotivo('');
    }

    setErro('');
  }, [visivel, data, semana, faltas]);

  function alternarSlot(slotIndex) {
    setSelecionados((prev) =>
      prev.includes(slotIndex)
        ? prev.filter((i) => i !== slotIndex)
        : [...prev, slotIndex].sort((a, b) => a - b)
    );
    if (erro) setErro('');
  }

  async function handleConfirmar() {
    if (!data || salvando) return;

    setSalvando(true);
    setErro('');

    try {
      const registros = selecionados
        .filter((idx) => idx >= 0 && idx < slots.length)
        .map((slotIndex) => ({
          slotIndex,
          materiaId: slots[slotIndex],
        }));

      await salvarFaltasDoDia(data, registros, motivo);
      onFechar();
    } catch (e) {
      setErro(
        e.message || 'Não foi possível salvar as faltas. Tente novamente.'
      );
    } finally {
      setSalvando(false);
    }
  }

  const nomeDia = data ? obterNomeDiaSemana(data) : '';
  const dataFormatada = data ? formatarDataBR(data) : '';
  const qtdMarcadas = selecionados.length;
  const totalSlots = slots.length;

  return (
    <Modal
      visible={visivel}
      animationType="slide"
      transparent
      onRequestClose={salvando ? undefined : onFechar}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          {/* Cabeçalho */}
          <View style={styles.cabecalho}>
            <View style={styles.tituloGrupo}>
              <Text style={styles.titulo}>
                Faltando dia {dataFormatada}
              </Text>
              <Text style={styles.subtitulo}>
                {nomeDia} • {qtdMarcadas} de {totalSlots}{' '}
                {totalSlots === 1 ? 'aula marcada' : 'aulas marcadas'}
              </Text>
            </View>
            <Pressable
              onPress={onFechar}
              disabled={salvando}
              hitSlop={8}
              style={styles.botaoFechar}
            >
              <Ionicons name="close" size={22} color={CORES.textoSecundario} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.conteudo}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Lista de slots daquele dia da semana */}
            <Text style={styles.secaoLabel}>Aulas do dia</Text>

            {slots.length === 0 ? (
              <View style={styles.vazioBox}>
                <Text style={styles.vazioTexto}>
                  Nenhuma aula cadastrada para este dia da semana.
                </Text>
              </View>
            ) : (
              <View style={styles.listaSlots}>
                {slots.map((materiaId, slotIndex) => {
                  const materia = materias?.[materiaId];
                  const marcado = selecionados.includes(slotIndex);

                  return (
                    <Pressable
                      key={`${slotIndex}-${materiaId}`}
                      onPress={() => alternarSlot(slotIndex)}
                      disabled={salvando}
                      style={[
                        styles.slotItem,
                        marcado && styles.slotItemMarcado,
                      ]}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          marcado && styles.checkboxMarcado,
                        ]}
                      >
                        {marcado && (
                          <Ionicons
                            name="checkmark"
                            size={15}
                            color={CORES.textoInverso}
                          />
                        )}
                      </View>

                      <View style={styles.slotInfo}>
                        <Text style={styles.slotNome} numberOfLines={1}>
                          {materia?.nome || '[Matéria removida]'}
                        </Text>
                        <Text style={styles.slotDetalhe}>
                          {slotIndex + 1}ª aula
                          {materia?.area ? ` • ${materia.area}` : ''}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            )}

            {/* Aviso quando todos os slots forem desmarcados */}
            {totalSlots > 0 && qtdMarcadas === 0 && (
              <View style={styles.avisoNeutro}>
                <Ionicons
                  name="information-circle-outline"
                  size={16}
                  color={CORES.textoSecundario}
                />
                <Text style={styles.avisoNeutroTexto}>
                  {modoEdicao
                    ? 'Todas as aulas foram desmarcadas. Ao confirmar, o registro deste dia será removido.'
                    : 'Nenhuma aula marcada. Ao confirmar, nenhuma falta será registrada.'}
                </Text>
              </View>
            )}

            {/* Campo opcional de motivo */}
            <Text style={[styles.secaoLabel, { marginTop: 16 }]}>
              Motivo (opcional)
            </Text>
            <TextInput
              style={styles.inputMotivo}
              placeholder="Ex.: Consulta médica, atestado, imprevisto..."
              placeholderTextColor={CORES.textoSecundario}
              value={motivo}
              onChangeText={setMotivo}
              editable={!salvando}
              multiline
              maxLength={200}
            />

            {/* Erro inline */}
            {Boolean(erro) && (
              <View style={styles.erroBox}>
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color={CORES.critico}
                />
                <Text style={styles.erroTexto}>{erro}</Text>
              </View>
            )}
          </ScrollView>

          {/* Rodapé com ações */}
          <View style={styles.rodape}>
            <Pressable
              onPress={onFechar}
              disabled={salvando}
              style={[styles.botao, styles.botaoCancelar]}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
            </Pressable>

            <Pressable
              onPress={handleConfirmar}
              disabled={salvando || totalSlots === 0}
              style={[
                styles.botao,
                styles.botaoConfirmar,
                qtdMarcadas === 0 && modoEdicao && styles.botaoRemover,
                (salvando || totalSlots === 0) && styles.botaoDesabilitado,
              ]}
            >
              {salvando ? (
                <ActivityIndicator size="small" color={CORES.textoInverso} />
              ) : (
                <Text style={styles.botaoConfirmarTexto}>
                  {qtdMarcadas === 0 && modoEdicao
                    ? 'Limpar Dia'
                    : 'Confirmar'}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: CORES.superficie,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '85%',
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: CORES.borda,
  },
  tituloGrupo: {
    flex: 1,
    paddingRight: 12,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: CORES.texto,
  },
  subtitulo: {
    fontSize: 13,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
  botaoFechar: {
    padding: 4,
  },
  conteudo: {
    marginTop: 14,
  },
  secaoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 8,
  },
  listaSlots: {
    gap: 8,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.fundo,
  },
  slotItemMarcado: {
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: CORES.borda,
    backgroundColor: CORES.superficie,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxMarcado: {
    backgroundColor: CORES.critico,
    borderColor: CORES.critico,
  },
  slotInfo: {
    flex: 1,
  },
  slotNome: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.texto,
  },
  slotDetalhe: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
  vazioBox: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: CORES.fundo,
    alignItems: 'center',
  },
  vazioTexto: {
    fontSize: 13,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
  avisoNeutro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: CORES.fundo,
  },
  avisoNeutroTexto: {
    flex: 1,
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  inputMotivo: {
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 10,
    backgroundColor: CORES.fundo,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: CORES.texto,
    minHeight: 68,
    textAlignVertical: 'top',
  },
  erroBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: CORES.erroFundo,
  },
  erroTexto: {
    flex: 1,
    fontSize: 13,
    color: CORES.critico,
  },
  rodape: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  botao: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoCancelar: {
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  botaoCancelarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.texto,
  },
  botaoConfirmar: {
    backgroundColor: CORES.primaria,
  },
  botaoRemover: {
    backgroundColor: CORES.textoSecundario,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  botaoConfirmarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.textoInverso,
  },
});

