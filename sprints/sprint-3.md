# Sprint 3 (02 a 05 de Dezembro de 2026 — Semanas simuladas 5 e 6)

## 1. Planeamento da Sprint
- **Objectivo da Sprint 3:** Concluir a organização das *issues* e da modelação da Actividade 10, definir a divisão técnica da equipa (front-end, back-end e base de dados), estruturar o projecto base em React + TypeScript + Supabase e iniciar a implementação dos Módulos 1 (Autenticação e perfis) e 2 (Gestão de turmas e alunos).
- **Issues escolhidas (Sprint 3):**
  - **#12** — Issue #1: Autenticação e perfis (Responsável: Milicrisney dos Santos)
  - **#14** — Issue #2: Gestão de turmas (Responsável: Elizandra Manuel / apoio Rodolfo Guzman)
  - **#15** — Issue #3: Gestão de alunos e pesquisa (Responsável: Elizandra Manuel + Rodolfo Guzman)

---

## 2. Reuniões Diárias

### Dia 02/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Ficou integrada a alteração básica preparada para o arranque da Parte II (PR #7 — `.gitignore` para React/TypeScript/Supabase e actualização do registo de revisões da Sprint 2); comecei a estruturar o plano detalhado da Parte II (divisão técnica de front-end, back-end e base de dados) e a preparação do ambiente de desenvolvimento local.
  - **Vou fazer:** Partilhar o plano detalhado da Parte II com o grupo, apoiar o Rodolfo na criação e organização das *issues* no GitHub Projects e iniciar a codificação da Sprint 3 assim que as tarefas estiverem atribuídas.
  - **Impedimentos:** O plano detalhado dos próximos dias e a divisão final das tarefas ainda não estão 100% fechados em grupo.
- **Rodolfo Guzman:**
  - **Fiz:** Acompanhamento da transição para a Parte II e estudo/compreensão da estrutura e criação das *issues* no GitHub Projects (Actividade 10).
  - **Vou fazer:** Criar e priorizar as *issues* do produto mínimo no GitHub Projects e alinhar com o grupo a arquitectura de back-end e base de dados (Supabase).
  - **Impedimentos:** Ainda a consolidar a forma correcta de estruturar e ligar as *issues* no GitHub Projects antes de distribuir as tarefas de código.
