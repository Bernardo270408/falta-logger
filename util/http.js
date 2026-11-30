// URL base do Firebase Realtime Database.
// Troque pela URL do seu projeto no Firebase Console antes de rodar o app.
export const FIREBASE_URL = 'https://ja-pode-faltar-default-rtdb.firebaseio.com';

async function requisitar(caminho, opcoes = {}) {
  if (FIREBASE_URL.includes('SEU-PROJETO')) {
    throw new Error(
      'Configure a URL do seu Firebase em util/http.js antes de carregar ou salvar dados.'
    );
  }

  const resposta = await fetch(`${FIREBASE_URL}${caminho}`, opcoes);

  if (!resposta.ok) {
    throw new Error(
      `Falha ao comunicar com o Firebase (HTTP ${resposta.status}). Verifique a URL e as regras do banco.`
    );
  }

  return resposta.json();
}

// --- GET inicial dos 4 nós raiz ---
export function buscarConfig() {
  return requisitar('/config.json');
}

export function buscarMaterias() {
  return requisitar('/materias.json');
}

export function buscarSemana() {
  return requisitar('/semana.json');
}

export function buscarFaltas() {
  return requisitar('/faltas.json');
}

export async function buscarDadosIniciais() {
  const [config, materias, semana, faltas] = await Promise.all([
    buscarConfig(),
    buscarMaterias(),
    buscarSemana(),
    buscarFaltas(),
  ]);

  return { config, materias, semana, faltas };
}

// --- Nó: config ---
export function salvarDataInstalacao(dataInstalacao) {
  return requisitar('/config/dataInstalacao.json', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataInstalacao),
  });
}

// --- Nó: materias ---
export async function criarMateria(materia) {
  const resposta = await requisitar('/materias.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(materia),
  });
  return resposta.name;
}

export function atualizarMateria(id, materia) {
  return requisitar(`/materias/${id}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(materia),
  });
}

export function removerMateria(id) {
  return requisitar(`/materias/${id}.json`, {
    method: 'DELETE',
  });
}

// --- Nó: semana ---
export function atualizarDiaSemana(dia, slots) {
  return requisitar(`/semana/${dia}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(slots),
  });
}

// --- Nó: faltas ---
export function salvarFaltaDia(data, registro) {
  return requisitar(`/faltas/${data}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registro),
  });
}

export function removerFaltaDia(data) {
  return requisitar(`/faltas/${data}.json`, {
    method: 'DELETE',
  });
}
