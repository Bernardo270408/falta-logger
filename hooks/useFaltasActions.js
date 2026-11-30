import { removerFaltaDia, salvarFaltaDia } from '../util/http';

export function useFaltasActions({ setFaltas }) {
  async function salvarFaltasDoDia(data, registros, motivo = '') {
    if (!registros || registros.length === 0) {
      await removerFaltaDia(data);
      setFaltas((prev) => {
        const novo = { ...prev };
        delete novo[data];
        return novo;
      });
      return;
    }

    const payload = {
      motivo: (motivo || '').trim(),
      registros,
    };
    await salvarFaltaDia(data, payload);
    setFaltas((prev) => ({ ...prev, [data]: payload }));
  }

  return {
    salvarFaltasDoDia,
  };
}