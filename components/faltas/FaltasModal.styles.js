import { StyleSheet } from 'react-native';
import { CORES } from '../../util/theme';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: CORES.superficie,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '85%',
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: CORES.borda,
  },
  tituloGrupo: {
    flex: 1,
    paddingRight: 12,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: CORES.texto,
  },
  subtitulo: {
    fontSize: 13,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
  botaoFechar: {
    padding: 4,
  },
  conteudo: {
    marginTop: 14,
  },
  secaoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 8,
  },
  listaSlots: {
    gap: 8,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.fundo,
  },
  slotItemMarcado: {
    borderColor: CORES.critico,
    backgroundColor: CORES.erroFundo,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: CORES.borda,
    backgroundColor: CORES.superficie,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxMarcado: {
    backgroundColor: CORES.critico,
    borderColor: CORES.critico,
  },
  slotInfo: {
    flex: 1,
  },
  slotNome: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.texto,
  },
  slotDetalhe: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
  vazioBox: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: CORES.fundo,
    alignItems: 'center',
  },
  vazioTexto: {
    fontSize: 13,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
  avisoNeutro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
    marginBottom: 16,
    padding: 10,
    borderRadius: 8,
    backgroundColor: CORES.fundo,
  },
  avisoNeutroTexto: {
    flex: 1,
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  erroBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: CORES.erroFundo,
  },
  erroTexto: {
    flex: 1,
    fontSize: 13,
    color: CORES.critico,
  },
  rodape: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  botao: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoCancelar: {
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  botaoCancelarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.texto,
  },
  botaoConfirmar: {
    backgroundColor: CORES.primaria,
  },
  botaoRemover: {
    backgroundColor: CORES.textoSecundario,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  botaoConfirmarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.textoInverso,
  },
});