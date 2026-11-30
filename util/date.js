export const CHAVES_DIAS_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

export const NOMES_DIAS_SEMANA = [
  'Dom',
  'Seg',
  'Ter',
  'Qua',
  'Qui',
  'Sex',
  'Sáb',
];

export const NOMES_MESES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

// Formata ano, mês (0-11) e dia (1-31) para YYYY-MM-DD.
export function formatarDataISO(ano, mesIndex, dia) {
  const m = String(mesIndex + 1).padStart(2, '0');
  const d = String(dia).padStart(2, '0');
  return `${ano}-${m}-${d}`;
}

// Retorna a data local atual no formato YYYY-MM-DD.
// Não usa toISOString() para evitar virada antecipada de dia pelo fuso UTC.
export function obterDataLocalHoje() {
  const agora = new Date();
  return formatarDataISO(agora.getFullYear(), agora.getMonth(), agora.getDate());
}

// Converte uma string YYYY-MM-DD em objeto Date local (meio-dia para evitar desvios de DST).
export function parseDataLocal(dataISO) {
  if (!dataISO || typeof dataISO !== 'string') return null;
  const partes = dataISO.split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
  const [ano, mes, dia] = partes;
  return new Date(ano, mes - 1, dia, 12, 0, 0);
}

// Retorna a chave do dia da semana ('dom' a 'sab') para uma data YYYY-MM-DD.
export function obterChaveDiaSemana(dataISO) {
  const data = parseDataLocal(dataISO);
  if (!data) return null;
  return CHAVES_DIAS_SEMANA[data.getDay()];
}

// Retorna o rótulo legível do dia da semana ('Dom' a 'Sáb') para uma data YYYY-MM-DD.
export function obterNomeDiaSemana(dataISO) {
  const data = parseDataLocal(dataISO);
  if (!data) return '';
  return NOMES_DIAS_SEMANA[data.getDay()];
}

// Formata YYYY-MM-DD para DD/MM/YYYY.
export function formatarDataBR(dataISO) {
  if (!dataISO || typeof dataISO !== 'string') return '';
  const [ano, mes, dia] = dataISO.split('-');
  if (!ano || !mes || !dia) return dataISO;
  return `${dia}/${mes}/${ano}`;
}

// Retorna a quantidade de dias de um mês (mesIndex de 0 a 11).
export function obterDiasNoMes(ano, mesIndex) {
  return new Date(ano, mesIndex + 1, 0).getDate();
}

// Retorna o índice do dia da semana (0 = Dom .. 6 = Sáb) do dia 1º do mês.
export function obterPrimeiroDiaSemanaMes(ano, mesIndex) {
  return new Date(ano, mesIndex, 1, 12, 0, 0).getDay();
}

