# Maré Alta (demo)

- **Cliente:** Maré Alta — negócio fictício de Porto do Sol/BA
- **Entidade:** tche-sites
- **Stack:** astro
- **Status:** ativo
- **Repo:** `tchesites/demo-mare-alta` — `git@github.com-tchesites:tchesites/demo-mare-alta.git`
- **Como rodar:** `npm install` e `npm run dev` (`http://localhost:4321/demo-mare-alta/`)
- **Check do build:** `npm run build && npm run check`

## Sobre

Demo de portfólio da Tchê Sites: uma página para uma marca fictícia de bebidas
100% naturais que vende em bancas móveis na orla. O site mostra o cardápio,
diz onde a banca está hoje, conta a história da marca e fecha com a edição de
Natal. Todos os dados — cidade, endereço, telefone, @, números, sabores e
pessoas — são fictícios.

O demo é **indexável** e serve para mostrar o padrão de entrega: uma página
rápida, mobile-first, com agenda que muda sozinha, contagem regressiva e CTAs
de WhatsApp.

## Identidade visual

Direção **"Pôr do sol editorial"**: creme, verde profundo, laranja de pôr do
sol e amarelo manga; tipografia grande com Fraunces + Manrope; fotografia
quente e composição de revista.

- **Paleta:** creme `#F6EEDC`, creme claro `#FBF6EA`, verde `#123D2A`, verde
  folha `#1E5A3E`, laranja `#F26A21`, manga `#F4B63F`, hibisco `#C7354B`,
  morango `#E85D75`.
- **Tipografia:** Fraunces (títulos e citações) + Manrope (texto e botões).
- **Marca:** wordmark em texto "maré alta" (verde + laranja) e folha em SVG.
- **Fotos:** banco Pexels, com tratamento de cor no CSS. Créditos abaixo.

## Estrutura

```
demo-mare-alta/
├── .github/workflows/deploy.yml   # GitHub Pages
├── docs/og-card.html              # arte do og-image
├── public/images/                 # fotos WebP do demo
├── scripts/check-build.mjs        # conferência do dist
├── src/components/                # Header, Hero, Ribbon, Menu, Agenda, Story,
│                                  # Natal, Instagram, FinalCta, Footer
├── src/data/negocio.js            # conteúdo, sabores, locais e links
├── src/layouts/BaseLayout.astro   # head, SEO, JSON-LD e scripts
├── src/pages/                     # index, 404, robots.txt, sitemap.xml
├── src/styles/                    # tokens.css + global.css
└── src/utils/url.js               # helper de base path
```

## Decisões

- **Demo, não cliente real:** cidade, endereço, telefone, @, e-mail, sabores,
  números e pessoas são fictícios. O rodapé avisa "Projeto demonstrativo".
- **WhatsApp fictício:** `wa.me/5571900000000`; não usa o número da agência.
- **Instagram:** o @ visível é `@marealta.drinks`, mas todo link e `sameAs`
  aponta para `https://www.instagram.com/tchesites/`, como manda o padrão de
  demo.
- **Fotos de banco:** Pexels, sem pessoa ou marca real do cliente. As imagens
  são ilustrativas e estão listadas nos créditos.
- **Números fictícios:** 12K curtidas no primeiro vídeo e 3,2K seguidores; o
  site avisa que são números do demo.
- **Natal fictício:** edição limitada em 20/12, com contagem regressiva.
- **Indexável:** `PUBLIC_NOINDEX` só liga o `noindex` se for `true`; por padrão,
  o demo entra no Google e no sitemap.
- **Uma página:** cardápio, agenda, história, Natal e contato na mesma rolagem.

## Deploy

**GitHub Pages** em <https://tchesites.github.io/demo-mare-alta/>, via
`.github/workflows/deploy.yml` (`withastro/action@v6` + `deploy-pages@v5`).

- **Repo:** público `tchesites/demo-mare-alta`, topic `demo`.
- **Pages:** Source = GitHub Actions.
- **Base:** `/demo-mare-alta` no `astro.config.mjs`.

## Qualidade

- **Build:** `npm run build`
- **Testes:** não há suíte; o `check` cobre conteúdo, SEO, imagens e rotas.
- **Verificação:** `npm run check`
- **CI:** o workflow de Pages roda build + check.
- **Dependabot:** `.github/dependabot.yml` (npm + GitHub Actions).
- **Acessibilidade:** skip link, `lang="pt-BR"`, foco visível, `aria-hidden` em
  elementos decorativos, `prefers-reduced-motion`, contraste e textos alt.
- **Performance:** imagens WebP (53–225 KB), hero com `fetchpriority="high"`,
  abaixo da dobra com `loading="lazy"`, sem biblioteca de animação.

## Créditos das imagens

Fotos do [Pexels](https://www.pexels.com/license/) usadas como ilustração:

- [34328706](https://www.pexels.com/photo/34328706/) — drink contra o pôr do sol
- [39798571](https://www.pexels.com/photo/39798571/) — suco sendo servido
- [30620864](https://www.pexels.com/photo/30620864/) — jarra de suco com manga
- [13450046](https://www.pexels.com/photo/13450046/) — drink de laranja com hortelã
- [13772509](https://www.pexels.com/photo/13772509/) — drink de limão
- [19460154](https://www.pexels.com/photo/19460154/) — drink de Natal
- [6790339](https://www.pexels.com/photo/6790339/) — brinde na praia

## Publicação e compartilhamento

- Preview do link: `og-image.jpg` 1200×630 em `public/og-image.jpg`; arte em
  `docs/og-card.html`.
- Checklist de `<head>`, tags `og:*` e conferência pós-deploy:
  `_shared/templates/checklist-site.md`.
