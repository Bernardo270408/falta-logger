import { StyleSheet } from 'react-native';
import {
  CORES,
  ESPACAMENTO,
  RAIOS,
  TIPOGRAFIA,
} from '../util/theme';

export const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  container: {
    padding: ESPACAMENTO.md,
    paddingBottom: ESPACAMENTO.xl,
    gap: ESPACAMENTO.md,
  },
  secaoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ESPACAMENTO.sm,
  },
  secaoTitulo: {
    ...TIPOGRAFIA.subtitulo,
    fontWeight: '700',
    color: CORES.texto,
  },
  tituloComMargem: {
    marginBottom: ESPACAMENTO.sm,
  },
  secaoSubtitulo: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
    fontWeight: '500',
  },
  vazioBox: {
    alignItems: 'center',
    paddingVertical: ESPACAMENTO.md,
    gap: ESPACAMENTO.xs,
  },
  vazioTexto: {
    ...TIPOGRAFIA.auxiliar,
    color: CORES.textoSecundario,
    textAlign: 'center',
    lineHeight: 20,
  },
  vazioAcao: {
    alignSelf: 'stretch',
    marginTop: ESPACAMENTO.xs,
  },
  botaoCadastrar: {
    marginTop: ESPACAMENTO.md,
  },
  listaSlots: {
    gap: ESPACAMENTO.xs,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.fundo,
    borderRadius: RAIOS.sm,
    paddingVertical: ESPACAMENTO.sm,
    paddingHorizontal: ESPACAMENTO.sm,
    gap: ESPACAMENTO.sm,
  },
  slotIndicador: {
    width: 6,
    height: 28,
    borderRadius: 3,
  },
  slotInfo: {
    flex: 1,
  },
  slotNome: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '600',
    color: CORES.texto,
  },
  slotMeta: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
    marginTop: 1,
  },
  seloFalta: {
    backgroundColor: CORES.critico + '1A',
    paddingHorizontal: ESPACAMENTO.xs,
    paddingVertical: 3,
    borderRadius: RAIOS.sm,
  },
  seloFaltaTexto: {
    ...TIPOGRAFIA.legenda,
    fontWeight: '600',
    color: CORES.critico,
  },
  botaoAcao: {
    alignSelf: 'flex-end',
    minWidth: 160,
    marginTop: ESPACAMENTO.sm,
  },
  botaoAcaoTexto: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '700',
    color: CORES.textoInverso,
  },
  frequenciaValor: {
    ...TIPOGRAFIA.destaque,
    fontWeight: '800',
  },
  frequenciaConteudo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACAMENTO.md,
  },
  frequenciaResumo: {
    flex: 1,
    gap: ESPACAMENTO.xxs,
  },
  barraTrilho: {
    height: 8,
    borderRadius: RAIOS.pill,
    backgroundColor: CORES.neutro,
    overflow: 'hidden',
  },
  barraPreenchimento: {
    height: '100%',
    borderRadius: RAIOS.pill,
  },
  frequenciaLegenda: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
  },
  frequenciaLegendaGrafico: {
    marginTop: ESPACAMENTO.xxs,
    gap: ESPACAMENTO.xs,
  },
  frequenciaLegendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACAMENTO.xs,
  },
  frequenciaLegendaCor: {
    width: ESPACAMENTO.xs,
    height: ESPACAMENTO.xs,
    borderRadius: RAIOS.pill,
  },
  frequenciaLegendaTexto: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
  },
  listaAreas: {
    gap: ESPACAMENTO.md,
  },
  areaItem: {
    gap: ESPACAMENTO.xxs,
  },
  areaCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  areaNome: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '600',
    color: CORES.texto,
    flex: 1,
    marginRight: 8,
  },
  areaPct: {
    ...TIPOGRAFIA.auxiliar,
    fontWeight: '700',
  },
});