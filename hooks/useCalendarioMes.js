import { useMemo, useState } from 'react';
import { montarSemanasDoMes } from '../util/calendarioGrade';
import { obterDataLocalHoje } from '../util/date';

export function useCalendarioMes() {
  const hojeISO = obterDataLocalHoje();
  const [anoAtual, mesAtualIndex] = hojeISO.split('-').map((v, i) =>
    i === 1 ? Number(v) - 1 : Number(v)
  );

  const [mesVisivel, setMesVisivel] = useState({
    ano: anoAtual,
    mes: mesAtualIndex,
  });

  const semanas = useMemo(
    () => montarSemanasDoMes(mesVisivel.ano, mesVisivel.mes),
    [mesVisivel.ano, mesVisivel.mes]
  );

  function irParaMesAnterior() {
    setMesVisivel((prev) =>
      prev.mes === 0
        ? { ano: prev.ano - 1, mes: 11 }
        : { ano: prev.ano, mes: prev.mes - 1 }
    );
  }

  function irParaProximoMes() {
    setMesVisivel((prev) =>
      prev.mes === 11
        ? { ano: prev.ano + 1, mes: 0 }
        : { ano: prev.ano, mes: prev.mes + 1 }
    );
  }

  function irParaHoje() {
    setMesVisivel({ ano: anoAtual, mes: mesAtualIndex });
  }

  const estaNoMesAtual =
    mesVisivel.ano === anoAtual && mesVisivel.mes === mesAtualIndex;

  return {
    hojeISO,
    mesVisivel,
    semanas,
    estaNoMesAtual,
    irParaMesAnterior,
    irParaProximoMes,
    irParaHoje,
  };
}