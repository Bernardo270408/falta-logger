export const COLUNAS_SEMANA = [
  { chave: 'dom', rotulo: 'Dom' },
  { chave: 'seg', rotulo: 'Seg' },
  { chave: 'ter', rotulo: 'Ter' },
  { chave: 'qua', rotulo: 'Qua' },
  { chave: 'qui', rotulo: 'Qui' },
  { chave: 'sex', rotulo: 'Sex' },
  { chave: 'sab', rotulo: 'Sáb' },
];

export const LARGURA_COLUNA = 150;

export function formatarPercentualConsumo(pct) {
  return `${Math.round((Number(pct) || 0) * 100)}%`;
}