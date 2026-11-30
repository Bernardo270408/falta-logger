export const CORES = {
  // Cores semânticas de status (Calendário, Matérias e Home)
  normal: '#2E7D32', // Verde
  alerta: '#F7DE8A', // Amarelo pastel
  alertaTexto: '#785600', // Âmbar escuro para textos e indicadores
  critico: '#D0021B', // Vermelho
  bloqueado: '#4A4A4A', // Cinza escuro
  neutro: '#E5E7EB', // Cinza claro

  // Cores base da interface
  primaria: '#4778B8', // Azul médio para manter contraste
  fundo: '#F1F6FC', // Azul muito claro
  superficie: '#FFFFFF', // Branco
  borda: '#D1E0F2', // Azul acinzentado
  texto: '#23344A', // Azul escuro
  textoSecundario: '#62748A', // Azul acinzentado
  textoInverso: '#FFFFFF', // Branco
  erroFundo: '#FFE5E5', // Rosa claro para erros
  frequencia: '#5D92D3', // Azul para a frequência
  faltas: '#D5E4F6', // Azul claro para as faltas
  azulAcao: '#386FAF', // Azul de destaque para ações
  sucessoFundo: '#E8F5E9',
  alertaFundo: '#FFF5D6',
};

export const ESPACAMENTO = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const RAIOS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const TIPOGRAFIA = {
  legenda: { fontSize: 12, lineHeight: 16 },
  auxiliar: { fontSize: 14, lineHeight: 20 },
  corpo: { fontSize: 16, lineHeight: 24 },
  subtitulo: { fontSize: 18, lineHeight: 24 },
  titulo: { fontSize: 22, lineHeight: 28 },
  destaque: { fontSize: 28, lineHeight: 34 },
};

export const SOMBRAS = {
  card: {
    shadowColor: '#182B45',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  flutuante: {
    shadowColor: '#182B45',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 5,
  },
};