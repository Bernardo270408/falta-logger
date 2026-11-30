import { createContext, useContext, useEffect, useState } from 'react';
import { obterChaveDiaSemana, obterDataLocalHoje } from '../util/date';
import {
  atualizarDiaSemana,
  atualizarMateria,
  buscarDadosIniciais,
  criarMateria,
  removerFaltaDia,
  removerFaltasDaMateria,
  removerMateria,
  salvarDataInstalacao,
  salvarFaltaDia,
} from '../util/http';
import { CORES } from '../util/theme';

// ─── Constantes ───────────────────────────────────────────────────────────────

const SEMANA_VAZIA = {
  dom: [],
  seg: [],
  ter: [],
  qua: [],
  qui: [],
  sex: [],
  sab: [],
};

// ─── Helpers de cálculo (exportados para uso nas telas) ───────────────────────

/**
 * Conta quantas vezes a matéria apareceu nas entradas de faltas.
 * @param {string} materiaId
 * @param {Object} faltas - estado global de faltas { [data]: { registros: [...] } }
 * @returns {number}
 */
export function contarFaltasRegistradas(materiaId, faltas) {
  let total = 0;
  for (const registroDia of Object.values(faltas || {})) {
    if (!registroDia?.registros) continue;
    total += registroDia.registros.filter((r) => r.materiaId === materiaId).length;
  }
  return total;
}

/**
 * Retorna o total de faltas de uma matéria (pré-registro + registradas).
 */
export function totalFaltasMateria(materia, materiaId, faltas) {
  const preRegistro = Number(materia.faltasPreRegistro) || 0;
  const registradas = contarFaltasRegistradas(materiaId, faltas);
  return preRegistro + registradas;
}

/**
 * Calcula o percentual de consumo em relação ao limite de faltas (0–1+).
 */
export function percentualConsumo(materia, materiaId, faltas) {
  const total = totalFaltasMateria(materia, materiaId, faltas);
  const limite = Number(materia.limiteFaltas) || 1;
  return total / limite;
}

/**
 * Retorna a cor semântica de acordo com o percentual de consumo.
 * <50% → normal | 50%-<75% → alerta | ≥75% → crítico
 */
export function corConsumo(materia, materiaId, faltas) {
  const pct = percentualConsumo(materia, materiaId, faltas);
  if (pct >= 0.75) return CORES.critico;
  if (pct >= 0.5) return CORES.alerta;
  return CORES.normal;
}

/**
 * Calcula o status de um dia no calendário:
 * - 'bloqueado': anterior a config.dataInstalacao
 * - 'sem_aula': >= dataInstalacao, mas sem slots cadastrados na semana
 * - 'neutro': >= dataInstalacao, com aulas e 0 faltas registradas
 * - 'alerta': >= dataInstalacao, com aulas e faltas < total de slots
 * - 'critico': >= dataInstalacao, com aulas e faltas >= total de slots
 */
export function statusDiaCalendario(dataISO, config, semana, faltas) {
  if (config?.dataInstalacao && dataISO < config.dataInstalacao) {
    return 'bloqueado';
  }

  const chaveDia = obterChaveDiaSemana(dataISO);
  const slotsDia = (chaveDia && semana?.[chaveDia]) || [];
  const totalSlots = slotsDia.length;

  if (totalSlots === 0) {
    return 'sem_aula';
  }

  const registros = faltas?.[dataISO]?.registros || [];
  const qtdFaltas = registros.length;

  if (qtdFaltas === 0) return 'neutro';
  if (qtdFaltas >= totalSlots) return 'critico';
  return 'alerta';
}

// ─── Context ──────────────────────────────────────────────────────────────────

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

