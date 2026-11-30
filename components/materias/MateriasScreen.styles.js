import { StyleSheet } from 'react-native';
import { CORES } from '../../util/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  lista: {
    padding: 16,
    paddingBottom: 88,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: CORES.superficie,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: CORES.borda,
    marginBottom: 10,
    overflow: 'hidden',
    alignItems: 'center',
  },
  indicador: {
    width: 5,
    alignSelf: 'stretch',
  },
  cardConteudo: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  cardNome: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 2,
  },
  cardArea: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 2,
  },
  cardProfessor: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 4,
  },
  cardRodape: {
    flexDirection: 'row',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  botaoEditar: {
    padding: 14,
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  vazioTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.texto,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  vazioDescricao: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginBottom: 24,
  },
  botaoPrimario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CORES.primaria,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  botaoPrimarioTexto: {
    color: CORES.textoInverso,
    fontWeight: '600',
    fontSize: 15,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: CORES.primaria,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});