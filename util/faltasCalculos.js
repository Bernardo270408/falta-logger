import { obterChaveDiaSemana } from './date';
import { CORES } from './theme';

export const SEMANA_VAZIA = {
  dom: [],
  seg: [],
  ter: [],
  qua: [],
  qui: [],
  sex: [],
  sab: [],
};

export function normalizarSemana(dadosSemana) {
  const resultado = { ...SEMANA_VAZIA };
  if (!dadosSemana) return resultado;
  for (const dia of Object.keys(SEMANA_VAZIA)) {
    resultado[dia] = Array.isArray(dadosSemana[dia]) ? dadosSemana[dia] : [];
  }
  return resultado;
}

export function contarFaltasRegistradas(materiaId, faltas) {
  let total = 0;
  for (const registroDia of Object.values(faltas || {})) {
    if (!registroDia?.registros) continue;
    total += registroDia.registros.filter((r) => r.materiaId === materiaId).length;
  }
  return total;
}

export function totalFaltasMateria(materia, materiaId, faltas) {
  const preRegistro = Number(materia.faltasPreRegistro) || 0;
  const registradas = contarFaltasRegistradas(materiaId, faltas);
  return preRegistro + registradas;
}

export function percentualConsumo(materia, materiaId, faltas) {
  const total = totalFaltasMateria(materia, materiaId, faltas);
  const limite = Number(materia.limiteFaltas) || 1;
  return total / limite;
}

export function corConsumo(materia, materiaId, faltas) {
  const pct = percentualConsumo(materia, materiaId, faltas);
  if (pct >= 0.75) return CORES.critico;
  if (pct >= 0.5) return CORES.alertaTexto;
  return CORES.normal;
}

export function statusDiaCalendario(dataISO, config, semana, faltas) {
  if (config?.dataInstalacao && dataISO < config.dataInstalacao) {
    return 'bloqueado';
  }

  const chaveDia = obterChaveDiaSemana(dataISO);
  const slotsDia = (chaveDia && semana?.[chaveDia]) || [];
  const totalSlots = slotsDia.length;

  if (totalSlots === 0) {
    return 'sem_aula';
  }

  const registros = faltas?.[dataISO]?.registros || [];
  const qtdFaltas = registros.length;

  if (qtdFaltas === 0) return 'neutro';
  if (qtdFaltas >= totalSlots) return 'critico';
  return 'alerta';
}

export function filtrarFaltasSemMateria(faltasAtuais, materiaId) {
  const novasFaltas = {};
  for (const [data, registroDia] of Object.entries(faltasAtuais || {})) {
    if (!registroDia?.registros) continue;
    const registrosFiltrados = registroDia.registros.filter(
      (r) => r.materiaId !== materiaId
    );
    if (registrosFiltrados.length > 0) {
      novasFaltas[data] = { ...registroDia, registros: registrosFiltrados };
    }
  }
  return novasFaltas;
}