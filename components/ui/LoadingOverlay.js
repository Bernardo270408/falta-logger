import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../../util/theme';

export default function LoadingOverlay({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={CORES.primaria} />
      <Text style={styles.texto}>{mensagem}</Text>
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
  texto: {
    marginTop: 12,
    fontSize: 15,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
});
