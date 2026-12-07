# Falta Logger

Aplicativo em React Native (Expo Go) para controle estratégico de faltas escolares por slots de aula no dia, saldo pré-registro e áreas de conhecimento.

## Telas
<div style="flex-direction:row">
  <img src="images/PAG1.png"/>
  <img src="images/PAG2.png"/>
  <img src="images/PAG3.png"/>
  <img src="images/PAG4.png"/>
</div>


## Como rodar
Antes de rodar: abra `util/http.js` e troque a constante `FIREBASE_URL` pela URL do seu Firebase Realtime Database. 

```bash
git clone https://github.com/Bernardo270408/falta-logger
cd falta-logger
npm install
npx expo start
```

Depois leia o QR code com o Expo Go.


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

- Utilizaria uma IA para extrair automaticamente as matérias e faltas das fotos de boletins
- Sugeriria uma melhor distribuição das faltas para o aluno, de modo a não perder conteúdo


## Autor

Bernardo Duarte Marcelino — 4º ano, IFSP Araraquara. 
Manuela Antunes Maganha — 4º ano, IFSP Araraquara. 
Nalany Moreira Oliveira — 4º ano, IFSP Araraquara. 

Onde usei IA: 
- Organização inicial das pastas
- Navegação básica
- Context API
- Estilização (odeio JSX)
- Código repetitivo

Onde NÃO usamos IA (>:D): 
- Idealização do Projeto, sendo 100% autoral e baseado em uma piada interna 
- UX/UI (tendo passado bons minutos rabiscando papel)
- Fluxo do usuário (adivinha? papel)
- Firebase
- Este documento! (Em partes, porque a IA quis "ajudar" e criou ele no primeiro commit)
