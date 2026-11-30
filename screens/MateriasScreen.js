import { Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, View } from 'react-native';
import CardMateria from '../components/materias/CardMateria';
import EstadoVazioMaterias from '../components/materias/EstadoVazioMaterias';
import MateriaModal from '../components/materias/MateriaModal';
import { styles } from '../styles/MateriasScreen.styles';
import { useMateriasModal } from '../hooks/useMateriasModal';
import { CORES } from '../util/theme';

export default function MateriasScreen() {
  const {
    faltas,
    listaMaterias,
    modalVisivel,
    materiaEmEdicao,
    abrirCriacao,
    abrirEdicao,
    fecharModal,
  } = useMateriasModal();

  return (
    <View style={styles.container}>
      {listaMaterias.length === 0 ? (
        <EstadoVazioMaterias onAdicionar={abrirCriacao} />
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

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Adicionar matéria"
            style={({ pressed }) => [
              styles.fab,
              pressed && styles.fabPressed,
            ]}
            onPress={abrirCriacao}
          >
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