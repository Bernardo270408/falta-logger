import {
  corConsumo,
  percentualConsumo,
  totalFaltasMateria,
} from './faltasCalculos';
import { CORES } from './theme';

export function corPorRazao(razao) {
  if (razao >= 0.75) return CORES.critico;
  if (razao >= 0.5) return CORES.alertaTexto;
  return CORES.normal;
}

export function calcularResumoFrequenciaEAreas(materias, faltas) {
  const entradas = Object.entries(materias || {});
  let totalFaltasGeral = 0;
  let limiteTotalGeral = 0;
  const mapaAreas = {};

  for (const [id, materia] of entradas) {
    const faltasMat = totalFaltasMateria(materia, id, faltas);
    const limiteMat = Number(materia.limiteFaltas) || 0;

    totalFaltasGeral += faltasMat;
    limiteTotalGeral += limiteMat;

    const nomeArea = (materia.area || 'Sem área').trim();
    if (!mapaAreas[nomeArea]) {
      mapaAreas[nomeArea] = { totalFaltas: 0, limiteTotal: 0 };
    }
    mapaAreas[nomeArea].totalFaltas += faltasMat;
    mapaAreas[nomeArea].limiteTotal += limiteMat;
  }

  const consumoGeral =
    limiteTotalGeral > 0 ? totalFaltasGeral / limiteTotalGeral : 0;
  const frequenciaGeralPct = Math.max(
    0,
    Math.min(100, Math.round((1 - consumoGeral) * 100))
  );

  const listaAreas = Object.entries(mapaAreas)
    .map(([area, dados]) => {
      const razao =
        dados.limiteTotal > 0 ? dados.totalFaltas / dados.limiteTotal : 0;
      return {
        area,
        totalFaltas: dados.totalFaltas,
        limiteTotal: dados.limiteTotal,
        razao,
        percentual: Math.round(razao * 100),
        cor: corPorRazao(razao),
      };
    })
    .sort((a, b) => b.razao - a.razao);

  return {
    temMaterias: entradas.length > 0,
    totalFaltasGeral,
    limiteTotalGeral,
    frequenciaGeralPct,
    corFrequencia: corPorRazao(consumoGeral),
    listaAreas,
  };
}

export function montarSlotsHoje(slotsHoje, materias, faltas, slotsComFalta) {
  return slotsHoje.map((materiaId, slotIndex) => {
    const materia = materias?.[materiaId];
    const faltaRegistrada = slotsComFalta.has(slotIndex);

    if (!materia) {
      return {
        chave: `${materiaId}-${slotIndex}`,
        removida: true,
        nome: 'Matéria removida',
        faltaRegistrada,
      };
    }

    return {
      chave: `${materiaId}-${slotIndex}`,
      removida: false,
      nome: materia.nome,
      cor: corConsumo(materia, materiaId, faltas),
      pct: Math.round(percentualConsumo(materia, materiaId, faltas) * 100),
      faltaRegistrada,
    };
  });
}