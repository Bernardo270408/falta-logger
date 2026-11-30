import { StyleSheet } from 'react-native';
import {
  CORES,
  ESPACAMENTO,
  RAIOS,
  SOMBRAS,
  TIPOGRAFIA,
} from '../util/theme';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(21, 35, 54, 0.48)',
  },
  sheet: {
    backgroundColor: CORES.superficie,
    borderTopLeftRadius: RAIOS.xl,
    borderTopRightRadius: RAIOS.xl,
    maxHeight: '92%',
    paddingHorizontal: ESPACAMENTO.lg,
    paddingTop: ESPACAMENTO.lg,
    paddingBottom: 0,
    ...SOMBRAS.flutuante,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ESPACAMENTO.lg,
  },
  cabecalhoTitulo: {
    ...TIPOGRAFIA.subtitulo,
    fontWeight: '700',
    color: CORES.texto,
  },
  botaoFechar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  erroGeral: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACAMENTO.xs,
    backgroundColor: CORES.erroFundo,
    borderRadius: RAIOS.sm,
    padding: ESPACAMENTO.sm,
    marginBottom: ESPACAMENTO.md,
  },
  erroGeralTexto: {
    flex: 1,
    ...TIPOGRAFIA.legenda,
    color: CORES.critico,
  },
  acoes: {
    flexDirection: 'row',
    gap: ESPACAMENTO.sm,
    marginTop: ESPACAMENTO.xs,
    marginBottom: ESPACAMENTO.xs,
  },
  botaoSalvar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    gap: ESPACAMENTO.xs,
    backgroundColor: CORES.primaria,
    paddingVertical: ESPACAMENTO.sm,
    borderRadius: RAIOS.md,
  },
  botaoSalvarTexto: {
    color: CORES.textoInverso,
    fontWeight: '700',
    ...TIPOGRAFIA.auxiliar,
  },
  botaoExcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    gap: ESPACAMENTO.xxs,
    paddingHorizontal: ESPACAMENTO.sm,
    paddingVertical: ESPACAMENTO.sm,
    borderRadius: RAIOS.md,
    borderWidth: 1,
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  botaoExcluirTexto: {
    color: CORES.critico,
    fontWeight: '600',
    ...TIPOGRAFIA.auxiliar,
  },
  desabilitado: {
    opacity: 0.6,
  },
  espacoTeclado: {
    height: ESPACAMENTO.lg,
  },
});