
# Contributing

## Commit Conventions

Commits must follow the Conventional Commits structure:

`<type>(<scope>): <description>`

### Types

- `feat`: Introduces a new feature or functionality.
- `fix`: Corrects an existing behavior or bug.
- `refactor`: Restructures code without intentionally changing external behavior.
- `chore`: Handles maintenance, configuration, cleanup or other non-functional changes.

### Scope

The scope identifies the domain or context affected by the change.

Examples:
- `frontend`: General frontend changes.
- `aluno`: Changes specific to the student domain.
- `auth`: Authentication-related changes.

Use the most meaningful scope for the change. The scope does not necessarily need to represent the technical layer where the modified files are located.

### Message Style

- Write commit messages in Brazilian Portuguese.
- Start descriptions with lowercase letters.
- Use concise, descriptive sentences.
- Do not add a final period.
- Describe what changed, preferably using an action verb.
- Avoid generic descriptions such as `update`, `changes`, `fixes` or `final`.
- Do not list individual filenames in the subject unless strictly necessary.
- Do not reference temporary planning milestones or stage numbers (e.g., `Etapa 1`, `Etapa 2`) in commit subjects or bodies.

Examples:

```text
feat(aluno): implementa pagina de resultado do aluno
fix(frontend): corrige fluxo de autenticacao
refactor(frontend): isola integracao de preferencias em services
chore: atualiza configuracoes do ambiente
```

### Commit Granularity

A commit should represent a coherent unit of work.

- Group changes that belong to the same logical implementation or architectural transformation.
- Separate independent changes into different commits.
- Do not split a coherent refactoring merely to reduce the number of modified files.
- Do not combine unrelated changes into a single commit.

The goal is a meaningful and understandable project history, not a specific number of files per commit.

### Commit Description

When a change requires additional context, provide a structured commit body.

The preferred structure is:

1. A short explanation of the motivation and objective.
2. `ESTRUTURA`, when files or responsibilities are reorganized.
3. A description of relevant files and their responsibilities.
4. `INTEGRACAO`, when communication between modules, services or external systems is affected.
5. `NOTAS`, `DADOS PROVISORIOS` or other relevant sections when necessary.

Example:

```text
refactor(aluno): modulariza gerenciamento de preferencias

Separa a lógica de gerenciamento de preferências da
apresentação da página, melhorando a organização e
reduzindo as responsabilidades do componente.

ESTRUTURA

src/
├── hooks/
│   └── usePreferencesManager.jsx
├── pages/
│   └── aluno/
│       └── Preferencias.jsx
└── services/
    └── sextetService.js

- usePreferencesManager.jsx
  Centraliza o estado, ordenação e persistência
  das preferências.

- Preferencias.jsx
  Responsável pela apresentação e orquestração
  da interface.

INTEGRACAO

- Utiliza sextetService para comunicação HTTP.
- Preserva o tratamento de conflitos de versão.
```

### Git Safety

- Review the diff before creating a commit.
- Never include unrelated working-tree changes.
- Never amend, rewrite or delete existing commits without authorization.
- Never claim that tests passed without executing them.
- Do not create artificial commits to satisfy arbitrary commit counts.
- Preserve the existing project history and logical commit boundaries.
