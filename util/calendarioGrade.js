import {
  formatarDataISO,
  obterDiasNoMes,
  obterPrimeiroDiaSemanaMes,
} from './date';
import { CORES } from './theme';

export const ESTILOS_STATUS_CALENDARIO = {
  bloqueado: {
    fundo: CORES.bloqueado,
    texto: CORES.textoInverso,
    opacidade: 0.85,
  },
  sem_aula: {
    fundo: CORES.fundo,
    texto: CORES.textoSecundario,
    opacidade: 0.7,
  },
  neutro: {
    fundo: CORES.neutro,
    texto: CORES.texto,
    opacidade: 1,
  },
  alerta: {
    fundo: CORES.alerta,
    texto: CORES.textoInverso,
    opacidade: 1,
  },
  critico: {
    fundo: CORES.critico,
    texto: CORES.textoInverso,
    opacidade: 1,
  },
};

export function montarSemanasDoMes(ano, mesIndex) {
  const primeiroDiaSemana = obterPrimeiroDiaSemanaMes(ano, mesIndex);
  const totalDias = obterDiasNoMes(ano, mesIndex);

  const celulas = [];
  for (let i = 0; i < primeiroDiaSemana; i += 1) {
    celulas.push(null);
  }
  for (let dia = 1; dia <= totalDias; dia += 1) {
    celulas.push({
      dia,
      dataISO: formatarDataISO(ano, mesIndex, dia),
    });
  }
  while (celulas.length % 7 !== 0) {
    celulas.push(null);
  }

  const semanas = [];
  for (let i = 0; i < celulas.length; i += 7) {
    semanas.push(celulas.slice(i, i + 7));
  }
  return semanas;
}