import { StyleSheet, Text, TextInput, View } from 'react-native';
import { CORES } from '../../util/theme';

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
}) {
  return (
    <View style={styles.campo}>
      <Text style={styles.campoLabel}>{label}</Text>
      <TextInput
        style={[
          styles.campoInput,
          multiline && styles.campoMultiline,
          estiloInput,
          erro ? styles.campoInputErro : null,
          desabilitado ? styles.desabilitadoInput : null,
        ]}
        value={valor}
        onChangeText={onMudar}
        placeholder={placeholder}
        placeholderTextColor={CORES.borda}
        keyboardType={teclado}
        editable={!desabilitado}
        multiline={multiline}
        maxLength={maxLength}
        autoCapitalize={teclado === 'default' ? 'sentences' : 'none'}
      />
      {dica && !erro ? <Text style={styles.campoDica}>{dica}</Text> : null}
      {erro ? <Text style={styles.campoErro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    marginBottom: 16,
  },
  campoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 6,
  },
  campoInput: {
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: CORES.texto,
    backgroundColor: CORES.fundo,
  },
  campoMultiline: {
    minHeight: 68,
    textAlignVertical: 'top',
  },
  campoInputErro: {
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  campoErro: {
    fontSize: 12,
    color: CORES.critico,
    marginTop: 4,
  },
  campoDica: {
    fontSize: 11,
    color: CORES.textoSecundario,
    marginTop: 3,
  },
  desabilitadoInput: {
    opacity: 0.7,
  },
});