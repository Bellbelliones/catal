# 3. AVALIAÇÃO DE USABILIDADE: HEURÍSTICAS DE NIELSEN

**1. Visibilidade do estado do sistema — Parcialmente positivo**

O sistema apresenta mensagens de confirmação após operações, como o registo de uma ocorrência e a atualização do estado de uma medida. Contudo, na versão móvel, o texto do estado da medida aparece apresentado de forma incompleta no campo fechado, dificultando a sua leitura integral. Na versão para computador, o texto aparece completo.

**2. Correspondência entre o sistema e o mundo real — Positivo nos cenários testados**

Os nomes e as descrições dos módulos são compreensíveis e a terminologia utilizada corresponde ao contexto escolar e ao trabalho do coordenador de turno. Os testes confirmaram uma sequência lógica entre as funcionalidades: o aluno deve estar registado para ser associado a uma ocorrência; uma ocorrência deve existir para permitir o registo de uma medida; e o histórico reúne as informações do aluno. O formulário de ocorrência permite registar data, hora, local, tipo, descrição e aluno envolvido, sendo as testemunhas opcionais. Também verificámos que o histórico apresenta corretamente a situação de alunos sem ocorrências, com contagens a zero e a mensagem: «Este aluno não possui ocorrências registadas até ao momento».

**3. Controlo e liberdade do utilizador — Parcialmente positivo**

É possível pesquisar, limpar a pesquisa e navegar entre módulos. Nos cenários testados, os formulários permitem corrigir campos em falta. No entanto, não foi testada uma função geral de anular operações, pelo que não é possível confirmar a existência de mecanismos para reverter todas as ações realizadas.

**4. Consistência e padrões — Positivo nos percursos testados**

O menu mantém a mesma posição e organização nas páginas verificadas. Os padrões de navegação e apresentação dos módulos são consistentes nos percursos observados, facilitando a orientação do utilizador dentro do sistema.

**5. Prevenção de erros — Parcialmente positivo**

Foram observadas validações quando faltam dados obrigatórios, impedindo que determinadas operações sejam concluídas sem o preenchimento necessário. Contudo, os campos do formulário de ocorrências não apresentam asteriscos ou outra indicação visual explícita de obrigatoriedade no cenário observado.

**6. Reconhecimento em vez de memorização — Parcialmente positivo**

Os módulos, as opções e os filtros do histórico apresentam rótulos visíveis, ajudando o utilizador a reconhecer as funcionalidades disponíveis sem precisar de memorizar os caminhos de navegação. A avaliação limita-se às páginas, aos módulos e aos filtros efetivamente observados.

**7. Flexibilidade e eficiência de utilização — Parcialmente positivo**

A pesquisa por nome ou número de processo e os filtros disponíveis no histórico facilitam a localização de informações. Estas funcionalidades permitem consultar dados específicos sem percorrer manualmente todas as informações. Contudo, não foram realizados testes comparativos de eficiência com utilizadores experientes e iniciantes.

**8. Estética e design minimalista — Parcialmente positivo**

A organização por módulos e a separação entre formulários e listagens tornam a interface compreensível. A Dashboard apresenta as funcionalidades principais de forma organizada. No entanto, pode beneficiar da inclusão de indicadores-resumo e de uma mensagem de boas-vindas contextualizada.

**9. Ajudar os utilizadores a reconhecer, diagnosticar e recuperar de erros — Parcialmente positivo**

Foram observadas mensagens de validação e de ausência de resultados, ajudando o utilizador a compreender determinadas situações durante a utilização. No formulário de Ocorrências, quando a data obrigatória não estava preenchida, após a sua correção, o foco passou para o campo Local, orientando o utilizador para a continuação do preenchimento. A avaliação ficou limitada aos cenários testados.

**10. Ajuda e documentação — Não verificado**

Durante a avaliação, não foram realizados testes específicos à existência e à eficácia de uma área de ajuda, documentação ou instruções de utilização do sistema. Por esse motivo, não foi possível determinar se os utilizadores dispõem de orientação suficiente para resolver dúvidas ou compreender funcionalidades menos familiares.

---

# 4. AVALIAÇÃO DE ACESSIBILIDADE: CRITÉRIOS WCAG 2.2

A avaliação teve como referência as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, considerando os critérios aplicáveis à interface e aos percursos testados.

**1. Critério 1.1.1 — Conteúdo não textual (Nível A)**

**Positivo no elemento observado.** O ícone decorativo do livro, apresentado junto à identificação da Caderneta Digital, utiliza `aria-hidden="true"`, evitando que seja anunciado desnecessariamente por tecnologias de apoio. O nome da aplicação também está apresentado em texto.

**2. Critério 1.3.1 — Informação e relações (Nível A)**

**Parcialmente verificado.** Foram observados rótulos e elementos que ajudam a compreender a organização dos formulários e das páginas. Contudo, não foi possível confirmar integralmente, em todas as páginas, se as relações entre títulos, campos e restantes elementos estão corretamente identificadas na estrutura semântica.

**3. Critério 1.4.1 — Utilização da cor (Nível A)**

