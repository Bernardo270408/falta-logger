import { StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';
import { CORES } from '../../util/theme';

export default function ErrorOverlay({ mensagem, aoTentarNovamente }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Erro ao conectar com o servidor</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
      {aoTentarNovamente ? (
        <AppButton
          title="Tentar novamente"
          iconName="refresh-outline"
          onPress={aoTentarNovamente}
          style={styles.botao}
        />
      ) : null}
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
    fontSize: 20,
    fontWeight: 'bold',
    color: CORES.critico,
    marginBottom: 12,
    textAlign: 'center',
  },
  mensagem: {
    fontSize: 15,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 22,
  },
  botao: {
    minWidth: 180,
  },
});
