import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  formatarDataBR,
  obterChaveDiaSemana,
  obterNomeDiaSemana,
} from '../util/date';

export function useFaltasDiaForm({ visivel, data, onFechar }) {
  const { materias, semana, faltas, salvarFaltasDoDia } = useApp();

  const [selecionados, setSelecionados] = useState([]);
  const [motivo, setMotivo] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const chaveDia = data ? obterChaveDiaSemana(data) : null;
  const slots = (chaveDia && semana?.[chaveDia]) || [];
  const registroExistente = data ? faltas?.[data] : null;
  const modoEdicao = Boolean(registroExistente);

  useEffect(() => {
    if (!visivel || !data) return;

    const chave = obterChaveDiaSemana(data);
    const slotsDia = (chave && semana?.[chave]) || [];
    const existente = faltas?.[data];

    if (existente && Array.isArray(existente.registros)) {
      const indicesSalvos = existente.registros
        .map((r) => r.slotIndex)
        .filter((idx) => idx >= 0 && idx < slotsDia.length);
      setSelecionados(indicesSalvos);
      setMotivo(existente.motivo || '');
    } else {
      setSelecionados(slotsDia.map((_, idx) => idx));
      setMotivo('');
    }

    setErro('');
  }, [visivel, data, semana, faltas]);

  function alternarSlot(slotIndex) {
    setSelecionados((prev) =>
      prev.includes(slotIndex)
        ? prev.filter((i) => i !== slotIndex)
        : [...prev, slotIndex].sort((a, b) => a - b)
    );
    if (erro) setErro('');
  }

  function atualizarMotivo(valor) {
    setMotivo(valor);
    if (erro) setErro('');
  }

  async function confirmar() {
    if (!data || salvando) return;

    setSalvando(true);
    setErro('');

    try {
      const registros = selecionados
        .filter((idx) => idx >= 0 && idx < slots.length)
        .map((slotIndex) => ({
          slotIndex,
          materiaId: slots[slotIndex],
        }));

      await salvarFaltasDoDia(data, registros, motivo);
      onFechar();
    } catch (e) {
      setErro(
        e.message || 'Não foi possível salvar as faltas. Tente novamente.'
      );
    } finally {
      setSalvando(false);
    }
  }

  return {
    materias,
    slots,
    selecionados,
    motivo,
    salvando,
    erro,
    modoEdicao,
    nomeDia: data ? obterNomeDiaSemana(data) : '',
    dataFormatada: data ? formatarDataBR(data) : '',
    qtdMarcadas: selecionados.length,
    totalSlots: slots.length,
    alternarSlot,
    atualizarMotivo,
    confirmar,
  };
}