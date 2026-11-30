import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../../util/theme';

export default function LoadingOverlay({ mensagem = 'Carregando...' }) {
  return (
    <View
      accessible
      accessibilityLabel={mensagem}
      accessibilityState={{ busy: true }}
      style={styles.container}
    >
      <View style={styles.cabecalho}>
        <View style={[styles.skeleton, styles.tituloSkeleton]} />
        <View style={[styles.skeleton, styles.subtituloSkeleton]} />
      </View>
      <View style={styles.card}>
        <View style={[styles.skeleton, styles.linhaSkeleton]} />
        <View style={styles.resumo}>
          <View style={[styles.skeleton, styles.graficoSkeleton]} />
          <View style={styles.resumoLinhas}>
            <View style={[styles.skeleton, styles.valorSkeleton]} />
            <View style={[styles.skeleton, styles.linhaSkeleton]} />
            <View style={[styles.skeleton, styles.linhaCurtaSkeleton]} />
          </View>
        </View>
      </View>
      <View style={styles.card}>
        <View style={[styles.skeleton, styles.linhaSkeleton]} />
        <View style={[styles.skeleton, styles.barraSkeleton]} />
        <View style={[styles.skeleton, styles.barraSkeleton]} />
      </View>
      <Text style={styles.texto}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 16,
    backgroundColor: CORES.fundo,
  },
  cabecalho: {
    gap: 8,
    marginBottom: 4,
  },
  card: {
    padding: 18,
    gap: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.superficie,
  },
  skeleton: {
    backgroundColor: CORES.neutro,
    borderRadius: 8,
  },
  tituloSkeleton: {
    width: '48%',
    height: 24,
  },
  subtituloSkeleton: {
    width: '70%',
    height: 14,
  },
  linhaSkeleton: {
    width: '44%',
    height: 16,
  },
  linhaCurtaSkeleton: {
    width: '54%',
    height: 12,
  },
  resumo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  graficoSkeleton: {
    width: 104,
    height: 104,
    borderRadius: 52,
  },
  resumoLinhas: {
    flex: 1,
    gap: 10,
  },
  valorSkeleton: {
    width: '62%',
    height: 30,
  },
  barraSkeleton: {
    width: '100%',
    height: 8,
    borderRadius: 999,
  },
  texto: {
    marginTop: 4,
    fontSize: 15,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
});
