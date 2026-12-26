// Lê os arquivos de data/ e monta a agenda e os ministérios
const el = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto || "" });
function link(url, texto) {
  const a = el("a", texto);
  a.href = url; a.target = "_blank"; a.rel = "noopener";
  return a;
}
async function carregar(id, arquivo, montar) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  try {
    const resposta = await fetch(arquivo);
    if (!resposta.ok) throw new Error(resposta.status);
    alvo.replaceChildren(...(await resposta.json()).map(montar));
  } catch (erro) {
    alvo.textContent = "Não foi possível carregar. Fale com a secretaria: (47) 3467-0446.";
  }
}
carregar("agenda", "data/agenda.json", ({ dia, eventos }) => {
  const bloco = el("div"), lista = el("ul");
  bloco.className = "day";
  for (const e of eventos) {
    const item = el("li"), corpo = el("div");
    corpo.append(el("h4", e.titulo), el("p", e.descricao));
    if (e.video) corpo.append(link(e.video, "Assistir vídeo"));
    item.append(el("b", e.horario), corpo);
    lista.append(item);
  }
  bloco.append(el("h3", dia), lista);
  return bloco;
});
carregar("lista-ministerios", "data/ministerios.json", (m) => {
  const card = el("article");
  card.append(el("h3", m.nome), el("p", m.descricao), link(m.link, m.texto_link));
  return card;
});
const v=document.querySelector('video');if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}
