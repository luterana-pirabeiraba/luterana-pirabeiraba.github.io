# Igreja Luterana de Pirabeiraba

Repositório do site institucional da **Igreja Luterana de Pirabeiraba**, comunidade da IECLB em Joinville/SC.

O projeto pode ser acessado em:
👉nluterana-pirabeiraba.github.io/
Resources

## 📋 Sobre o Projeto

O site visa apresentar a igreja à comunidade, divulgar os horários dos cultos, os ministérios e o curso Alpha, prestar informações de contato e localização e permitir que a equipe mantenha a agenda atualizada de forma simples.

## ⚙️ Atualização de Conteúdo

Para atualizar a agenda ou os ministérios, editar diretamente os arquivos na pasta `data/`:

* `agenda.json`: cultos e encontros da semana.
* `ministerios.json`: ministérios exibidos na página de ministérios.

Para uma instrução mais detalhada, conferir o [Guia](GUIA.md).

## 🛠️ Arquitetura Técnica

O site é estático (HTML5, CSS3 e JavaScript puro), sem frameworks, build ou backend, o que facilita a manutenção.

Para testar no computador, rodar na pasta do projeto `python -m http.server 8000` e acessar `http://localhost:8000`. Abrir o `index.html` com dois cliques não carrega os arquivos JSON.

### Organização de Pastas e Arquivos

```
luterana-pirabeiraba/
│
├── css/
│   └── style.css
│
├── data/
│   ├── agenda.json
│   └── ministerios.json
│
├── img/
│   ├── igreja/
│   │   └── .gitkeep
│   │
│   └── logos/
│       ├── background_igreja.png
│       ├── logo_IECLB.png
│       ├── logo_IECLB_web.png
│       ├── logo_igreja_branco.png
│       ├── logo_igreja_preto.png
│       ├── logo_igreja_web.png
│       └── logo_marca_web.png
│
├── js/
│   └── main.js
│
├── contato.html
├── index.html
├── ministerios.html
├── GUIA.md
└── README.md
```

## 🤝 Missão Diaconal

A Missão Diaconal tem site próprio: https://luterana-pirabeiraba.github.io/missao-diaconal/

## 📜 LICENSE

© 2026 luterana-pirabeiraba. All rights reserved. This repository is public for GitHub Pages deployment purposes. No permission is granted to copy, modify, distribute, or reuse the source code without prior written permission.

Este site usa o template HESED, de StyleShout (https://www.styleshout.com),
conforme a licença do template. O template não pode ser revendido nem
redistribuído "como está".

Os textos, o logotipo e as fotos próprios de luterana-pirabeiraba são
© 2026 luterana-pirabeiraba, todos os direitos reservados. Fontes, ícones,
imagens e bibliotecas de terceiros seguem as respectivas licenças.

## 📜 Licença

O layout usa o template HESED, de [StyleShout](https://www.styleshout.com), conforme `LICENSE-HESED.txt`. O crédito no rodapé deve ser mantido.

Textos, logotipos e fotos próprios são © 2026 luterana-pirabeiraba, todos os direitos reservados. Bibliotecas de terceiros seguem as próprias licenças.
