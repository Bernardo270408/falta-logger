# Documento de Contexto e Especificação Funcional: Aplicativo de Controle Estratégico de Faltas

## 1. Visão Geral e Premissas do Produto

* **Objetivo:** Aplicativo mobile em React Native (Expo) para registro e monitoramento de faltas escolares, voltado à rotina de estudantes do IFSP. Em vez de funcionar como uma agenda com horários fixos, opera como um **logger de ausências baseado em slots de aula**, permitindo registrar faltas parciais no mesmo dia, aproveitar o saldo histórico de faltas já contabilizado no sistema oficial (SUAP) e visualizar a distribuição das ausências por área de conhecimento.
* **Escopo de MVP:** Projetado para ser enxuto, funcional e completo dentro das regras da disciplina, sem excesso de texto na interface e sem funcionalidades periféricas descartadas (como seleção de múltiplas escolas ou login de usuário).


* **Modelo de Uso (Single-User por Instância):** Não há autenticação nem divisão por contas. Cada instância do app aponta para uma URL única do Firebase Realtime Database configurada diretamente no código (`util/http.js`), permitindo que o avaliador troque a URL pelo seu próprio banco de testes ao clonar o repositório.



---

## 2. Alinhamento com os Requisitos Técnicos e Restrições

* **Stack e Bibliotecas:** React Native com Expo (JavaScript puro, sem TypeScript), sem instalação de SDK nativo do Firebase. Toda a persistência ocorre via requisições HTTP padrão (`fetch`) contra endpoints `.json` do Firebase Realtime Database.


* **Arquivo de Conexão Padronizado:** Deve existir o arquivo `util/http.js` contendo a constante da URL base do Firebase no topo, isolando todas as chamadas de rede.


* **Operações de Rede Obrigatórias:** Leitura inicial (`GET`) ao abrir o aplicativo e gravação (`POST`) ao criar registros, complementadas por atualização (`PUT`) e remoção (`DELETE`) para suportar edições e exclusão em cascata.


* **Gerenciamento de Estado:** Estado global centralizado via Context API (ou elevação de estado equivalente), garantindo sincronia imediata entre todas as telas e modais.


* **Resiliência e Feedback de Interface:**
* Exibição explícita de estado de carregamento (indicador visual) durante requisições assíncronas.


* Exibição explícita de mensagens de erro na tela em caso de falha de rede ou bloqueio de regras do banco.


* Validação inline em todos os formulários, impedindo envios inválidos com avisos visuais na própria interface.




* **Listagem:** Uso obrigatório de `FlatList` alimentada pelo estado global.


* **Documentação e Repositório:** Código na raiz do repositório, `.gitignore` bloqueando `node_modules/` e `.expo/`, e `README.md` seguindo a estrutura exigida pelo professor (incluindo instrução de troca da URL em `util/http.js` e seção declarando onde IA foi utilizada).



---

## 3. Arquitetura de Navegação e Telas

O aplicativo é estruturado em **4 telas principais** (navegação por abas ou pilha) e **modais compartilhados**.

### 3.1. Tela 1: Home (Painel Principal)

* **Card "Aulas de Hoje":**
* Consulta automaticamente a grade da aba *Semana* correspondente ao dia da semana atual e exibe uma lista de cards representando cada aula prevista para hoje.
* Cada card mostra o nome da matéria e um indicador em código de cores correspondente à porcentagem atual de faltas consumidas em relação ao limite.
* Caso já exista falta registrada para determinada aula na data atual, o respectivo card exibe um selo visual indicando "falta registrada".


* **Botão de Ação Rápida ("Faltar Hoje" / "Editar Dia"):**
* Quando ainda não há faltas registradas na data atual, exibe o botão de ação rápida para faltar hoje, abrindo o **Modal "Faltando dia X"** apontando para a data de hoje.
* Assim que uma falta é confirmada para o dia atual, o botão altera seu estado e rótulo para **"Editar Dia"**, permitindo reabrir o mesmo modal para corrigir ou desfazer o lançamento.


