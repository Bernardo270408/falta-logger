import { StyleSheet } from 'react-native';
import {
  CORES,
  ESPACAMENTO,
  RAIOS,
  SOMBRAS,
  TIPOGRAFIA,
} from '../util/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  lista: {
    padding: ESPACAMENTO.md,
    paddingBottom: 96,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: CORES.superficie,
    borderRadius: RAIOS.lg,
    borderWidth: 1,
    borderColor: CORES.borda,
    marginBottom: ESPACAMENTO.sm,
    overflow: 'hidden',
    alignItems: 'center',
    ...SOMBRAS.card,
  },
  indicador: {
    width: 5,
    alignSelf: 'stretch',
  },
  cardConteudo: {
    flex: 1,
    paddingVertical: ESPACAMENTO.md,
    paddingHorizontal: ESPACAMENTO.sm,
  },
  cardNome: {
    ...TIPOGRAFIA.corpo,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: ESPACAMENTO.xxs,
  },
  cardArea: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
    marginBottom: ESPACAMENTO.xxs,
  },
  cardProfessor: {
    ...TIPOGRAFIA.legenda,
    color: CORES.textoSecundario,
    marginBottom: ESPACAMENTO.xxs,
  },
  cardRodape: {
    flexDirection: 'row',
    marginTop: ESPACAMENTO.xxs,
  },
  badge: {
    paddingHorizontal: ESPACAMENTO.xs,
    paddingVertical: ESPACAMENTO.xxs,
    borderRadius: RAIOS.pill,
  },
  badgeTexto: {
    ...TIPOGRAFIA.legenda,
    fontWeight: '600',
  },
  botaoEditar: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoEditarPressed: {
    opacity: 0.65,
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: ESPACAMENTO.xl,
  },
  vazioTitulo: {
    ...TIPOGRAFIA.subtitulo,
    fontWeight: '700',
    color: CORES.texto,
    marginTop: ESPACAMENTO.md,
    marginBottom: ESPACAMENTO.xs,
    textAlign: 'center',
  },
  vazioDescricao: {
    ...TIPOGRAFIA.auxiliar,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginBottom: ESPACAMENTO.lg,
  },
  botaoPrimario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACAMENTO.xs,
    backgroundColor: CORES.primaria,
    minHeight: 48,
    paddingHorizontal: ESPACAMENTO.lg,
    paddingVertical: ESPACAMENTO.sm,
    borderRadius: RAIOS.md,
  },
  botaoPrimarioTexto: {
    color: CORES.textoInverso,
    fontWeight: '600',
    ...TIPOGRAFIA.auxiliar,
  },
  fab: {
    position: 'absolute',
    bottom: ESPACAMENTO.md,
    right: ESPACAMENTO.md,
    width: 56,
    height: 56,
    borderRadius: RAIOS.pill,
    backgroundColor: CORES.primaria,
    justifyContent: 'center',
    alignItems: 'center',
    ...SOMBRAS.flutuante,
  },
  fabPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.96 }],
  },
});