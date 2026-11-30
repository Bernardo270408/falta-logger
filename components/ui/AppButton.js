import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CORES, ESPACAMENTO, RAIOS, TIPOGRAFIA } from '../../util/theme';

export default function AppButton({
  title,
  onPress,
  iconName,
  variant = 'primary',
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
}) {
  const aparencia = VARIANTES[variant] || VARIANTES.primary;
  const indisponivel = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: indisponivel, busy: loading }}
      disabled={indisponivel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        aparencia.botao,
        style,
        indisponivel && styles.desabilitado,
        pressed && !indisponivel && styles.pressionado,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={aparencia.icone} />
      ) : iconName ? (
        <Ionicons name={iconName} size={18} color={aparencia.icone} />
      ) : null}
      <Text style={[styles.texto, aparencia.texto]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACAMENTO.xs,
    paddingHorizontal: ESPACAMENTO.md,
    borderRadius: RAIOS.md,
  },
  texto: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '700',
  },
  primary: {
    backgroundColor: CORES.azulAcao,
  },
  primaryText: {
    color: CORES.textoInverso,
  },
  secondary: {
    backgroundColor: CORES.superficie,
    borderWidth: 1,
    borderColor: CORES.primaria,
  },
  secondaryText: {
    color: CORES.primaria,
  },
  warning: {
    backgroundColor: CORES.alertaFundo,
    borderWidth: 1,
    borderColor: CORES.alerta,
  },
  warningText: {
    color: CORES.alertaTexto,
  },
  danger: {
    backgroundColor: CORES.erroFundo,
    borderWidth: 1,
    borderColor: CORES.critico,
  },
  dangerText: {
    color: CORES.critico,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: CORES.primaria,
  },
  desabilitado: {
    opacity: 0.55,
  },
  pressionado: {
    opacity: 0.78,
  },
});

const VARIANTES = {
  primary: {
    botao: styles.primary,
    texto: styles.primaryText,
    icone: CORES.textoInverso,
  },
  secondary: {
    botao: styles.secondary,
    texto: styles.secondaryText,
    icone: CORES.primaria,
  },
  warning: {
    botao: styles.warning,
    texto: styles.warningText,
    icone: CORES.alertaTexto,
  },
  danger: {
    botao: styles.danger,
    texto: styles.dangerText,
    icone: CORES.critico,
  },
  ghost: {
    botao: styles.ghost,
    texto: styles.ghostText,
    icone: CORES.primaria,
  },
};
