import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ErrorOverlay({ mensagem, aoTentarNovamente }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ops! Ocorreu um erro</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
      {aoTentarNovamente && (
        <Pressable style={styles.botao} onPress={aoTentarNovamente}>
          <Text style={styles.textoBotao}>Tentar novamente</Text>
        </Pressable>
      )}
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
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#b42318',
    marginBottom: 8,
  },
  mensagem: {
    fontSize: 14,
    color: '#444d56',
    textAlign: 'center',
    marginBottom: 16,
  },
  botao: {
    backgroundColor: '#1f6feb',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 6,
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});

