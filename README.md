# Falta Logger

Aplicativo em React Native (Expo Go) para controle estratégico de faltas escolares por slots de aula no dia, saldo pré-registro e áreas de conhecimento.

## Telas

*(Adicionar 2 ou 3 prints do app rodando antes da entrega final)*

## Como rodar

```bash
git clone <url do repositório>
cd falta-logger
npm install
npm start
```

Depois leia o QR code com o Expo Go.

Antes de rodar: abra `util/http.js` e troque a constante `FIREBASE_URL` pela URL do seu Firebase Realtime Database.

## O que dá para fazer no app

- Ver o resumo do saldo de faltas (pré-registro + registradas no app) e o total por área de conhecimento.
- Ver a lista de faltas registradas carregadas do servidor.
- Cadastrar uma nova falta escolhendo data, área de conhecimento, disciplina e horários (slots) perdidos, com validação na própria tela.
- Editar ou excluir uma falta já registrada.

## Como os dados são guardados

Firebase Realtime Database por HTTP (`fetch`):
- `GET /faltas.json` ao abrir o app
- `POST /faltas.json` ao cadastrar uma falta
- `PUT /faltas/<id>.json` ao atualizar uma falta
- `DELETE /faltas/<id>.json` ao excluir uma falta

## O que eu faria com mais tempo

- Permitir configurar na interface o limite anual de aulas e o saldo pré-registro por disciplina/área.
- Adicionar grade horária semanal automática para sugerir as disciplinas de cada slot do dia.
- Adicionar alertas visuais quando uma área estiver próxima do limite de faltas.

## Autores

Nome (e o da dupla) — 3º ano, IFSP Araraquara. Onde usei IA: estruturação inicial das pastas, navegação, Context API e integração HTTP com o Firebase.

