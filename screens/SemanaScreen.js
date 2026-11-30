import { Ionicons } from '@expo/vector-icons';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MateriaModal from '../components/materias/MateriaModal';
import {
  corConsumo,
  percentualConsumo,
  totalFaltasMateria,
  useApp,
} from '../context/AppContext';
import { CORES } from '../util/theme';

// ─── Constantes ───────────────────────────────────────────────────────────────

const COLUNAS = [
  { chave: 'dom', rotulo: 'Dom' },
  { chave: 'seg', rotulo: 'Seg' },
  { chave: 'ter', rotulo: 'Ter' },
  { chave: 'qua', rotulo: 'Qua' },
  { chave: 'qui', rotulo: 'Qui' },
  { chave: 'sex', rotulo: 'Sex' },
  { chave: 'sab', rotulo: 'Sáb' },
];

// Largura fixa de cada coluna (px). Ajuste conforme necessidade.
const LARGURA_COLUNA = 150;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Formata o percentual de consumo em texto compacto.
 * Ex: 0.4 → "40%"
 */
function formatarPct(pct) {
  return `${Math.round(pct * 100)}%`;
}

// ─── Componente: SlotCard ─────────────────────────────────────────────────────

/**
 * Card individual de um slot de aula dentro de uma coluna.
 * Exibe nome da matéria e indicador colorido do consumo de faltas.
 * Botões discretos ↑ / ↓ para reordenar, e × para remover.
 */
function SlotCard({
  materiaId,
  index,
  total,
  materia,
  faltas,
  onSubir,
  onDescer,
  onRemover,
  desabilitado,
}) {
  if (!materia) {
    // Matéria órfã (foi excluída mas slot ainda existe): mostra indicador
    return (
      <View style={[styles.card, styles.cardOrfao]}>
        <Text style={styles.cardOrfaoTexto} numberOfLines={1}>
          [matéria removida]
        </Text>
        <Pressable
          onPress={onRemover}
          hitSlop={6}
          disabled={desabilitado}
          style={styles.cardBotaoRemover}
        >
          <Ionicons name="close" size={14} color={CORES.textoSecundario} />
        </Pressable>
      </View>
    );
  }

  const cor = corConsumo(materia, materiaId, faltas);
  const pct = percentualConsumo(materia, materiaId, faltas);
  const total_faltas = totalFaltasMateria(materia, materiaId, faltas);
  const limite = Number(materia.limiteFaltas) || 1;

  return (
    <View style={[styles.card, { borderLeftColor: cor }]}>
      {/* Nome da matéria */}
      <Text style={styles.cardNome} numberOfLines={2}>
        {materia.nome}
      </Text>

      {/* Indicador de consumo */}
      <View style={styles.cardIndicador}>
        <View style={[styles.cardPonto, { backgroundColor: cor }]} />
        <Text style={[styles.cardPct, { color: cor }]}>
          {total_faltas}/{limite} ({formatarPct(pct)})
        </Text>
      </View>

      {/* Controles de reordenação e remoção */}
      <View style={styles.cardControles}>
        <Pressable
          onPress={onSubir}
          hitSlop={6}
          disabled={desabilitado || index === 0}
          style={[styles.cardBotao, (desabilitado || index === 0) && styles.cardBotaoInativo]}
        >
          <Ionicons
            name="chevron-up"
            size={14}
            color={index === 0 ? CORES.borda : CORES.textoSecundario}
          />
        </Pressable>

        <Pressable
          onPress={onDescer}
          hitSlop={6}
          disabled={desabilitado || index === total - 1}
          style={[
            styles.cardBotao,
            (desabilitado || index === total - 1) && styles.cardBotaoInativo,
          ]}
        >
          <Ionicons
            name="chevron-down"
            size={14}
            color={index === total - 1 ? CORES.borda : CORES.textoSecundario}
          />
        </Pressable>

        <Pressable
          onPress={onRemover}
          hitSlop={6}
          disabled={desabilitado}
          style={styles.cardBotaoRemover}
        >
          <Ionicons name="close" size={14} color={CORES.textoSecundario} />
        </Pressable>
      </View>
    </View>
  );
}

