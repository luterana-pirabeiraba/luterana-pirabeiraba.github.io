# Igreja Luterana de Pirabeiraba

Repositório do site institucional da **Igreja Luterana de Pirabeiraba**, comunidade da IECLB em Joinville/SC.

👉 https://luterana-pirabeiraba.github.io/

## 📋 Sobre o projeto

O site apresenta a igreja à comunidade, divulga os cultos, os ministérios e o curso Alpha, reúne vídeos e informa contato e localização.

## ⚙️ Atualização de conteúdo

A agenda, os ministérios e os vídeos são editados nos arquivos da pasta `data/`:

* `agenda.json`: cultos e encontros da semana.
* `ministerios.json`: ministérios exibidos na página de ministérios.
* `videos.json`: vídeos e textos da página de vídeos.

Os demais textos ficam nos arquivos `.html`. Veja o [Guia](GUIA.md).

O vídeo da capa é o arquivo `video/hero.mp4`. Enquanto ele não existir, a capa mostra a imagem.

## 🛠️ Arquitetura técnica

Site estático em HTML, CSS e JavaScript puro, sobre o template HESED, sem build ou backend. O formulário de contato abre o programa de e-mail do visitante.

Para testar no computador, rode na pasta do projeto `python3 -m http.server 8000` e acesse `http://localhost:8000`. Abrir o `index.html` com dois cliques não carrega os arquivos JSON.

## 📁 Estrutura

```
├── index.html
├── ministerios.html
├── videos.html
├── contato.html
├── css/            base.css e main.css (do template) e site.css (ajustes)
├── js/             main.js (menu e rolagem), dados.js (lê data/) e rodape.js
├── data/           agenda.json, ministerios.json e videos.json
├── img/            imagens do site
│   ├── logos/      logotipos da igreja
│   ├── igreja/     fotos da igreja
│   ├── web/        versões leves usadas nas páginas
│   └── modelos/    ícones do template
├── video/          vídeo da capa (hero.mp4)
├── GUIA.md
├── LICENSE-HESED.txt
└── README.md
```

## 🤝 Missão Diaconal

A Missão Diaconal tem site próprio: https://luterana-pirabeiraba.github.io/missao-diaconal/

## 📜 Licença

O layout usa o template HESED, de [StyleShout](https://www.styleshout.com), conforme [LICENSE-HESED.txt](LICENSE-HESED.txt). O crédito no rodapé deve ser mantido, e o template não pode ser revendido nem redistribuído "como está".

Os textos, logotipos e fotos próprios da igreja são © 2026 luterana-pirabeiraba, todos os direitos reservados. Essa reserva não vale para o template, as fontes, os ícones, as imagens e as bibliotecas de terceiros, que seguem as respectivas licenças.
