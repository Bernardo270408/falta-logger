// Retorna a data local atual no formato YYYY-MM-DD.
// Não usa toISOString() para evitar virada antecipada de dia pelo fuso UTC.
export function obterDataLocalHoje() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');

  return `${ano}-${mes}-${dia}`;
}

