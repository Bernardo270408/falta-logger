import { StyleSheet } from 'react-native';
import { CORES } from '../../util/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 32,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: CORES.fundo,
  },
  estadoTexto: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginTop: 8,
  },
  erroTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: CORES.texto,
    marginTop: 12,
  },
  botaoRecarregar: {
    marginTop: 16,
    backgroundColor: CORES.primaria,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  botaoRecarregarTexto: {
    color: CORES.textoInverso,
    fontWeight: '600',
  },
  navegacaoMes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  botaoMes: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: CORES.fundo,
  },
  tituloMesGrupo: {
    alignItems: 'center',
    gap: 4,
  },
  tituloMes: {
    fontSize: 17,
    fontWeight: 'bold',
    color: CORES.texto,
  },
  chipHoje: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.primaria,
  },
  chipHojeTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: CORES.primaria,
  },
  gradeCard: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 10,
    marginBottom: 12,
  },
  linhaSemana: {
    flexDirection: 'row',
  },
  cabecalhoDia: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  cabecalhoDiaTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: CORES.textoSecundario,
  },
  celulaVazia: {
    flex: 1,
    aspectRatio: 1,
    padding: 3,
  },
  celulaWrapper: {
    flex: 1,
    aspectRatio: 1,
    padding: 3,
  },
  diaBotao: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaHojeBorda: {
    borderWidth: 2,
    borderColor: CORES.primaria,
  },
  diaNumero: {
    fontSize: 14,
    fontWeight: '600',
  },
  diaHojeNumero: {
    fontWeight: '800',
  },
  pontoHoje: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: CORES.primaria,
    marginTop: 2,
  },
  legendaCard: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 14,
  },
  legendaTitulo: {
    fontSize: 14,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 10,
  },
  legendaLista: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendaAmostra: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  legendaHojeAmostra: {
    backgroundColor: CORES.superficie,
    borderWidth: 2,
    borderColor: CORES.primaria,
  },
  legendaTexto: {
    fontSize: 12,
    color: CORES.texto,
  },
  infoInstalacao: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 12,
    lineHeight: 17,
  },
});