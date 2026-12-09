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
- **Milicrisney dos Santos:**
  - **Fiz:** Validei a compilação de produção (`npm run build`) após a integração de todos os módulos do Produto Mínimo na `main`, acompanhei o fecho e a ligação dos PRs às respectivas *issues* no quadro Kanban, e consolidei o encerramento da Sprint 4 (Revisão, Retrospectiva, medidas de fluxo e actualização da secção «Desafio a vigiar» em `processo.md`).
  - **Vou fazer:** Criar e publicar a etiqueta `git tag sprint-4` após o *merge* deste PR e iniciar o planeamento da Sprint 5 (10/12 — publicação no Netlify, testes finais, documentação do `README.md` e relatório).
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Em representação do coordenador de turno, validei o incremento completo dos cinco módulos do Produto Mínimo na Revisão da Sprint 4 e participei na Retrospectiva da equipa.
  - **Vou fazer:** Publicar a aplicação no Netlify ligada ao Supabase e configurar o backlog da Sprint 5 (incluindo as *issues* pós-MVP ordenadas na vista «Lista do produto»).
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Participei na Revisão e Retrospectiva da Sprint 4 e acompanhei o fecho das *issues* #4 e #5 no GitHub.
  - **Vou fazer:** Conduzir os testes de usabilidade, responsividade (computador e telemóvel) e acessibilidade WCAG 2.2 na Sprint 5.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Revi e integrei o **PR #43** (diária de 08/12 em `sprints/sprint-4.md`) e participei na Revisão e Retrospectiva da Sprint 4.
  - **Vou fazer:** Apoiar nos testes ponta a ponta, na revisão da documentação técnica/manual do utilizador e no relatório final na Sprint 5.
  - **Impedimentos:** Nenhum.

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 4 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | PR #33 (`historicoService.ts`), PR #36, PR #41 e PR #43 (`sprint-4.md`), PR #38 (`HistoricoAlunoPage.tsx` — Issue #7), PR #39 (`README.md` e diagrama UML) e encerramento da Sprint 4 (`docs/sprint-4-fecho-09-12`). | Reviu e integrou PR #35 (Elizandra), PR #37 (Rodolfo), PR #40 e PR #42 (Briana). |
| **Rodolfo Guzman** | Ajuste RLS no Supabase (`aluno_ocorrencia`), PR #37 (`ocorrenciasService.ts` e ajustes em turmas) e melhoria em grupo dos requisitos e diagrama de casos de uso. | Reviu e integrou PR #34 (Briana) e PR #36 (Milicrisney). |
| **Briana Vicente** | PR #34 e PR #40 (Issue #4 — Ocorrências com Supabase), PR #42 (Issue #5 — Testemunhas e intervenientes em `OcorrenciasPage.tsx`) e melhoria em grupo do `README.md`. | Reviu e integrou PR #33, PR #39 e PR #41 (Milicrisney). |
| **Elizandra Manuel** | PR #35 (`MedidasPage.tsx` e `medidasService.ts` — Issue #6) e melhoria em grupo dos requisitos e casos de uso. | Reviu e integrou PR #38 (Issue #7) e PR #43 (Milicrisney). |

---

