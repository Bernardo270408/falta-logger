import { StyleSheet, View } from 'react-native';
import { CORES, ESPACAMENTO, RAIOS, SOMBRAS } from '../../util/theme';

export default function SurfaceCard({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CORES.superficie,
    borderRadius: RAIOS.lg,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: ESPACAMENTO.md,
    ...SOMBRAS.card,
  },
});
