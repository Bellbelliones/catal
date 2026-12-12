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
- **Milicrisney dos Santos:**
  - **Fiz:** Recolhi os documentos e capturas de evidência de todos os membros (Rodolfo, Elizandra, Briana e próprias); apliquei as correcções pós-auditoria apontadas pela Briana e a limpeza visual geral da interface (largura mínima do selector de estado das medidas em telemóvel em `MedidasPage.tsx`/`index.css`, marcação visual `*` nos campos obrigatórios de `OcorrenciasPage.tsx`, remoção de rótulos de desenvolvimento em `LoginPage.tsx`, `OcorrenciasPage.tsx` e `HistoricoAlunoPage.tsx`, alteração do e-mail de exemplo no Login, remoção de texto residual/descrição duplicada em `DashboardPage.tsx` e alinhamento de `permissions.ts`); concluí as secções obrigatórias finais do `README.md` (documentação técnica, manual do utilizador, relatório de testes e URL oficial `https://catalco.netlify.app/`); realizei a análise da Actividade 11 (listagem dos PRs por membro e comparação com Bacchelli & Bird, 2013), actualizei o «Desafio a vigiar» em `processo.md`, fechei `sprints/sprint-5.md` e consolidei o Relatório Final em PDF (`ES1_M3_LAB02_G08.pdf`, norma ABNT).
  - **Vou fazer:** Criar e publicar a etiqueta `git tag sprint-5` após a integração deste PR e submeter o relatório final ao docente antes do prazo limite (13/12 às 23h59).
  - **Impedimentos:** Nenhum.
- **Rodolfo Guzman:**
  - **Fiz:** Entreguei o pacote de evidências técnicas (quadro Kanban, criação das *issues* `produto-minimo`, tabelas Supabase, dados fictícios, resolução de autenticação Supabase Auth e publicação online em `https://catalco.netlify.app/`); apoiei a validação final da versão publicada e o fecho da Sprint 5.
  - **Vou fazer:** Rever e integrar o PR de fecho da Sprint 5 e preparar a demonstração final na defesa individual.
  - **Impedimentos:** Nenhum.
- **Briana Vicente:**
  - **Fiz:** Revi e integrei o **PR #48** (diária de 11/12 em `sprints/sprint-5.md`) e entreguei o inventário consolidado de alterações e evidências das Sprints 1 a 5 para o relatório final; participei na Revisão e Retrospectiva finais.
  - **Vou fazer:** Preparar a apresentação individual das contribuições de interface, ocorrências/testemunhas e auditoria WCAG 2.2 / Nielsen na defesa.
  - **Impedimentos:** Nenhum.
