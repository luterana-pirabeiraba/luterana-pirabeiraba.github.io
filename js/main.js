// Comportamento do site: tela de carregamento, menu do celular, rolagem suave e "voltar ao topo".
(() => {
  const html = document.documentElement;

  // tela de carregamento: some quando a página termina de carregar (ou em 6 s)
  const concluir = () => {
    html.classList.remove("ss-preload");
    html.classList.add("ss-loaded");
  };
  addEventListener("load", concluir);
  setTimeout(concluir, 6000);

  // no iPhone, o botão só "acende" ao toque se a página escutar o evento
  addEventListener("touchstart", () => {}, { passive: true });

  // menu do celular
  const botao = document.querySelector(".header-menu-toggle");
  const menu = document.querySelector(".header-nav-wrap");
  const abrirMenu = (aberto) => {
    menu.classList.toggle("is-open", aberto);
    botao.classList.toggle("is-clicked", aberto);
    botao.setAttribute("aria-expanded", aberto);
  };
  const menuAberto = () => menu.classList.contains("is-open");
  botao.addEventListener("click", (e) => { e.preventDefault(); abrirMenu(!menuAberto()); });
  botao.addEventListener("keydown", (e) => {
    if (e.key === " ") { e.preventDefault(); abrirMenu(!menuAberto()); }
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMenu(false); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrirMenu(false); });

  // rolagem suave nos links com a classe "smoothscroll"
  document.querySelectorAll(".smoothscroll").forEach((link) => {
    link.addEventListener("click", (e) => {
      const alvo = document.querySelector(link.hash);
      if (!alvo) return;
      e.preventDefault();
      const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
      alvo.scrollIntoView({ behavior: semMovimento ? "auto" : "smooth" });
      history.replaceState(null, "", link.hash);
      // leva o foco do teclado para o destino
      if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
    });
  });

  // botão "voltar ao topo"
  const topo = document.querySelector(".ss-go-top");
  const mostrarTopo = () => topo.classList.toggle("link-is-visible", scrollY >= 500);
  addEventListener("scroll", mostrarTopo, { passive: true });
  mostrarTopo();
})();