**Parcialmente verificado.** Foram observadas cores utilizadas para distinguir elementos e estados da interface. No entanto, não foi possível confirmar em todos os componentes se a informação é sempre transmitida por outros meios além da cor.

**4. Critério 1.4.3 — Contraste mínimo (Nível AA)**

**Positivo nas combinações analisadas.** As combinações de cores verificadas apresentaram níveis de contraste adequados. Por exemplo, o texto `#0f172a` sobre o fundo `#f8fafc` apresentou uma relação de contraste de 17,06:1; o texto secundário `#475569` sobre branco apresentou 7,58:1; e o texto branco sobre o fundo azul `#1d4ed8` apresentou 6,70:1. A análise não abrangeu todas as combinações existentes no sistema.

**5. Critério 1.4.4 — Redimensionar texto (Nível AA)**

**Positivo nos cenários testados.** Na página de Alunos, o texto foi ampliado até 200% sem perda de informação ou funcionalidade.

**6. Critério 1.4.10 — Refluxo (Nível AA)**

**Positivo nas páginas testadas.** As páginas de Alunos e do histórico individual do aluno foram verificadas em dispositivos móveis, mantendo a apresentação das informações e permitindo a utilização das funcionalidades observadas. A conclusão limita-se às páginas testadas.

**7. Critério 1.4.11 — Contraste não textual (Nível AA)**

**Parcialmente verificado.** Durante a navegação por teclado, foi possível observar a indicação visual de foco através de uma borda nos elementos interativos dos módulos, incluindo Alunos e Turmas. Contudo, a presença dessa borda não confirma, por si só, que o contraste cumpre os requisitos mínimos. Não foram realizadas medições de contraste de todos os componentes visuais.

**8. Critério 2.1.1 — Teclado (Nível A)**

**Positivo nos percursos testados.** Foi possível navegar por elementos da interface utilizando a tecla Tab, alcançar campos, botões e filtros e utilizar a tecla Espaço para marcar e desmarcar caixas de seleção. Os testes abrangeram os percursos efetivamente verificados.

**9. Critério 2.4.3 — Ordem do foco (Nível A)**

**Parcialmente verificado.** Foram observadas sequências de navegação por teclado em algumas páginas. Contudo, não foi realizada uma verificação exaustiva da ordem do foco em todos os módulos e formulários.

**10. Critério 2.4.6 — Títulos e rótulos (Nível AA)**

**Parcialmente verificado.** As páginas apresentam títulos e os campos dos formulários possuem rótulos visíveis, facilitando a compreensão das funcionalidades. No entanto, não foi confirmada integralmente a hierarquia semântica dos títulos em todas as páginas.

**11. Critério 2.4.7 — Foco visível (Nível AA)**

**Positivo nos percursos testados.** Os elementos interativos apresentam indicação visual quando recebem foco pelo teclado. Durante os testes, foi possível observar uma borda de foco ao navegar com a tecla Tab nos módulos verificados. Na implementação CSS analisada, foi identificada uma configuração de `outline` de 3 px e afastamento de 2 px para o estado `:focus-visible`.

**12. Critério 2.5.8 — Tamanho do alvo (Nível AA)**

**Parcialmente verificado.** Os botões e elementos interativos observados permitem a utilização em dispositivos móveis. O botão de edição, por exemplo, foi considerado fácil de selecionar. Contudo, não foram realizadas medições das dimensões de todos os alvos para confirmar o cumprimento dos requisitos mínimos.

**13. Critério 3.2.3 — Navegação consistente (Nível AA)**

**Positivo nos percursos testados.** O menu principal mantém a sua posição e organização nas páginas verificadas, proporcionando uma navegação consistente entre os módulos.

**14. Critério 3.3.1 — Identificação de erros (Nível A)**

**Positivo nos formulários testados.** Foram observadas mensagens de validação quando existem dados obrigatórios em falta, assim como mensagens para situações em que não são encontrados resultados. Estas indicações ajudam o utilizador a identificar determinadas situações durante a utilização.

**15. Critério 3.3.2 — Rótulos ou instruções (Nível A)**

**Parcialmente positivo.** Os formulários apresentam rótulos visíveis que identificam os campos a preencher. Contudo, no formulário de Ocorrências, não foi observada uma indicação visual explícita dos campos obrigatórios, como um asterisco ou uma instrução equivalente.

**16. Critério 4.1.3 — Mensagens de estado (Nível AA)**

**Parcialmente verificado.** Na implementação da página de Alunos, foi identificado um elemento com `role="status"`, que permite comunicar mensagens de estado às tecnologias de apoio. Contudo, não foi possível confirmar se todas as mensagens de sucesso e atualização das páginas de Ocorrências e Medidas são anunciadas corretamente por leitores de ecrã. Também não foi realizado um teste completo com leitor de ecrã.

---

**Nota metodológica:** As classificações apresentadas refletem as páginas, os elementos e os percursos efetivamente analisados. Quando não houve testes suficientes para confirmar o cumprimento integral de um critério, foi mantida a classificação parcial ou a indicação de que não foi verificado.

**Fonte de referência:**

World Wide Web Consortium (W3C). *Web Content Accessibility Guidelines (WCAG) 2.2.*

https://www.w3.org/TR/WCAG22/