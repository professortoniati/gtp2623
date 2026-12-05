# Toniati DEV — Landing Page

Landing page responsiva para apresentar a formação **Inteligências Artificiais Generativas aplicadas à programação – ChatGPT**, concluída no SENAI Ary Torres.

## Arquivos
- `index.html` — estrutura e conteúdo da página.
- `style.css` — identidade visual industrial cybernética, layout e responsividade.
- `script.js` — animação de neve no Hero, menu mobile e ano automático.

## Como executar
1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador.
3. Para publicar, envie os três arquivos para a hospedagem mantendo-os na mesma pasta.

Não utiliza backend, frameworks ou bibliotecas JavaScript externas. A fonte tipográfica é carregada do Google Fonts; sem internet, o navegador utilizará fontes alternativas.

## Inserir sua foto
Na pasta do projeto, adicione sua imagem com o nome `foto.jpg`. No `index.html`, localize o bloco `photo-placeholder` e substitua-o por:

```html
<img class="profile-photo" src="foto.jpg" alt="Leandro Toniati">
```

Depois, acrescente ao `style.css`:

```css
.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

O espaço reservado no Hero já está dimensionado para a foto.
