# Como editar o conteúdo do site (arquivos `.json`)

A agenda, os ministérios e os vídeos são controlados por arquivos JSON. Para atualizá-los, não é necessário mexer em HTML, CSS ou JavaScript: basta editar os arquivos da pasta [data](./data) e depois fazer o commit.

### EXEMPLO: `agenda.json`: cultos e encontros da semana (exibidos em `index.html`)

```json
[
  {
    "dia": "Sábado",
    "eventos": [
      {
        "horario": "7h",
        "titulo": "Café dos Homens",
        "descricao": "Café, conversa e comunhão.",
        "video": ""
      }
    ]
  }
]
```

| Campo | Obrigatório | Descrição |
|---|---|---|
| `dia` | sim | Dia da semana |
| `eventos` | sim | Lista de encontros daquele dia |
| `horario` | sim | Horário já formatado (ex.: `9h`, `19h30`) |
| `titulo` | sim | Nome do culto ou encontro |
| `descricao` | sim | Texto curto sobre o encontro |
| `video` | não | Link de um vídeo. Se preenchido, exibe "Assistir vídeo" |

### EXEMPLO: `ministerios.json`: ministérios (exibidos em `ministerios.html`)

```json
[
  {
    "nome": "JELP",
    "descricao": "Juventude, com culto aos sábados às 19h.",
    "link": "https://instagram.com/jelp_pira",
    "texto_link": "Ver no Instagram"
  }
]
```

| Campo | Obrigatório | Descrição |
|---|---|---|
| `nome` | sim | Nome do ministério |
| `descricao` | sim | Texto curto sobre o ministério |
| `link` | sim | Endereço aberto ao clicar (Instagram, WhatsApp, vídeo etc.) |
| `texto_link` | sim | Texto do link (ex.: `Ver no Instagram`) |
| `instagram` | não | Instagram do ministério, quando o `link` principal leva a outro lugar |

### Regras gerais

- Cada arquivo é uma lista entre colchetes `[ ]`. Separe os itens com vírgula, sem vírgula depois do último.
- A ordem no arquivo é a ordem exibida no site.
- Se um arquivo tiver erro de formatação (JSON inválido), a seção mostra uma mensagem com o telefone da secretaria em vez de quebrar a página.
- Os horários aparecem em mais de um lugar. Ao mudar um deles, altere todos:
  - Culto de domingo: `agenda.json`, `videos.json` e, no `index.html`, o bloco "Cultos de domingo".
  - JELP, JUMP e Missão Diaconal: `agenda.json` e `ministerios.json`.
  - Missão Diaconal, Culto das Mulheres e Café dos Homens: também no `videos.json`.
- O vídeo da capa é o arquivo `video/hero.mp4`. Enquanto ele não existir, a capa mostra a imagem.
- Endereço, contatos, texto do Alpha e menu ficam nos arquivos HTML. O rodapé das quatro páginas fica em `js/rodape.js`. O endereço que aparece em cada evento da agenda fica em `js/dados.js`.
- Dúvidas gerais, entrar em contato com o editor da página.


### Vídeos

O destaque "Último culto", no topo da página, mostra sozinho o envio mais recente do canal da igreja no YouTube. Se o último envio não for um culto, ele aparecerá ali do mesmo jeito.

A lista da página `videos.html` vem do arquivo `data/videos.json`, na ordem em que os itens aparecem:

| Campo | Obrigatório | Descrição |
|---|---|---|
| `titulo` | sim | Nome do encontro ou ministério |
| `descricao` | sim | Texto que acompanha o vídeo |
| `video` | sim | Link de um reel ou post do Instagram |

Ao trocar um vídeo, troque também o link no `agenda.json` (botão "Assistir vídeo") ou no `ministerios.json`, se ele aparecer lá.
