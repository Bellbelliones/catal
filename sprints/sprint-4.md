# Sprint 4 (06 a 09 de Dezembro de 2026 — Semanas simuladas 7 e 8)

## 1. Planeamento da Sprint
- **Objectivo da Sprint 4:** Concluir os restantes três módulos obrigatórios do Produto Mínimo (Módulo 3 — Ocorrências com vários alunos e Testemunhas/Intervenientes; Módulo 4 — Medidas Aplicadas; Módulo 5 — Consulta do Histórico Individual do Aluno), entregando o fluxo completo do Coordenador de Turno de ponta a ponta.
- **Issues escolhidas (Sprint 4):**
  - **Issue #4** — Registo de ocorrências com vários alunos (`RF04`, `RF05`) *(Responsável: Briana Vicente / apoio Rodolfo Guzman)*
  - **Issue #5** — Registo de testemunhas e intervenientes (`RF06`) *(Responsável: Briana Vicente / apoio Rodolfo Guzman)*
  - **Issue #6** — Registo de medidas aplicadas e estado (`RF07`) *(Responsável: Elizandra Manuel / apoio Rodolfo Guzman)*
  - **Issue #7** — Consulta do histórico individual do aluno (`RF08`) *(Responsável: Milicrisney dos Santos / apoio Rodolfo Guzman)*

---

## 2. Reuniões Diárias

