import { atualizarDiaSemana } from '../util/http';

export function useSemanaActions({ semana, setSemana }) {
  async function adicionarSlot(dia, materiaId) {
    const slotsAtuais = semana[dia] || [];
    const novosSlots = [...slotsAtuais, materiaId];
    await atualizarDiaSemana(dia, novosSlots);
    setSemana((prev) => ({ ...prev, [dia]: novosSlots }));
  }

  async function removerSlot(dia, index) {
    const slotsAtuais = semana[dia] || [];
    const novosSlots = slotsAtuais.filter((_, i) => i !== index);
    await atualizarDiaSemana(dia, novosSlots);
    setSemana((prev) => ({ ...prev, [dia]: novosSlots }));
  }

  async function reordenarSlots(dia, deIndex, paraIndex) {
    const slotsAtuais = [...(semana[dia] || [])];
    if (
      paraIndex < 0 ||
      paraIndex >= slotsAtuais.length ||
      deIndex < 0 ||
      deIndex >= slotsAtuais.length
    ) {
      return;
    }
    const [item] = slotsAtuais.splice(deIndex, 1);
    slotsAtuais.splice(paraIndex, 0, item);
    await atualizarDiaSemana(dia, slotsAtuais);
    setSemana((prev) => ({ ...prev, [dia]: slotsAtuais }));
  }

  return {
    adicionarSlot,
    removerSlot,
    reordenarSlots,
  };
}