import { StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { CORES } from '../util/theme';

export default function HomeScreen() {
  const { config } = useApp();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Home</Text>
      <Text style={styles.descricao}>
        Painel principal (aulas de hoje e resumo).
      </Text>
      {config.dataInstalacao && (
        <Text style={styles.info}>
          Início do controle: {config.dataInstalacao}
        </Text>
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
  info: {
    marginTop: 12,
    fontSize: 13,
    color: CORES.primaria,
    fontWeight: '600',
  },
});

