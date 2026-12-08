export const url = (caminho = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpo = caminho.startsWith('/') ? caminho : `/${caminho}`;
  return `${base}${limpo}`;
};