// ─── Componente: Coluna ───────────────────────────────────────────────────────

function Coluna({ chave, rotulo, slots, materias, faltas, onAddSlot, onReordenar, onRemoverSlot, salvando }) {
  return (
    <View style={styles.coluna}>
      {/* Cabeçalho da coluna */}
      <View style={styles.colunaHeader}>
        <Text style={styles.colunaRotulo}>{rotulo}</Text>
        <View style={styles.colunaBadge}>
          <Text style={styles.colunaBadgeTexto}>{slots.length}</Text>
        </View>
      </View>

      {/* Lista de slots com scroll vertical interno */}
      <ScrollView
        style={styles.colunaScroll}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {slots.length === 0 && (
          <Text style={styles.colunaVazia}>Sem aulas</Text>
        )}
        {slots.map((materiaId, index) => (
          <SlotCard
            key={`${materiaId}-${index}`}
            materiaId={materiaId}
            index={index}
            total={slots.length}
            materia={materias[materiaId] || null}
            faltas={faltas}
            desabilitado={salvando}
            onSubir={() => onReordenar(chave, index, index - 1)}
            onDescer={() => onReordenar(chave, index, index + 1)}
            onRemover={() => onRemoverSlot(chave, index)}
          />
        ))}
      </ScrollView>

      {/* Botão + fixado na base da coluna */}
      <Pressable
        style={[styles.colunaBotaoAdd, salvando && styles.desabilitado]}
        onPress={() => onAddSlot(chave)}
        disabled={salvando}
      >
        <Ionicons name="add" size={18} color={CORES.primaria} />
      </Pressable>
    </View>
  );
}

// ─── Modal: Escolha (Sim / Não) ───────────────────────────────────────────────

