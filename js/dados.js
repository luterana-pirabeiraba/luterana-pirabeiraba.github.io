// Lê data/*.json e monta os blocos no formato do modelo
(() => {
const el = (tag, cls, texto) => Object.assign(document.createElement(tag), { className: cls || "", textContent: texto || "" });
const link = (url, texto) => Object.assign(el("a", "", texto), { href: url, target: "_blank", rel: "noopener" });
const item = (titulo, texto, meta, acao) => {
  const c = el("div", "column events-list__item"), h = el("h3", "display-1 events-list__item-title", titulo);
  c.append(h, el("p", "", texto));
  if (meta) { const u = el("ul", "events-list__meta"); meta.forEach(([k, v]) => u.append(el("li", "events-list__meta-" + k, v))); c.append(u); }
  if (acao) c.append(acao);
  return c;
};
const ler = (n) => fetch("data/" + n + ".json").then((r) => { if (!r.ok) throw r.status; return r.json(); });
const montar = (id, dados, fn) => {
  const alvo = document.getElementById(id);
  if (alvo) dados().then((d) => alvo.replaceChildren(...fn(d))).catch(() => { alvo.textContent = "Não foi possível carregar. Fale com a secretaria: (47) 3467-0446."; });
};
montar("agenda", () => ler("agenda"), (d) => d.flatMap(({ dia, eventos }) => eventos.map((e) =>
  item(e.titulo, e.descricao, [["date", dia], ["time", e.horario], ["location", "Rua Olavo Bilac, 368"]], e.video && link(e.video, "Assistir vídeo")))));
montar("lista-ministerios", () => ler("ministerios"), (d) => d.map((m) => item(m.nome, m.descricao, null, link(m.link, m.texto_link))));
montar("videos", () => Promise.all([ler("agenda"), ler("ministerios")]), ([a, m]) =>
  [...a.flatMap((d) => d.eventos.map((e) => [e.titulo, e.video])), ...m.map((x) => [x.nome, x.link])].flatMap(([t, url]) => {
    const r = /instagram\.com\/(reel|p)\/([\w-]+)/.exec(url || "");
    if (!r) return [];
    const q = Object.assign(el("iframe"), { src: `https://www.instagram.com/${r[1]}/${r[2]}/embed/`, title: t, loading: "lazy" });
    q.style.cssText = "width:100%;height:620px;border:0";
    const c = item(t, "", null, link(url, "Abrir no Instagram")); c.insertBefore(q, c.lastChild); return [c];
  }));
const f = document.getElementById("contactForm");
if (f) f.addEventListener("submit", (ev) => {
  ev.preventDefault();
  location.href = "mailto:comunidade.pirabeiraba@gmail.com?subject=" + encodeURIComponent("Contato pelo site: " + f.cName.value) +
    "&body=" + encodeURIComponent(f.cMessage.value + "\n\n" + f.cName.value + " - " + f.cEmail.value);
});
})();
