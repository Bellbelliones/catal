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
*(A registar em 07/12/2026)*

### Dia 08/12/2026
*(A registar em 08/12/2026)*

### Dia 09/12/2026
*(A registar em 09/12/2026)*

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 4 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | PR #33 (`src/services/historicoService.ts`) e arranque/actualização de `sprints/sprint-4.md` (`docs/sprint-4-pr-34-35-06-12`). | Reviu e integrou PR #35 (Elizandra — `MedidasPage.tsx` e `medidasService.ts`). |
| **Rodolfo Guzman** | Ajuste RLS no Supabase (`aluno_ocorrencia`), desenvolvimento de `ocorrenciasService.ts` e função SQL `registar_ocorrencia_completa` (PR em curso). | Reviu e integrou PR #34 (Briana — Ocorrências). |
| **Briana Vicente** | PR #34 (interface responsiva, validações e estrutura do formulário de Ocorrências — Issue #4). | Reviu e integrou PR #33 (Milicrisney — `historicoService.ts`). |
| **Elizandra Manuel** | PR #35 (`MedidasPage.tsx` e `medidasService.ts` — Issue #6). | *(A registar ao longo da Sprint 4)* |

---

## 4. Revisão da Sprint (Sprint Review)
*(A preencher em 09/12/2026)*

---

## 5. Retrospectiva da Sprint
*(A preencher em 09/12/2026)*

---

## 6. Medidas de Fluxo (Actividade 13)
*(A calcular em 09/12/2026)*
