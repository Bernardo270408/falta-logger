import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MateriaModal from '../components/materias/MateriaModal';
import {
  corConsumo,
  totalFaltasMateria,
  useApp,
} from '../context/AppContext';
import { CORES } from '../util/theme';

// ─── Card de matéria ──────────────────────────────────────────────────────────

function CardMateria({ id, materia, faltas, onEditar }) {
  const total = totalFaltasMateria(materia, id, faltas);
  const limite = Number(materia.limiteFaltas) || 0;
  const cor = corConsumo(materia, id, faltas);

  return (
    <View style={styles.card}>
      {/* Indicador de cor lateral */}
      <View style={[styles.indicador, { backgroundColor: cor }]} />

      <View style={styles.cardConteudo}>
        <Text style={styles.cardNome} numberOfLines={1}>
          {materia.nome}
        </Text>
        <Text style={styles.cardArea} numberOfLines={1}>
          {materia.area}
        </Text>
        {materia.professor ? (
          <Text style={styles.cardProfessor} numberOfLines={1}>
            Prof. {materia.professor}
          </Text>
        ) : null}

        <View style={styles.cardRodape}>
          {/* Contagem de faltas */}
          <View style={[styles.badge, { backgroundColor: cor + '22' }]}>
            <Text style={[styles.badgeTexto, { color: cor }]}>
              {total}/{limite} faltas
            </Text>
          </View>
        </View>
      </View>

      {/* Botão editar */}
      <Pressable
        style={styles.botaoEditar}
        onPress={() => onEditar({ id, ...materia })}
        hitSlop={8}
      >
        <Ionicons name="pencil-outline" size={18} color={CORES.textoSecundario} />
      </Pressable>
    </View>
  );
}

// ─── Estado vazio ─────────────────────────────────────────────────────────────

function EstadoVazio({ onAdicionar }) {
  return (
    <View style={styles.vazio}>
      <Ionicons name="book-outline" size={56} color={CORES.borda} />
      <Text style={styles.vazioTitulo}>Nenhuma matéria cadastrada</Text>
      <Text style={styles.vazioDescricao}>
        Adicione suas disciplinas para começar a registrar faltas.
      </Text>
      <Pressable style={styles.botaoPrimario} onPress={onAdicionar}>
        <Ionicons name="add" size={18} color={CORES.textoInverso} />
        <Text style={styles.botaoPrimarioTexto}>Adicionar Matéria</Text>
      </Pressable>
    </View>
  );
}

// ─── Tela principal ───────────────────────────────────────────────────────────

export default function MateriasScreen() {
  const { materias, faltas } = useApp();
  const [modalVisivel, setModalVisivel] = useState(false);
  const [materiaEmEdicao, setMateriaEmEdicao] = useState(null);

  const listaMaterias = Object.entries(materias || {}).map(([id, m]) => ({
    id,
    ...m,
  }));

  function abrirCriacao() {
    setMateriaEmEdicao(null);
    setModalVisivel(true);
  }

  function abrirEdicao(materia) {
    setMateriaEmEdicao(materia);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setMateriaEmEdicao(null);
  }

  return (
    <View style={styles.container}>
      {listaMaterias.length === 0 ? (
        <EstadoVazio onAdicionar={abrirCriacao} />
      ) : (
        <>
          <FlatList
            data={listaMaterias}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <CardMateria
                id={item.id}
                materia={item}
                faltas={faltas}
                onEditar={abrirEdicao}
              />
            )}
          />

          {/* FAB para adicionar nova matéria */}
          <Pressable style={styles.fab} onPress={abrirCriacao}>
            <Ionicons name="add" size={28} color={CORES.textoInverso} />
          </Pressable>
        </>
      )}

      <MateriaModal
        visivel={modalVisivel}
        materiaInicial={materiaEmEdicao}
        onFechar={fecharModal}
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
  lista: {
    padding: 16,
    paddingBottom: 88,
  },

  // Card
  card: {
    flexDirection: 'row',
    backgroundColor: CORES.superficie,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.borda,
    marginBottom: 10,
    overflow: 'hidden',
    alignItems: 'center',
  },
  indicador: {
    width: 5,
    alignSelf: 'stretch',
  },
  cardConteudo: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  cardNome: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 2,
  },
  cardArea: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 2,
  },
  cardProfessor: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 4,
  },
  cardRodape: {
    flexDirection: 'row',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  botaoEditar: {
    padding: 14,
  },

  // Estado vazio
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  vazioTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.texto,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  vazioDescricao: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginBottom: 24,
  },
  botaoPrimario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CORES.primaria,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  botaoPrimarioTexto: {
    color: CORES.textoInverso,
    fontWeight: '600',
    fontSize: 15,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: CORES.primaria,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});