### Dia 06/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Implementei e integrei o serviço `src/services/historicoService.ts` (PR #33 — consulta completa do histórico individual do aluno, agregando aluno, turma, ocorrências ordenadas da mais recente para a mais antiga, outros alunos envolvidos, testemunhas/intervenientes, medidas aplicadas e resumo quantitativo por estado, respeitando as políticas RLS); apoiei a equipa na análise e definição da correcção da política RLS de `aluno_ocorrencia` e `ocorrencia` para o perfil Professor; revi e integrei o PR #35 (Elizandra — `MedidasPage.tsx` e `medidasService.ts`); registei o planeamento e a diária de 06/12 em `sprints/sprint-4.md`.
  - **Vou fazer:** Implementar a interface da página `HistoricoAlunoPage.tsx` (Issue #7) ligada ao `historicoService.ts`, rever os Pull Requests abertos na Sprint 4 e acompanhar a movimentação das *issues* no quadro Kanban.
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Analisei as permissões RLS da base de dados no Supabase face ao `schema.sql`, identifiquei a limitação na política de inserção da tabela `aluno_ocorrencia` e actualizei-a para permitir que professores associem ocorrências apenas a alunos das suas próprias turmas (validado via consulta SQL); trabalhei na implementação de `ocorrenciasService.ts` para a Issue #4 (registo, consulta, pesquisa, edição e eliminação de ocorrências, associação de vários alunos, gestão de testemunhas/intervenientes incluindo pessoas sem conta no sistema, validações de campos/datas/horas/duplicações e integração com a função SQL transaccional `registar_ocorrencia_completa`).
  - **Vou fazer:** Entregar `medidasService.ts`, rever os PRs das Issues #4, #6 e #7 (incluindo a consulta do histórico) e validar as permissões por perfil.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Revi e integrei o PR #33 (`src/services/historicoService.ts`); durante a análise da Issue #4 identifiquei e levantei junto da equipa o bloqueio de permissão RLS na tabela `aluno_ocorrencia` para o perfil Professor; desenvolvi a estrutura e a interface responsiva do formulário de Registo de Ocorrências (campos de data, tipo de ocorrência, descrição, selecção múltipla de alunos, validações de campos obrigatórios e mínimo de um aluno, estilos adaptados a computador e telemóvel) e validei a compilação (`npm run build` sem erros), actualmente em testes com dados fictícios locais.
  - **Vou fazer:** Analisar as funções disponíveis em `ocorrenciasService.ts`, ligar o formulário à base de dados Supabase, submeter o PR da Issue #4 e avançar para a Issue #5 (Testemunhas e intervenientes).
  - **Impedimentos:** A aguardar a análise/integração de `ocorrenciasService.ts` para substituir os dados fictícios temporários pela persistência real no Supabase.
- **Elizandra Manuel:**
  - **Fiz:** Desenvolvi a interface de registo de medidas aplicadas em `MedidasPage.tsx` (associação das medidas às ocorrências e aos alunos envolvidos, campos de descrição, data e estado da medida, listagem, filtragem por aluno e actualização do estado das medidas) e submeti as alterações através de Pull Request.
  - **Vou fazer:** Dar continuidade e concluir a Issue #6 (Medidas Aplicadas), testar o registo, consulta e actualização do estado das medidas e rever o PR #35.
  - **Impedimentos:** Nenhum.

### Dia 07/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Concluí e integrei a **Issue #7** (`RF08` — Consulta do Histórico Individual do Aluno) através do **PR #38** (`HistoricoAlunoPage.tsx` ligada ao `historicoService.ts`, pesquisa por nome/n.º de processo, filtro por turma, ficha do aluno, resumo quantitativo, cronologia de ocorrências/participantes/medidas, layout responsivo, acessibilidade WCAG 2.2 e modo de impressão, validado com `npm run build`); revi e integrei os **PR #37** (Rodolfo — `ocorrenciasService.ts` e ajustes em turmas) e **PR #40** (Briana — `OcorrenciasPage.tsx` integrada com Supabase); em trabalho de grupo motivado pelo laboratório disponibilizado pelo docente, actualizei no repositório a documentação de requisitos (`RF`, `RNF` por família), regras de negócio (`RN01`–`RN07`), especificação de casos de uso e o novo diagrama UML em `README.md` e `docs/img/diagrama-caso-de-uso.jpg` (submetido em Pull Request na *branch* `docs/actualiza-requisitos-casos-de-uso`); registei a reunião diária de 07/12 em `sprints/sprint-4.md`.
  - **Vou fazer:** Com a minha entrega de código da Sprint 4 concluída, dedicar os próximos dias ao estudo do projecto e preparação para a defesa, acompanhando as revisões pendentes, a diária de 08/12 e o fecho da Sprint 4 em 09/12.
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Revi e integrei o **PR #36** (`sprints/sprint-4.md`); com a integração do **PR #37** (`ocorrenciasService.ts` e actualização de turmas), concluí a minha entrega de serviços da Sprint 4; participei no trabalho de grupo de melhoria dos requisitos, regras de negócio e diagrama de casos de uso no `README.md` a partir do laboratório enviado pelo docente.
  - **Vou fazer:** Dedicar os próximos dias ao estudo do projecto e preparação para a defesa, acompanhando eventuais revisões pendentes até ao fecho da Sprint 4.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Concluí a **Issue #4** (Registo de Ocorrências) e integrei as alterações no **PR #40**: desenvolvi o formulário em `OcorrenciasPage.tsx` com data, hora, local, tipo, descrição e selecção de um ou vários alunos envolvidos; integrei `listarAlunos()` para carregar alunos da base de dados e `criarOcorrencia()` para gravar ocorrências no Supabase; adicionei validações de campos e mensagens de sucesso/erro; resolvi o conflito de *merge* em `src/index.css` e validei a compilação com `npm run build`; participei também na revisão em grupo da documentação de requisitos e diagrama de casos de uso com base no laboratório do docente.
  - **Vou fazer:** Avançar na implementação e entrega da **Issue #5** (Registo de testemunhas e intervenientes — `RF06`), ligando-a ao `ocorrenciasService.ts`.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Revi e integrei o **PR #38** (Milicrisney — `HistoricoAlunoPage.tsx`, Issue #7); estando a **Issue #6** (Medidas Aplicadas) já concluída e integrada no **PR #35**, participei hoje no trabalho de grupo de melhoria da documentação de requisitos, regras de negócio e diagrama de casos de uso no `README.md` com base no laboratório enviado pelo docente.
  - **Vou fazer:** Dedicar os próximos dias ao estudo do projecto e revisão do código da equipa, apoiando testes ou revisões finais antes do fecho da Sprint 4.
  - **Impedimentos:** Nenhum.

### Dia 08/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Revi e integrei o **PR #42** (Briana — Issue #5, testemunhas e intervenientes em `OcorrenciasPage.tsx`); acompanhei a actualização das *issues* no quadro Kanban, revi algumas partes do código do projecto e registei a reunião diária de 08/12 em `sprints/sprint-4.md`.
  - **Vou fazer:** Preparar a Revisão, Retrospectiva, medidas de fluxo e fecho da Sprint 4 em 09/12 (incluindo a *tag* `sprint-4`).
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Com a minha parte de serviços da Sprint 4 já concluída, fiz uma revisão leve do código integrado no repositório.
  - **Vou fazer:** Participar na Revisão e Retrospectiva da Sprint 4 em 09/12 e preparar a publicação da aplicação no Netlify na Sprint 5.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Revi e integrei os **PR #39** (`README.md`/casos de uso) e **PR #41** (`sprints/sprint-4.md`); concluí a **Issue #5** (`RF06` — Testemunhas e intervenientes) na *branch* `briana/issue-5-testemunhas-intervenientes` (commit `ee2c8a0`, integrada no **PR #42**): integrei em `OcorrenciasPage.tsx` a selecção de professores via `listarProfessores()` (`turmasService.ts`) e os tipos/funções de `ocorrenciasService.ts`, permitindo definir cada participante como testemunha ou interveniente, adicionar vários sem duplicação, remover antes de guardar, registar ocorrências com ou sem participantes via `criarOcorrencia()` e consultar os registos no histórico do aluno; validei com `npm run build`, `git diff --check` e `npm run dev`.
  - **Vou fazer:** Participar na validação de ponta a ponta e no fecho da Sprint 4 em 09/12.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Com a Issue #6 já concluída na Sprint 4, fiz uma leitura rápida dos módulos integrados pelos colegas.
  - **Vou fazer:** Participar na Revisão e Retrospectiva da Sprint 4 em 09/12.
  - **Impedimentos:** Nenhum.

### Dia 09/12/2026
*(A registar em 09/12/2026)*

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 4 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | PR #33 (`historicoService.ts`), PR #36 e PR #41 (`sprint-4.md`), PR #38 (`HistoricoAlunoPage.tsx` — Issue #7), PR #39 (`README.md` e diagrama UML) e registo da diária de 08/12. | Reviu e integrou PR #35 (Elizandra), PR #37 (Rodolfo), PR #40 e PR #42 (Briana). |
| **Rodolfo Guzman** | Ajuste RLS no Supabase (`aluno_ocorrencia`), PR #37 (`ocorrenciasService.ts` e ajustes em turmas) e melhoria em grupo dos requisitos e diagrama de casos de uso. | Reviu e integrou PR #34 (Briana) e PR #36 (Milicrisney). |
| **Briana Vicente** | PR #34 e PR #40 (Issue #4 — Ocorrências com Supabase), PR #42 (Issue #5 — Testemunhas e intervenientes em `OcorrenciasPage.tsx`) e melhoria em grupo do `README.md`. | Reviu e integrou PR #33, PR #39 e PR #41 (Milicrisney). |
| **Elizandra Manuel** | PR #35 (`MedidasPage.tsx` e `medidasService.ts` — Issue #6) e melhoria em grupo dos requisitos e casos de uso. | Reviu e integrou PR #38 (Milicrisney — Issue #7). |

---

## 4. Revisão da Sprint (Sprint Review)
*(A preencher em 09/12/2026)*

---

## 5. Retrospectiva da Sprint
*(A preencher em 09/12/2026)*

---

## 6. Medidas de Fluxo (Actividade 13)
*(A calcular em 09/12/2026)*