## 4. Revisão da Sprint (Sprint Review)
- **O que foi demonstrado (Incremento funcional da Sprint 4 — Produto Mínimo completo):**
  - **Módulo 3 — Registo de Ocorrências com vários alunos (`RF04`, `RF05`, Issue #4 / `catal #16`, PRs #34, #37 e #40):** política RLS de `aluno_ocorrencia` actualizada para permitir a professores associarem apenas alunos das suas próprias turmas; serviço completo `ocorrenciasService.ts` com validações e integração Supabase; formulário responsivo em `OcorrenciasPage.tsx` com data, hora, local, tipo, relato, selecção múltipla de alunos, validações e mensagens claras de erro/sucesso;
  - **Módulo 3 — Testemunhas e Intervenientes (`RF06`, Issue #5, PR #42):** selecção opcional de professores em `OcorrenciasPage.tsx` com papel («testemunha» ou «interveniente»), adição de vários participantes sem duplicação, remoção antes do envio e consulta integrada no histórico do aluno;
  - **Módulo 4 — Medidas Aplicadas (`RF07`, Issue #6 / `catal #18`, PR #35):** serviço `medidasService.ts` e página `MedidasPage.tsx` para associar medidas disciplinares às ocorrências e alunos envolvidos, listar, filtrar por aluno e actualizar o estado («aplicada», «em cumprimento», «cumprida»);
  - **Módulo 5 — Consulta do Histórico Individual do Aluno (`RF08`, Issue #7, PRs #33 e #38):** serviço `historicoService.ts` e página `HistoricoAlunoPage.tsx` com pesquisa por nome ou nº de processo, filtro por turma (respeitando RLS), ficha do aluno, cartões de resumo quantitativo, cronologia ordenada da ocorrência mais recente para a mais antiga (com outros alunos envolvidos clicáveis, testemunhas/intervenientes e medidas), responsividade e modo de impressão;
  - **Refinamento da documentação (PR #39):** melhoria em grupo no `README.md` e em `docs/img/diagrama-caso-de-uso.jpg` (actores, `RF01`–`RF13`, `RNF01`–`RNF10` por família, regras de negócio `RN01`–`RN07`, expressões rejeitadas e especificação detalhada de `UC03` e `UC05`);
  - **Compilação e estado do MVP:** `tsc -b && vite build` validado com **0 erros**; todos os **5 módulos obrigatórios do Produto Mínimo (7 issues)** concluídos e integrados na `main`.
- **Demonstração ao coordenador de turno:** O fluxo completo de ponta a ponta (Autenticação → Turmas e Alunos → Ocorrências com vários alunos e testemunhas → Medidas aplicadas → Histórico individual) foi verificado em ambiente local. Sem retorno adicional do docente nesta data, o Product Owner (**Rodolfo Guzman**) validou o incremento em representação do coordenador de turno.
- **Retorno recebido:** O Product Owner aprovou o cumprimento integral dos critérios de aceitação das 4 *issues* da Sprint 4 (`RF04` a `RF08`) e confirmou que o Produto Mínimo está completo para avançar para a Sprint 5 com foco em publicação online (Netlify), testes finais (desktop, telemóvel e acessibilidade WCAG 2.2), conclusão das secções finais do `README.md` (documentação técnica, manual do utilizador e relatório de testes) e entrega do relatório em PDF.

---

## 5. Retrospectiva da Sprint
- **O que correu bem:**
  - **100% das 4 *issues* concluídas antes do último dia:** todas as entregas de código da Sprint 4 ficaram integradas na `main` até 08/12, fechando os 5 módulos do Produto Mínimo com folga para a Sprint 5;
  - **Participação equilibrada de toda a equipa:** foram integrados 11 Pull Requests (#33 a #43, mais o PR de fecho), com todos os 4 membros a contribuir e a realizar revisões cruzadas aos colegas;
  - **Resolução rápida de impedimentos técnicos:** o bloqueio de permissão RLS na tabela `aluno_ocorrencia` (identificado pela Briana e corrigido pelo Rodolfo) e o conflito de *merge* em `src/index.css` foram resolvidos no próprio dia sem atrasar o plano;
  - **Alinhamento metodológico reforçado:** a revisão em grupo dos requisitos, regras de negócio e diagrama UML no `README.md` (PR #39) alinhou totalmente a documentação ao código real.
- **O que precisa melhorar:**
  - **Atenção à *branch* activa antes de fazer *commit*:** ocorreu um *commit* acidental directo na `main` no início da sprint (corrigido sem reescrever histórico e seguido por PR #36);
  - **Uso consistente de `Closes #n` nos Pull Requests:** nem todos os PRs de fecho incluíram `Closes #n` na descrição, obrigando a associar manualmente os PRs #35 e #40 às *issues* `#18` e `#16` no GitHub;
  - **Organização completa da «Lista do produto»:** além das 7 *issues* do Produto Mínimo, importa registar no quadro as *issues* operacionais da Sprint 5 e as 5 *issues* pós-MVP ordenadas (`RF09`–`RF13`), em total cumprimento da Actividade 10.
- **Acções concretas para a Sprint 5:**
  1. Verificar sempre a *branch* activa no VS Code (`git status`) antes de qualquer *commit*, mantendo zero *commits* directos na `main`.
  2. Abrir as *issues* da Sprint 5 (publicação no Netlify, testes ponta a ponta/WCAG/mobile, documentação final do `README.md` e relatório) com `Closes #n` em cada PR, e adicionar as 5 *issues* `pos-mvp` ordenadas no fundo da vista «Lista do produto».
  3. Validar a aplicação publicada no Netlify com persistência real no Supabase (dados estritamente fictícios) e recolher todas as capturas de evidência (quadro, PRs, `git log --oneline --graph`) para o relatório final até 13/12 às 23h59.
- **Actualização do «Desafio a vigiar» no `processo.md`:** Secção revista e actualizada em `processo.md` com o balanço do fluxo Kanban na Sprint 4 e as acções para a Sprint 5.

---

## 6. Medidas de Fluxo (Actividade 13)

| Medida | Valor na Sprint 4 |
|---|---|
| Trabalho em curso (WIP máximo atingido) | **3 itens** *(dias 06–07/12 com Issues #4, #6 e #7 em paralelo; limite definido na coluna «Em curso»: 4)* |
| Débito (*Throughput* — itens concluídos na sprint) | **4 issues concluídas** (Issues #4, #5, #6 e #7 — 100% da Sprint 4; 11 PRs integrados até 08/12 + PR de fecho) |
| Idade do item mais antigo ainda em curso (*Work Item Age*) | **0** *(todas as 4 issues da sprint foram concluídas até 08/12)* |
| Tempo de ciclo (*Cycle Time*) de três issues concluídas | **Issue #6** (Medidas aplicadas — `catal #18`): **~0,5 h** (06/12 22h00 → PR #35 integrado às 22h12)<br>**Issue #7** (Histórico individual do aluno): **~20,5 h** (06/12 13h46 no PR #33 → PR #38 integrado em 07/12 às 10h31)<br>**Issue #4** (Ocorrências com vários alunos — `catal #16`): **~24 h** (06/12 18h53 no PR #34 → PR #37 e PR #40 integrados em 07/12 às 18h56)<br>*(Nota: a **Issue #5** — Testemunhas e intervenientes — registou tempo de ciclo de **~1,2 h** em 08/12, até ao PR #42 às 20h51.)* |

**Interpretação:** A Sprint 4 aumentou o débito face à Sprint 3 (de 3 para **4 *issues* concluídas**, com idade final = 0), mantendo o trabalho em curso máximo em **3 de 4** — dentro do limite WIP e sem acumulação de bloqueios. As duas *issues* que dependeram de coordenação entre serviço/base de dados e interface (**Issue #4** em ~24 h e **Issue #7** em ~20,5 h) apresentaram tempos de ciclo mais longos do que as *issues* trabalhadas de forma contínua numa só etapa (**Issue #6** em ~0,5 h e **Issue #5** em ~1,2 h, que já reutilizou `ocorrenciasService.ts` e `turmasService.ts`). Esta observação confirma que entregar os serviços e políticas RLS primeiro acelera drasticamente a integração da interface. Para a Sprint 5, vamos manter o limite WIP em 4, dividir o trabalho final em *issues* pequenas e independentes (publicação online, testes/acessibilidade e documentação/relatório) e garantir a associação automática `Closes #n` em todos os Pull Requests.