function normalizarSemana(dadosSemana) {
  const resultado = { ...SEMANA_VAZIA };
  if (!dadosSemana) return resultado;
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

  // ── Carga inicial ──────────────────────────────────────────────────────────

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

  // ── Actions de Matérias ────────────────────────────────────────────────────

  /**
   * Cria uma nova matéria no Firebase e atualiza o estado local.
   * @param {Object} dadosMateria - { nome, professor, area, faltasPreRegistro, limiteFaltas }
   * @returns {string} id gerado pelo Firebase
   */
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

  /**
   * Edita uma matéria existente no Firebase e atualiza o estado local.
   * @param {string} id
   * @param {Object} dadosMateria
   */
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

  /**
   * Exclusão em cascata: remove a matéria de /materias, remove seus slots de
   * todas as colunas de /semana e remove/limpa seus registros em /faltas,
   * sincronizando o estado global ao final.
   * @param {string} materiaId
   */
  async function excluirMateria(materiaId) {
    setIsLoading(true);
    setError(null);
    try {
      // 1. Remove a matéria do nó /materias
      await removerMateria(materiaId);

      // 2. Remove os slots da matéria nas 7 colunas de /semana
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

      // 3. Remove/limpa os registros de faltas vinculados à matéria em /faltas
      await Promise.all([
        ...diasAtualizados,
        removerFaltasDaMateria(materiaId, faltas),
      ]);

      // 4. Atualiza o estado global sincronizado
      setMaterias((prev) => {
        const novo = { ...prev };
        delete novo[materiaId];
        return novo;
      });
      setSemana(novosSemana);

      // Recalcula faltas localmente para evitar GET extra
      setFaltas((prevFaltas) => {
        const novasFaltas = {};
        for (const [data, registroDia] of Object.entries(prevFaltas)) {
          if (!registroDia?.registros) continue;
          const registrosFiltrados = registroDia.registros.filter(
            (r) => r.materiaId !== materiaId
          );
          if (registrosFiltrados.length > 0) {
            novasFaltas[data] = { ...registroDia, registros: registrosFiltrados };
          }
        }
        return novasFaltas;
      });
    } catch (e) {
      setError(e.message || 'Erro ao excluir matéria.');
      throw e;
    } finally {
      setIsLoading(false);
    }
  }

  // ── Actions de Slots da Semana ────────────────────────────────────────────

  /**
   * Adiciona um slot (materiaId) ao final da lista de um dia e persiste via PUT.
   * @param {string} dia - chave do dia (dom, seg, ..., sab)
   * @param {string} materiaId - id da matéria a inserir
   */
  async function adicionarSlot(dia, materiaId) {
    const slotsAtuais = semana[dia] || [];
    const novosSlots = [...slotsAtuais, materiaId];
    await atualizarDiaSemana(dia, novosSlots);
    setSemana((prev) => ({ ...prev, [dia]: novosSlots }));
  }

  /**
   * Remove o slot no índice fornecido e persiste via PUT.
   * @param {string} dia
   * @param {number} index - índice do slot a remover
   */
  async function removerSlot(dia, index) {
    const slotsAtuais = semana[dia] || [];
    const novosSlots = slotsAtuais.filter((_, i) => i !== index);
    await atualizarDiaSemana(dia, novosSlots);
    setSemana((prev) => ({ ...prev, [dia]: novosSlots }));
  }

  /**
   * Move o slot de `deIndex` para `paraIndex` dentro do mesmo dia e persiste via PUT.
   * @param {string} dia
   * @param {number} deIndex
   * @param {number} paraIndex
   */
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

  // ── Actions de Faltas ──────────────────────────────────────────────────────

  /**
   * Salva ou remove o registro de faltas de uma data específica.
   * Se `registros` estiver vazio, executa DELETE em /faltas/{data}.json;
   * caso contrário, executa PUT com { motivo, registros }.
   * @param {string} data - YYYY-MM-DD
   * @param {Array<{slotIndex: number, materiaId: string}>} registros
   * @param {string} motivo
   */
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

  // ── Valor do contexto ──────────────────────────────────────────────────────

  const valor = {
    config,
    materias,
    semana,
    faltas,
    isLoading,
    error,
    carregarDados,
    adicionarMateria,
    editarMateria,
    excluirMateria,
    adicionarSlot,
    removerSlot,
    reordenarSlots,
    salvarFaltasDoDia,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

