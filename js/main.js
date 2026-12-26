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

// Aba de vídeos: reúne os links do Instagram de agenda.json e ministerios.json
const videos = document.getElementById("videos");
if (videos) Promise.all(["data/agenda.json", "data/ministerios.json"].map((u) => fetch(u).then((r) => r.json())))
  .then(([agenda, ministerios]) => {
    const itens = [
      ...agenda.flatMap((d) => d.eventos.map((e) => [e.titulo, e.video])),
      ...ministerios.map((m) => [m.nome, m.link])
    ];
    videos.replaceChildren(...itens.flatMap(([titulo, url]) => {
      const reel = /instagram\.com\/(reel|p)\/([\w-]+)/.exec(url || "");
      if (!reel) return [];
      const card = el("article"), quadro = el("iframe");
      quadro.src = `https://www.instagram.com/${reel[1]}/${reel[2]}/embed/`;
      quadro.title = titulo; quadro.loading = "lazy"; quadro.allowFullscreen = true;
      card.append(el("h3", titulo), quadro, link(url, "Abrir no Instagram"));
      return [card];
    }));
  })
  .catch(() => { videos.textContent = "Não foi possível carregar os vídeos."; });