* **Gráficos Visuais (Minimalistas, pouco texto):**
* **Frequência Geral:** Indicador gráfico consolidado representando o percentual global de presença do aluno.
* **Consumo por Área:** Gráfico comparativo (ex: barras horizontais) exibindo o percentual de faltas utilizadas dentro de cada área de conhecimento cadastrada, dando utilidade prática ao agrupamento por áreas.



### 3.2. Tela 2: Calendário

* **Grade Mensal com Código de Cores por Status do Dia:**
* **Cor Neutra:** Dias letivos/ativos a partir da instalação do app em que não houve faltas.
* **Cor Escura (Dias Desconhecidos):** Todos os dias anteriores à data de início de uso do aplicativo (`dataInstalacao`). O período anterior é coberto numericamente pelo campo de faltas pré-registro das matérias. **Estes dias são bloqueados e não executam nenhuma ação ao toque.**
* **Cor de Alerta (Falta Parcial):** Dias ativos em que o aluno faltou a apenas uma fração das aulas previstas (ex: chegou atrasado ou saiu mais cedo).
* **Cor Crítica (Falta Completa):** Dias ativos em que o aluno faltou a 100% das aulas previstas para aquele dia.
* **Destaque Extra:** Borda ou marcação visual diferenciada identificando o dia atual (Hoje).


* **Interação:** Tocar em qualquer dia válido (igual ou posterior à `dataInstalacao`, desde que possua aulas na grade semanal) abre o **Modal "Faltando dia X"** carregado com os dados daquela data para criação ou edição de faltas.

### 3.3. Tela 3: Semana (Grade Estilo Trello)

* **Conceito Visual e Funcional:** Quadro composto por **7 colunas fixas** (`Dom`, `Seg`, `Ter`, `Qua`, `Qui`, `Sex`, `Sáb`), inspirado no layout do Trello. Não possui horários, turnos ou aparência de planilha.
* **Granularidade por Slot Individual:** Cada card inserido dentro de uma coluna representa **1 aula individual**. Se o aluno possui 4 aulas seguidas de Matemática na terça-feira, ele adiciona 4 cards de Matemática na coluna `Ter`. Essa granularidade permite registrar faltas parciais (ex: assistir às duas primeiras aulas e faltar às duas últimas).
* **Reordenação:** Os cards dentro de uma coluna podem ser reordenados (arrastados) para refletir a sequência real das aulas no dia.
* **Fluxo do Botão `+` (Fixado na base de cada coluna):**
1. Ao acionar o `+`, abre-se um modal intermediário de escolha: **"Usar matéria existente?"** com opções **Sim** e **Não**.
2. **Fluxo "Sim":** Abre um modal listando todas as matérias já cadastradas; ao selecionar uma matéria, um novo card dela é inserido ao final da coluna correspondente.
3. **Fluxo "Não":** Abre diretamente o **Modal "Registrar Matéria"**; após o cadastro ser validado e salvo, a nova matéria é criada no sistema e automaticamente adicionada ao final da coluna de origem.



### 3.4. Tela 4: Matérias (Gestão de Disciplinas)

* **Listagem (`FlatList`):** Renderiza os cards de todas as disciplinas cadastradas seguindo o mesmo padrão visual da Home (nome da matéria, área, contagem de faltas atuais sobre o limite permitido e indicador em código de cores).
* **Ação de Edição:** Cada card dispõe de um botão de editar que abre o **Modal "Editar Matéria"** preenchido com os dados atuais da disciplina, incluindo a opção de exclusão.

---

## 4. Especificação dos Modais Compartilhados

### 4.1. Modal "Faltando dia X"

Utilizado tanto pelo botão rápido da **Home** quanto pelo toque em dias válidos no **Calendário**:

* **Carregamento Dinâmico:** Identifica o dia da semana correspondente à data selecionada e busca os slots de aula cadastrados na respectiva coluna da aba **Semana**.
* **Seleção por Checkboxes Individuais:** Exibe cada slot de aula do dia como um item marcável independente (permitindo diferenciar, por exemplo, a 1ª aula da 3ª aula da mesma matéria).
* **Comportamento Padrão:** Ao abrir um dia que ainda não possui registro de faltas, **todos os slots vêm marcados por padrão** (otimizando o cenário de falta no dia inteiro), cabendo ao aluno apenas desmarcar as aulas em que esteve presente. Caso o dia já possua registro salvo, carrega o estado exato gravado anteriormente para permitir edição.
* **Campos:** Lista de checkboxes dos slots + campo de texto opcional para **Motivo** da ausência.
* **Persistência:** Ao confirmar, salva o estado de faltas daquela data no Firebase. Se durante uma edição o usuário desmarcar todos os slots, o registro daquele dia é removido do banco, retornando o dia ao status neutro no Calendário e na Home.

