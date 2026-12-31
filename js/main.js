// Comportamento geral do site: tela de carregamento, menu do celular,
// rolagem suave e botão "voltar ao topo".
(() => {

  // ============================================================
  // REFERÊNCIA AO ELEMENTO PRINCIPAL DO DOCUMENTO
  // ============================================================

  // Obtém o elemento HTML raiz da página.
  // Suas classes controlam os estados de carregamento do site.
  const html = document.documentElement;

  // ============================================================
  // TELA DE CARREGAMENTO (PRELOADER)
  // ============================================================

  // Remove a indicação de pré-carregamento e adiciona a classe
  // que identifica que o site está pronto para ser exibido.
  const concluir = () => {
    html.classList.remove("ss-preload");
    html.classList.add("ss-loaded");
  };

  // Conclui o carregamento assim que todos os recursos da página
  // terminarem de carregar.
  addEventListener("load", concluir);

  // Define um tempo máximo de 6 segundos para remover a tela
  // de carregamento, mesmo que o evento load ainda não tenha ocorrido.
  setTimeout(concluir, 6000);

  // ============================================================
  // COMPATIBILIDADE COM TOQUES EM DISPOSITIVOS MÓVEIS
  // ============================================================

  // Adiciona um listener passivo para o evento touchstart.
  // Essa escuta auxilia no reconhecimento de interações por toque
  // em dispositivos como o iPhone.
  addEventListener("touchstart", () => {}, { passive: true });

  // ============================================================
  // MENU DE NAVEGAÇÃO PARA DISPOSITIVOS MÓVEIS
  // ============================================================

  // Localiza o botão responsável por abrir e fechar o menu.
  const botao = document.querySelector(".header-menu-toggle");

  // Localiza o contêiner que envolve os links de navegação.
  const menu = document.querySelector(".header-nav-wrap");

  // Controla a abertura e o fechamento do menu.
  // Atualiza as classes visuais e o atributo aria-expanded
  // para informar o estado do menu às tecnologias assistivas.
  const abrirMenu = (aberto) => {
    menu.classList.toggle("is-open", aberto);
    botao.classList.toggle("is-clicked", aberto);
    botao.setAttribute("aria-expanded", aberto);
  };

  // Verifica se o menu está atualmente aberto.
  const menuAberto = () => menu.classList.contains("is-open");

  // Alterna o estado do menu quando o botão é acionado.
  // Impede o comportamento padrão do elemento.
  botao.addEventListener("click", (e) => {
    e.preventDefault();
    abrirMenu(!menuAberto());
  });

  // Permite alternar a abertura do menu utilizando a tecla Espaço.
  // O comportamento padrão da tecla é impedido para evitar ações indesejadas.
  botao.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      abrirMenu(!menuAberto());
    }
  });

  // Fecha o menu quando a tecla Escape é pressionada.
  // A escuta é realizada no documento inteiro.
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") abrirMenu(false);
  });

  // Fecha o menu automaticamente quando o visitante seleciona
  // um link de navegação dentro do contêiner do menu.
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) abrirMenu(false);
  });

  // ============================================================
  // ROLAGEM SUAVE PARA LINKS INTERNOS
  // ============================================================

  // Localiza todos os elementos que possuem a classe smoothscroll.
  // Esses links são utilizados para navegar suavemente até seções da página.
  document.querySelectorAll(".smoothscroll").forEach((link) => {

    // Adiciona o comportamento de rolagem ao clicar em cada link.
    link.addEventListener("click", (e) => {

      // Identifica o elemento de destino a partir da âncora do link.
      const alvo = document.querySelector(link.hash);

      // Se o destino não existir, mantém o comportamento padrão do link.
      if (!alvo) return;

      // Impede a navegação padrão para executar a rolagem personalizada.
      e.preventDefault();

      // Verifica se o visitante prefere reduzir animações e movimentos.
      const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Desloca a página até o elemento de destino.
      // Utiliza rolagem imediata ou suave conforme a preferência do visitante.
      alvo.scrollIntoView({ behavior: semMovimento ? "auto" : "smooth" });

      // Atualiza o endereço da página com a âncora selecionada,
      // sem recarregar o documento.
      history.replaceState(null, "", link.hash);

      // ==========================================================
      // ACESSIBILIDADE: GERENCIAMENTO DO FOCO
      // ==========================================================

      // Adiciona tabindex="-1" caso o elemento de destino ainda
      // não possua esse atributo, permitindo que receba foco programaticamente.
      // Em seguida, direciona o foco para o destino sem provocar
      // uma nova rolagem da página.
      if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
    });
  });

  // ============================================================
  // BOTÃO "VOLTAR AO TOPO"
  // ============================================================

  // Localiza o botão utilizado para retornar ao início da página.
  const topo = document.querySelector(".ss-go-top");

  // Controla a visibilidade do botão conforme a posição da rolagem.
  // O botão recebe a classe de exibição quando a página ultrapassa
  // 500 pixels de deslocamento vertical.
  const mostrarTopo = () => topo.classList.toggle("link-is-visible", scrollY >= 500);

  // Atualiza a visibilidade do botão sempre que a página é rolada.
  // A opção passive indica que o listener não irá cancelar a rolagem.
  addEventListener("scroll", mostrarTopo, { passive: true });

  // Verifica a posição inicial da página para definir corretamente
  // a visibilidade do botão assim que o script é executado.
  mostrarTopo();

})();