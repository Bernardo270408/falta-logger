import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  formatarDataBR,
  obterChaveDiaSemana,
  obterDataLocalHoje,
  obterNomeDiaSemana,
} from '../util/date';
import {
  calcularResumoFrequenciaEAreas,
  montarSlotsHoje,
} from '../util/homeResumo';

export function useHomeResumo() {
  const { materias, semana, faltas } = useApp();
  const [modalVisivel, setModalVisivel] = useState(false);

  const hoje = obterDataLocalHoje();
  const chaveDiaHoje = obterChaveDiaSemana(hoje);
  const nomeDiaHoje = obterNomeDiaSemana(hoje);
  const dataFormatada = formatarDataBR(hoje);

  const slotsBrutosHoje = (chaveDiaHoje && semana?.[chaveDiaHoje]) || [];
  const registrosHoje = Array.isArray(faltas?.[hoje]?.registros)
    ? faltas[hoje].registros
    : [];
  const slotsComFalta = new Set(registrosHoje.map((r) => r.slotIndex));

  const slotsHoje = montarSlotsHoje(
    slotsBrutosHoje,
    materias,
    faltas,
    slotsComFalta
  );

  const resumo = calcularResumoFrequenciaEAreas(materias, faltas);

  return {
    hoje,
    nomeDiaHoje,
    dataFormatada,
    slotsHoje,
    temFaltaHoje: registrosHoje.length > 0,
    resumo,
    modalVisivel,
    abrirModalFaltas: () => setModalVisivel(true),
    fecharModalFaltas: () => setModalVisivel(false),
  };
}