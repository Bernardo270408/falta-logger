import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function LoadingOverlay({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1f6feb" />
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
    backgroundColor: '#f6f8fa',
  },
  texto: {
    marginTop: 12,
    fontSize: 15,
    color: '#444d56',
    textAlign: 'center',
  },
});

