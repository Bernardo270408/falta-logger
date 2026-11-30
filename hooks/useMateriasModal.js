import { useState } from 'react';
import { useApp } from '../context/AppContext';

export function useMateriasModal() {
  const { materias, faltas } = useApp();
  const [modalVisivel, setModalVisivel] = useState(false);
  const [materiaEmEdicao, setMateriaEmEdicao] = useState(null);

  const listaMaterias = Object.entries(materias || {}).map(([id, m]) => ({
    id,
    ...m,
  }));

  function abrirCriacao() {
    setMateriaEmEdicao(null);
    setModalVisivel(true);
  }

  function abrirEdicao(materia) {
    setMateriaEmEdicao(materia);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setMateriaEmEdicao(null);
  }

  return {
    faltas,
    listaMaterias,
    modalVisivel,
    materiaEmEdicao,
    abrirCriacao,
    abrirEdicao,
    fecharModal,
  };
}