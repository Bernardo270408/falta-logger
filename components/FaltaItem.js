import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function FaltaItem({ item, aoPressionar }) {
  const textoSlots =
    Array.isArray(item.slots) && item.slots.length > 0
      ? item.slots.join(', ')
      : `${item.aulas} aula(s)`;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressionado]}
      onPress={() => aoPressionar(item.id)}
    >
      <View style={styles.topo}>
        <Text style={styles.disciplina}>{item.disciplina}</Text>
        <Text style={styles.aulas}>{item.aulas} aula(s)</Text>
      </View>

      <Text style={styles.meta}>
        {item.data} · {item.area}
      </Text>

      <Text style={styles.slots}>Horários: {textoSlots}</Text>

      {!!item.observacao && (
        <Text style={styles.observacao}>{item.observacao}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#d0d7de',
  },
  pressionado: {
    opacity: 0.75,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  disciplina: {
    fontSize: 16,
    fontWeight: '700',
    color: '#24292f',
    flex: 1,
    marginRight: 8,
  },
  aulas: {
    fontSize: 13,
    fontWeight: '600',
    color: '#b42318',
    backgroundColor: '#ffebe9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  meta: {
    fontSize: 13,
    color: '#57606a',
    marginBottom: 4,
  },
  slots: {
    fontSize: 13,
    color: '#24292f',
  },
  observacao: {
    marginTop: 6,
    fontSize: 12,
    color: '#57606a',
    fontStyle: 'italic',
  },
});

