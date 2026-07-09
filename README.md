# Tab On — Landing Page (React + Vite)

Landing page institucional da **Tab On**, empresa de IA, automação e integração de sistemas. Projeto convertido de HTML/CSS/JS estático para uma aplicação **React** organizada em componentes, seguindo boas práticas de estrutura, separação de dados e estilos.

## ✨ Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/) — build tool e dev server
- CSS puro (variáveis CSS, sem frameworks), co-localizado por componente
- [oxlint](https://oxc.rs/docs/guide/usage/linter) para lint

## 📁 Estrutura do projeto

```
src/
├── components/         # Um componente por seção da página
│   ├── Header.jsx / .css
│   ├── Hero.jsx / .css
│   ├── Ticker.jsx / .css
│   ├── Manifesto.jsx / .css
│   ├── Solutions.jsx / .css
│   ├── HowItWorks.jsx / .css
│   ├── BrandSection.jsx / .css
│   ├── Trust.jsx / .css
│   ├── Cta.jsx / .css
│   ├── Footer.jsx / .css
│   └── icons/           # Ícones SVG extraídos como componentes
├── data/
│   └── content.js       # Todo o conteúdo textual (copy) do site, centralizado
├── hooks/
│   ├── useFadeUpOnScroll.js  # Animação de revelação ao rolar a página
│   └── useHeaderScroll.js    # Estado do header fixo (blur/opacidade no scroll)
├── App.jsx               # Composição das seções da página
├── main.jsx               # Ponto de entrada da aplicação
└── index.css               # Reset, variáveis de tema e estilos globais
```

### Por que essa organização?

- **Um componente por seção**: cada bloco da página (Hero, Soluções, CTA etc.) é isolado, com seu próprio CSS, facilitando manutenção e leitura.
- **Conteúdo separado da apresentação** (`src/data/content.js`): textos, links e listas ficam centralizados, então editar o copy do site não exige mexer em JSX.
- **Hooks customizados**: a lógica de scroll/animação (que no HTML original vivia num `<script>` solto) foi extraída para hooks reutilizáveis e testáveis.
- **CSS co-localizado**: cada componente importa apenas o CSS que usa, evitando uma folha de estilos gigante e reduzindo conflitos de especificidade.

## 🚀 Como rodar localmente

Pré-requisitos: [Node.js](https://nodejs.org/) 18+ e npm.

```bash
# instalar dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev

# gerar build de produção (saída em dist/)
npm run build

# pré-visualizar o build de produção
npm run preview

# rodar o linter
npm run lint
```

## 📦 Publicando no GitHub

```bash
git init
git add .
git commit -m "Initial commit: Tab On landing page"
git branch -M main
git remote add origin <URL_DO_SEU_REPOSITORIO>
git push -u origin main
```

## 🌐 Deploy

Por ser um projeto Vite estático, pode ser publicado diretamente em serviços como **Vercel**, **Netlify**, **Cloudflare Pages** ou **GitHub Pages**, apontando o comando de build para `npm run build` e o diretório de saída para `dist`.

---

Feito a partir do design original em HTML/CSS/JS, reestruturado para React mantendo fidelidade visual e de comportamento (animações de scroll, ticker infinito, header dinâmico).
