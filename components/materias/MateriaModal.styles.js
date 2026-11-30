import { StyleSheet } from 'react-native';
import { CORES } from '../../util/theme';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    backgroundColor: CORES.superficie,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '92%',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 0,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cabecalhoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.texto,
  },
  erroGeral: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CORES.erroFundo,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  erroGeralTexto: {
    flex: 1,
    fontSize: 13,
    color: CORES.critico,
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    marginBottom: 8,
  },
  botaoSalvar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: CORES.primaria,
    paddingVertical: 13,
    borderRadius: 10,
  },
  botaoSalvarTexto: {
    color: CORES.textoInverso,
    fontWeight: '700',
    fontSize: 15,
  },
  botaoExcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  botaoExcluirTexto: {
    color: CORES.critico,
    fontWeight: '600',
    fontSize: 14,
  },
  desabilitado: {
    opacity: 0.6,
  },
  espacoTeclado: {
    height: 20,
  },
});