# askfor.project — Mapa de Progresso de Inglês

Aplicação demonstrativa para acompanhar a evolução mensal de estudantes de inglês nas competências **Grammar, Vocabulary, Listening, Speaking, Reading e Writing**. O projeto foi reconstruído em React 18 + Vite, com execução 100% client-side e publicação preparada para GitHub Pages.

> **Aviso:** este é um protótipo acadêmico. As contas são simuladas, os dados dos seis estudantes são fictícios e o armazenamento ocorre somente no navegador por meio de `localStorage`. Não existe autenticação real, API, servidor ou envio de mensagens por e-mail. Não use dados pessoais reais.

## Funcionalidades

- Login com alternância entre perfil de professor e estudante.
- Painel do professor com KPIs, lançamento de notas, busca por nome sem distinção de acentos, filtros por competência e cartões individuais.
- Dashboard de evolução com filtros por estudante e habilidade, linha de meta mínima de 60% e resumo textual dos dados do gráfico.
- Carrossel de destaques mensais com controles manuais, sem rotação automática e com navegação por setas do teclado.
- Painel do aluno com suas seis competências, sinalização textual de pontos de atenção e gráfico individual.
- Formulário de contato com validação e feedback simulado.
- Tema claro/escuro, modo de cores para daltonismo e controles de tamanho da fonte.
- Persistência local das preferências, notas e mensagens de demonstração, com ação para restaurar a base inicial.
- Avatares e ilustrações SVG locais, sem dependência de serviços externos para carregar a mídia.

## Stack

- React 18 e React DOM
- Vite 6
- Chart.js 4 e react-chartjs-2
- lucide-react
- CSS separado em `tokens.css` e `global.css`

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm 10+

## Executar localmente

```bash
npm install
npm run dev
```

O Vite mostrará o endereço local no terminal (normalmente `http://localhost:5173/`).

## Contas de demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Professor | `professor@askfor.project` | `professor123` |
| Aluna — Ana Beatriz Lima | `ana@askfor.project` | `aluno123` |
| Aluno — Carlos Eduardo Souza | `carlos@askfor.project` | `aluno123` |
| Aluna — Marina Costa | `marina@askfor.project` | `aluno123` |
| Aluno — Rafael Oliveira | `rafael@askfor.project` | `aluno123` |
| Aluna — Júlia Fernandes | `julia@askfor.project` | `aluno123` |
| Aluno — Pedro Henrique Alves | `pedro@askfor.project` | `aluno123` |

A tela inicial também apresenta botões para preencher rapidamente as credenciais de professor e de Ana Beatriz.

## Dados iniciais e persistência

A base de demonstração está em `src/data/mockData.js`. Ela contém os seis estudantes e registros para Setembro, Outubro e Novembro de 2026, com notas para as seis competências. As séries de foco solicitadas estão preservadas:

- Ana Beatriz Lima — Grammar: 52%, 58%, 67%.
- Carlos Eduardo Souza — Listening: 55%, 61%, 59%.
- Marina Costa — Writing: 68%, 72%, 78%.
- Rafael Oliveira — Vocabulary: 44%, 49%, 57%.
- Júlia Fernandes — Speaking: 67%, 65%, 64%.
- Pedro Henrique Alves — Reading: 76%, 80%, 84%.

`DataContext.jsx` sincroniza resultados e mensagens com a chave `askfor.demoData.v1`. O contexto de acessibilidade armazena tema, daltonismo e escala de fonte em chaves `askfor.*`. A sessão de demonstração fica em `askfor.session`. Tudo permanece no navegador do usuário.

O botão **Restaurar dados de demonstração** volta à base original, apagando também as notas e mensagens incluídas durante a navegação.

## Build e publicação no GitHub Pages

A configuração já considera o repositório `askfor.project`:

- `vite.config.js`: `base: '/askfor.project/'`.
- `package.json`: `homepage: 'https://Ananias-Gomes.github.io/askfor.project'`.
- Scripts `predeploy` e `deploy` com `gh-pages`.

Para gerar e publicar:

```bash
npm install
npm run build
npm run deploy
```

O comando `npm run deploy` executa primeiro o `predeploy`, que compila o projeto, e então publica a pasta `dist` na branch `gh-pages`.

No GitHub, abra **Settings → Pages** e selecione a branch `gh-pages` e a pasta `/ (root)` como origem de publicação. O endereço esperado é:

`https://Ananias-Gomes.github.io/askfor.project/`

A navegação entre login, professor e aluno é controlada por estado no `App.jsx`, sem rotas de URL, evitando o problema de 404 de rotas internas ao recarregar a página no GitHub Pages.

## Estrutura

```text
askfor.project/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   ├── carousel/
    │   └── avatars/
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    ├── context/
    │   ├── AccessibilityContext.jsx
    │   └── DataContext.jsx
    ├── data/
    │   └── mockData.js
    ├── utils/
    │   └── metrics.js
    ├── components/
    │   ├── Header.jsx
    │   ├── AccessibilityBar.jsx
    │   ├── Carousel.jsx
    │   ├── KpiCards.jsx
    │   ├── EvolutionChart.jsx
    │   ├── StudentCard.jsx
    │   ├── StudentsSection.jsx
    │   ├── GradeForm.jsx
    │   ├── ContactForm.jsx
    │   └── Footer.jsx
    └── pages/
        ├── LoginPage.jsx
        ├── TeacherDashboard.jsx
        └── StudentDashboard.jsx
```

## Acessibilidade e identidade visual

O projeto usa a paleta institucional de branco (`#FFFFFF`), azul escuro (`#0B2A5B`) e preto (`#0A0A0A`), com modo escuro e superfícies ajustadas por tokens CSS. A fonte Atkinson Hyperlegible é carregada pelo Google Fonts, com fallback para Verdana e fontes do sistema.

Foram incluídos link para pular ao conteúdo, landmarks semânticos, rótulos de formulário, erros textuais, foco visível, controles com alvos de pelo menos 44 px, `aria-pressed`, `aria-live`, `aria-invalid`, suporte a `prefers-reduced-motion` e resumos textuais alternativos dos gráficos. O modo para daltonismo utiliza cores de referência Okabe-Ito e reforços não cromáticos (ícones, rótulos, linha contínua/tracejada e marcadores diferentes).

A implementação procura atender às práticas WCAG 2.2 AA, mas **não representa uma certificação de conformidade**. Antes de uso real, faça testes manuais com teclado e leitores de tela, além de auditoria com axe ou Lighthouse e validação dos contrastes de cada combinação efetivamente renderizada.

## Limitações do protótipo

- A senha e o perfil são exemplos client-side; não devem ser usados como mecanismo real de autenticação.
- `localStorage` não substitui banco de dados, controle de acesso ou política de backup.
- O formulário de contato registra a mensagem localmente e mostra um feedback, mas não envia e-mail nem aciona um professor.
- Os dados são inteiramente fictícios; a demonstração não deve receber dados pessoais reais de estudantes.
- O gráfico usa médias calculadas no navegador a partir dos registros locais.