- **Elizandra Manuel:**
  - **Fiz:** Entreguei a documentação e as 12 capturas de evidência das minhas entregas (`README.md`, diagrama de classes, `database.ts`, Issue #2 Turmas, Issue #6 Medidas e movimentação no quadro Kanban) para integração no relatório final; participei na Revisão e Retrospectiva finais.
  - **Vou fazer:** Preparar a defesa individual sobre modelação, Turmas e Medidas Aplicadas.
  - **Impedimentos:** Nenhum.

### Dia 13/12/2026
*(Encerramento antecipado e validado em 12/12/2026 para garantir margem de segurança antes do prazo final de 13/12/2026 às 23h59.)*

---

## 3. Contribuições e Revisões da Sprint
| Membro | Contribuição na Sprint 5 (código/testes/docs + PR) | Revisão feita a um colega (PR) |
|---|---|---|
| **Milicrisney dos Santos** | Publicação da *tag* `sprint-4`, PR #45 e PR #48 (`sprints/sprint-5.md`), PR de fecho (`docs/fecho-sprint-5-e-readme-final`: `README.md` completo, correcções pós-auditoria, `processo.md` e fecho Sprint 5), Actividade 11 e montagem do Relatório Final em PDF. | Validação técnica, revisão de compilação e revisão das evidências/auditoria da equipa. |
| **Rodolfo Guzman** | Publicação online no Netlify (`https://catalco.netlify.app/`), PR #46 (módulo extra pós-MVP Relatório de Ocorrências por Turma — `RF12`) e pacote de capturas/evidências técnicas. | Revisão e validação do incremento final da Sprint 5 (PR de fecho). |
| **Briana Vicente** | PR #47 (`docs/auditoria-usabilidade-acessibilidade.md` — 10 heurísticas de Nielsen + 16 critérios WCAG 2.2) e inventário consolidado das Sprints 1 a 5. | Reviu e integrou o PR #48 (Milicrisney — diária 11/12). |
| **Elizandra Manuel** | Pacote de documentação e capturas das entregas (Turmas, Medidas, Diagrama de Classes, `database.ts` e Kanban) para o relatório final. | Reviu e integrou PR #44 (fecho Sprint 4), PR #45 (Milicrisney), PR #46 (Rodolfo) e PR #47 (Briana). |

---

## 4. Revisão da Sprint (Sprint Review)
- **O que foi demonstrado (Incremento final da Caderneta Digital — MVP completo + Extra Pós-MVP + Publicação Online):**
  - **Publicação online com persistência real:** aplicação publicada e operacional em **[https://catalco.netlify.app/](https://catalco.netlify.app/)** ligada ao projecto Supabase (`cadernetaDigital`) com 7 tabelas, políticas RLS activas e dados estritamente fictícios (Lei n.º 22/11);
  - **Módulo extra pós-MVP — Relatório de Ocorrências por Turma (`RF12` / Issue #11, PR #46):** nova página `RelatorioTurmasPage.tsx` (`/relatorios`, acesso restrito ao Coordenador de Turno) ligada a `relatoriosService.ts`, com filtro por intervalo de datas, cartões de resumo e tabela agregada por turma — respondendo directamente ao **3.º cenário de utilização** do enunciado;
  - **Auditoria formal de Usabilidade e Acessibilidade (PR #47) + correcções aplicadas:** avaliação das 10 heurísticas de Nielsen e 16 critérios WCAG 2.2 (`docs/auditoria-usabilidade-acessibilidade.md`), seguida pela correcção imediata dos pontos levantados (largura mínima do selector de estado das medidas em telemóvel, indicação `*` nos campos obrigatórios de Ocorrências e limpeza da `DashboardPage.tsx`);
  - **Documentação final completa no `README.md`:** documentação técnica de instalação/execução local, manual do utilizador por perfil, relatório de testes e link oficial do Netlify;
  - **Validação de *build*:** `npm run build` (`tsc -b && vite build`) concluído com **0 erros**.
- **Demonstração ao coordenador de turno:** A versão publicada em [https://catalco.netlify.app/](https://catalco.netlify.app/) e o fluxo completo dos 6 módulos (5 do MVP + Relatório por Turma) foram testados em computador e telemóvel. Em representação do coordenador de turno, o Product Owner (**Rodolfo Guzman**) validou a versão final para entrega.
- **Retorno recebido:** Incremento final aprovado sem defeitos críticos. Todos os requisitos do Produto Mínimo (`RF01`–`RF08`), o extra pós-MVP (`RF12`) e os requisitos não funcionais de responsividade, acessibilidade, segurança por perfil e dados fictícios foram cumpridos.

---

## 5. Retrospectiva da Sprint
- **O que correu bem:**
  - **Entrega acima do mínimo obrigatório:** além dos 5 módulos do MVP, a equipa entregou o módulo extra de Relatórios por Turma (`RF12`) e publicou a aplicação online no Netlify com base de dados Supabase real (+5 % de valorização);
  - **Ciclo real de qualidade:** a auditoria de Nielsen e WCAG 2.2 realizada pela Briana identificou limitações concretas (truncagem do estado em telemóvel e falta de `*` em campos obrigatórios) que foram corrigidas antes da entrega final;
  - **Forte ritmo de revisões:** na Sprint 5 a Elizandra reviu e integrou 4 PRs consecutivos (#44–#47) e a Briana reviu o PR #48, mantendo a `main` sempre verde e compilável.
- **O que precisa melhorar (lições aprendidas para projectos futuros):**
  - Distribuir mais cedo a recolha de evidências e capturas ao longo das sprints (em vez de concentrar a organização final nos últimos dois dias);
  - Garantir que todas as tarefas pós-MVP e operacionais entram desde o primeiro dia da sprint como *issues* ligadas por `Closes #n` no quadro Kanban.
- **Actualização do «Desafio a vigiar» no `processo.md`:** Concluída em `processo.md` com o balanço final da superação progressiva do desafio inicial de experiência prática no Kanban (Ahmad, Markkula e Oivo, 2013).

---

## 6. Medidas de Fluxo (Actividade 13)

| Medida | Valor na Sprint 5 |
|---|---|
| Trabalho em curso (WIP máximo atingido) | **3 itens** *(dias 10–11/12: publicação Netlify, módulo de Relatórios PR #46 e auditoria WCAG/Nielsen PR #47 em paralelo; limite WIP = 4)* |
| Débito (*Throughput* — itens concluídos na sprint) | **4 entregas concluídas** (Deploy Netlify, Módulo Relatórios PR #46, Auditoria WCAG/Nielsen PR #47 e Fecho Documentação/Ajustes/Relatório; 5 PRs integrados até à etiqueta `sprint-5`) |
| Idade do item mais antigo ainda em curso (*Work Item Age*) | **0** *(todas as entregas da Sprint 5 concluídas antes do prazo final)* |
| Tempo de ciclo (*Cycle Time*) de três entregas concluídas | **Deploy online no Netlify:** **~2 h** (10/12)<br>**Módulo Relatório por Turma (`PR #46`):** **~1 dia** (planeado 10/12 → integrado em 11/12)<br>**Auditoria Usabilidade & WCAG 2.2 (`PR #47`):** **~1,5 dias** (iniciada em 10/12 → integrada em 11/12) |

**Interpretação:** Na Sprint 5 o fluxo manteve-se estável e dentro do limite WIP (máximo 3 de 4), com tempos de ciclo curtos (entre 2 horas e 1,5 dias) e zero itens pendentes no encerramento. Ao longo das 5 sprints observa-se uma curva clara de maturidade ágil: de uma Sprint 1 sem quadro Kanban e uma Sprint 2 focada em organização documental (débito = 0 no quadro), passámos para 3 *issues* concluídas na Sprint 3, 4 *issues* concluídas na Sprint 4 (fecho do MVP) e 4 entregas de consolidação, qualidade, extra pós-MVP e publicação online na Sprint 5, totalizando mais de 45 Pull Requests revistos em equipa.