function ModalEscolha({ visivel, onSim, onNao, onFechar }) {
  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={onFechar}>
      <Pressable style={styles.modalOverlay} onPress={onFechar}>
        <View style={styles.modalCaixa}>
          <Text style={styles.modalTitulo}>Adicionar aula</Text>
          <Text style={styles.modalSubtitulo}>Usar matéria já cadastrada?</Text>

          <View style={styles.modalBotoes}>
            <Pressable style={[styles.modalBotao, styles.modalBotaoSim]} onPress={onSim}>
              <Ionicons name="checkmark-circle-outline" size={18} color={CORES.textoInverso} />
              <Text style={styles.modalBotaoSimTexto}>Sim</Text>
            </Pressable>

            <Pressable style={[styles.modalBotao, styles.modalBotaoNao]} onPress={onNao}>
              <Ionicons name="add-circle-outline" size={18} color={CORES.primaria} />
              <Text style={styles.modalBotaoNaoTexto}>Não, criar nova</Text>
            </Pressable>
          </View>

          <Pressable onPress={onFechar} style={styles.modalCancelar}>
            <Text style={styles.modalCancelarTexto}>Cancelar</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

// ─── Modal: Seletor de Matéria Existente ──────────────────────────────────────

function ModalSelecionarMateria({ visivel, materias, faltas, onSelecionar, onFechar, onIrCriar }) {
  const lista = Object.entries(materias || {});

  return (
    <Modal visible={visivel} transparent animationType="slide" onRequestClose={onFechar}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCaixa, styles.modalCaixaLarga]}>
          {/* Cabeçalho */}
          <View style={styles.modalCabecalho}>
            <Text style={styles.modalTitulo}>Selecionar Matéria</Text>
            <Pressable onPress={onFechar} hitSlop={8}>
              <Ionicons name="close" size={22} color={CORES.textoSecundario} />
            </Pressable>
          </View>

          {lista.length === 0 ? (
            /* Nenhuma matéria cadastrada */
            <View style={styles.seletorVazio}>
              <Ionicons name="book-outline" size={36} color={CORES.borda} />
              <Text style={styles.seletorVazioTexto}>
                Nenhuma matéria cadastrada ainda.
              </Text>
              <Pressable style={styles.seletorCriarBotao} onPress={onIrCriar}>
                <Text style={styles.seletorCriarTexto}>Criar nova matéria</Text>
              </Pressable>
            </View>
          ) : (
            <FlatList
              data={lista}
              keyExtractor={([id]) => id}
              style={styles.seletorLista}
              showsVerticalScrollIndicator={false}
              renderItem={({ item: [id, materia] }) => {
                const cor = corConsumo(materia, id, faltas);
                const total = totalFaltasMateria(materia, id, faltas);
                const limite = Number(materia.limiteFaltas) || 1;
                return (
                  <Pressable
                    style={({ pressed }) => [
                      styles.seletorItem,
                      pressed && styles.seletorItemPressed,
                    ]}
                    onPress={() => onSelecionar(id)}
                  >
                    <View style={[styles.seletorItemDot, { backgroundColor: cor }]} />
                    <View style={styles.seletorItemInfo}>
                      <Text style={styles.seletorItemNome} numberOfLines={1}>
                        {materia.nome}
                      </Text>
                      <Text style={styles.seletorItemSub}>
                        {materia.area} · {total}/{limite} faltas
                      </Text>
                    </View>
                    <Ionicons name="add" size={20} color={CORES.primaria} />
                  </Pressable>
                );
              }}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

// ─── Tela Principal ───────────────────────────────────────────────────────────

export default function SemanaScreen() {
  const { semana, materias, faltas, adicionarSlot, removerSlot, reordenarSlots, isLoading } =
    useApp();

  // Estado dos modais
  const [diaAlvo, setDiaAlvo] = useState(null);              // chave do dia sendo editado
  const [modalEscolha, setModalEscolha] = useState(false);
  const [modalSeletor, setModalSeletor] = useState(false);
  const [modalNovaMateria, setModalNovaMateria] = useState(false);
  const [salvandoDia, setSalvandoDia] = useState(null);       // qual dia está sendo salvo
  const [erro, setErro] = useState('');

  // ── Helpers de abertura de modais ─────────────────────────────────────────

  function abrirEscolha(dia) {
    setDiaAlvo(dia);
    setModalEscolha(true);
  }

  function fecharTudo() {
    setModalEscolha(false);
    setModalSeletor(false);
    setModalNovaMateria(false);
    setDiaAlvo(null);
  }

  // "Sim" → abre seletor de matéria existente
  function handleSim() {
    setModalEscolha(false);
    setModalSeletor(true);
  }

  // "Não" → abre MateriaModal em modo criação
  function handleNao() {
    setModalEscolha(false);
    setModalNovaMateria(true);
  }

  // Fluxo "Sim": matéria selecionada → adiciona slot
  async function handleSelecionarMateria(materiaId) {
    setModalSeletor(false);
    if (!diaAlvo) return;
    setSalvandoDia(diaAlvo);
    setErro('');
    try {
      await adicionarSlot(diaAlvo, materiaId);
    } catch (e) {
      setErro(e.message || 'Não foi possível adicionar a aula.');
    } finally {
      setSalvandoDia(null);
      setDiaAlvo(null);
    }
  }

  // Fluxo "Não": nova matéria salva → adiciona slot automaticamente
  async function handleNovaMateriaSlot(novoId) {
    // onSalvar é chamado pelo MateriaModal com o id gerado
    if (!diaAlvo || !novoId) return;
    setSalvandoDia(diaAlvo);
    setErro('');
    try {
      await adicionarSlot(diaAlvo, novoId);
    } catch (e) {
      setErro(e.message || 'Não foi possível adicionar a aula.');
    } finally {
      setSalvandoDia(null);
      // diaAlvo permanece para garantir que o slot seja adicionado; limpamos após
      setDiaAlvo(null);
    }
  }

  // Reordenar slots dentro da coluna
  const handleReordenar = useCallback(
    async (dia, deIndex, paraIndex) => {
      if (paraIndex < 0 || paraIndex >= semana[dia].length) return;
      setSalvandoDia(dia);
      setErro('');
      try {
        await reordenarSlots(dia, deIndex, paraIndex);
      } catch (e) {
        setErro(e.message || 'Não foi possível reordenar as aulas.');
      } finally {
        setSalvandoDia(null);
      }
    },
    [semana, reordenarSlots]
  );

  // Remover slot
  const handleRemoverSlot = useCallback(
    async (dia, index) => {
      setSalvandoDia(dia);
      setErro('');
      try {
        await removerSlot(dia, index);
      } catch (e) {
        setErro(e.message || 'Não foi possível remover a aula.');
      } finally {
        setSalvandoDia(null);
      }
    },
    [removerSlot]
  );

  // Ir para criação pelo seletor vazio
  function handleIrCriarDoSeletor() {
    setModalSeletor(false);
    setModalNovaMateria(true);
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <View style={styles.container}>
      {/* Indicador de carregamento global (carga inicial) */}
      {isLoading && (
        <View style={styles.loadingBanner}>
          <ActivityIndicator size="small" color={CORES.primaria} />
          <Text style={styles.loadingTexto}>Sincronizando…</Text>
        </View>
      )}

      {/* Banner de erro de rede */}
      {Boolean(erro) && (
        <View style={styles.erroBanner}>
          <Ionicons name="alert-circle-outline" size={16} color={CORES.critico} />
          <Text style={styles.erroBannerTexto}>{erro}</Text>
          <Pressable onPress={() => setErro('')} hitSlop={8}>
            <Ionicons name="close" size={16} color={CORES.critico} />
          </Pressable>
        </View>
      )}

      {/* Quadro scrollável horizontalmente */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quadro}
        // Permite que os ScrollViews verticais filhos capturem gestos verticais
        directionalLockEnabled={false}
      >
        {COLUNAS.map(({ chave, rotulo }) => (
          <Coluna
            key={chave}
            chave={chave}
            rotulo={rotulo}
            slots={semana[chave] || []}
            materias={materias}
            faltas={faltas}
            onAddSlot={abrirEscolha}
            onReordenar={handleReordenar}
            onRemoverSlot={handleRemoverSlot}
            salvando={salvandoDia === chave}
          />
        ))}
      </ScrollView>

      {/* Modal 1: Escolha (Sim / Não) */}
      <ModalEscolha
        visivel={modalEscolha}
        onSim={handleSim}
        onNao={handleNao}
        onFechar={fecharTudo}
      />

      {/* Modal 2: Seletor de matéria existente */}
      <ModalSelecionarMateria
        visivel={modalSeletor}
        materias={materias}
        faltas={faltas}
        onSelecionar={handleSelecionarMateria}
        onFechar={fecharTudo}
        onIrCriar={handleIrCriarDoSeletor}
      />

      {/* Modal 3: Criar nova matéria (MateriaModal reutilizado) */}
      <MateriaModal
        visivel={modalNovaMateria}
        materiaInicial={null}
        onFechar={() => {
          setModalNovaMateria(false);
          setDiaAlvo(null);
        }}
        onSalvar={handleNovaMateriaSlot}
      />
    </View>
  );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },

  // Indicador de sincronização
  loadingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: CORES.neutro,
    borderBottomWidth: 1,
    borderBottomColor: CORES.borda,
  },
  loadingTexto: {
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  erroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: CORES.erroFundo,
    borderBottomWidth: 1,
    borderBottomColor: CORES.critico,
  },
  erroBannerTexto: {
    flex: 1,
    fontSize: 12,
    color: CORES.critico,
  },

  // Quadro horizontal
  quadro: {
    padding: 12,
    gap: 10,
    alignItems: 'flex-start',
  },

  // Coluna
  coluna: {
    width: LARGURA_COLUNA,
    backgroundColor: CORES.superficie,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.borda,
    overflow: 'hidden',
    // Altura máxima para a coluna crescer com o conteúdo mas limitar o scroll
    maxHeight: '100%',
  },
  colunaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: CORES.primaria,
  },
  colunaRotulo: {
    fontSize: 13,
    fontWeight: '700',
    color: CORES.textoInverso,
  },
  colunaBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: 'center',
  },
  colunaBadgeTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: CORES.textoInverso,
  },
  colunaScroll: {
    flexGrow: 0,
    maxHeight: 420,
    paddingHorizontal: 6,
    paddingTop: 6,
  },
  colunaVazia: {
    textAlign: 'center',
    fontSize: 12,
    color: CORES.textoSecundario,
    paddingVertical: 12,
  },
  colunaBotaoAdd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: CORES.borda,
    gap: 4,
  },

  // Card de slot
  card: {
    backgroundColor: CORES.fundo,
    borderRadius: 7,
    padding: 8,
    marginBottom: 6,
    borderLeftWidth: 3,
    borderLeftColor: CORES.normal,
  },
  cardOrfao: {
    borderLeftColor: CORES.borda,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardOrfaoTexto: {
    fontSize: 11,
    color: CORES.textoSecundario,
    fontStyle: 'italic',
    flex: 1,
  },
  cardNome: {
    fontSize: 12,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 4,
    lineHeight: 16,
  },
  cardIndicador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  cardPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  cardPct: {
    fontSize: 10,
    fontWeight: '600',
  },
  cardControles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    justifyContent: 'flex-end',
  },
  cardBotao: {
    padding: 2,
  },
  cardBotaoInativo: {
    opacity: 0.3,
  },
  cardBotaoRemover: {
    padding: 2,
    marginLeft: 'auto',
  },

  // Desabilitado
  desabilitado: {
    opacity: 0.5,
  },

  // Modal overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCaixa: {
    backgroundColor: CORES.superficie,
    borderRadius: 14,
    padding: 20,
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  modalCaixaLarga: {
    maxWidth: 380,
    maxHeight: '75%',
    padding: 0,
  },
  modalCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: CORES.borda,
  },
  modalTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 4,
  },
  modalSubtitulo: {
    fontSize: 14,
    color: CORES.textoSecundario,
    marginBottom: 16,
  },
  modalBotoes: {
    gap: 10,
    marginBottom: 12,
  },
  modalBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  modalBotaoSim: {
    backgroundColor: CORES.primaria,
  },
  modalBotaoSimTexto: {
    color: CORES.textoInverso,
    fontWeight: '700',
    fontSize: 15,
  },
  modalBotaoNao: {
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.primaria,
  },
  modalBotaoNaoTexto: {
    color: CORES.primaria,
    fontWeight: '600',
    fontSize: 15,
  },
  modalCancelar: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  modalCancelarTexto: {
    fontSize: 13,
    color: CORES.textoSecundario,
  },

  // Seletor de matéria
  seletorLista: {
    maxHeight: 360,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  seletorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 2,
  },
  seletorItemPressed: {
    backgroundColor: CORES.fundo,
  },
  seletorItemDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  seletorItemInfo: {
    flex: 1,
  },
  seletorItemNome: {
    fontSize: 14,
    fontWeight: '600',
    color: CORES.texto,
  },
  seletorItemSub: {
    fontSize: 11,
    color: CORES.textoSecundario,
    marginTop: 1,
  },
  seletorVazio: {
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  seletorVazioTexto: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
  seletorCriarBotao: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: CORES.primaria,
    borderRadius: 8,
    marginTop: 4,
  },
  seletorCriarTexto: {
    color: CORES.textoInverso,
    fontWeight: '700',
    fontSize: 14,
  },
});
