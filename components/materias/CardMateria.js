import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { corConsumo, totalFaltasMateria } from '../../context/AppContext';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/MateriasScreen.styles';

export default function CardMateria({ id, materia, faltas, onEditar }) {
  const total = totalFaltasMateria(materia, id, faltas);
  const limite = Number(materia.limiteFaltas) || 0;
  const cor = corConsumo(materia, id, faltas);

  return (
    <View style={styles.card}>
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
          <View style={[styles.badge, { backgroundColor: cor + '22' }]}>
            <Text style={[styles.badgeTexto, { color: cor }]}>
              {total}/{limite} faltas
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Editar matéria ${materia.nome}`}
        style={({ pressed }) => [
          styles.botaoEditar,
          pressed && styles.botaoEditarPressed,
        ]}
        onPress={() => onEditar({ id, ...materia })}
        hitSlop={8}
      >
        <Ionicons name="pencil-outline" size={18} color={CORES.textoSecundario} />
      </Pressable>
    </View>
  );
}