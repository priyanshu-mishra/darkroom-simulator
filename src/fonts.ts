/** The same shape next/font returns, backed by the stylesheet linked in index.html. */
type Options = { variable?: string; [k: string]: unknown };
const face = (name: string) => (o: Options) => {
  const id = name.replaceAll(' ', '-').toLowerCase(), css = `"${name}", system-ui, sans-serif`, el = document.createElement('style');
  el.textContent = `.f-${id}{font-family:${css}}${o.variable ? `.v-${id}{${o.variable}:${css}}` : ''}`; document.head.append(el);
  return { className: `f-${id}`, variable: `v-${id}`, style: { fontFamily: css } };
};
export const Barlow_Semi_Condensed = face('Barlow Semi Condensed');
export const Martian_Mono = face('Martian Mono');
