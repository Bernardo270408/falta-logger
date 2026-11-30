# TODO — Controle Estratégico de Faltas (IFSP)


## Etapa 1: Estrutura do Projeto, Navegação e Telas Esqueleto
- [x] Inicializar projeto Expo (template blank JS) na raiz do repositório.
- [x] Conferir `.gitignore` bloqueando `node_modules/` e `.expo/`.
- [x] Instalar dependências do React Navigation (Bottom Tabs).
- [x] Criar estrutura de pastas: `screens/`, `components/`, `context/`, `util/`.
- [x] Criar `util/theme.js` com cores semânticas (`normal`, `alerta`, `critico`, `bloqueado`, `neutro`).
- [x] Criar telas esqueleto: `HomeScreen`, `CalendarioScreen`, `SemanaScreen` e `MateriasScreen`.
- [x] Configurar navegador principal por abas conectando as 4 telas.
- [x] **Git:** Commit da Etapa 1 realizado.

## Etapa 2: Camada HTTP (`util/http.js`) e Estado Global (`AppContext`)
- [x] Criar `util/http.js` com constante `FIREBASE_URL` no topo e funções `fetch` (`.json`) para `config`, `materias`, `semana` e `faltas`.
- [x] Criar helper de data local `YYYY-MM-DD` (sem `toISOString()`).
- [x] Criar `context/AppContext.js` com `config`, `materias`, `semana`, `faltas`, `isLoading` e `error`.
- [x] Implementar `GET` inicial ao abrir o app + gravação automática de `config/dataInstalacao` no primeiro acesso.
- [x] Exibir feedback visual de carregamento (`ActivityIndicator`) na interface.
- [x] Exibir mensagem de erro explícita na tela em caso de falha de rede/permissão (com botão de recarregar).
- [x] **Git:** Commit da Etapa 2 realizado.

## Etapa 3: Tela "Matérias" e Modal "Registrar / Editar Matéria"
- [x] Implementar `MateriasScreen` com `FlatList` alimentada pelo `AppContext`.
- [x] Exibir nos cards: nome, área, contagem `(faltasPreRegistro + faltasRegistradas) / limiteFaltas` e indicador colorido.
- [x] Criar `MateriaModal` (modos criar e editar) com campos: Nome, Professor (opcional), Área, Faltas Pré-Registro ($\ge 0$) e Limite de Faltas ($> 0$).
- [x] Implementar validação inline (campos obrigatórios, inteiros válidos e bloqueio de nome duplicado case-insensitive).
- [x] Adicionar botões de sugestão rápida de áreas únicas já cadastradas abaixo do campo Área.
- [x] Implementar exclusão em cascata (hard delete) no modo edição com modal de confirmação (limpa `/materias`, `/semana` e `/faltas`).
- [ ] **Git:** Commit da Etapa 3 realizado.

## Etapa 4: Tela "Semana" (Quadro Estilo Trello)
- [x] Criar layout de 7 colunas fixas (`Dom`, `Seg`, `Ter`, `Qua`, `Qui`, `Sex`, `Sáb`) sem horários/turnos.
- [x] Renderizar cada item de `semana[dia]` como slot individual (permitindo múltiplos cards da mesma matéria).
- [x] Implementar reordenação de cards dentro da coluna e persistir via `PUT` em `/semana/{dia}.json`.
- [x] Implementar botão `+` na base de cada coluna com modal intermediário *"Usar matéria existente? (Sim / Não)"*.
- [x] Fluxo "Sim": selecionar matéria existente e adicionar slot ao final da coluna.
- [x] Fluxo "Não": abrir `MateriaModal` e, ao salvar, inserir automaticamente a nova matéria ao final da coluna.
- [ ] **Git:** Commit da Etapa 4 realizado.

## Etapa 5: Modal "Faltando dia X" e Tela "Calendário"
- [x] Criar `FaltasModal` carregando os slots de `semana[diaSemana]` da data selecionada como checkboxes individuais.
- [x] Configurar comportamento padrão: todos os slots marcados em dias sem registro; carregar estado salvo em dias já registrados.
- [x] Persistir faltas via `PUT` em `/faltas/{data}.json` e executar `DELETE` caso todos os checkboxes sejam desmarcados.
- [x] Criar `CalendarioScreen` com grade mensal e código de cores (escuro/bloqueado antes de `dataInstalacao`, neutro, alerta/parcial, crítico/completo e destaque em Hoje).
- [x] Habilitar toque apenas em dias $\ge$ `dataInstalacao` que possuam aulas na grade semanal.
- [x] **Git:** Commit da Etapa 5 realizado.

## Etapa 6: Tela "Home" (Painel Principal, Ação Rápida e Gráficos)
- [x] Criar card *"Aulas de Hoje"* listando slots de `semana[diaDeHoje]`, cor de consumo e selo *"falta registrada"*.
- [x] Criar botão rápido dinâmico (*"Faltar Hoje"* quando sem registro; *"Editar Dia"* quando já houver falta hoje) abrindo o `FaltasModal`.
- [x] Criar indicador minimalista de **Frequência Geral (%)**.
- [x] Criar gráfico minimalista de barras horizontais de **Consumo por Área**.
- [x] **Git:** Commit da Etapa 6 realizado.

## Etapa 7: Testes de Resiliência, Limpeza e `README.md`
- [X] Testar erro de rede trocando temporariamente a URL em `util/http.js` e validar aviso na tela.
- [X] Garantir que o Firebase contém apenas dados fictícios de teste.
- [x] Redigir `README.md` na raiz seguindo exatamente o modelo exigido (incluindo troca de URL em `util/http.js` e declaração de uso de IA).
- [X] Conferir repositório limpo (sem `node_modules/` ou arquivos extras) e postar link no Moodle.


## Etapa 8: De-Slopificação (Depois da nota, vem minha sanidade!)
- [X] Modularizar arquivos longos (p. ex. `HomeScreen`) em diversos componentes menores (ex: `screens/home/components/`), adicionando-os em uma nova pasta `screens/home/components/`.
- [ ] Aplicar a estilização definitiva da aplicação, garantindo identidade visual e removendo a "cara de IA" do app.
- [ ] Fazer uma documentação técnica descente, explicando cada componente em arquivos detalhados 
- [ ] Deixar o repositório do github com a minha cara assim que o professor avaliar (extra)