- **Elizandra Manuel:**
  - **Fiz:** Integrei o Diagrama de Casos de Uso no repositório (PR #8 — `docs/img/diagrama-caso-de-uso.jpg`) e elaborei o Diagrama de Classes do sistema.
  - **Vou fazer:** Alinhar com o grupo a divisão das tarefas de desenvolvimento da Parte II (front-end / apoio à modelação) e iniciar os ecrãs planeados na Sprint 3.
  - **Impedimentos:** A aguardar a conclusão do planeamento detalhado e das *issues* no quadro Kanban para iniciar o código.
- **Briana Vicente:**
  - **Fiz:** Acompanhamento da transição para a Parte II e alinhamento inicial sobre as próximas tarefas da Sprint 3.
  - **Vou fazer:** Alinhar com o grupo o plano técnico da Parte II e iniciar o desenvolvimento de front-end atribuído na Sprint 3.
  - **Impedimentos:** A aguardar a definição final do plano e atribuição das *issues* da Sprint 3.

### Dia 03/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Criei e integrei o Setup A (PR #10 — projecto base Vite + React + TypeScript + React Router + cliente Supabase + `.env.example` + `netlify.toml` e estrutura modular de pastas/páginas); revi e integrei o PR #13 (Diagrama de Classes da Elizandra) e o PR #20 (`schema.sql` e `seed.sql` do Rodolfo); alinhei o plano geral de divisão técnica e dependências da Parte II com o grupo.
  - **Vou fazer:** Implementar a autenticação por palavra-passe e controlo de rotas por perfil (RF01) via Pull Request, rever o PR de layout responsivo da Briana e acompanhar a movimentação das *issues* no quadro Kanban.
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Criei a etiqueta `produto-minimo`, lancei as *issues* e vinculei-as ao quadro Kanban associando-as às respectivas sprints; criei os ficheiros `supabase/schema.sql` (7 tabelas) e `supabase/seed.sql` (dados fictícios) e actualizei o `.env.example` com os dados de ligação à base de dados (PR #20); revi e integrei o PR #9 (`sprints/sprint-3.md`).
  - **Vou fazer:** Criar `turmasService.ts` e `alunosService.ts`, adicionar políticas RLS no Supabase e rever os PRs das Issues #1 e #2.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Criei o ficheiro `src/types/database.ts` com as interfaces TypeScript correspondentes às sete tabelas da base de dados (PR #11) e adicionei o Diagrama de Classes na pasta `docs/img/` (PR #13).
  - **Vou fazer:** Concluir a Issue #2 — CRUD de Turmas, através de Pull Request, conforme o cronograma da Sprint 3.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Revi e integrei os PRs #10 (Setup A) e #11 (`database.ts`); trabalhei na criação/actualização de `AppLayout.tsx`, `FormField.tsx`, `FormError.tsx`, `index.css` e `LoginPage.tsx`, na organização da navegação e rotas, na correcção de erros e nos testes de compilação.
  - **Vou fazer:** Finalizar o ajuste do menu para dispositivos móveis, realizar os testes finais no computador e no telemóvel, rever o código, fazer o commit e abrir o Pull Request.
  - **Impedimentos:** Nenhum.

### Dia 04/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Implementei e integrei a **Issue #1 (`catal #12` — Autenticação por palavra-passe e controlo de acesso por perfil)** via PR #23 (`Closes #12`), com matriz de permissões (`permissions.ts`), `ProtectedRoute.tsx`, adaptação do menu/painel por perfil e suporte a Supabase Auth + demonstração offline fictícia; revi e integrei os PRs #22 (layout responsivo da Briana) e #26 (CRUD de Turmas da Elizandra); preparei um guia visual passo a passo de uso do quadro Kanban e `Closes #N` para a equipa e concluí o movimento da `catal #12` até «Concluído».
  - **Vou fazer:** Acompanhar a conclusão da Issue #3 (`catal #15` — Gestão de Alunos), validar em conjunto os Módulos 1 e 2 para a 1.ª demonstração ao coordenador de turno, fechar a revisão/retrospectiva/medidas de fluxo da Sprint 3 e criar a etiqueta `sprint-3`.
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Criei os serviços `src/services/turmasService.ts` e `src/services/alunosService.ts` com funções para listar, criar e actualizar registos, além de arquivar turmas (PR #24); conferi os serviços face ao `schema.sql` e confirmei que as políticas RLS estão definidas para as sete tabelas, validando o funcionamento a partir do terminal.
  - **Vou fazer:** Concluir, em conjunto com a Elizandra, a Issue #3 (`catal #15` — Gestão de Alunos + pesquisa por nome ou número de processo) via Pull Request (`Closes #15`).
  - **Impedimentos:** Nenhum (testes de interface a realizar após integração completa da página de alunos).
- **Elizandra Manuel:**
  - **Fiz:** Concluí a Issue #2 (`catal #14` — CRUD de Turmas: criar, listar, pesquisar, editar, arquivar e eliminar com protecção contra eliminação de turmas com alunos) e estilos responsivos através de Pull Request (PR #25 e PR #26); revi e integrei o PR #21 (diária 03/12) e o PR #24 (`turmasService.ts` e `alunosService.ts`); iniciei a Issue #3 (`catal #15` — Gestão de Alunos).
  - **Vou fazer:** Em conjunto com o Rodolfo, concluir a Issue #3 (`catal #15` — Gestão de Alunos e pesquisa por nome ou nº de processo) via Pull Request (`Closes #15`).
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Concluí e integrei o Setup C (PR #22 — componentes acessíveis `FormField.tsx`, `FormError.tsx`, estilos responsivos para dispositivos móveis em `index.css` e actualização de `LoginPage.tsx`); revi e integrei o PR #23 (Issue #1 — Autenticação e Perfis).
  - **Vou fazer:** Apoiar nos testes em computador e telemóvel dos Módulos 1 e 2 para a 1.ª demonstração e preparar o arranque da Issue #4 (Ocorrências) na Sprint 4.
  - **Impedimentos:** Nenhum *(actualização consolidada pelo Scrum Master com base nas entregas registadas no GitHub)*.

### Dia 05/12/2026
*(A registar em 05/12/2026)*

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 3 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | PR #7 (`.gitignore`), PR #9 (arranque `sprint-3.md`), PR #10 (Setup A), PR #21 (diária 03/12 + remoção `pasbd.txt`), PR #23 (Issue #1 `catal #12` — Autenticação e Perfis) e diária 04/12 (`docs/sprint-3-dia-04-12`). | Reviu e integrou PR #13 (Elizandra), PR #20 (Rodolfo), PR #22 (Briana — Setup C) e PR #26 (Elizandra — CRUD Turmas). |
| **Rodolfo Guzman** | Etiqueta `produto-minimo` + Issues no quadro Kanban, PR #20 (`schema.sql`, `seed.sql`) e PR #24 (`turmasService.ts`, `alunosService.ts` e verificação RLS). | Reviu e integrou PR #9 (Milicrisney — `sprint-3.md`). |
| **Elizandra Manuel** | PR #8 (Diagrama de Casos de Uso), PR #11 (`src/types/database.ts`), PR #13 (Diagrama de Classes) e PR #25/#26 (CRUD de Turmas + estilos responsivos). | Reviu e integrou PR #21 (Milicrisney) e PR #24 (Rodolfo — serviços Turmas/Alunos). |
| **Briana Vicente** | PR #22 (Setup C: `FormField.tsx`, `FormError.tsx`, `index.css` responsivo e `LoginPage.tsx`). | Reviu e integrou PR #10 (Milicrisney), PR #11 (Elizandra) e PR #23 (Milicrisney — Issue #1). |

---

## 4. Revisão da Sprint (Sprint Review)
*(A preencher em 05/12/2026)*

---

## 5. Retrospectiva da Sprint
*(A preencher em 05/12/2026)*

---

## 6. Medidas de Fluxo (Actividade 13)
*(A calcular em 05/12/2026)*
