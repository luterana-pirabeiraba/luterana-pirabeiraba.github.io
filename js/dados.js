// Lê data/*.json e monta os blocos no formato do modelo
(() => {
const el = (tag, cls, texto) => Object.assign(document.createElement(tag), { className: cls || "", textContent: texto || "" });
const link = (url, texto) => Object.assign(el("a", "", texto), { href: url, target: "_blank", rel: "noopener" });
const item = (titulo, texto, meta, acao, nivel) => {
  const c = el("div", "column events-list__item"), h = el("h3", "display-1 events-list__item-title", titulo);
  c.append(h, el("p", "", texto));
  if (nivel) h.setAttribute("aria-level", nivel);
  if (meta) { const u = el("ul", "events-list__meta"); meta.forEach(([k, v]) => u.append(el("li", "events-list__meta-" + k, v))); c.append(u); }
  if (acao) c.append(acao);
  return c;
};
const ENDERECO = "Rua Olavo Bilac, 368";
const ler = (n) => fetch("data/" + n + ".json").then((r) => { if (!r.ok) throw r.status; return r.json(); });
const montar = (id, dados, fn) => {
  const alvo = document.getElementById(id);
  if (alvo) dados().then((d) => {
    alvo.replaceChildren(...fn(d));
    // quem chegou por um link com âncora (ex.: #alpha) volta ao ponto certo depois que a lista aparece
    if (location.hash === "#alpha") document.getElementById("alpha")?.scrollIntoView();
  }).catch(() => { alvo.textContent = "Não foi possível carregar. Fale com a secretaria: (47) 3467-0446."; });
};
montar("agenda", () => ler("agenda"), (d) => d.flatMap(({ dia, eventos }) => eventos.map((e) =>
  item(e.titulo, e.descricao, [["date", dia], ["time", e.horario], ["location", ENDERECO]], e.video && link(e.video, "Assistir vídeo")))));
montar("lista-ministerios", () => ler("ministerios"), (d) => d.map((m) => item(m.nome, m.descricao, null, link(m.link, m.texto_link), 2)));
montar("videos", () => Promise.all([ler("agenda"), ler("ministerios")]), ([a, m]) =>
  [...a.flatMap((d) => d.eventos.map((e) => [e.titulo, e.video])), ...m.map((x) => [x.nome, x.link])].flatMap(([t, url]) => {
    const r = /instagram\.com\/(reel|p)\/([\w-]+)/.exec(url || "");
    if (!r) return [];
    const q = Object.assign(el("iframe"), { src: `https://www.instagram.com/${r[1]}/${r[2]}/embed/`, title: t, loading: "lazy" });
    q.style.cssText = "width:100%;height:620px;border:0";
    const c = item(t, "", null, link(url, "Abrir no Instagram"), 2); c.insertBefore(q, c.lastChild); return [c];
  }));
// capa: vídeo (se existir) e paralaxe, respeitando "reduzir movimento"
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const video = document.querySelector(".hero-bg__video");
if (video) {
  const atualizar = () => {
    if (semMovimento.matches) { video.pause(); video.classList.remove("is-playing"); return; }
    if (!video.getAttribute("src")) video.src = video.dataset.src;
    video.muted = true;
    // se o navegador bloquear ou o arquivo não existir, a imagem continua aparecendo
    video.play().catch(() => {});
  };
  video.addEventListener("playing", () => video.classList.add("is-playing"));
  video.addEventListener("error", () => video.classList.remove("is-playing"));
  semMovimento.addEventListener("change", atualizar);
  atualizar();
}
const fundo = document.querySelector(".hero-bg");
if (fundo && matchMedia("(hover: hover) and (pointer: fine)").matches && !semMovimento.matches) {
  const mover = () => { fundo.style.transform = `translate3d(0, ${scrollY * 0.8}px, 0)`; };
  addEventListener("scroll", () => requestAnimationFrame(mover), { passive: true });
  mover();
}

// próximo culto ou encontro, calculado pela agenda no horário de São Paulo
const DIAS = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];
const proximoEncontro = (agenda, agora) => {
  const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(agora);
  const parte = (t) => partes.find((p) => p.type === t).value;
  const hoje = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parte("weekday"));
  const minutos = Number(parte("hour")) * 60 + Number(parte("minute"));
  let melhor = null;
  agenda.forEach(({ dia, eventos }) => {
    const nome = dia.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
    const indice = DIAS.findIndex((d) => nome.startsWith(d));
    if (indice < 0) return;
    eventos.forEach((e) => {
      const m = /^\s*(\d{1,2})\s*(?:h|:)\s*(\d{2})?/i.exec(e.horario);
      if (!m || Number(m[1]) > 23 || Number(m[2] || 0) > 59) return;
      const inicio = Number(m[1]) * 60 + Number(m[2] || 0);
      let emDias = (indice - hoje + 7) % 7;
      if (emDias === 0 && inicio < minutos) emDias = 7; // já começou: só na semana que vem
      const falta = emDias * 1440 + inicio - minutos;
      if (!melhor || falta < melhor.falta) {
        const quando = emDias === 0 ? "Hoje" : emDias === 1 ? "Amanhã" : dia;
        melhor = { falta, titulo: e.titulo, quando: `${quando}, ${e.horario}` };
      }
    });
  });
  return melhor;
};
const bloco = document.getElementById("proximo");
if (bloco) ler("agenda").then((agenda) => {
  const calcular = () => {
    const p = proximoEncontro(agenda, new Date());
    bloco.hidden = !p;
    if (p) bloco.querySelector("p").replaceChildren(p.titulo, el("br"), p.quando, el("br"), ENDERECO);
  };
  calcular();
  setInterval(calcular, 60000);
}).catch(() => {});

const f = document.getElementById("contactForm");
if (f) f.addEventListener("submit", (ev) => {
  ev.preventDefault();
  location.href = "mailto:comunidade.pirabeiraba@gmail.com?subject=" + encodeURIComponent("Contato pelo site: " + f.cName.value) +
    "&body=" + encodeURIComponent(f.cMessage.value + "\n\n" + f.cName.value + " - " + f.cEmail.value);
});

// mesma mensagem do formulário, pelo WhatsApp
document.getElementById("enviarWhats")?.addEventListener("click", () => {
  const nome = f.cName.value.trim(), mensagem = f.cMessage.value.trim();
  const texto = ["Olá!", nome && `Meu nome é ${nome}.`, mensagem || "Gostaria de saber mais sobre a igreja."].filter(Boolean).join(" ");
  location.href = "https://wa.me/554734670446?text=" + encodeURIComponent(texto);
});
})();
