# Caderneta Digital do Coordenador de Turno

> Aplicação web para o registo e acompanhamento de **ocorrências escolares**, das **medidas aplicadas** e do **histórico individual** dos alunos. Projecto integrador de **Engenharia de Software I** (ISPTEC).

![Estado](https://img.shields.io/badge/estado-em%20desenvolvimento-yellow)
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
10. [Diagrama de casos de uso](#10-diagrama-de-casos-de-uso)
11. [Fluxo principal](#11-fluxo-principal)
12. [Modelo conceptual de dados](#12-modelo-conceptual-de-dados)
13. [Histórias de utilizador e issues](#13-histórias-de-utilizador-e-issues)
14. [Decisões de âmbito](#14-decisões-de-âmbito)
15. [Roadmap](#15-roadmap)
16. [Como executar localmente](#16-como-executar-localmente)
17. [Links do projecto](#17-links-do-projecto)
18. [Estado do projecto e privacidade](#18-estado-do-projecto-e-privacidade)
19. [Contribuidores](#19-contribuidores)

---

## 1. Sobre o projecto

A **Caderneta Digital do Coordenador de Turno** é um projecto integrador desenvolvido no âmbito da unidade curricular de **Engenharia de Software I**, no **ISPTEC**.

O projecto tem como objectivo desenvolver uma aplicação que facilite a gestão e o acompanhamento de informações escolares pelo Coordenador de Turno, permitindo:

- organizar os dados dos alunos;
- registar ocorrências escolares com **vários alunos** envolvidos;
- gerir medidas disciplinares;
- consultar o histórico individual de cada aluno, no computador ou no telemóvel.

O âmbito inicial é o **produto mínimo (MVP)**: 5 módulos, 8 requisitos funcionais e 7 issues. O restante fica planeado para fases posteriores (ver [Roadmap](#15-roadmap)).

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

> **Nota de âmbito:** no MVP a **Turma** é a unidade base; a gestão completa de turnos, cursos e classes fica para mais tarde, e o acompanhamento detalhado do cumprimento das medidas é o RF09 (pós-MVP). No MVP cada medida tem apenas o campo de estado. Ver [Decisões de âmbito](#14-decisões-de-âmbito).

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

Perfis no GitHub na secção [Contribuidores](#19-contribuidores).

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

| Actor | Descrição |
|---|---|
| **Coordenador de Turno** | Utilizador principal. Regista ocorrências, aplica medidas e consulta o histórico dos alunos. |
| **Professor** | Pode registar ocorrências ou aparecer como testemunha. Acesso mais limitado. |
| **Funcionário** | Aparece principalmente como testemunha de ocorrências (sem perfil no sistema). |
| **Encarregado de Educação** | É contactado pelo coordenador. Numa fase posterior poderá consultar o histórico do educando. |
| **Direcção Escolar** | Pede resumos e indicadores, sobretudo no fim do trimestre. |
| **Administrador** | Gere os utilizadores e as permissões do sistema. |

### 7.2 Perfis no sistema

| Perfil | Permissões principais | Fase |
|---|---|---|
| **Coordenador** | Acesso completo: turmas, alunos, ocorrências, medidas e histórico. | MVP |
| **Professor** | Regista ocorrências e é associado como testemunha. Consulta limitada aos alunos das suas turmas. | MVP |
| **Administrador** | Gestão de utilizadores, perfis e autenticação. | MVP (autenticação) / pós-MVP (gestão) |
| **Direcção** | Consulta de relatórios e indicadores. | Pós-MVP |

---

## 8. Requisitos funcionais

### 8.1 Produto mínimo (obrigatório)

| ID | Requisito |
|---|---|
| **RF01** | Autenticação por palavra-passe com acesso controlado por perfil. |
| **RF02** | Gestão de turmas (criar, editar, listar e associar a cursos/classes quando necessário). |
| **RF03** | Gestão de alunos (registar, editar, listar e associar a turmas). |
| **RF04** | Registo de ocorrências escolares, com possibilidade de associar vários alunos à mesma ocorrência. |
| **RF05** | Descrição detalhada da ocorrência (data, local, relato dos acontecimentos e tipo). |
| **RF06** | Registo de testemunhas e intervenientes (professores ou funcionários). |
| **RF07** | Registo das medidas e decisões aplicadas aos alunos envolvidos. |
| **RF08** | Consulta do histórico individual do aluno (ocorrências e medidas associadas). |

### 8.2 Requisitos adicionais (pós-MVP)

| ID | Requisito |
|---|---|
| **RF09** | Acompanhamento do cumprimento das medidas aplicadas. |
| **RF10** | Registo de contactos realizados com os encarregados de educação. |
| **RF11** | Associação de encarregados de educação aos alunos. |
| **RF12** | Geração de relatórios simples de ocorrências por turma. |
| **RF13** | Gestão de utilizadores e permissões (perfil Administrador). |

---

## 9. Requisitos não funcionais

| Categoria | Requisito |
|---|---|
| **Usabilidade** | Interface simples, utilizável sem formação formal. |
| | Formulários com validação clara e mensagens de erro compreensíveis. |
| | Fluxo principal (registar ocorrência → associar alunos → registar medida) com poucos passos. |
| **Acessibilidade** | Cumprir, pelo menos, o nível **A das WCAG 2.2** (contraste, labels e navegação por teclado). |
| | Funcionar bem no computador e no telemóvel (responsiva). |
| **Segurança** | Palavras-passe guardadas com **hash**. |
| | Acesso às funcionalidades controlado por perfil. |
| | Dados dos alunos são sensíveis e só visíveis a perfis autorizados. |
| | Protecção contra ataques comuns (validação de inputs, CSRF, etc.). |
| **Outros** | Usar **dados fictícios** em desenvolvimento e demonstração. |
| | A aplicação executa localmente a partir do código do repositório. |

---

## 10. Diagrama de casos de uso

**Legenda:** nós arredondados a azul são casos de uso do **MVP**; a cinzento tracejado são **pós-MVP**. As setas tracejadas representam relações `«include»` / `«extend»`. Todos os casos de uso exigem **Autenticar-se (RF01)** como pré-condição.

```mermaid
flowchart LR
    COORD(["Coordenador"])
    PROF(["Professor"])
    ADMIN(["Administrador"])
    DIR(["Direcção"])
    ENC(["Encarregado de Educação<br/>(fase posterior)"])

    subgraph SIS["Sistema Caderneta"]
        direction LR

        subgraph MVP["Produto mínimo"]
            direction TB
            UC01(["Autenticar-se<br/>RF01"])
            UC02(["Terminar sessão<br/>RF01"])
            UC03(["Gerir turmas<br/>RF02"])
            UC04(["Gerir alunos<br/>RF03"])
            UC05(["Registar ocorrência<br/>RF04, RF05"])
            UC06(["Registar medida aplicada<br/>RF07"])
            UC07(["Consultar histórico do aluno<br/>RF08"])

            UC08(["Associar aluno à turma"])
            UC09(["Associar alunos à ocorrência"])
            UC10(["Registar testemunha ou interveniente<br/>RF06"])
            UC11(["Definir estado da medida"])
            UC12(["Pesquisar aluno<br/>nome ou nº de processo"])
        end

        subgraph POS["Pós-MVP"]
            direction TB
            UC13(["Acompanhar cumprimento<br/>RF09"])
            UC14(["Registar contacto com encarregado<br/>RF10"])
            UC15(["Associar encarregado ao aluno<br/>RF11"])
            UC16(["Relatório de ocorrências por turma<br/>RF12"])
            UC17(["Gerir utilizadores e permissões<br/>RF13"])
            UC18(["Consultar histórico do educando"])
        end
    end

    COORD --- UC01 & UC02 & UC03 & UC04 & UC05 & UC06 & UC07
    COORD --- UC13 & UC14 & UC15
    PROF --- UC05 & UC07
    ADMIN --- UC17
    DIR --- UC16
    ENC -.- UC18

    UC04 -.->|"«include»"| UC08
    UC05 -.->|"«include»"| UC09
    UC10 -.->|"«extend»"| UC05
    UC06 -.->|"«include»"| UC11
    UC07 -.->|"«include»"| UC12

    classDef mvp fill:#E6F1FB,stroke:#185FA5,color:#0C447C;
    classDef pos fill:#F1EFE8,stroke:#5F5E5A,color:#444441,stroke-dasharray:4 3;
    classDef actor fill:#fff,stroke:#333,color:#111;
    class UC01,UC02,UC03,UC04,UC05,UC06,UC07,UC08,UC09,UC10,UC11,UC12 mvp;
    class UC13,UC14,UC15,UC16,UC17,UC18 pos;
    class COORD,PROF,ADMIN,DIR,ENC actor;
```

### Resumo das relações

| Caso de uso base | Relação | Caso de uso relacionado | Motivo |
|---|---|---|---|
| Gerir alunos | `«include»` | Associar aluno à turma | O aluno fica sempre ligado a uma turma activa. |
| Registar ocorrência | `«include»` | Associar alunos à ocorrência | Uma ocorrência tem pelo menos um aluno. |
| Registar testemunha / interveniente | `«extend»` | Registar ocorrência | Passo opcional; indica-se se foi testemunha ou interveniente. |
| Registar medida aplicada | `«include»` | Definir estado da medida | Estados: aplicada, em cumprimento, cumprida. |
| Consultar histórico do aluno | `«include»` | Pesquisar aluno | Pesquisa por nome ou número de processo. |

---

## 11. Fluxo principal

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

## 12. Modelo conceptual de dados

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

## 13. Histórias de utilizador e issues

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

## 14. Decisões de âmbito

| Pedido | Decisão | Justificação |
|---|---|---|
| Agendar reuniões | Adiar | Não é essencial ao fluxo de ocorrências e medidas; aumenta muito a complexidade. |
| Enviar notificações e lembretes | Adiar | Depende de serviços externos (e-mail ou SMS) e de mais infra-estrutura. |
| Gestão completa de turnos, cursos e classes | Simplificar | No MVP basta o conceito de **Turma**; os restantes níveis ficam para mais tarde. |
| Relatórios avançados e indicadores | Adiar (parcial) | Um relatório simples por turma entra no pós-MVP; indicadores complexos ficam para depois. |
| Acesso do Encarregado de Educação | Adiar | Exige autenticação adicional e cuidados de privacidade (Lei 22/11). |

**Acrescentado ao âmbito:** campo **estado da medida** (aplicada / em cumprimento / cumprida) e **pesquisa rápida** de alunos por nome ou número de processo.

---

## 15. Roadmap

| Fase | Conteúdo | Issues | Estado |
|---|---|---|---|
| **MVP** | Autenticação, turmas, alunos, ocorrências, testemunhas, medidas e histórico | 1 a 7 | Em curso |
| **Pós-MVP A** | Acompanhamento do cumprimento das medidas | 8 | Planeado |
| **Pós-MVP B** | Contactos e associação de encarregados de educação | 9, 10 | Planeado |
| **Pós-MVP C** | Relatório simples de ocorrências por turma | 11 | Planeado |
| **Pós-MVP D** | Gestão de utilizadores e permissões (Administrador) | 12 | Planeado |
| **Futuro** | Acesso do Encarregado ao histórico do educando, reuniões, notificações | — | Em análise |

---

## 16. Como executar localmente

> A aplicação tem de executar localmente a partir do código deste repositório. Os comandos abaixo assumem um projecto React + TypeScript com Supabase; **confirmar scripts e nomes de variáveis** com o código real.

```bash
# 1. Clonar o repositório
git clone https://github.com/Bellbelliones/catal.git
cd catal

# 2. Instalar dependências
npm install

# 3. Configurar o ambiente (ligação ao Supabase)
cp .env.example .env
# preencher no .env o URL e a chave pública do projecto Supabase

# 4. Arrancar a aplicação em modo de desenvolvimento
npm run dev
```

| Ambiente | Onde | Dados |
|---|---|---|
| Desenvolvimento | Máquina local | Fictícios |
| Demonstração | Netlify (a disponibilizar) | Fictícios |

> **Dados:** em desenvolvimento e demonstração usam-se **apenas dados fictícios**. Nunca carregar dados reais de alunos.

---

## 17. Links do projecto

| Recurso | Ligação |
|---|---|
| Repositório GitHub | [github.com/Bellbelliones/catal](https://github.com/Bellbelliones/catal) |
| GitHub Projects (Kanban) | [github.com/Bellbelliones/catal/projects](https://github.com/Bellbelliones/catal/projects) |
| Lista de issues | [github.com/Bellbelliones/catal/issues](https://github.com/Bellbelliones/catal/issues) |
| Aplicação publicada | A disponibilizar após a hospedagem no Netlify |
| Etiqueta do MVP | `produto-minimo` |

---

## 18. Estado do projecto e privacidade

O projecto encontra-se **em desenvolvimento**. As funcionalidades serão implementadas progressivamente ao longo das Sprints, de acordo com o planeamento estabelecido pela equipa.

| Tema | Regra |
|---|---|
| Dados em desenvolvimento e demonstração | Apenas **dados fictícios**, para preservar a privacidade dos intervenientes. |
| Dados dos alunos | São sensíveis e só visíveis aos perfis autorizados. |
| Acesso do Encarregado de Educação | Adiado; exige autenticação adicional e cuidados de privacidade (Lei 22/11). |

---

## 19. Contribuidores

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
        <sub><b>Bellbelliones</b></sub>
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
