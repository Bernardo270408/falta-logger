// URL base do Firebase Realtime Database.
// Troque pela URL do seu projeto no Firebase Console antes de rodar.
export const FIREBASE_URL = 'https://SEU-PROJETO-default-rtdb.firebaseio.com';

async function requisitar(caminho, opcoes = {}) {
  if (FIREBASE_URL.includes('SEU-PROJETO')) {
    throw new Error(
      'Configure a URL do seu Firebase em util/http.js antes de salvar ou buscar dados.'
    );
  }

  const resposta = await fetch(`${FIREBASE_URL}${caminho}`, opcoes);

  if (!resposta.ok) {
    throw new Error(`Erro na comunicação com o servidor (HTTP ${resposta.status}).`);
  }

  return resposta.json();
}

export async function buscarFaltas() {
  const dados = await requisitar('/faltas.json');

  if (!dados) {
    return [];
  }

  // O Firebase retorna um objeto onde cada chave é o ID gerado pelo POST.
  const lista = Object.keys(dados).map((id) => ({
    id,
    data: dados[id].data,
    area: dados[id].area,
    disciplina: dados[id].disciplina,
    slots: dados[id].slots,
    aulas: dados[id].aulas,
    observacao: dados[id].observacao || '',
  }));

  return lista.sort((a, b) => b.data.localeCompare(a.data));
}

export async function criarFalta(falta) {
  const dados = await requisitar('/faltas.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(falta),
  });

  return { id: dados.name, ...falta };
}

export async function atualizarFalta(id, falta) {
  await requisitar(`/faltas/${id}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(falta),
  });
}

export async function removerFalta(id) {
  await requisitar(`/faltas/${id}.json`, {
    method: 'DELETE',
  });
}

