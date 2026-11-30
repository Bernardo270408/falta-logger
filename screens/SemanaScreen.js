import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../util/theme';

export default function SemanaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Semana</Text>
      <Text style={styles.descricao}>
        Grade semanal por slots de aula (em construção).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: CORES.fundo,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: CORES.texto,
    marginBottom: 8,
  },
  descricao: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
});

