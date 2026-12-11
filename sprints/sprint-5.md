# Sprint 5 (10 a 13 de Dezembro de 2026 — Semanas simuladas 9 e 10)

## 1. Planeamento da Sprint
- **Objectivo da Sprint 5:** Publicar a aplicação online no Netlify com persistência real no Supabase (+5 % de valorização), concluir a auditoria de usabilidade, responsividade e acessibilidade WCAG 2.2 (computador e telemóvel), implementar a melhoria pós-MVP de alto valor (**Issue #11** — resumo simples de ocorrências por turma, respondendo ao 3.º cenário do enunciado), concluir as secções finais do `README.md` (documentação técnica, manual do utilizador e relatório de testes), realizar a análise da Actividade 11 (Bacchelli & Bird, 2013) e entregar o relatório final em PDF até **13/12/2026 às 23h59**.
- **Tarefas e Issues planeadas (Sprint 5):**
  - **Publicação online no Netlify** ligada ao repositório GitHub e à base de dados Supabase *(Responsável: Rodolfo Guzman)*
  - **Auditoria de usabilidade, interface, responsividade e acessibilidade WCAG 2.2 + correcções** *(Responsável: Briana Vicente / revisão Rodolfo Guzman)*
  - **Issue #11 (`RF12` — Pós-MVP):** Resumo simples de ocorrências por turma (3.º cenário do enunciado) *(Responsável: Rodolfo Guzman / apoio Elizandra Manuel)*
  - **Actividade 11 (Bacchelli & Bird, 2013), secções finais do `README.md` e Relatório Final em PDF** *(Responsável: Milicrisney dos Santos + Rodolfo Guzman + revisão da equipa)*

---

## 2. Reuniões Diárias

### Dia 10/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Publiquei a etiqueta Git `sprint-4` no fecho da Sprint 4 (após a integração do PR #44); conduzi o arranque da Sprint 5 e criei o ficheiro `sprints/sprint-5.md` com o planeamento da sprint e a reunião diária de 10/12.
  - **Vou fazer:** Realizar com o Rodolfo a análise da Actividade 11 (listagem dos PRs por membro, classificação dos comentários de revisão por tipo e comparação com Bacchelli & Bird, 2013), actualizar as secções finais do `README.md` (incluindo o URL do Netlify) e avançar na montagem do relatório final em PDF.
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Criei a conta no Netlify (em nome da Elizandra), importei o projecto a partir do repositório no GitHub e publiquei a aplicação online para visualização e utilização na internet.
  - **Vou fazer:** Rever e melhorar os ajustes de usabilidade/acessibilidade enviados pela Briana; implementar a melhoria pós-MVP **Issue #11** (resumo simples de ocorrências por turma, respondendo ao 3.º cenário do enunciado); e realizar em conjunto com o Milicrisney a análise da Actividade 11 (listagem dos PRs por membro, classificação dos comentários de revisão e comparação com Bacchelli & Bird, 2013).
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Iniciei a auditoria de usabilidade, interface e acessibilidade: analisei o funcionamento, a organização visual e os fluxos de navegação dos principais módulos (Dashboard, Turmas, Alunos, Ocorrências, Medidas e Histórico do Aluno), verifiquei listas, formulários, pesquisas, filtros e visibilidade dos elementos, e iniciei os testes de acessibilidade WCAG 2.2 (navegação por teclado e link «Saltar para o conteúdo principal»).
  - **Vou fazer:** Avaliar consistência visual, contraste de cores, indicadores de foco, conclusão da navegação por teclado, acessibilidade dos formulários/mensagens de erro e adaptação a dispositivos móveis; corrigir os problemas identificados, testar novamente e submeter o relatório e o Pull Request.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Revi e integrei o **PR #44** (encerramento da Sprint 4); não conseguiu realizar hoje a actividade conjunta prevista com o Rodolfo.
  - **Vou fazer:** Retomar em 11/12 o apoio ao Rodolfo na validação da publicação online, na Issue #11 (resumo de ocorrências por turma) e na revisão da documentação final.
  - **Impedimentos:** Indisponibilidade pontual no Dia 1 da Sprint 5 para a tarefa conjunta com o Rodolfo (reagendada para 11/12).

### Dia 11/12/2026
- **Milicrisney dos Santos:**
  - **Fiz:** Por indisponibilidade de agenda ao longo do dia não consegui avançar nas tarefas técnicas planeadas; ao final do dia recolhi os relatos dos colegas, verifiquei as integrações na `main` (PRs #45, #46 e #47) e registei a reunião diária de 11/12 em `sprints/sprint-5.md`.
  - **Vou fazer:** Em 12/12, realizar a análise da Actividade 11 (listagem de PRs por membro, classificação de comentários e comparação com Bacchelli & Bird, 2013), actualizar as secções finais do `README.md` (documentação técnica, manual do utilizador, relatório de testes e URL do Netlify) e avançar na montagem do relatório final em PDF.
  - **Impedimentos:** Agenda totalmente ocupada durante o dia 11/12 (tarefas retomadas em 12/12).
- **Rodolfo Guzman:**
  - **Fiz:** Implementei e submeti no **PR #46** (`feat/issue-11-relatorio-de-ocorrencias`) o módulo extra pós-MVP **Relatório de Ocorrências por Turma** (`RF12` / Issue #11): desenvolvi `RelatorioTurmasPage.tsx` ligada ao serviço `relatoriosService.ts` (`gerarRelatorioOcorrenciasPorTurma()`), adicionei filtros por data inicial e final, cartões de resumo (total de ocorrências distintas e turmas consultadas), tabela por turma/ano/curso/total, estados de carregamento e mensagens de erro/sucesso; actualizei `permissions.ts` (acesso restrito ao Coordenador de Turno), `AppLayout.tsx` (opção «Relatórios» na navegação) e `App.tsx` (rota protegida `/relatorios`), mantendo o padrão visual do projecto.
  - **Vou fazer:** Apoiar na correcção das limitações identificadas na auditoria da Briana (como a apresentação dos estados das medidas em telemóvel), concluir a análise da Actividade 11 com o Milicrisney e validar a versão final publicada no Netlify.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Dei continuidade à auditoria de usabilidade e acessibilidade e integrei o relatório no **PR #47** (`docs/auditoria-usabilidade-acessibilidade.md` na *branch* `briana/auditoria-usabilidade-acessibilidade`): aprofundei os testes no módulo de Histórico (alunos com e sem ocorrências, filtros e estados das medidas), confirmei o fluxo ponta a ponta (aluno → ocorrência → medida → histórico), identifiquei uma limitação de apresentação dos estados das medidas em telemóvel, revi as classificações das 10 heurísticas de Nielsen e os critérios WCAG 2.2 com base na especificação oficial do W3C (foco visível, navegação por teclado, redimensionamento de texto e contraste) e consolidei os resultados nos pontos 3 (Usabilidade) e 4 (Acessibilidade).
  - **Vou fazer:** Corrigir os problemas identificados na auditoria (incluindo a apresentação dos estados das medidas em dispositivos móveis), repetir os testes e apoiar o fecho do relatório final.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Revi e integrei três Pull Requests na `main`: **PR #45** (`sprints/sprint-5.md`), **PR #46** (módulo de relatórios do Rodolfo) e **PR #47** (`docs/auditoria-usabilidade-acessibilidade.md` da Briana).
  - **Vou fazer:** Apoiar na validação ponta a ponta da aplicação (local e online no Netlify), na revisão da documentação final do `README.md` e no fecho do relatório em PDF.
  - **Impedimentos:** Nenhum.

### Dia 12/12/2026
*(A registar em 12/12/2026)*

### Dia 13/12/2026
*(A registar em 13/12/2026)*

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 5 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | Publicação da *tag* `sprint-4`, PR #45 (`sprints/sprint-5.md` — arranque) e registo da diária de 11/12 (`docs/sprint-5-diaria-11-12`). | *(A registar ao longo da Sprint 5)* |
| **Rodolfo Guzman** | Publicação online da aplicação no Netlify e PR #46 (módulo pós-MVP Relatório de Ocorrências por Turma — `RelatorioTurmasPage.tsx`, `relatoriosService.ts`, `/relatorios`). | *(A registar ao longo da Sprint 5)* |
| **Briana Vicente** | PR #47 (`docs/auditoria-usabilidade-acessibilidade.md` — auditoria funcional, 10 heurísticas de Nielsen e critérios WCAG 2.2). | *(A registar ao longo da Sprint 5)* |
| **Elizandra Manuel** | Acompanhamento e validação das integrações da Sprint 5. | Reviu e integrou PR #44 (fecho Sprint 4), PR #45 (Milicrisney), PR #46 (Rodolfo) e PR #47 (Briana). |

---

## 4. Revisão da Sprint (Sprint Review)
*(A preencher em 13/12/2026)*

---

## 5. Retrospectiva da Sprint
*(A preencher em 13/12/2026)*

---

## 6. Medidas de Fluxo (Actividade 13)
*(A calcular em 13/12/2026)*
