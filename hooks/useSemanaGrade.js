import { useCallback, useState } from 'react';
import { useApp } from '../context/AppContext';

export function useSemanaGrade() {
  const {
    semana,
    materias,
    faltas,
    adicionarSlot,
    removerSlot,
    reordenarSlots,
    isLoading,
  } = useApp();

  const [diaAlvo, setDiaAlvo] = useState(null);
  const [modalEscolha, setModalEscolha] = useState(false);
  const [modalSeletor, setModalSeletor] = useState(false);
  const [modalNovaMateria, setModalNovaMateria] = useState(false);
  const [salvandoDia, setSalvandoDia] = useState(null);
  const [erro, setErro] = useState('');

  function abrirEscolha(dia) {
    setDiaAlvo(dia);
    setModalEscolha(true);
  }

  function fecharModais() {
    setModalEscolha(false);
    setModalSeletor(false);
    setModalNovaMateria(false);
    setDiaAlvo(null);
  }

  function fecharNovaMateria() {
    setModalNovaMateria(false);
    setDiaAlvo(null);
  }

  function escolherExistente() {
    setModalEscolha(false);
    setModalSeletor(true);
  }

  function escolherCriarNova() {
    setModalEscolha(false);
    setModalNovaMateria(true);
  }

  function irCriarDoSeletor() {
    setModalSeletor(false);
    setModalNovaMateria(true);
  }

  async function adicionarMateriaNoDia(dia, materiaId) {
    if (!dia || !materiaId) return;
    setSalvandoDia(dia);
    setErro('');
    try {
      await adicionarSlot(dia, materiaId);
    } catch (e) {
      setErro(e.message || 'Não foi possível adicionar a aula.');
    } finally {
      setSalvandoDia(null);
      setDiaAlvo(null);
    }
  }

  async function selecionarMateriaExistente(materiaId) {
    const dia = diaAlvo;
    setModalSeletor(false);
    await adicionarMateriaNoDia(dia, materiaId);
  }

  async function salvarNovaMateriaNoSlot(novoId) {
    await adicionarMateriaNoDia(diaAlvo, novoId);
  }

  const handleReordenar = useCallback(
    async (dia, deIndex, paraIndex) => {
      const slotsDia = semana?.[dia] || [];
      if (paraIndex < 0 || paraIndex >= slotsDia.length) return;
      setSalvandoDia(dia);
      setErro('');
      try {
        await reordenarSlots(dia, deIndex, paraIndex);
      } catch (e) {
        setErro(e.message || 'Não foi possível reordenar as aulas.');
      } finally {
        setSalvandoDia(null);
      }
    },
    [semana, reordenarSlots]
  );

  const handleRemoverSlot = useCallback(
    async (dia, index) => {
      setSalvandoDia(dia);
      setErro('');
      try {
        await removerSlot(dia, index);
      } catch (e) {
        setErro(e.message || 'Não foi possível remover a aula.');
      } finally {
        setSalvandoDia(null);
      }
    },
    [removerSlot]
  );

  return {
    semana,
    materias,
    faltas,
    isLoading,
    salvandoDia,
    erro,
    limparErro: () => setErro(''),
    modalEscolha,
    modalSeletor,
    modalNovaMateria,
    abrirEscolha,
    fecharModais,
    fecharNovaMateria,
    escolherExistente,
    escolherCriarNova,
    irCriarDoSeletor,
    selecionarMateriaExistente,
    salvarNovaMateriaNoSlot,
    handleReordenar,
    handleRemoverSlot,
  };
}