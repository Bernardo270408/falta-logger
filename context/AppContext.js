import { createContext, useContext, useEffect, useState } from 'react';
import { obterDataLocalHoje } from '../util/date';
import { buscarDadosIniciais, salvarDataInstalacao } from '../util/http';

const SEMANA_VAZIA = {
  dom: [],
  seg: [],
  ter: [],
  qua: [],
  qui: [],
  sex: [],
  sab: [],
};

const AppContext = createContext({
  config: { dataInstalacao: null },
  materias: {},
  semana: SEMANA_VAZIA,
  faltas: {},
  isLoading: true,
  error: null,
  carregarDados: async () => {},
});

function normalizarSemana(dadosSemana) {
  const resultado = { ...SEMANA_VAZIA };
  if (!dadosSemana) {
    return resultado;
  }

  for (const dia of Object.keys(SEMANA_VAZIA)) {
    resultado[dia] = Array.isArray(dadosSemana[dia]) ? dadosSemana[dia] : [];
  }
  return resultado;
}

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

  const valor = {
    config,
    materias,
    semana,
    faltas,
    isLoading,
    error,
    carregarDados,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

