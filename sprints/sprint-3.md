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
- **Milicrisney dos Santos:**
  - **Fiz:** Revi e integrei os PRs #28 e #29 da Elizandra (`AlunosPage.tsx` e estilos responsivos de alunos); liguei o PR #26 à Issue `catal #14` (Gestão de Turmas) e concluí o fecho do cartão no quadro; ajudei a equipa a identificar e resolver dois problemas técnicos de sincronização e ambiente (ver impedimentos); validei `npm run build` (`tsc -b && vite build`) com 0 erros após a integração completa dos Módulos 1 e 2 e consolidei o encerramento da Sprint 3 (revisão, retrospectiva, medidas de fluxo e actualização do «Desafio a vigiar»).
  - **Vou fazer:** Publicar a etiqueta `git tag sprint-3` após o merge deste PR e iniciar o planeamento da Sprint 4 (Módulos 3, 4 e 5) amanhã (06/12).
  - **Impedimentos (identificados e resolvidos hoje):**
    1. *Configuração local do `.env`:* nas máquinas onde ainda não existia `.env` local (ignorado pelo `.gitignore` por segurança), a aplicação entrava em modo offline e não mostrava as operações do Supabase; resolvido copiando `.env.example` para `.env` em cada máquina e reiniciando `npm run dev`.
    2. *Sincronização de branches locais:* na máquina do Rodolfo (e pontualmente na do Scrum Master), alterações recentes da `main` não apareciam após `git pull` por o repositório local ainda estar numa branch antiga (o Rodolfo resolveu inicialmente via novo `git clone`); o grupo padronizou a regra `git checkout main && git pull` após cada Merge.
