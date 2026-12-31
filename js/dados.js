// Lê os arquivos JSON da pasta data/ e monta os blocos de conteúdo
// de acordo com a estrutura definida no modelo do site.
(() => {

  // ============================================================
  // FUNÇÕES AUXILIARES PARA CRIAÇÃO DE ELEMENTOS HTML
  // ============================================================

  // Cria um elemento HTML, definindo sua classe e seu conteúdo textual.
  const el = (tag, cls, texto) => Object.assign(document.createElement(tag), { className: cls || "", textContent: texto || "" });

  // Cria um link que será aberto em uma nova aba, com proteção
  // para evitar acesso indevido à janela de origem.
  const link = (url, texto) => Object.assign(el("a", "", texto), { href: url, target: "_blank", rel: "noopener" });

  // Monta um bloco de conteúdo com título, descrição, metadados
  // opcionais e uma ação complementar, como um link.
  const item = (titulo, texto, meta, acao, nivel) => {
    const c = el("div", "column events-list__item"), h = el("h3", "display-1 events-list__item-title", titulo);

    c.append(h, el("p", "", texto));

    // Define o nível hierárquico do título para tecnologias assistivas.
    if (nivel) h.setAttribute("aria-level", nivel);

    // Adiciona informações complementares, quando disponíveis.
    if (meta) {
      const u = el("ul", "events-list__meta");
      meta.forEach(([k, v]) => u.append(el("li", "events-list__meta-" + k, v)));
      c.append(u);
    }

    // Insere uma ação complementar, como um link para outra página.
    if (acao) c.append(acao);

    return c;
  };

  // ============================================================
  // CONFIGURAÇÕES GERAIS E LEITURA DOS ARQUIVOS JSON
  // ============================================================

  // Endereço utilizado nas informações dos encontros e da agenda.
  const ENDERECO = "Rua Olavo Bilac, 368";

  // Busca um arquivo JSON na pasta data/ e retorna seus dados.
  // Caso a resposta não seja válida, a requisição é rejeitada.
  const ler = (n) => fetch("data/" + n + ".json").then((r) => {
    if (!r.ok) throw r.status;
    return r.json();
  });

  // Carrega os dados e monta o conteúdo no elemento HTML indicado.
  // Em caso de erro, apresenta uma mensagem de orientação ao visitante.
  const montar = (id, dados, fn) => {
    const alvo = document.getElementById(id);

    if (alvo) dados().then((d) => {
      alvo.replaceChildren(...fn(d));

      // Se a página foi acessada por um link com âncora (#alpha),
      // reposiciona a visualização após a inserção do conteúdo dinâmico.
      if (location.hash === "#alpha") document.getElementById("alpha")?.scrollIntoView();

    }).catch(() => {
      alvo.textContent = "Não foi possível carregar. Fale com a secretaria: (47) 3467-0446.";
    });
  };

  // ============================================================
  // MONTAGEM DA AGENDA
  // ============================================================

  // Lê os dados de agenda.json e cria os blocos dos eventos.
  // Cada evento apresenta título, descrição, dia, horário,
  // endereço e, quando disponível, um link para assistir ao vídeo.
  montar("agenda", () => ler("agenda"), (d) => d.flatMap(({ dia, eventos }) => eventos.map((e) =>
    item(e.titulo, e.descricao, [["date", dia], ["time", e.horario], ["location", ENDERECO]], e.video && link(e.video, "Assistir vídeo")))));

  // ============================================================
  // MONTAGEM DA LISTA DE MINISTÉRIOS
  // ============================================================

  // Lê os dados de ministerios.json e cria um bloco para cada ministério,
  // com nome, descrição e link para acessar mais informações.
  montar("lista-ministerios", () => ler("ministerios"), (d) => d.map((m) => item(m.nome, m.descricao, null, link(m.link, m.texto_link), 2)));

  // ============================================================
  // MONTAGEM DA ÁREA DE VÍDEOS
  // ============================================================

  // Carrega os dados da agenda e dos ministérios em conjunto.
  // Identifica links de publicações e Reels do Instagram e cria
  // incorporações (iframes) para exibir os conteúdos na página.
  montar("videos", () => Promise.all([ler("agenda"), ler("ministerios")]), ([a, m]) =>
    [...a.flatMap((d) => d.eventos.map((e) => [e.titulo, e.descricao, e.video])), ...m.map((x) => [x.nome, x.descricao, x.link])].flatMap(([t, texto, url]) => {

      // Verifica se o endereço corresponde a uma publicação
      // ou Reel do Instagram e extrai seu tipo e identificador.
      const r = /instagram\.com\/(reel|p)\/([\w-]+)/.exec(url || "");

      // Ignora links que não correspondem ao formato esperado.
      if (!r) return [];

      // Cria o iframe de incorporação do conteúdo do Instagram.
      // O carregamento é adiado até que o navegador precise exibi-lo.
      const q = Object.assign(el("iframe"), {
        src: `https://www.instagram.com/${r[1]}/${r[2]}/embed/`,
        title: t,
        loading: "lazy"
      });

      // Define as dimensões e remove a borda do iframe.
      q.style.cssText = "display:block;width:100%;max-width:40rem;height:620px;margin:0 auto;border:0";

      // Cria o bloco com título, descrição e o vídeo incorporado,
      // que já permite abrir a publicação no Instagram.
      const c = item(t, texto, null, q, 2);

      return [c];
    })
  );

  // ============================================================
  // CONFIGURAÇÃO DO VÍDEO DE FUNDO E EFEITO PARALAXE
  // ============================================================

  // Verifica a preferência do visitante por redução de movimento.
  // Essa configuração é respeitada tanto pelo vídeo quanto pelo paralaxe.
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

  // Localiza o vídeo de fundo da seção principal (hero).
  const video = document.querySelector(".hero-bg__video");

  if (video) {

    // Atualiza o comportamento do vídeo conforme as preferências
    // de movimento do visitante e a disponibilidade do arquivo.
    const atualizar = () => {

      // Se o visitante prefere movimento reduzido, interrompe o vídeo
      // e remove a classe que indica sua reprodução.
      if (semMovimento.matches) {
        video.pause();
        video.classList.remove("is-playing");
        return;
      }

      // Carrega o arquivo de vídeo apenas quando necessário,
      // utilizando o caminho armazenado no atributo data-src.
      if (!video.getAttribute("src")) video.src = video.dataset.src;

      // Mantém o vídeo sem áudio e tenta iniciar sua reprodução.
      video.muted = true;

      // Se o navegador bloquear a reprodução ou o arquivo não existir,
      // a imagem de fundo permanece disponível.
      video.play().catch(() => {});
    };

    // Adiciona a classe quando a reprodução do vídeo começa.
    video.addEventListener("playing", () => video.classList.add("is-playing"));

    // Remove a classe caso ocorra algum erro no vídeo.
    video.addEventListener("error", () => video.classList.remove("is-playing"));

    // Atualiza o comportamento caso a preferência de movimento mude.
    semMovimento.addEventListener("change", atualizar);

    // Executa a configuração inicial do vídeo.
    atualizar();
  }

  // Localiza o elemento responsável pelo fundo da seção principal.
  const fundo = document.querySelector(".hero-bg");

  // Ativa o efeito paralaxe somente em dispositivos com ponteiro preciso,
  // suporte a hover e sem preferência por redução de movimento.
  if (fundo && matchMedia("(hover: hover) and (pointer: fine)").matches && !semMovimento.matches) {

    // Atualiza a posição vertical do fundo conforme a rolagem da página.
    const mover = () => {
      fundo.style.transform = `translate3d(0, ${scrollY * 0.8}px, 0)`;
    };

    // Executa a atualização durante a rolagem, utilizando requestAnimationFrame
    // para sincronizar as alterações com a renderização do navegador.
    addEventListener("scroll", () => requestAnimationFrame(mover), { passive: true });

    // Aplica a posição inicial do efeito.
    mover();
  }

  // ============================================================
  // CÁLCULO DO PRÓXIMO CULTO OU ENCONTRO
  // ============================================================

  // Lista dos dias da semana, na mesma ordem utilizada pelo JavaScript,
  // começando pelo domingo.
  const DIAS = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];

  // Analisa os eventos da agenda e identifica qual será o próximo encontro,
  // considerando o dia e o horário atual de São Paulo.
  const proximoEncontro = (agenda, agora) => {

    // Obtém o dia da semana, a hora e os minutos no fuso horário de São Paulo.
    const partes = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(agora);

    // Recupera o valor de uma informação específica da data formatada.
    const parte = (t) => partes.find((p) => p.type === t).value;

    // Converte a abreviação do dia atual em seu índice correspondente.
    const hoje = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parte("weekday"));

    // Converte o horário atual em minutos para facilitar os cálculos.
    const minutos = Number(parte("hour")) * 60 + Number(parte("minute"));

    // Armazena o evento mais próximo encontrado durante a análise.
    let melhor = null;

    // Percorre os dias e eventos disponíveis na agenda.
    agenda.forEach(({ dia, eventos }) => {

      // Normaliza o nome do dia, removendo acentos e espaços extras,
      // para permitir sua comparação com a lista de dias da semana.
      const nome = dia.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

      // Identifica a posição do dia na lista de dias da semana.
      const indice = DIAS.findIndex((d) => nome.startsWith(d));

      // Ignora dias que não correspondem à estrutura esperada.
      if (indice < 0) return;

      eventos.forEach((e) => {

        // Extrai hora e minutos do horário informado no arquivo JSON.
        const m = /^\s*(\d{1,2})\s*(?:h|:)\s*(\d{2})?/i.exec(e.horario);

        // Ignora horários inválidos ou fora dos limites permitidos.
        if (!m || Number(m[1]) > 23 || Number(m[2] || 0) > 59) return;

        // Converte o horário do evento em minutos.
        const inicio = Number(m[1]) * 60 + Number(m[2] || 0);

        // Calcula quantos dias faltam até a próxima ocorrência do evento.
        let emDias = (indice - hoje + 7) % 7;

        // Se o evento de hoje já começou, considera sua próxima ocorrência
        // na semana seguinte.
        if (emDias === 0 && inicio < minutos) emDias = 7;

        // Calcula o tempo restante até o início do evento, em minutos.
        const falta = emDias * 1440 + inicio - minutos;

        // Atualiza o resultado quando encontra um evento mais próximo.
        if (!melhor || falta < melhor.falta) {

          // Apresenta "Hoje" ou "Amanhã" quando aplicável.
          // Nos demais casos, utiliza o nome do dia informado na agenda.
          const quando = emDias === 0 ? "Hoje" : emDias === 1 ? "Amanhã" : dia;

          melhor = {
            falta,
            titulo: e.titulo,
            quando: `${quando}, ${e.horario}`
          };
        }
      });
    });

    return melhor;
  };

  // Localiza o bloco da página responsável por apresentar o próximo encontro.
  const bloco = document.getElementById("proximo");

  if (bloco) {

    // Carrega a agenda para calcular o próximo encontro.
    ler("agenda").then((agenda) => {

      // Atualiza as informações exibidas com base no horário atual.
      const calcular = () => {
        const p = proximoEncontro(agenda, new Date());

        // Oculta o bloco quando não houver um próximo encontro válido.
        bloco.hidden = !p;

        // Atualiza título, dia, horário e endereço do encontro.
        if (p) bloco.querySelector("p").replaceChildren(p.titulo, el("br"), p.quando, el("br"), ENDERECO);
      };

      // Realiza o primeiro cálculo assim que os dados são carregados.
      calcular();

      // Atualiza as informações a cada minuto para manter o horário correto.
      setInterval(calcular, 60000);

    }).catch(() => {});
  }

  // ============================================================
  // FORMULÁRIO DE CONTATO POR E-MAIL
  // ============================================================

  // Localiza o formulário de contato da página.
  const f = document.getElementById("contactForm");

  if (f) f.addEventListener("submit", (ev) => {

    // Impede o envio tradicional do formulário.
    ev.preventDefault();

    // Abre o aplicativo de e-mail padrão do visitante,
    // preenchendo destinatário, assunto e corpo da mensagem.
    location.href = "mailto:comunidade.pirabeiraba@gmail.com?subject=" + encodeURIComponent("Contato pelo site: " + f.cName.value) +
      "&body=" + encodeURIComponent(f.cMessage.value + "\n\n" + f.cName.value + " - " + f.cEmail.value);
  });

  // ============================================================
  // ENVIO DE MENSAGEM PELO WHATSAPP
  // ============================================================

  // Localiza o botão responsável por enviar uma mensagem pelo WhatsApp.
  // Utiliza as informações preenchidas no formulário de contato.
  document.getElementById("enviarWhats")?.addEventListener("click", () => {

    // Recupera o nome e a mensagem, removendo espaços extras.
    const nome = f.cName.value.trim(), mensagem = f.cMessage.value.trim();

    // Monta o texto da mensagem com uma saudação, o nome do visitante
    // e o conteúdo informado. Caso não haja mensagem, utiliza um texto padrão.
    const texto = ["Olá!", nome && `Meu nome é ${nome}.`, mensagem || "Gostaria de saber mais sobre a igreja."].filter(Boolean).join(" ");

    // Abre o WhatsApp com o número da comunidade e a mensagem preenchida.
    location.href = "https://wa.me/554734670446?text=" + encodeURIComponent(texto);
  });

})();