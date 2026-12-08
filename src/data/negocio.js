export const negocio = {
  marca: 'Maré Alta',
  cidade: 'Porto do Sol',
  estado: 'BA',
  instagramHandle: '@marealta.drinks',
  instagramUrl: 'https://www.instagram.com/tchesites/',
  whatsappBase: 'https://wa.me/5571900000000',
  email: 'contato@marealta.example',
  descricao:
    'Bebidas 100% naturais, com fruta de verdade, feitas em Porto do Sol-BA. Encontre a banca da Maré Alta na Orla do Porto e no Píer do Sol.',
  natalData: '2026-12-20T00:00:00-03:00',
  sabores: [
    {
      nome: 'Coco & Limão',
      descricao: 'Cremoso, leve, com um toque de limão.',
      cor: '#F1E3C5',
    },
    {
      nome: 'Manga & Maracujá',
      descricao: 'Doce na medida, com azedinho no fim.',
      cor: '#F4B63F',
    },
    {
      nome: 'Mate & Abacaxi',
      descricao: 'Refrescante, com hortelã no fundo.',
      cor: '#C98A3C',
    },
    {
      nome: 'Morango & Limão',
      descricao: 'Azedinho, frutado, viciante.',
      cor: '#E85D75',
    },
    {
      nome: 'Hibisco & Frutas Vermelhas',
      descricao: 'Floral, gelado e cheio de fruta.',
      cor: '#C7354B',
    },
  ],
  locais: [
    {
      nome: 'Orla do Porto',
      dias: 'Seg a sáb',
      descricao: 'De frente pro pôr do sol, no coração de Porto do Sol.',
      mapa: 'https://example.com/mapa/orla',
    },
    {
      nome: 'Píer do Sol',
      dias: 'Sáb e dom',
      descricao: 'Maré, vento e uma bebida gelada. O programa é completo.',
      mapa: 'https://example.com/mapa/pier',
    },
  ],
};

export const whatsappLink = (
  texto = 'Oi! Vi o site da Maré Alta e quero saber mais.'
) => `${negocio.whatsappBase}?text=${encodeURIComponent(texto)}`;

export const whatsappSabor = (sabor) =>
  whatsappLink(`Oi! Vim pelo site da Maré Alta e quero pedir o sabor ${sabor}.`);

export const whatsappNatal = whatsappLink(
  'Oi! Quero ser avisado sobre a edição de Natal da Maré Alta.'
);