- **Rodolfo Guzman:**
  - **Fiz:** Refactorei `TurmasPage.tsx` removendo chamadas directas ao Supabase para centralizar toda a lógica em `turmasService.ts` e aperfeiçoei as validações de `alunosService.ts` (PR #30, `Closes #15` — data de nascimento, unicidade do número de processo, validação de turma activa e pesquisa segura); resolvi o problema de sincronização local na minha máquina e apoiei a validação dos serviços com a base de dados.
  - **Vou fazer:** Iniciar na Sprint 4 os serviços de Ocorrências (`ocorrenciasService.ts` com associação N:N de vários alunos e participantes/testemunhas) e Medidas.
  - **Impedimentos:** Problema temporário de sincronização local no Git (alterações posteriores dos colegas não apareciam localmente; resolvido com novo `git clone` e alinhamento da regra `git checkout main && git pull`).
- **Elizandra Manuel:**
  - **Fiz:** Concluí a interface e estilos responsivos da Issue #3 (`catal #15` — Gestão de Alunos com pesquisa por nome ou número de processo e filtro por turma) através dos PRs #28 e #29; revi e integrei o PR #27 (diária 04/12) e o PR #30 (serviços e conclusão da Issue `#15`), fechando todas as 3 *issues* planeadas da Sprint 3.
  - **Vou fazer:** Iniciar a Issue #6 (Registo de Medidas aplicadas e estados) na Sprint 4.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Acompanhamento da conclusão dos Módulos 1 e 2 e preparação para os testes em computador e telemóvel e para o desenvolvimento dos formulários de Ocorrências e Testemunhas na Sprint 4.
  - **Vou fazer:** Iniciar a Issue #4 (Registo de Ocorrências com selecção múltipla de alunos) e a Issue #5 (Testemunhas e intervenientes) na Sprint 4.
  - **Impedimentos:** Nenhum *(actualização consolidada no fecho da Sprint 3)*.

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 3 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | PR #7 (`.gitignore`), PR #9 (arranque `sprint-3.md`), PR #10 (Setup A), PR #21 (diária 03/12 + remoção `pasbd.txt`), PR #23 (Issue `#12` — Autenticação e Perfis), PR #27 (diária 04/12) e encerramento da Sprint 3 (`docs/sprint-3-fecho-05-12`). | Reviu e integrou PR #13 (Elizandra), PR #20 (Rodolfo), PR #22 (Briana — Setup C), PR #26 (Elizandra — Turmas) e PRs #28/#29 (Elizandra — Alunos). |
| **Rodolfo Guzman** | Etiqueta `produto-minimo` + carregamento das *issues* no quadro Kanban, PR #20 (`schema.sql`, `seed.sql`), PR #24 (`turmasService.ts`, `alunosService.ts` e RLS) e PR #30 (refatoração `TurmasPage` + validações avançadas em `alunosService.ts`, `Closes #15`). | Reviu e integrou PR #9 (Milicrisney — `sprint-3.md`) e validou os serviços/PRs dos Módulos 1 e 2. |
| **Elizandra Manuel** | PR #8 (Diagrama de Casos de Uso), PR #11 (`src/types/database.ts`), PR #13 (Diagrama de Classes), PRs #25/#26 (Issue `#14` — CRUD de Turmas) e PRs #28/#29 (Issue `#15` — Gestão de Alunos e estilos responsivos). | Reviu e integrou PR #21 (Milicrisney), PR #24 (Rodolfo), PR #27 (Milicrisney) e PR #30 (Rodolfo — conclusão da Issue `#15`). |
| **Briana Vicente** | PR #22 (Setup C: `FormField.tsx`, `FormError.tsx`, `index.css` responsivo e `LoginPage.tsx` acessível). | Reviu e integrou PR #10 (Milicrisney — Setup A), PR #11 (Elizandra — `database.ts`) e PR #23 (Milicrisney — Issue `#12`). |

---

## 4. Revisão da Sprint (Sprint Review)
- **O que foi demonstrado (Incremento funcional da Sprint 3):**
  - **Módulo 1 — Autenticação e Acesso por Perfil (`catal #12`, PR #23):** login por palavra-passe (Supabase Auth + modo demonstração offline com dados fictícios), matriz de permissões (`Coordenador`, `Professor`, `Administrador`), `ProtectedRoute` com bloqueio de rotas sem sessão e aviso 403 para perfis sem permissão, e navegação adaptada ao perfil;
  - **Módulo 2 — Gestão de Turmas (`catal #14`, PRs #24, #25, #26 e #30):** criar, listar, pesquisar, editar, arquivar/reactivar e eliminar turmas (com protecção contra eliminação de turmas que possuem alunos) através de `turmasService.ts`;
  - **Módulo 2 — Gestão de Alunos (`catal #15`, PRs #24, #28, #29 e #30):** registar, editar e listar alunos associados a turmas activas, validação de data de nascimento e unicidade do número de processo, filtro por turma e pesquisa por nome ou nº de processo através de `alunosService.ts`;
  - **Compilação e build:** `tsc -b && vite build` concluído com **0 erros**; todas as 3 *issues* da Sprint 3 (`#12`, `#14` e `#15`) em **Concluído**.
- **Evidência do quadro Kanban no fecho da Sprint 3:**

  ![Quadro Kanban no fecho da Sprint 3](../docs/img/quadro-sprint-3.png)

- **Demonstração ao coordenador de turno:** Preparada demonstração curta (capturas de ecrã / vídeo curto de Login, Turmas e Alunos em funcionamento local) para envio no grupo de WhatsApp / apresentação na aula. Enquanto não há retorno adicional do docente, o Product Owner (**Rodolfo Guzman**) validou o incremento da Sprint 3 em representação do coordenador de turno.
- **Retorno recebido:** O Product Owner confirmou o cumprimento integral dos critérios de aceitação das 3 *issues* da Sprint 3 (`RF01`, `RF02` e `RF03`) e validou a transição imediata para a Sprint 4 com foco nas *issues* de Ocorrências, Testemunhas, Medidas e Histórico do Aluno (`RF04` a `RF08`), deixando apenas dois pequenos ajustes de polimento visual (destaque de erro por campo em Turmas/Alunos e limpeza de prefixo duplicado em mensagens de erro de Turmas) para a auditoria de qualidade da Sprint 5.

---

## 5. Retrospectiva da Sprint
- **O que correu bem:**
  - **100% do plano cumprido:** todas as 3 *issues* planeadas da Sprint 3 (`#12`, `#14`, `#15`) foram concluídas, testadas e integradas na `main` com build sem erros;
  - **Zero commits directos na `main`:** todos os 4 membros contribuíram exclusivamente via branches, Pull Requests e revisões cruzadas (14 PRs integrados na Sprint 3!);
  - **Boa separação de arquitectura:** as páginas já consomem serviços dedicados (`turmasService.ts` e `alunosService.ts`) com validações consistentes e políticas RLS nas 7 tabelas;
  - **Guia visual de Kanban e Issues** ajudou a equipa a alinhar o movimento dos cartões no quadro.
- **O que precisa melhorar:**
  - **Gestão de branches locais:** ocorreram situações em que membros executaram `git pull` ainda dentro de uma branch antiga (sem voltar primeiro a `main`), causando confusão sobre alterações em falta;
  - **Configuração local do `.env`:** faltou inicialmente alinhar que cada membro precisa copiar `.env.example` para `.env` localmente (por o `.env` estar no `.gitignore`) e reiniciar `npm run dev`;
  - **Ligação `Closes #N`:** houve confusão inicial entre o número do título («Issue #2») e o número real da *issue* no GitHub (`catal #14`), exigindo ligação manual do PR `#26` à issue `#14`.
- **Acções concretas para a Sprint 4:**
  1. Adoptar como rotina obrigatória após cada Merge os dois comandos `git checkout main` e `git pull` antes de testar ou criar uma nova branch.
  2. Garantir que todos os 4 computadores têm `.env` configurado e testado antes de iniciar as *issues* da Sprint 4.
  3. Confirmar sempre o número real `catal #N` no topo do cartão do quadro Kanban antes de escrever `Closes #N` na descrição do PR.
  4. Manter o ritmo diário na Sprint 4 para fechar os restantes 3 módulos do MVP (Ocorrências, Testemunhas, Medidas e Histórico) até 09/12.
- **Actualização do «Desafio a vigiar» no `processo.md`:** Secção revista e actualizada em `processo.md` com os resultados positivos do uso do quadro Kanban na Sprint 3 e o cuidado contínuo com a ligação correcta de `Closes #N` e movimentação dos cartões.

---

## 6. Medidas de Fluxo (Actividade 13)

| Medida | Valor na Sprint 3 |
|---|---|
| Trabalho em curso (WIP máximo atingido) | **2 itens** *(limite definido na coluna «Em curso»: 4)* |
| Débito (*Throughput* — itens concluídos na sprint) | **3 issues concluídas** (`#12`, `#14` e `#15`) *(100% da Sprint 3; 14 PRs integrados)* |
| Idade do item mais antigo ainda em curso (*Work Item Age*) | **0** *(nenhuma issue ficou em curso ou em revisão no fim da sprint)* |
| Tempo de ciclo (*Cycle Time*) das 3 issues concluídas | **Issue `#12`** (Autenticação e perfis): **~0,5 h** (04/12 17h30 → 17h55)<br>**Issue `#14`** (Gestão de turmas): **~2 h** (04/12 ~21h30 → PR #26 às 23h35)<br>**Issue `#15`** (Gestão de alunos e pesquisa): **~18 h** (noite de 04/12 → PR #30 em 05/12 às 18h03) |

**Interpretação:** Em comparação com a Sprint 2 (onde o quadro tinha 0 *issues* mensuráveis), a Sprint 3 demonstra uma evolução clara no domínio prático do Kanban: o grupo concluiu 100% das 3 *issues* planeadas (débito = 3, zero itens em atraso no fim da sprint) mantendo o trabalho em curso máximo em 2 (metade do limite WIP = 4), o que evitou sobrecarga e permitiu revisões rápidas de Pull Requests. A diferença nos tempos de ciclo (`#12` em 0,5 h e `#14` em 2 h contra `#15` em ~18 h) explica-se pelo facto de `#15` ter envolvido coordenação entre dois membros (interface + serviço com validações e refatoração de `TurmasPage`) ao longo de dois dias e um incidente pontual de sincronização de branches. Na Sprint 4, onde teremos 4 *issues* mais interdependentes (Ocorrências, Testemunhas, Medidas e Histórico), vamos manter o limite WIP em 4 (máximo 1 tarefa activa por membro), começar os serviços de Ocorrências logo no Dia 1 (06/12) e usar sempre `git checkout main && git pull` para manter tempos de ciclo curtos e previsíveis.

