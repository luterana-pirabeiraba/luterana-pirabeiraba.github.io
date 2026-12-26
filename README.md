# Igreja Luterana de Pirabeiraba

Repositório do site institucional da **Igreja Luterana de Pirabeiraba**, comunidade da IECLB em Joinville/SC.

O projeto pode ser acessado em:
👉 _(adicionar o endereço após a publicação)_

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
