import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { CORES } from '../util/theme';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const ESTADO_INICIAL = {
  nome: '',
  professor: '',
  area: '',
  faltasPreRegistro: '0',
  limiteFaltas: '',
};

const ERROS_INICIAIS = {
  nome: '',
  area: '',
  faltasPreRegistro: '',
  limiteFaltas: '',
  geral: '',
};

function normalizarNome(str) {
  return str.trim().toLowerCase();
}

// ─── Componente ───────────────────────────────────────────────────────────────

/**
 * Modal reutilizável para criar e editar matérias.
 *
 * Props:
 * - visivel {boolean}
 * - materiaInicial {Object|null} — se null = modo criação; se objeto = modo edição
 *   Formato: { id, nome, professor, area, faltasPreRegistro, limiteFaltas }
 * - onFechar {() => void}
 * - onSalvar {(id: string) => void} — opcional, chamado após salvar com o id da matéria
 */
export default function MateriaModal({
  visivel,
  materiaInicial = null,
  onFechar,
  onSalvar,
}) {
  const { materias, adicionarMateria, editarMateria, excluirMateria, isLoading } =
    useApp();

  const modoEdicao = materiaInicial !== null;

  const [form, setForm] = useState(ESTADO_INICIAL);
  const [erros, setErros] = useState(ERROS_INICIAIS);
  const [salvando, setSalvando] = useState(false);

  // Preenche o formulário ao abrir no modo edição
  useEffect(() => {
    if (visivel) {
      if (modoEdicao && materiaInicial) {
        setForm({
          nome: materiaInicial.nome ?? '',
          professor: materiaInicial.professor ?? '',
          area: materiaInicial.area ?? '',
          faltasPreRegistro: String(materiaInicial.faltasPreRegistro ?? '0'),
          limiteFaltas: String(materiaInicial.limiteFaltas ?? ''),
        });
      } else {
        setForm(ESTADO_INICIAL);
      }
      setErros(ERROS_INICIAIS);
    }
  }, [visivel, materiaInicial]);

  // ── Sugestões de área ──────────────────────────────────────────────────────

  // Áreas únicas das outras matérias (exclui a própria no modo edição)
  const areasUnicas = [
    ...new Set(
      Object.entries(materias || {})
        .filter(([id]) => !modoEdicao || id !== materiaInicial?.id)
        .map(([, m]) => m.area?.trim())
        .filter(Boolean)
    ),
  ];

  // ── Campo helper ───────────────────────────────────────────────────────────

  function atualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => ({ ...prev, [campo]: '', geral: '' }));
  }

  // ── Validação ──────────────────────────────────────────────────────────────

  function validar() {
    const novosErros = { ...ERROS_INICIAIS };
    let valido = true;

    if (!form.nome.trim()) {
      novosErros.nome = 'O nome da matéria é obrigatório.';
      valido = false;
    } else {
      // Verificar duplicidade (case-insensitive, trim)
      const nomeNormalizado = normalizarNome(form.nome);
      const duplicada = Object.entries(materias || {}).some(
        ([id, m]) =>
          normalizarNome(m.nome) === nomeNormalizado &&
          (!modoEdicao || id !== materiaInicial?.id)
      );
      if (duplicada) {
        novosErros.nome = 'Já existe uma matéria com esse nome.';
        valido = false;
      }
    }

    if (!form.area.trim()) {
      novosErros.area = 'A área de conhecimento é obrigatória.';
      valido = false;
    }

    const preReg = Number(form.faltasPreRegistro);
    if (
      form.faltasPreRegistro.trim() === '' ||
      !Number.isInteger(preReg) ||
      isNaN(preReg) ||
      preReg < 0
    ) {
      novosErros.faltasPreRegistro =
        'Informe um número inteiro maior ou igual a 0.';
      valido = false;
    }

    const limite = Number(form.limiteFaltas);
    if (
      form.limiteFaltas.trim() === '' ||
      !Number.isInteger(limite) ||
      isNaN(limite) ||
      limite <= 0
    ) {
      novosErros.limiteFaltas = 'Informe um número inteiro maior que 0.';
      valido = false;
    }

    setErros(novosErros);
    return valido;
  }

  // ── Salvar ─────────────────────────────────────────────────────────────────

  async function handleSalvar() {
    if (!validar()) return;

    const payload = {
      nome: form.nome.trim(),
      professor: form.professor.trim(),
      area: form.area.trim(),
      faltasPreRegistro: Number(form.faltasPreRegistro),
      limiteFaltas: Number(form.limiteFaltas),
    };

    setSalvando(true);
    try {
      if (modoEdicao) {
        await editarMateria(materiaInicial.id, payload);
        onSalvar?.(materiaInicial.id);
      } else {
        const novoId = await adicionarMateria(payload);
        onSalvar?.(novoId);
      }
      onFechar();
    } catch (e) {
      setErros((prev) => ({
        ...prev,
        geral: e.message || 'Erro ao salvar. Tente novamente.',
      }));
    } finally {
      setSalvando(false);
    }
  }

  // ── Excluir em cascata ─────────────────────────────────────────────────────

  function handleExcluir() {
    Alert.alert(
      'Excluir matéria',
      `Tem certeza que deseja excluir "${materiaInicial?.nome}"?\n\nEsta ação removerá a matéria, todos os seus slots da grade semanal e todos os registros de faltas vinculados. Não é possível desfazer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            setSalvando(true);
            try {
              await excluirMateria(materiaInicial.id);
              onFechar();
            } catch (e) {
              setErros((prev) => ({
                ...prev,
                geral: e.message || 'Erro ao excluir. Tente novamente.',
              }));
            } finally {
              setSalvando(false);
            }
          },
        },
      ]
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  const ocupado = salvando || isLoading;

  return (
    <Modal
      visible={visivel}
      animationType="slide"
      transparent
      onRequestClose={onFechar}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.sheet}>
          {/* Cabeçalho */}
          <View style={styles.cabecalho}>
            <Text style={styles.cabecalhoTitulo}>
              {modoEdicao ? 'Editar Matéria' : 'Nova Matéria'}
            </Text>
            <Pressable onPress={onFechar} hitSlop={8} disabled={ocupado}>
              <Ionicons name="close" size={24} color={CORES.textoSecundario} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Nome */}
            <Campo
              label="Nome da Matéria *"
              valor={form.nome}
              onMudar={(v) => atualizar('nome', v)}
              erro={erros.nome}
              placeholder="Ex: Matemática Discreta"
              desabilitado={ocupado}
            />

            {/* Professor */}
            <Campo
              label="Professor"
              valor={form.professor}
              onMudar={(v) => atualizar('professor', v)}
              placeholder="Ex: Prof. Silva"
              desabilitado={ocupado}
            />

            {/* Área de Conhecimento */}
            <Campo
              label="Área de Conhecimento *"
              valor={form.area}
              onMudar={(v) => atualizar('area', v)}
              erro={erros.area}
              placeholder="Ex: Exatas"
              desabilitado={ocupado}
            />

            {/* Sugestões de área */}
            {areasUnicas.length > 0 && (
              <View style={styles.sugestoesContainer}>
                <Text style={styles.sugestoesTitulo}>Áreas existentes:</Text>
                <View style={styles.sugestoesPilula}>
                  {areasUnicas.map((area) => (
                    <Pressable
                      key={area}
                      style={[
                        styles.pilula,
                        form.area === area && styles.pilulaSelecionada,
                      ]}
                      onPress={() => atualizar('area', area)}
                      disabled={ocupado}
                    >
                      <Text
                        style={[
                          styles.pilulaTexto,
                          form.area === area && styles.pilulaTextoSelecionado,
                        ]}
                      >
                        {area}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Faltas Pré-Registro */}
            <Campo
              label="Faltas Pré-Registro *"
              valor={form.faltasPreRegistro}
              onMudar={(v) => atualizar('faltasPreRegistro', v)}
              erro={erros.faltasPreRegistro}
              placeholder="0"
              teclado="number-pad"
              desabilitado={ocupado}
              dica="Faltas já contabilizadas no SUAP antes de instalar o app."
            />

            {/* Limite de Faltas */}
            <Campo
              label="Limite de Faltas *"
              valor={form.limiteFaltas}
              onMudar={(v) => atualizar('limiteFaltas', v)}
              erro={erros.limiteFaltas}
              placeholder="Ex: 15"
              teclado="number-pad"
              desabilitado={ocupado}
              dica="Número máximo de faltas permitidas na disciplina."
            />

            {/* Erro geral */}
            {erros.geral ? (
              <View style={styles.erroGeral}>
                <Ionicons name="alert-circle-outline" size={16} color={CORES.critico} />
                <Text style={styles.erroGeralTexto}>{erros.geral}</Text>
              </View>
            ) : null}

            {/* Botões de ação */}
            <View style={styles.acoes}>
              {modoEdicao && (
                <Pressable
                  style={[styles.botaoExcluir, ocupado && styles.desabilitado]}
                  onPress={handleExcluir}
                  disabled={ocupado}
                >
                  <Ionicons name="trash-outline" size={16} color={CORES.critico} />
                  <Text style={styles.botaoExcluirTexto}>Excluir</Text>
                </Pressable>
              )}

              <Pressable
                style={[styles.botaoSalvar, ocupado && styles.desabilitado]}
                onPress={handleSalvar}
                disabled={ocupado}
              >
                {ocupado ? (
                  <ActivityIndicator size="small" color={CORES.textoInverso} />
                ) : (
                  <>
                    <Ionicons
                      name={modoEdicao ? 'checkmark-outline' : 'add-outline'}
                      size={18}
                      color={CORES.textoInverso}
                    />
                    <Text style={styles.botaoSalvarTexto}>
                      {modoEdicao ? 'Salvar alterações' : 'Adicionar matéria'}
                    </Text>
                  </>
                )}
              </Pressable>
            </View>

            {/* Espaço inferior para o teclado */}
            <View style={{ height: 20 }} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── Componente interno: Campo ────────────────────────────────────────────────

function Campo({
  label,
  valor,
  onMudar,
  erro,
  placeholder,
  teclado = 'default',
  desabilitado = false,
  dica,
}) {
  return (
    <View style={styles.campo}>
      <Text style={styles.campoLabel}>{label}</Text>
      <TextInput
        style={[
          styles.campoInput,
          erro ? styles.campoInputErro : null,
          desabilitado ? styles.desabilitadoInput : null,
        ]}
        value={valor}
        onChangeText={onMudar}
        placeholder={placeholder}
        placeholderTextColor={CORES.borda}
        keyboardType={teclado}
        editable={!desabilitado}
        autoCapitalize={teclado === 'default' ? 'sentences' : 'none'}
      />
      {dica && !erro ? (
        <Text style={styles.campoDica}>{dica}</Text>
      ) : null}
      {erro ? <Text style={styles.campoErro}>{erro}</Text> : null}
    </View>
  );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    backgroundColor: CORES.superficie,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '92%',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 0,
  },

  // Cabeçalho
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cabecalhoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.texto,
  },

  // Campo
  campo: {
    marginBottom: 16,
  },
  campoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 6,
  },
  campoInput: {
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: CORES.texto,
    backgroundColor: CORES.fundo,
  },
  campoInputErro: {
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  campoErro: {
    fontSize: 12,
    color: CORES.critico,
    marginTop: 4,
  },
  campoDica: {
    fontSize: 11,
    color: CORES.textoSecundario,
    marginTop: 3,
  },

  // Sugestões de área
  sugestoesContainer: {
    marginTop: -6,
    marginBottom: 16,
  },
  sugestoesTitulo: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 6,
  },
  sugestoesPilula: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pilula: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.fundo,
  },
  pilulaSelecionada: {
    borderColor: CORES.primaria,
    backgroundColor: CORES.primaria + '15',
  },
  pilulaTexto: {
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  pilulaTextoSelecionado: {
    color: CORES.primaria,
    fontWeight: '600',
  },

  // Erro geral
  erroGeral: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CORES.erroFundo,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  erroGeralTexto: {
    flex: 1,
    fontSize: 13,
    color: CORES.critico,
  },

  // Botões
  acoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    marginBottom: 8,
  },
  botaoSalvar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: CORES.primaria,
    paddingVertical: 13,
    borderRadius: 10,
  },
  botaoSalvarTexto: {
    color: CORES.textoInverso,
    fontWeight: '700',
    fontSize: 15,
  },
  botaoExcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  botaoExcluirTexto: {
    color: CORES.critico,
    fontWeight: '600',
    fontSize: 14,
  },

  // Estados
  desabilitado: {
    opacity: 0.6,
  },
  desabilitadoInput: {
    opacity: 0.7,
  },
});

