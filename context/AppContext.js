import { createContext, useContext, useEffect, useState } from 'react';
import { useFaltasActions } from '../hooks/useFaltasActions';
import { useMateriasActions } from '../hooks/useMateriasActions';
import { useSemanaActions } from '../hooks/useSemanaActions';
import { obterDataLocalHoje } from '../util/date';
import { normalizarSemana, SEMANA_VAZIA } from '../util/faltasCalculos';
import { buscarDadosIniciais, salvarDataInstalacao } from '../util/http';

export {
  contarFaltasRegistradas,
  corConsumo,
  percentualConsumo,
  statusDiaCalendario,
  totalFaltasMateria,
} from '../util/faltasCalculos';

const AppContext = createContext({
  config: { dataInstalacao: null },
  materias: {},
  semana: SEMANA_VAZIA,
  faltas: {},
  isLoading: true,
  error: null,
  carregarDados: async () => {},
  adicionarMateria: async () => {},
  editarMateria: async () => {},
  excluirMateria: async () => {},
  adicionarSlot: async () => {},
  removerSlot: async () => {},
  reordenarSlots: async () => {},
  salvarFaltasDoDia: async () => {},
});

export function AppProvider({ children }) {
  const [config, setConfig] = useState({ dataInstalacao: null });
  const [materias, setMaterias] = useState({});
  const [semana, setSemana] = useState(SEMANA_VAZIA);
  const [faltas, setFaltas] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  async function carregarDados() {
    setIsLoading(true);
    setError(null);
    try {
      const dados = await buscarDadosIniciais();

      let configAtual = dados.config || {};
      if (!configAtual.dataInstalacao) {
        const hoje = obterDataLocalHoje();
        await salvarDataInstalacao(hoje);
        configAtual = { ...configAtual, dataInstalacao: hoje };
      }

      setConfig(configAtual);
      setMaterias(dados.materias || {});
      setSemana(normalizarSemana(dados.semana));
      setFaltas(dados.faltas || {});
    } catch (e) {
      setError(e.message || 'Não foi possível carregar os dados do Firebase.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const materiasActions = useMateriasActions({
    semana,
    faltas,
    setMaterias,
    setSemana,
    setFaltas,
    setIsLoading,
    setError,
  });

  const semanaActions = useSemanaActions({ semana, setSemana });
  const faltasActions = useFaltasActions({ setFaltas });

  const valor = {
    config,
    materias,
    semana,
    faltas,
    isLoading,
    error,
    carregarDados,
    ...materiasActions,
    ...semanaActions,
    ...faltasActions,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}