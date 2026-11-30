import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { CORES, ESPACAMENTO, RAIOS, TIPOGRAFIA } from '../../util/theme';

export default function FormCampo({
  label,
  valor,
  onMudar,
  erro,
  placeholder,
  teclado = 'default',
  desabilitado = false,
  dica,
  multiline = false,
  maxLength,
  estiloInput,
  accessibilityHint,
}) {
  const [focado, setFocado] = useState(false);

  return (
    <View style={styles.campo}>
      <Text style={styles.campoLabel}>{label}</Text>
      <TextInput
        style={[
          styles.campoInput,
          multiline && styles.campoMultiline,
          estiloInput,
          focado && styles.campoInputFocado,
          erro ? styles.campoInputErro : null,
          desabilitado ? styles.desabilitadoInput : null,
        ]}
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: desabilitado }}
        value={valor}
        onChangeText={onMudar}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        placeholder={placeholder}
        placeholderTextColor={CORES.textoSecundario}
        keyboardType={teclado}
        editable={!desabilitado}
        multiline={multiline}
        maxLength={maxLength}
        autoCapitalize={teclado === 'default' ? 'sentences' : 'none'}
      />
      {dica && !erro ? <Text style={styles.campoDica}>{dica}</Text> : null}
      {erro ? (
        <Text accessibilityRole="alert" style={styles.campoErro}>
          {erro}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    marginBottom: ESPACAMENTO.md,
  },
  campoLabel: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: ESPACAMENTO.xxs,
  },
  campoInput: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: RAIOS.sm,
    paddingHorizontal: ESPACAMENTO.sm,
    paddingVertical: 10,
    ...TIPOGRAFIA.auxiliar,
    color: CORES.texto,
    backgroundColor: CORES.superficie,
  },
  campoInputFocado: {
    borderColor: CORES.primaria,
    borderWidth: 2,
  },
  campoMultiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  campoInputErro: {
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  campoErro: {
    ...TIPOGRAFIA.legenda,
    color: CORES.critico,
    marginTop: ESPACAMENTO.xxs,
  },
  campoDica: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
    marginTop: ESPACAMENTO.xxs,
  },
  desabilitadoInput: {
    backgroundColor: CORES.fundo,
    opacity: 0.8,
  },
});