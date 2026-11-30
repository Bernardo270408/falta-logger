import { createContext, useContext, useEffect, useState } from 'react';
import {
  atualizarFalta,
  buscarFaltas,
  criarFalta,
  removerFalta,
} from '../util/http';
import { CONFIG_INICIAL } from '../data/areas';

const FaltasContext = createContext({
  faltas: [],
  limiteAnualAulas: CONFIG_INICIAL.limiteAnualAulas,
  faltasPreRegistro: CONFIG_INICIAL.faltasPreRegistro,
  carregando: false,
  erro: null,
  carregarFaltas: async () => {},
  adicionarFalta: async () => {},
  editarFalta: async () => {},
  excluirFalta: async () => {},
  limparErro: () => {},
});

export function FaltasProvider({ children }) {
  const [faltas, setFaltas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarFaltas() {
    setCarregando(true);
    setErro(null);
    try {
      const lista = await buscarFaltas();
      setFaltas(lista);
    } catch (e) {
      setErro(e.message || 'Não foi possível carregar as faltas.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarFaltas();
  }, []);

  async function adicionarFalta(novaFalta) {
    const faltaSalva = await criarFalta(novaFalta);
    setFaltas((atual) => [faltaSalva, ...atual]);
  }

  async function editarFalta(id, dadosAtualizados) {
    await atualizarFalta(id, dadosAtualizados);
    setFaltas((atual) =>
      atual.map((item) => (item.id === id ? { id, ...dadosAtualizados } : item))
    );
  }

  async function excluirFalta(id) {
    await removerFalta(id);
    setFaltas((atual) => atual.filter((item) => item.id !== id));
  }

  function limparErro() {
    setErro(null);
  }

  const valor = {
    faltas,
    limiteAnualAulas: CONFIG_INICIAL.limiteAnualAulas,
    faltasPreRegistro: CONFIG_INICIAL.faltasPreRegistro,
    carregando,
    erro,
    carregarFaltas,
    adicionarFalta,
    editarFalta,
    excluirFalta,
    limparErro,
  };

  return (
    <FaltasContext.Provider value={valor}>{children}</FaltasContext.Provider>
  );
}

export function useFaltas() {
  return useContext(FaltasContext);
}

