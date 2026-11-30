import { StyleSheet } from 'react-native';
import { CORES } from '../../util/theme';

export const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  container: {
    padding: 16,
    gap: 14,
  },
  cardSecao: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 16,
  },
  secaoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: CORES.texto,
  },
  tituloComMargem: {
    marginBottom: 12,
  },
  secaoSubtitulo: {
    fontSize: 13,
    color: CORES.textoSecundario,
    fontWeight: '500',
  },
  vazioBox: {
    alignItems: 'center',
    paddingVertical: 16,
    gap: 6,
  },
  vazioTexto: {
    fontSize: 13,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
  listaSlots: {
    gap: 8,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.fundo,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 10,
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
    fontSize: 14,
    fontWeight: '600',
    color: CORES.texto,
  },
  slotMeta: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 1,
  },
  seloFalta: {
    backgroundColor: CORES.critico + '1A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  seloFaltaTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: CORES.critico,
  },
  botaoAcao: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  botaoFaltar: {
    backgroundColor: CORES.primaria,
  },
  botaoEditar: {
    backgroundColor: CORES.alerta,
  },
  botaoAcaoTexto: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.textoInverso,
  },
  frequenciaValor: {
    fontSize: 20,
    fontWeight: '800',
  },
  barraTrilho: {
    height: 8,
    borderRadius: 4,
    backgroundColor: CORES.neutro,
    overflow: 'hidden',
  },
  barraPreenchimento: {
    height: '100%',
    borderRadius: 4,
  },
  frequenciaLegenda: {
    marginTop: 8,
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  listaAreas: {
    gap: 12,
  },
  areaItem: {
    gap: 4,
  },
  areaCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  areaNome: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    flex: 1,
    marginRight: 8,
  },
  areaPct: {
    fontSize: 13,
    fontWeight: '700',
  },
});