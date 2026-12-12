# Caderneta Digital do Coordenador de Turno

> Aplicação web para o registo e acompanhamento de **ocorrências escolares**, das **medidas aplicadas** e do **histórico individual** dos alunos. Projecto integrador de **Engenharia de Software I** (ISPTEC).

![Estado](https://img.shields.io/badge/estado-conclu%C3%ADdo%20(MVP%20%2B%20extra)-brightgreen)
![Issues MVP](https://img.shields.io/badge/issues%20MVP-7-blue)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB)
![Supabase](https://img.shields.io/badge/base%20de%20dados-Supabase-3ECF8E)
![Netlify](https://img.shields.io/badge/deploy-Netlify-00C7B7)
![Dados](https://img.shields.io/badge/dados-fict%C3%ADcios%20em%20demo-lightgrey)

---

## Índice

1. [Sobre o projecto](#1-sobre-o-projecto)
2. [Objectivos do projecto](#2-objectivos-do-projecto)
3. [Funcionalidades principais](#3-funcionalidades-principais)
4. [Equipa de desenvolvimento](#4-equipa-de-desenvolvimento)
5. [Tecnologias utilizadas](#5-tecnologias-utilizadas)
6. [Metodologia de trabalho](#6-metodologia-de-trabalho)
7. [Actores e perfis](#7-actores-e-perfis)
8. [Requisitos funcionais](#8-requisitos-funcionais)
9. [Requisitos não funcionais](#9-requisitos-não-funcionais)
10. [Regras de negócio](#10-regras-de-negócio)
11. [Casos de uso e diagrama](#11-casos-de-uso-e-diagrama)
12. [Fluxo principal](#12-fluxo-principal)
13. [Modelo conceptual de dados](#13-modelo-conceptual-de-dados)
14. [Histórias de utilizador e issues](#14-histórias-de-utilizador-e-issues)
15. [Decisões de âmbito](#15-decisões-de-âmbito)
16. [Roadmap](#16-roadmap)
17. [Documentação técnica (como instalar e executar localmente)](#17-documentação-técnica-como-instalar-e-executar-localmente)
18. [Manual do utilizador](#18-manual-do-utilizador)
19. [Relatório de testes](#19-relatório-de-testes)
20. [Links do projecto](#20-links-do-projecto)
21. [Estado do projecto e privacidade](#21-estado-do-projecto-e-privacidade)
22. [Contribuidores](#22-contribuidores)

---

## 1. Sobre o projecto

A **Caderneta Digital do Coordenador de Turno** é um projecto integrador desenvolvido no âmbito da unidade curricular de **Engenharia de Software I**, no **ISPTEC**.

O projecto tem como objectivo desenvolver uma aplicação que facilite a gestão e o acompanhamento de informações escolares pelo Coordenador de Turno, permitindo:

- organizar os dados dos alunos;
- registar ocorrências escolares com **vários alunos** envolvidos;
- gerir medidas disciplinares;
- consultar o histórico individual de cada aluno, no computador ou no telemóvel.

O âmbito inicial é o **produto mínimo (MVP)**: 5 módulos, 8 requisitos funcionais e 7 issues. O restante fica planeado para fases posteriores (ver [Roadmap](#16-roadmap)).

---

## 2. Objectivos do projecto

| # | Objectivo |
|---|---|
| 1 | Facilitar a gestão de turmas e alunos. |
| 2 | Permitir o registo e acompanhamento de ocorrências escolares. |
| 3 | Registar medidas e decisões disciplinares. |
| 4 | Consultar o histórico de ocorrências e medidas aplicadas a cada aluno. |
| 5 | Melhorar a organização e o acesso à informação escolar. |

---

## 3. Funcionalidades principais

O produto mínimo obrigatório está dividido em **cinco módulos**:

| Módulo | Nome | Descrição | Requisitos | Issues |
|---|---|---|---|---|
| **1** | Autenticação e acesso por perfil | Acesso à aplicação através de palavra-passe, respeitando as permissões de cada perfil. | RF01 | 1 |
| **2** | Gestão de turmas e alunos | Criar, listar, editar e consultar turmas e alunos. | RF02, RF03 | 2, 3 |
| **3** | Registo de ocorrências escolares | Registar a descrição das ocorrências, testemunhas e intervenientes, associando vários alunos à mesma ocorrência. | RF04, RF05, RF06 | 4, 5 |
| **4** | Registo de medidas aplicadas | Associar medidas e decisões disciplinares aos alunos e acompanhar o seu estado. | RF07 | 6 |
| **5** | Consulta do histórico do aluno | Consultar todas as ocorrências e medidas associadas individualmente a cada aluno. | RF08 | 7 |

> **Nota de âmbito:** no MVP a **Turma** é a unidade base; a gestão completa de turnos, cursos e classes fica para mais tarde, e o acompanhamento detalhado do cumprimento das medidas é o RF09 (pós-MVP). No MVP cada medida tem apenas o campo de estado. Ver [Decisões de âmbito](#15-decisões-de-âmbito).

```mermaid
flowchart LR
    M1["Módulo 1<br/>Autenticação e perfis"] --> M2["Módulo 2<br/>Turmas e alunos"]
    M2 --> M3["Módulo 3<br/>Ocorrências"]
    M3 --> M4["Módulo 4<br/>Medidas aplicadas"]
    M4 --> M5["Módulo 5<br/>Histórico do aluno"]
```

---

## 4. Equipa de desenvolvimento

| Membro | Função |
|---|---|
| **Rodolfo** | Product Owner |
| **Milicrisney** | Scrum Master |
| **Briana** | Developer |
| **Elizandra** | Developer |

Perfis no GitHub na secção [Contribuidores](#22-contribuidores).

---

## 5. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| **React com TypeScript** | Desenvolvimento do Front-End da aplicação. |
| **Supabase** | Serviço de base de dados online. |
| **Netlify** | Hospedagem gratuita da aplicação. |
| **GitHub** | Alojamento do repositório e colaboração entre os membros da equipa. |
| **GitHub Projects** | Organização e acompanhamento das tarefas através do quadro Kanban. |

```mermaid
flowchart LR
    DEV["Equipa<br/>React + TypeScript"] -->|push| GH["GitHub<br/>repositório"]
    GH -->|deploy| NET["Netlify<br/>aplicação publicada"]
    NET <-->|dados| SUP[("Supabase<br/>base de dados")]
    GH --- GP["GitHub Projects<br/>quadro Kanban"]
    U(["Utilizador<br/>computador ou telemóvel"]) --> NET
```

---

## 6. Metodologia de trabalho

A equipa combina as metodologias **Scrum** e **Kanban** para organizar e acompanhar o desenvolvimento.

| Metodologia | Como é usada |
|---|---|
| **Scrum** | Trabalho organizado em **Sprints**, com planeamento, reuniões diárias, revisão e retrospectiva. |
| **Kanban** | Visualização do estado das tarefas e do fluxo de trabalho através do **GitHub Projects**. |

```mermaid
flowchart LR
    PB["Product Backlog<br/>issues no GitHub"] --> SP["Planeamento<br/>da Sprint"]
    SP --> SB["Sprint Backlog<br/>quadro Kanban"]
    SB --> DS["Reuniões diárias<br/>+ desenvolvimento"]
    DS --> INC["Incremento<br/>da aplicação"]
    INC --> REV["Revisão<br/>da Sprint"]
    REV --> RET["Retrospectiva"]
    RET --> PB
```

| Papel Scrum | Quem |
|---|---|
| Product Owner | Rodolfo |
| Scrum Master | Milicrisney |
| Developers | Briana e Elizandra |

---

## 7. Actores e perfis

### 7.1 Actores

Um actor representa um **papel externo** que interage directamente com o sistema. Todos os actores identificados para a Caderneta Digital são humanos.

| Actor | Tipo | O que quer fazer com o sistema | Fase |
|---|---|---|---|
| **Coordenador de Turno** | Humano | Gerir turmas e alunos; registar ocorrências e testemunhas/intervenientes; registar medidas aplicadas; consultar o histórico individual dos alunos (e, no pós-MVP, acompanhar cumprimento de medidas e contactos com encarregados). | MVP |
| **Professor** | Humano | Registar ocorrências escolares e consultar o histórico dos alunos pertencentes às suas turmas. | MVP |
| **Administrador** | Humano | Gerir utilizadores, perfis e permissões do sistema (além de dispor de acesso completo de gestão no MVP). | MVP / Pós-MVP |
| **Direcção Escolar** | Humano | Consultar relatórios e indicadores de ocorrências por turma. | Pós-MVP |
| **Encarregado de Educação** | Humano | Consultar o histórico disciplinar do seu educando. | Futuro |

> **Nota (quem não é actor):** o **Aluno** e o **Funcionário** (quando assiste a uma ocorrência como testemunha) fazem parte do contexto escolar, mas **não interagem directamente com o sistema** — os seus dados são registados pelo Coordenador de Turno ou pelo Professor. Por isso, não aparecem como actores no diagrama de casos de uso.

### 7.2 Perfis no sistema

| Perfil | Permissões principais | Fase |
|---|---|---|
| **Coordenador** | Acesso completo: turmas, alunos, ocorrências, testemunhas/intervenientes, medidas e histórico. | MVP |
| **Professor** | Regista ocorrências e consulta o histórico apenas dos alunos das suas turmas. | MVP |
| **Administrador** | Acesso completo à gestão escolar e gestão de utilizadores, perfis e permissões. | MVP (autenticação e gestão) / Pós-MVP (gestão de contas) |
| **Direcção** | Consulta de relatórios e indicadores de ocorrências por turma. | Pós-MVP |

---

## 8. Requisitos funcionais

Cada requisito funcional descreve uma acção realizada com o sistema na forma *«O sistema deve permitir que `<actor>` `<faça o quê>`.»*, indicando a parte dos pedidos ou cenários de utilização de onde derivou.

### 8.1 Produto mínimo (obrigatório)

| ID | Requisito funcional | De onde veio |
|---|---|---|
| **RF01** | O sistema deve permitir que o coordenador de turno, o professor e o administrador se autentiquem com e-mail e palavra-passe, restringindo o acesso às funcionalidades consoante o perfil. | «autenticação por palavra-passe, com acesso por perfil» |
| **RF02** | O sistema deve permitir que o coordenador de turno (e o administrador) crie, edite, liste e arquive turmas, com nome, ano/classe, curso e professor responsável. | «Gerir turnos, cursos, classes e turmas» / «gestão de turmas e alunos» |
| **RF03** | O sistema deve permitir que o coordenador de turno (e o administrador) registe, edite, liste, pesquise e associe alunos a uma turma activa, com nome, número de processo e data de nascimento. | «Registar e consultar alunos» |
| **RF04** | O sistema deve permitir que o coordenador de turno e o professor registem ocorrências escolares, associando um ou mais alunos à mesma ocorrência. | «Registar ocorrências escolares» / «Associar vários alunos a uma ocorrência» |
| **RF05** | O sistema deve permitir que o coordenador de turno e o professor registem a descrição detalhada de cada ocorrência, incluindo data, hora, local, tipo e relato dos acontecimentos. | «Descrever detalhadamente os acontecimentos» |
| **RF06** | O sistema deve permitir que o coordenador de turno (e o administrador) registe testemunhas e intervenientes (professores ou funcionários) associados a uma ocorrência, indicando o respectivo papel. | «Registar testemunhas e intervenientes» |
| **RF07** | O sistema deve permitir que o coordenador de turno (e o administrador) registe medidas e decisões disciplinares aplicadas aos alunos envolvidos numa ocorrência, indicando descrição, data e estado. | «Registar medidas e decisões» |
| **RF08** | O sistema deve permitir que o coordenador de turno e o professor consultem o histórico individual de cada aluno, apresentando todas as ocorrências e medidas associadas ordenadas da mais recente para a mais antiga. | «Consultar o histórico individual dos alunos» |

### 8.2 Requisitos adicionais (pós-MVP)

| ID | Requisito funcional | De onde veio |
|---|---|---|
| **RF09** | O sistema deve permitir que o coordenador de turno acompanhe e actualize o cumprimento detalhado das medidas disciplinares aplicadas. | «Acompanhar o cumprimento das medidas» |
| **RF10** | O sistema deve permitir que o coordenador de turno registe contactos realizados com os encarregados de educação. | «Registar contactos com encarregados» |
| **RF11** | O sistema deve permitir que o coordenador de turno registe e associe encarregados de educação aos respectivos alunos. | «Registar e associar encarregados de educação» |
| **RF12** | O sistema deve permitir que a direcção escolar (e o coordenador de turno) gere e consulte relatórios simples de ocorrências por turma. | «Gerar relatórios e indicadores» / Cenário 3 |
| **RF13** | O sistema deve permitir que o administrador gira contas de utilizadores, perfis e permissões de acesso no sistema. | «Gerir utilizadores e permissões» |

---

## 9. Requisitos não funcionais

Os requisitos não funcionais definem qualidades e restrições mensuráveis do sistema, classificados nas três famílias: **De produto**, **Organizacional** e **Externo**.

| ID | Requisito não funcional | Família | De onde veio |
|---|---|---|---|
| **RNF01** | O sistema deve funcionar no computador e no telemóvel (interface web responsiva), mantendo todas as funcionalidades operacionais sem necessidade de deslocação horizontal. | De produto (usabilidade) | «uma solução web que possa ser usada no computador e no telemóvel (responsiva)» |
| **RNF02** | A interface deve cumprir, pelo menos, o nível A das directrizes WCAG 2.2 (contraste adequado entre texto e fundo, etiquetas claras em todos os campos, texto alternativo em imagens informativas e navegação completa por teclado). | De produto (acessibilidade) | «seguir as regras de usabilidade (...) e de acessibilidade (WCAG 2.2)» |
| **RNF03** | Todos os formulários devem validar os dados introduzidos e mostrar mensagens de erro específicas que indiquem qual o problema e como corrigi-lo. | De produto (usabilidade) | «mostrar mensagens de erro que expliquem como corrigir o problema» |
| **RNF04** | O fluxo principal (registar ocorrência, associar alunos e registar medida) deve poder ser concluído em, no máximo, 3 ecrãs/passos de navegação após o início de sessão. | De produto (usabilidade) | «a interface deve ser amigável e seguir as regras de usabilidade (Nielsen)» |
| **RNF05** | As pesquisas e consultas de turmas, alunos e histórico individual devem apresentar resultados em menos de 3 segundos em condições normais de ligação. | De produto (desempenho) | Boas práticas de usabilidade e resposta interactiva |
| **RNF06** | As palavras-passe dos utilizadores devem ser guardadas cifradas com *hash* (através do Supabase Auth), nunca sendo armazenadas em texto simples. | De produto (segurança) | «autenticação por palavra-passe e acesso por perfil» |
| **RNF07** | O acesso às rotas e aos dados na base de dados deve ser restringido por perfil através de controlo de rotas e políticas *Row Level Security* (RLS), garantindo que os dados sensíveis dos alunos só são visíveis a perfis autorizados. | De produto (segurança) | «de modo que cada perfil só veja e faça o que lhe é permitido» |
| **RNF08** | A aplicação deve executar localmente a partir do código-fonte do repositório GitHub seguindo as instruções deste README, com publicação web opcional no Netlify. | Organizacional | «a aplicação deve executar localmente a partir do código do repositório» |
| **RNF09** | Todos os dados de alunos, encarregados de educação e funcionários utilizados em desenvolvimento, testes e demonstração devem ser exclusivamente fictícios, em cumprimento da Lei n.º 22/11 (Lei da Protecção de Dados Pessoais). | Externo | «devem ser fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho» |
| **RNF10** | Qualquer acesso futuro de encarregados de educação ao histórico do educando deve exigir autenticação dedicada e isolamento estrito aos dados do próprio educando, segundo a Lei n.º 22/11. | Externo | «em cumprimento da Lei n.º 22/11 (Lei da Protecção de Dados Pessoais)» |

---

## 10. Regras de negócio

As regras de negócio correspondem às regras próprias do funcionamento escolar que o sistema deve respeitar, independentemente da tecnologia utilizada.

| ID | Regra de negócio | De onde veio |
|---|---|---|
| **RN01** | Cada aluno deve possuir um número de processo único e estar associado a uma turma activa. | «organizar os dados dos alunos» / Decisões de âmbito |
| **RN02** | Uma ocorrência escolar deve envolver, pelo menos, um aluno e pode envolver vários alunos em simultâneo, mesmo de turmas diferentes. | Cenário 1: «três alunos de turmas diferentes envolvem-se numa discussão» |
| **RN03** | Cada pessoa adicional associada a uma ocorrência (professor ou funcionário) deve ter um papel definido: «testemunha» ou «interveniente». | «Registar testemunhas e intervenientes» / Cenário 1 |
| **RN04** | Cada medida disciplinar é aplicada individualmente a um aluno envolvido numa ocorrência e deve possuir um dos seguintes estados: «aplicada», «em cumprimento» ou «cumprida». | «Registar medidas e decisões» / Cenário 2 / Decisões de âmbito |
| **RN05** | Um professor só pode consultar e associar alunos e ocorrências pertencentes às suas próprias turmas; o coordenador de turno tem acesso a todas as turmas. | «acesso por perfil, de modo que cada perfil só veja e faça o que lhe é permitido» |
| **RN06** | Apenas o coordenador de turno (e o administrador) podem gerir turmas, gerir alunos, registar testemunhas/intervenientes e aplicar ou actualizar medidas disciplinares. | Responsabilidades do coordenador de turno e matriz de perfis |
| **RN07** | Uma turma arquivada preserva o histórico dos seus alunos e ocorrências, não devendo receber novas associações de alunos. | Integridade do histórico escolar |

---

## 11. Casos de uso e diagrama

### 11.1 Casos de uso identificados

Cada caso de uso representa um **objectivo completo** que um actor pretende atingir com o sistema. A autenticação (`RF01`) é uma pré-condição geral de todos os casos de uso, e não um caso de uso autónomo.

| ID | Caso de uso | Actor principal | Fase | Requisitos e regras |
|---|---|---|---|---|
| **UC01** | Gerir turmas | Coordenador de Turno | MVP | RF02, RN06, RN07, RNF01, RNF07 |
| **UC02** | Gerir alunos | Coordenador de Turno | MVP | RF03, RN01, RN06, RNF01, RNF07, RNF09 |
| **UC03** | Registar ocorrência | Coordenador de Turno, Professor | MVP | RF04, RF05, RN02, RN05, RNF01, RNF03, RNF04 |
| **UC04** | Registar testemunha ou interveniente | Coordenador de Turno | MVP | RF06, RN03, RN06, RNF03 |
| **UC05** | Registar medida aplicada | Coordenador de Turno | MVP | RF07, RN04, RN06, RNF01, RNF03, RNF04 |
| **UC06** | Consultar histórico do aluno | Coordenador de Turno, Professor | MVP | RF08, RN05, RNF01, RNF05, RNF07 |
| **UC07** | Acompanhar cumprimento de medidas | Coordenador de Turno | Pós-MVP | RF09, RN04, RN06 |
| **UC08** | Registar contacto com encarregado | Coordenador de Turno | Pós-MVP | RF10 |
| **UC09** | Associar encarregado ao aluno | Coordenador de Turno | Pós-MVP | RF11 |
| **UC10** | Consultar relatório de ocorrências por turma | Direcção Escolar | Pós-MVP | RF12 |
| **UC11** | Gerir utilizadores e permissões | Administrador | Pós-MVP | RF13, RNF06, RNF07 |
| **UC12** | Consultar histórico do educando | Encarregado de Educação | Futuro | RNF10 |

### 11.2 Expressões rejeitadas

As expressões seguintes foram analisadas mas **não entram como casos de uso** no diagrama:

| Expressão rejeitada | Porque não é um caso de uso |
|---|---|
| **Autenticar-se / Terminar sessão** | Ninguém acede à Caderneta apenas para entrar ou sair do sistema: a autenticação (`RF01`) é uma **pré-condição** para executar os outros casos de uso. |
| **Associar aluno à turma** | É um passo obrigatório dentro de «Gerir alunos» (`RN01`); sozinho, não satisfaz um objectivo independente do utilizador. |
| **Associar alunos à ocorrência** | É um passo obrigatório dentro de «Registar ocorrência» (`RN02`), não um comportamento partilhado por vários casos de uso. |
| **Definir estado da medida** | É apenas o preenchimento de um atributo obrigatório dentro de «Registar medida aplicada» (`RN04`). |
| **Pesquisar aluno** | É um passo auxiliar dentro de «Consultar histórico do aluno» (e «Gerir alunos»), e não um objectivo final autónomo. |
| **Gravar ocorrência na base de dados** | Descreve trabalho interno do sistema, e não um objectivo do actor. |

### 11.3 Diagrama de casos de uso

**Legenda:** elipses a verde representam os casos de uso do **produto mínimo obrigatório (MVP)**; elipses a cinzento tracejado representam funcionalidades **pós-MVP / futuras**. Apenas se usa `«extend»` entre `UC04` e `UC03` por se tratar de um comportamento opcional e condicionado a existir testemunha ou interveniente. Todos os casos de uso têm como pré-condição geral a autenticação por perfil (`RF01`).

![Diagrama de casos de uso da Caderneta Digital](docs/img/diagrama-caso-de-uso.jpg)

| Caso de uso que estende | Relação | Caso de uso base | Motivo |
|---|---|---|---|
| UC04: Registar testemunha ou interveniente | `«extend»` | UC03: Registar ocorrência | Opcional: apenas ocorre quando houve professores ou funcionários presentes na ocorrência (`RF06`, `RN03`), e apenas pelo Coordenador de Turno (`RN06`). |

### 11.4 Especificação dos casos de uso principais

Foram especificados em detalhe os dois casos de uso que constituem o núcleo do negócio da Caderneta Digital, aplicam regras de negócio críticas e possuem fluxos alternativos relevantes.

#### UC03: Registar ocorrência

| Campo | Descrição |
|---|---|
| **Identificador e nome** | UC03: Registar ocorrência |
| **Actor principal** | Coordenador de Turno ou Professor |
| **Actores secundários** | Nenhum. Os alunos envolvidos e eventuais funcionários testemunhas não interagem directamente com o sistema neste caso de uso. |
| **Descrição breve** | O actor regista uma ocorrência escolar com a respectiva descrição detalhada e associa um ou mais alunos envolvidos. |
| **Pré-condições** | O utilizador entrou no sistema (`RF01`). Existem turmas activas e alunos registados (`UC01` e `UC02`). |
| **Fluxo principal** | 1. O actor indica que pretende registar uma nova ocorrência.<br>2. O sistema apresenta os campos da ocorrência (data, hora, local, tipo e relato) e a lista de alunos acessíveis ao perfil do actor (`RN05`).<br>3. O actor preenche os dados da ocorrência e selecciona um ou mais alunos envolvidos.<br>4. O sistema verifica que os campos obrigatórios estão preenchidos, que foi seleccionado pelo menos um aluno (`RN02`) e que o actor tem permissão sobre todos os alunos seleccionados (`RN05`).<br>5. O sistema regista a ocorrência, associa os alunos seleccionados e grava o autor do registo.<br>6. O sistema confirma o registo e apresenta a ocorrência na lista. |
| **Fluxos alternativos** | **4a.** Falta algum campo obrigatório (data, local, tipo ou relato): o sistema não guarda o registo, mostra uma mensagem clara indicando o campo em falta e como corrigir (`RNF03`) e regressa ao passo 3.<br>**4b.** Nenhum aluno foi seleccionado (`RN02`): o sistema informa que a ocorrência exige pelo menos um aluno e regressa ao passo 3.<br>**4c.** Um professor tenta associar um aluno de uma turma que não lhe pertence (`RN05`): o sistema bloqueia a operação, informa a restrição de perfil (`RNF07`) e o caso de uso termina.<br>**6a.** O coordenador de turno pretende registar testemunhas ou intervenientes (`RN06`): executa-se o caso de uso estendido `UC04: Registar testemunha ou interveniente`. |
| **Pós-condições** | A ocorrência fica registada e associada a cada aluno envolvido, passando a constar no respectivo histórico individual (`UC06`). |
| **Regras de negócio** | RN02, RN03, RN05, RN06 |
| **Requisitos não funcionais** | RNF01, RNF02, RNF03, RNF04, RNF07, RNF09 |

#### UC05: Registar medida aplicada

| Campo | Descrição |
|---|---|
| **Identificador e nome** | UC05: Registar medida aplicada |
| **Actor principal** | Coordenador de Turno |
| **Actores secundários** | Nenhum. |
| **Descrição breve** | O coordenador de turno regista uma medida ou decisão disciplinar aplicada a um aluno envolvido numa ocorrência e define o seu estado. |
| **Pré-condições** | O coordenador de turno (ou administrador) entrou no sistema (`RF01`, `RN06`). Existe pelo menos uma ocorrência registada com aluno associado (`UC03`). |
| **Fluxo principal** | 1. O coordenador indica que pretende registar uma medida disciplinar.<br>2. O sistema apresenta as ocorrências com alunos envolvidos e pede a descrição, a data e o estado da medida.<br>3. O coordenador selecciona o par aluno–ocorrência, preenche a descrição e a data, e escolhe o estado («aplicada», «em cumprimento» ou «cumprida»).<br>4. O sistema verifica que o actor tem perfil autorizado (`RN06`), que o par aluno–ocorrência é válido e que o estado escolhido pertence à lista válida (`RN04`).<br>5. O sistema regista a medida associada ao aluno naquela ocorrência.<br>6. O sistema confirma o registo e actualiza a listagem de medidas. |
| **Fluxos alternativos** | **4a.** Faltam campos obrigatórios (descrição, data ou aluno–ocorrência): o sistema não regista a medida, indica claramente como corrigir (`RNF03`) e regressa ao passo 3.<br>**4b.** O estado indicado não é válido (`RN04`): o sistema rejeita o registo e pede a selecção de um estado válido.<br>**4c.** Um utilizador sem perfil de coordenador ou administrador tenta aceder à funcionalidade (`RN06`): o sistema bloqueia o acesso (`RNF07`) e o caso de uso termina. |
| **Pós-condições** | A medida fica registada com o seu estado e passa a aparecer no histórico individual do aluno (`UC06`). |
| **Regras de negócio** | RN04, RN06 |
| **Requisitos não funcionais** | RNF01, RNF02, RNF03, RNF04, RNF07, RNF09 |

---

## 12. Fluxo principal

Fluxo do Coordenador, desde o login até à consulta do histórico (o caminho mais curto e mais frequente do produto).

```mermaid
flowchart TD
    A([Início]) --> B[Iniciar sessão<br/>utilizador/e-mail + palavra-passe]
    B --> C{Credenciais<br/>válidas?}
    C -- Não --> B
    C -- Sim --> D[Painel de acordo com o perfil]

    D --> E{Turma e alunos<br/>já registados?}
    E -- Não --> F[Gerir turmas<br/>RF02]
    F --> G[Gerir alunos<br/>RF03]
    G --> H
    E -- Sim --> H[Registar ocorrência<br/>data, hora, local, tipo e relato<br/>RF04, RF05]

    H --> I[Associar um ou mais alunos<br/>à ocorrência]
    I --> J{Houve testemunhas<br/>ou intervenientes?}
    J -- Sim --> K[Associar professores/funcionários<br/>e indicar o papel<br/>RF06]
    J -- Não --> L
    K --> L[Registar medida por aluno envolvido<br/>descrição, data e estado<br/>RF07]

    L --> M{Mais alunos<br/>por tratar?}
    M -- Sim --> L
    M -- Não --> N[Ocorrência guardada<br/>e visível no histórico dos alunos]

    N --> O[Consultar histórico do aluno<br/>mais recente primeiro<br/>RF08]
    O --> P([Fim / Terminar sessão])
```

### Passos e critérios

| # | Passo | Perfil | Critério de aceitação principal |
|---|---|---|---|
| 1 | Autenticar | Todos | Acessos sem autenticação são bloqueados. |
| 2 | Criar turma / registar aluno | Coordenador | Aluno associado a uma turma activa. |
| 3 | Registar ocorrência | Coordenador, Professor | Data, hora, local, tipo e descrição detalhada. |
| 4 | Associar alunos | Coordenador, Professor | Um ou mais alunos na mesma ocorrência. |
| 5 | Registar testemunhas | Coordenador | Testemunha ou interveniente, ligado à ocorrência. |
| 6 | Registar medida | Coordenador | Descrição, data e estado; visível no histórico. |
| 7 | Consultar histórico | Coordenador, Professor (turmas próprias) | Ordenado por data; funciona em computador e telemóvel. |

---

## 13. Modelo conceptual de dados

> Proposta de partida derivada dos requisitos, a implementar na base de dados **Supabase**. Ajustar ao esquema real.

```mermaid
erDiagram
    UTILIZADOR ||--o{ OCORRENCIA : regista
    TURMA ||--o{ ALUNO : contem
    OCORRENCIA ||--|{ ALUNO_OCORRENCIA : envolve
    ALUNO ||--o{ ALUNO_OCORRENCIA : participa
    ALUNO_OCORRENCIA ||--o{ MEDIDA : origina
    OCORRENCIA ||--o{ PARTICIPANTE : tem
    UTILIZADOR ||--o{ PARTICIPANTE : actua_como

    UTILIZADOR {
        int id PK
        string nome
        string email
        string palavra_passe_hash
        string perfil
    }
    TURMA {
        int id PK
        string nome
        string ano_classe
        string curso
        boolean arquivada
    }
    ALUNO {
        int id PK
        string nome
        date data_nascimento
        string numero_processo
        int turma_id FK
    }
    OCORRENCIA {
        int id PK
        date data
        time hora
        string local
        string tipo
        text descricao
        int registada_por FK
    }
    ALUNO_OCORRENCIA {
        int id PK
        int aluno_id FK
        int ocorrencia_id FK
    }
    PARTICIPANTE {
        int id PK
        int ocorrencia_id FK
        int utilizador_id FK
        string papel
    }
    MEDIDA {
        int id PK
        int aluno_ocorrencia_id FK
        string descricao
        date data
        string estado
    }
```

---

## 14. Histórias de utilizador e issues

Cada história é uma **issue** no GitHub. As 7 issues do produto mínimo levam a etiqueta `produto-minimo`.

| Issue | História | Requisito | Dependência |
|---|---|---|---|
| **1** | Autenticação e perfis | RF01 | — |
| **2** | Gestão de turmas | RF02 | 1 |
| **3** | Gestão de alunos | RF03 | 1, 2 |
| **4** | Registo de ocorrências | RF04, RF05 | 1, 3 |
| **5** | Testemunhas e intervenientes | RF06 | 4 |
| **6** | Registo de medidas aplicadas | RF07 | 4 |
| **7** | Histórico individual do aluno | RF08 | 4, 6 |

### Ordem de implementação

```mermaid
flowchart LR
    I1["#1 Autenticação<br/>e perfis"] --> I2["#2 Turmas"]
    I2 --> I3["#3 Alunos"]
    I3 --> I4["#4 Ocorrências"]
    I4 --> I5["#5 Testemunhas"]
    I4 --> I6["#6 Medidas"]
    I5 --> I7["#7 Histórico<br/>do aluno"]
    I6 --> I7
```

**Justificação:** sem autenticação não há segurança nem controlo de acesso; sem turmas e alunos não faz sentido registar ocorrências; as medidas respondem ao segundo cenário de uso; o histórico fecha o ciclo do produto mínimo.

---

## 15. Decisões de âmbito

| Pedido | Decisão | Justificação |
|---|---|---|
| Agendar reuniões | Adiar | Não é essencial ao fluxo de ocorrências e medidas; aumenta muito a complexidade. |
| Enviar notificações e lembretes | Adiar | Depende de serviços externos (e-mail ou SMS) e de mais infra-estrutura. |
| Gestão completa de turnos, cursos e classes | Simplificar | No MVP basta o conceito de **Turma**; os restantes níveis ficam para mais tarde. |
| Relatórios avançados e indicadores | Adiar (parcial) | Um relatório simples por turma entra no pós-MVP; indicadores complexos ficam para depois. |
| Acesso do Encarregado de Educação | Adiar | Exige autenticação adicional e cuidados de privacidade (Lei 22/11). |

**Acrescentado ao âmbito:** campo **estado da medida** (aplicada / em cumprimento / cumprida) e **pesquisa rápida** de alunos por nome ou número de processo.

---

## 16. Roadmap

| Fase | Conteúdo | Issues | Estado |
|---|---|---|---|
| **MVP** | Autenticação, turmas, alunos, ocorrências, testemunhas, medidas e histórico | 1 a 7 | Concluído |
| **Pós-MVP A** | Acompanhamento do cumprimento das medidas | 8 | Planeado |
| **Pós-MVP B** | Contactos e associação de encarregados de educação | 9, 10 | Planeado |
| **Pós-MVP C** | Relatório simples de ocorrências por turma (`RF12`) | 11 | Concluído (PR #46) |
| **Pós-MVP D** | Gestão de utilizadores e permissões (Administrador) | 12 | Planeado |
| **Futuro** | Acesso do Encarregado ao histórico do educando, reuniões, notificações | — | Em análise |

---

## 17. Documentação técnica (como instalar e executar localmente)

### Pré-requisitos
- **Node.js** 18+ e **npm** 9+;
- **Git** instalado;
- Conta/projecto **Supabase** (com as tabelas e políticas RLS criadas a partir de `supabase/schema.sql` e dados fictícios de `supabase/seed.sql`). Sem `.env`, a aplicação arranca em **modo de demonstração local offline** para teste de autenticação e rotas por perfil.

### Instalação e execução local
```bash
# 1. Clonar o repositório
git clone https://github.com/Bellbelliones/catal.git
cd catal

# 2. Instalar dependências
npm install

# 3. Configurar as variáveis de ambiente (Supabase)
cp .env.example .env
# Preencher no .env:
# VITE_SUPABASE_URL=<URL do projecto Supabase>
# VITE_SUPABASE_ANON_KEY=<chave pública anon do Supabase>

# 4. Arrancar a aplicação em modo de desenvolvimento
npm run dev

# 5. Validar compilação TypeScript e build de produção
npm run build
```

### Arquitectura do código
- `src/context/AuthContext.tsx` e `src/lib/permissions.ts` — autenticação (Supabase Auth + modo demonstração offline) e matriz de permissões por perfil (`coordenador`, `professor`, `administrador`).
- `src/components/ProtectedRoute.tsx` e `src/components/AppLayout.tsx` — protecção de rotas e navegação responsiva adaptada ao perfil.
- `src/services/` — camada de acesso ao Supabase (`turmasService.ts`, `alunosService.ts`, `ocorrenciasService.ts`, `medidasService.ts`, `historicoService.ts`, `relatoriosService.ts`).
- `src/pages/` — páginas dos 5 módulos do MVP e do módulo extra pós-MVP (`LoginPage.tsx`, `DashboardPage.tsx`, `TurmasPage.tsx`, `AlunosPage.tsx`, `OcorrenciasPage.tsx`, `MedidasPage.tsx`, `HistoricoAlunoPage.tsx`, `RelatorioTurmasPage.tsx`).
- `supabase/schema.sql` e `supabase/seed.sql` — 7 tabelas relacionais, políticas *Row Level Security* (RLS) e dados fictícios de demonstração.

| Ambiente | Onde | Dados |
|---|---|---|
| Desenvolvimento | Máquina local (`http://localhost:5173`) | Estritamente fictícios |
| Publicação online | [https://catalco.netlify.app/](https://catalco.netlify.app/) (Netlify + Supabase) | Estritamente fictícios |

> **Dados:** em desenvolvimento, testes e demonstração usam-se **apenas dados fictícios** (Lei n.º 22/11). Nunca carregar dados reais de alunos.

---

## 18. Manual do utilizador

1. **Iniciar sessão (`/login`):** aceda à aplicação (localmente ou em [https://catalco.netlify.app/](https://catalco.netlify.app/)) e introduza o e-mail e a palavra-passe da conta fictícia atribuída ao seu perfil (**Coordenador de Turno**, **Professor** ou **Administrador**).
2. **Painel inicial (`/`):** após autenticação, são mostrados apenas os módulos autorizados para o seu perfil:
   - **Coordenador de Turno:** Turmas, Alunos, Ocorrências, Medidas, Histórico e Relatórios por Turma.
   - **Professor:** Ocorrências (apenas para alunos das suas turmas) e Histórico (apenas alunos das suas turmas).
   - **Administrador:** Turmas, Alunos, Ocorrências, Medidas e Histórico.
3. **Gestão de Turmas (`/turmas`):** crie novas turmas indicando nome, ano/classe, curso e professor responsável; pesquise, filtre por estado (Activas, Arquivadas, Todas), edite, arquive (preservando o histórico) ou elimine turmas sem alunos associados.
4. **Gestão de Alunos (`/alunos`):** registe alunos (nome, número de processo único, data de nascimento e turma activa), pesquise por nome ou n.º de processo, filtre por turma e edite registos existentes.
5. **Registo de Ocorrências e Testemunhas (`/ocorrencias`):** preencha os campos obrigatórios (`*`: data, local, tipo, descrição e pelo menos um aluno envolvido), opcionalmente indique hora e adicione uma ou mais pessoas com o papel **Testemunha** ou **Interveniente**, e clique em **Registar ocorrência**.
6. **Medidas Aplicadas (`/medidas`):** seleccione uma ocorrência, escolha o aluno envolvido, descreva a medida, indique data e estado (**Aplicada**, **Em cumprimento** ou **Cumprida**). Na tabela inferior pode filtrar por aluno e actualizar directamente o estado de cada medida.
7. **Histórico Individual do Aluno (`/historico`):** pesquise um aluno por nome/n.º de processo ou filtre por turma, seleccione o aluno para ver a sua ficha, cartões de resumo quantitativo e a cronologia completa de ocorrências, participantes e medidas (mais recente primeiro), com filtros locais e botão **Imprimir**.
8. **Relatório de Ocorrências por Turma (`/relatorios` — Coordenador):** filtre opcionalmente por data inicial e data final para consultar o total de ocorrências distintas e o resumo agregado por turma.

---

## 19. Relatório de testes

- **Compilação estática e *build* de produção:** `npm run build` (`tsc -b && vite build`) executado após todas as integrações com **0 erros** de TypeScript ou empacotamento.
- **Testes funcionais ponta a ponta (local e Netlify + Supabase):**
  - Autenticação por perfil e bloqueio de rotas não autorizadas (ex.: Professor redireccionado/bloqueado ao tentar aceder a `/turmas` ou `/medidas`).
  - Criação, edição, pesquisa e arquivamento de turmas (`RF02`) e registo/pesquisa de alunos com validação de número de processo único (`RF03`).
  - Registo de ocorrências com vários alunos e validação de política RLS por professor (`RF04`, `RF05`) e associação opcional de testemunhas/intervenientes sem duplicação (`RF06`).
  - Registo e actualização de estado de medidas aplicadas (`RF07`), consulta do histórico ordenado cronologicamente incluindo alunos sem ocorrências (`RF08`), e geração de relatório agregado por turma (`RF12`).
- **Auditoria de Usabilidade (10 Heurísticas de Nielsen) e Acessibilidade (WCAG 2.2):** realizada pela equipa e documentada integralmente em [`docs/auditoria-usabilidade-acessibilidade.md`](docs/auditoria-usabilidade-acessibilidade.md), incluindo medições reais de contraste (17,06:1 no texto principal, 7,58:1 no texto secundário e 6,70:1 nos botões primários), zoom a 200%, navegação por teclado (`Tab`/`Espaço`) com foco visível (`outline: 3px`) e verificação em computador e telemóvel.
- **Melhorias aplicadas após a auditoria:** correcção da largura mínima do selector de estado das medidas em ecrãs móveis (`MedidasPage.tsx` / `index.css`), inclusão de marcação visual explícita `*` nos campos obrigatórios de `OcorrenciasPage.tsx`, e limpeza de texto residual na `DashboardPage.tsx`.

---

## 20. Links do projecto

| Recurso | Ligação |
|---|---|
| Repositório GitHub | [github.com/Bellbelliones/catal](https://github.com/Bellbelliones/catal) |
| GitHub Projects (Kanban) | [github.com/users/Bellbelliones/projects/1](https://github.com/users/Bellbelliones/projects/1) |
| Lista de issues | [github.com/Bellbelliones/catal/issues](https://github.com/Bellbelliones/catal/issues) |
| Aplicação publicada (Netlify) | [https://catalco.netlify.app/](https://catalco.netlify.app/) |
| Auditoria Usabilidade & WCAG 2.2 | [docs/auditoria-usabilidade-acessibilidade.md](docs/auditoria-usabilidade-acessibilidade.md) |
| Etiqueta do MVP | `produto-minimo` |

---

## 21. Estado do projecto e privacidade

O **Produto Mínimo Obrigatório (5 módulos, 8 requisitos funcionais e 7 issues)** e a melhoria pós-MVP **Relatório de Ocorrências por Turma (`RF12`)** encontram-se **concluídos, testados e publicados online** no Netlify com persistência em Supabase.

| Tema | Regra |
|---|---|
| Dados em desenvolvimento e demonstração | Apenas **dados fictícios**, para preservar a privacidade dos intervenientes (Lei n.º 22/11). |
| Dados dos alunos | São sensíveis e só visíveis aos perfis autorizados (controlo de rotas + políticas RLS). |
| Acesso do Encarregado de Educação | Adiado; exige autenticação adicional e cuidados de privacidade (Lei n.º 22/11). |

---

## 22. Contribuidores

Obrigado a todos os que tornam a Caderneta possível.

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/milicrisneydossantos">
        <img src="https://github.com/milicrisneydossantos.png" width="90" alt="milicrisneydossantos"/><br/>
        <sub><b>milicrisneydossantos</b></sub><br/>
        <sub>Scrum Master</sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/ElizandraManuel">
        <img src="https://github.com/ElizandraManuel.png" width="90" alt="Elizandra Manuel"/><br/>
        <sub><b>Elizandra Manuel</b></sub><br/>
        <sub>Developer</sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Bellbelliones">
        <img src="https://github.com/Bellbelliones.png" width="90" alt="Bellbelliones"/><br/>
        <sub><b>Bellbelliones</b></sub><br/>
        <sub>Product Owner</sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/brianavicente000-prog">
        <img src="https://github.com/brianavicente000-prog.png" width="90" alt="brianavicente000-prog"/><br/>
        <sub><b>brianavicente000-prog</b></sub><br/>
        <sub>Developer</sub>
      </a>
    </td>
  </tr>
</table>

---

<sub>Projecto académico desenvolvido no ISPTEC. Os dados utilizados em desenvolvimento e demonstração são fictícios.</sub>
