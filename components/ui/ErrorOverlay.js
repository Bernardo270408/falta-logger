import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../../util/theme';

export default function ErrorOverlay({ mensagem, aoTentarNovamente }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Erro ao conectar com o servidor</Text>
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
    backgroundColor: CORES.fundo,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: CORES.critico,
    marginBottom: 8,
    textAlign: 'center',
  },
  mensagem: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginBottom: 18,
  },
  botao: {
    backgroundColor: CORES.primaria,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 6,
  },
  textoBotao: {
    color: CORES.textoInverso,
    fontWeight: '600',
    fontSize: 14,
  },
});
