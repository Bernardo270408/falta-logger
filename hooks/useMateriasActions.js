import { filtrarFaltasSemMateria, SEMANA_VAZIA } from '../util/faltasCalculos';
import {
  atualizarDiaSemana,
  atualizarMateria,
  criarMateria,
  removerFaltasDaMateria,
  removerMateria,
} from '../util/http';

export function useMateriasActions({
  semana,
  faltas,
  setMaterias,
  setSemana,
  setFaltas,
  setIsLoading,
  setError,
}) {
  async function adicionarMateria(dadosMateria) {
    setIsLoading(true);
    setError(null);
    try {
      const id = await criarMateria(dadosMateria);
      setMaterias((prev) => ({ ...prev, [id]: dadosMateria }));
      return id;
    } catch (e) {
      setError(e.message || 'Erro ao criar matéria.');
      throw e;
    } finally {
      setIsLoading(false);
    }
  }

  async function editarMateria(id, dadosMateria) {
    setIsLoading(true);
    setError(null);
    try {
      await atualizarMateria(id, dadosMateria);
      setMaterias((prev) => ({ ...prev, [id]: dadosMateria }));
    } catch (e) {
      setError(e.message || 'Erro ao editar matéria.');
      throw e;
    } finally {
      setIsLoading(false);
    }
  }

  async function excluirMateria(materiaId) {
    setIsLoading(true);
    setError(null);
    try {
      await removerMateria(materiaId);

      const novosSemana = { ...semana };
      const diasAtualizados = [];

      for (const dia of Object.keys(SEMANA_VAZIA)) {
        const slotsOriginais = semana[dia] || [];
        const slotsFiltrados = slotsOriginais.filter((id) => id !== materiaId);
        if (slotsFiltrados.length !== slotsOriginais.length) {
          novosSemana[dia] = slotsFiltrados;
          diasAtualizados.push(atualizarDiaSemana(dia, slotsFiltrados));
        }
      }

      await Promise.all([
        ...diasAtualizados,
        removerFaltasDaMateria(materiaId, faltas),
      ]);

      setMaterias((prev) => {
        const novo = { ...prev };
        delete novo[materiaId];
        return novo;
      });
      setSemana(novosSemana);
      setFaltas((prev) => filtrarFaltasSemMateria(prev, materiaId));
    } catch (e) {
      setError(e.message || 'Erro ao excluir matéria.');
      throw e;
    } finally {
      setIsLoading(false);
    }
  }

  return {
    adicionarMateria,
    editarMateria,
    excluirMateria,
  };
}