### 4.2. Modal "Registrar / Editar Matéria"

* **Campos do Formulário:**
* **Nome da Matéria:** Texto obrigatório.
* **Professor:** Texto opcional.
* **Área de Conhecimento:** Texto obrigatório.
* **Número de Faltas Pré-Registro:** Numérico inteiro maior ou igual a zero (destinado a absorver o saldo de faltas já contabilizadas no SUAP antes da instalação do app).
* **Limite de Faltas:** Numérico inteiro maior que zero (teto máximo permitido na disciplina).


* **Sugestão Inteligente de Áreas:** Logo abaixo do input de Área, a interface exibe botões clicáveis contendo as áreas únicas já registradas em outras matérias, permitindo preenchimento com um toque para evitar duplicação por variação de escrita (ex: "Exatas" vs "exatas"), mantendo livre a digitação de uma nova área.
* **Validações na Interface:**
* Impede o salvamento se campos obrigatórios estiverem vazios ou se os valores numéricos forem inválidos/negativos, exibindo mensagem de erro inline.
* Verifica duplicidade de matéria comparando o nome digitado com as matérias já existentes (ignorando maiúsculas/minúsculas e espaços nas extremidades), exibindo alerta visual na tela e bloqueando o envio caso a matéria já exista.


* **Exclusão em Cascata (Hard Delete):**
* Disponível apenas no modo de edição.
* Acionar o botão de deletar abre um **modal de confirmação** alertando explicitamente que a ação removerá a matéria e todos os registros vinculados a ela.
* Ao confirmar, o sistema executa uma limpeza completa: remove a matéria da coleção de matérias, apaga todos os slots referentes a ela nas 7 colunas da **Semana** e exclui todos os registros de faltas associados a ela no histórico, sem manter dados órfãos ou histórico morto.



---

## 5. Modelagem de Dados e Regras de Negócio

### 5.1. Estrutura Lógica no Firebase Realtime Database

O banco de dados organiza-se em quatro nós principais na raiz:

1. **`config`:** Armazena metadados iniciais da instalação, especificamente a `dataInstalacao` (formato `YYYY-MM-DD`) gravada automaticamente no primeiro acesso caso o nó esteja vazio.
2. **`materias`:** Coleção indexada pelos IDs gerados pelo Firebase (`POST`), contendo `nome`, `professor`, `area`, `faltasPreRegistro` e `limiteFaltas`.
3. **`semana`:** Objeto com sete chaves fixas (`dom`, `seg`, `ter`, `qua`, `qui`, `sex`, `sab`), onde cada chave armazena uma lista ordenada de IDs de matérias (cada ocorrência na lista equivale a 1 slot de aula).
4. **`faltas`:** Coleção indexada pela data no formato `YYYY-MM-DD`. Cada entrada contém o `motivo` (string) e a lista `registros`, identificando quais índices de slots (`slotIndex`) e quais matérias (`materiaId`) tiveram falta naquele dia.

### 5.2. Fórmulas e Regras de Cálculo

* **Total de Faltas por Matéria:** Soma de `faltasPreRegistro` com a quantidade total de slots faltados daquela matéria registrados no nó `faltas`.
* **Percentual de Consumo da Matéria:** Razão entre o total de faltas da matéria e seu `limiteFaltas`, utilizada para definir o código de cores nos cards (níveis normal, atenção e crítico).
* **Consumo por Área:** Agrupamento de todas as matérias pertencentes à mesma `area`, somando o total de faltas consumidas em relação à soma dos limites de faltas das matérias daquela área.
* **Status do Dia no Calendário:** Comparação entre a quantidade de slots marcados no nó `faltas` para uma data e a quantidade total de slots configurados na aba `semana` para o respectivo dia da semana (0 faltas = neutro; menor que o total = parcial; igual ao total = completo).