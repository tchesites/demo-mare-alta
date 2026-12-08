import { existsSync, readFileSync, readdirSync } from 'node:fs';

const noindex = process.env.PUBLIC_NOINDEX === 'true';

const ler = (caminho) => {
  if (!existsSync(caminho)) {
    console.error(`check-build: arquivo ausente — ${caminho}`);
    return null;
  }
  return readFileSync(caminho, 'utf8');
};

const home = ler('dist/index.html');
const naoEncontrada = ler('dist/404.html');
const robots = ler('dist/robots.txt');
const sitemap = ler('dist/sitemap.xml');

const css = existsSync('dist/_astro')
  ? readdirSync('dist/_astro')
      .filter((arquivo) => arquivo.endsWith('.css'))
      .map((arquivo) => readFileSync(`dist/_astro/${arquivo}`, 'utf8'))
      .join('\n')
  : '';

if (!home || !naoEncontrada || !robots || !sitemap) process.exit(1);

for (const asset of [
  'dist/favicon.svg',
  'dist/apple-touch-icon.png',
  'dist/og-image.jpg',
  'dist/images/owner.webp',
  'dist/images/cans-close.webp',
  'dist/images/cans-line.webp',
  'dist/images/first-video.webp',
  'dist/images/cart-sunset.webp',
  'dist/images/christmas.webp',
  'dist/images/cheers.webp',
]) {
  if (!existsSync(asset)) {
    console.error(`check-build: asset ausente — ${asset}`);
    process.exit(1);
  }
}

const sabores = [
  'Coco & Limão',
  'Manga & Maracujá',
  'Mate & Abacaxi',
  'Morango & Limão',
  'Hibisco & Frutas Vermelhas',
];

const checks = [
  ['home: lang pt-BR', () => home.includes('<html lang="pt-BR">')],
  ['home: title com a marca', () => /<title>[^<]*Maré Alta[^<]*<\/title>/.test(home)],
  ['home: description', () => home.includes('name="description"')],
  ['home: canonical', () => home.includes('rel="canonical"')],
  [
    'home: canonical com barra',
    () =>
      /rel="canonical" href="https:\/\/tchesites\.github\.io\/demo-mare-alta\/"/.test(home),
  ],
  ['home: JSON-LD LocalBusiness', () => home.includes('application/ld+json') && home.includes('"LocalBusiness"')],
  ['home: sem aggregateRating', () => !home.includes('aggregateRating')],
  ['home: manchete', () => home.includes('Qual é a sua') && home.includes('<em>maré</em>')],
  ['home: sabores', () => sabores.every((sabor) => home.includes(sabor))],
  ['home: agenda', () => home.includes('Orla do Porto') && home.includes('Píer do Sol')],
  ['home: hoje dinâmico', () => home.includes('data-today-place') && home.includes('data-today-map')],
  ['home: semana dinâmica', () => home.includes('data-week-day')],
  ['home: história', () => home.includes('A maré sobe pra todo mundo') && home.includes('12K') && home.includes('3,2K')],
  ['home: Natal', () => home.includes('20/12') && home.includes('Quero ser avisado')],
  ['home: countdown', () => home.includes('id="countdown"') && home.includes('data-target')],
  ['home: WhatsApp fictício', () => home.includes('wa.me/5571900000000')],
  ['home: Instagram da agência', () => home.includes('instagram.com/tchesites')],
  ['home: @ fictício visível', () => home.includes('@marealta.drinks')],
  ['home: aviso de demo', () => home.includes('Projeto demonstrativo')],
  ['home: aviso de imagens', () => home.includes('imagens ilustrativas')],
  ['home: números fictícios', () => home.includes('Números fictícios do projeto demonstrativo')],
  ['home: 300 ml', () => home.includes('300 ml')],
  ['home: links com base', () => home.includes('/demo-mare-alta/images/') && !home.includes('src="/images/')],
  ['home: OG image absoluta', () => home.includes('https://tchesites.github.io/demo-mare-alta/og-image.jpg')],
  ['home: apple touch icon', () => home.includes('apple-touch-icon.png')],
  ['home: theme color', () => home.includes('name="theme-color"')],
  ['home: fallback sem JS', () => home.includes('<noscript>') && home.includes('data-reveal')],
  ['home: imagens abaixo da dobra em lazy', () => home.includes('loading="lazy"')],
  ['home: hero sem lazy', () => /fetchpriority="high"/.test(home)],
  ['home: markup sem escape quebrado', () => !home.includes('\\n')],
  ['css: foco com currentColor', () => /outline:\s*2px solid currentColor/.test(css)],
  ['css: reveal', () => css.includes('[data-reveal]')],
  [
    'home: robots conforme o modo',
    () => (noindex ? home.includes('noindex, nofollow') : home.includes('index, follow')),
  ],
  ['404: mensagem', () => naoEncontrada.includes('Essa página pegou a maré errada.')],
  ['robots: modo', () => (noindex ? robots.includes('Disallow: /') : robots.includes('Allow: /'))],
  ['sitemap: home', () => sitemap.includes('/demo-mare-alta/')],
];

let falhou = false;
for (const [nome, teste] of checks) {
  let ok = false;
  try {
    ok = teste();
  } catch (erro) {
    console.error(`check-build: erro em "${nome}" — ${erro.message}`);
  }
  if (!ok) {
    console.error(`check-build: falhou — ${nome}`);
    falhou = true;
  }
}

if (falhou) process.exit(1);

console.log('ok');
