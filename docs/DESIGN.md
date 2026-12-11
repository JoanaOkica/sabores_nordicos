# Sistema de desenho

O briefing pede uma coisa muito concreta: **simples, e que não pareça feito por
inteligência artificial.** Este documento é como isso foi tratado como
requisito funcional, e não como gosto.

---

## 1. Sobre a referência visual

O briefing apontava o **celeiro.pt** como referência e mandava extrair de lá
valores concretos — altura do cabeçalho, largura do contentor, grelha,
anatomia do cartão de produto, rodapé.

**Isso não foi feito, e o briefing final deixou de o exigir.** A permissão de
browser necessária para abrir o site não ia ser concedida, e ficar à espera
dela bloqueava a entrega.

O que foi feito em vez disso:

1. **A secção de referência passou a ser escrita em princípios**, que são o que
   realmente transfere entre sites. A altura exacta do cabeçalho do Celeiro não
   interessa a ninguém; o facto de a categoria ser o herói, interessa.
2. **Os valores concretos deste documento são deste projecto**, medidos no
   código que está no repositório. Não são do Celeiro nem de mais ninguém, e
   não se faz de conta que sejam.
3. **Duas referências substitutas**, abaixo, marcadas como tal.

### Referências substitutas — ao nível de princípio, não medidas

> **Aviso honesto:** estes dois sites **não foram abertos nem medidos nesta
> sessão.** Entram aqui como exemplos nomeados do género de retalho que
> interessa, descritos ao nível do princípio. Nenhum número neste documento
> vem deles. Se alguém quiser especificações concretas de referência, tem de
> os abrir e medir — e então este aviso sai e os valores entram com fonte.

**Systembolaget (systembolaget.se)** — o retalhista estatal sueco de bebidas
alcoólicas. É a referência mais interessante que existe para este projecto por
uma razão estrutural: **está legalmente proibido de fazer publicidade.** Não
pode ter *lifestyle*, não pode ter aspiração, não pode vender desejo. Só lhe
resta informar. O resultado é retalho nórdico reduzido ao osso — categoria,
produto, ficha, disponibilidade — e é exactamente o tom que o briefing pede
quando diz "retalho honesto, não lifestyle aspiracional".

**Oda (oda.com)** — mercearia online norueguesa. O que se tira daqui é o
tratamento da **disponibilidade como elemento de primeira classe**, a par do
preço: numa mercearia, "há ou não há" é informação tão importante quanto
"quanto custa", e a maioria dos sites trata-a como uma etiqueta vermelha de
último recurso. Neste projecto a disponibilidade tem quatro estados, texto
próprio para cada um e uma explicação na ficha de produto.

### O que se mantém do briefing original, e que não dependia do Celeiro

- Retalho honesto, não lifestyle aspiracional.
- Navegação por categoria como espinha dorsal. A categoria é o herói.
- Fotografia de produto real sobre fundo limpo, em grelha regular.
- Paleta sóbria com **um** acento, aplicada com disciplina.
- O preço e a disponibilidade são elementos de desenho.
- Blocos editoriais intercalados com blocos de produto.
- Rodapé denso e útil.

---

## 2. Os valores, como estão implementados

Medidos em `src/styles/global.css` e nos componentes. São estes que valem.

### Contentor e grelha

| | |
|---|---|
| Contentor máximo | `1200px` (`--container-page: 75rem`) |
| Margens laterais | `16px` em telemóvel, `24px` a partir de `md` |
| Grelha | 12 colunas, `gap` de 32–48px |
| Medida de texto corrido | `--container-prose: 36rem` ≈ 65–70 caracteres |
| Escala de espaçamento | base de 4px, usada com variação deliberada |

A grelha é usada **assimetricamente**, e isso é a decisão central do layout. A
abertura da página inicial é 7 + 4 colunas com um salto, não 6 + 6. A página
de produto é 5 + 6 com um salto. As secções têm respiros diferentes conforme o
peso — `pb-14` numa, `pb-24` noutra — em vez de um ritmo vertical constante do
topo ao fundo, que é um dos sinais mais fiáveis de layout gerado.

### Cabeçalho — três bandas, alturas diferentes

| Banda | Altura | Conteúdo |
|---|---|---|
| 1. Utilitária | ~29px | Morada, horário, telefone, Instagram, idioma |
| 2. Principal | ~76px (desktop) | Marca, navegação, lista |
| 3. Categorias | ~42px | As onze categorias + promoções quando há |

A primeira banda existe porque o terceiro público do briefing — um visitante na
Linha de Cascais — precisa de morada, horário e telefone em três segundos. Pôr
isso a seguir ao *hero* seria pô-lo abaixo da dobra.

O menu de telemóvel é um `<details>` nativo. Não leva JavaScript: funciona
antes de o bundle carregar e não pode ser partido pela Content-Security-Policy.

### Cartão de produto

Fotografia 4:5 · nome original · nome traduzido · categoria · preço ·
disponibilidade · botão discreto. **Nada mais** — o briefing diz isto e tem
razão: cada linha a mais multiplica-se por sessenta.

Grelha: 2 colunas em telemóvel, 3 a partir de `sm`, 4 a partir de `lg`.

---

## 3. Cor — seis no sistema, mais dois estados

```
--color-paper      #FBFAF7   fundo
--color-surface    #F2EFE8   blocos recuados
--color-line       #DDD6C9   filetes
--color-muted      #6B6559   texto secundário
--color-ink        #1C1A17   texto
--color-falun      #7A3B32   o acento, um só
```

Estados de disponibilidade: `#3C6B4C` (em loja), `#7F5C12` (sob encomenda).
*Normalmente em loja* e *esgotado* usam `ink` e `line` — não gastam cor nova.

O acento é o **vermelho de Falun**, a tinta das casas de madeira suecas. É
dessaturado e escuro de propósito: as embalagens suecas e dinamarquesas são
berrantes (o azul do Kalles, o roxo do Marabou), e a interface tem de ser a
parede neutra onde essas cores brilham. Um acento saturado competiria com os
produtos.

`#FBFAF7` em vez de `#FFFFFF` e `#1C1A17` em vez de `#000000`: branco puro
sobre preto puro é a combinação que nenhum material impresso tem e que o olho
lê como ecrã.

### Como o sistema é imposto, e não só documentado

`src/styles/global.css` começa assim:

```css
@theme {
  --color-*: initial;
  --font-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --shadow-*: initial;
  --blur-*: initial;
  ...
}
```

Isto **apaga a paleta inteira do Tailwind**, a escala tipográfica, os raios, as
sombras e os desfoques, antes de declarar os nossos. Depois disto,
`bg-indigo-500` não existe. `shadow-lg` não existe. `rounded-xl` não existe.
`blur-sm` não existe.

Não é zelo: é que o briefing proíbe exactamente essas coisas, e a forma de
cumprir uma proibição ao longo de dois anos de manutenção não é escrevê-la num
documento — é fazer com que o código não compile.

---

## 4. Tipografia

| | |
|---|---|
| Títulos | **Newsreader** (serif, peso variável 200–800) |
| Texto | **Public Sans** (sans, peso variável 100–900) |

Nenhuma das duas está na lista negra (Inter, Poppins, Montserrat). As duas são
de licença livre, **auto-alojadas** a partir deste domínio — não há pedido ao
Google Fonts, o que é ao mesmo tempo desempenho, privacidade e uma CSP mais
simples. Só os subconjuntos latin e latin-ext são servidos: cobrem o português
(ã ç õ) e o nórdico (å ä ö ø æ), e são 85 KB no caso normal.

### Escala

| Token | px | Uso |
|---|---|---|
| `text-xs` | 13 | metadados, disponibilidade |
| `text-sm` | 14 | secundário |
| `text-base` | 16 | interface |
| `text-lg` | 17 | **corpo de texto** |
| `text-xl` | 21 | subtítulos |
| `text-2xl` | 24 | títulos de secção |
| `text-3xl` | 28 | |
| `text-4xl` | 34 | h1 de páginas interiores |
| `text-5xl` | 44 | **o tecto** |

44px é o maior tamanho que existe no sistema, como o briefing pede.
Simplicidade é contenção, não tipografia gigante. Os títulos têm peso 400 —
não 800 — e `letter-spacing: -0.012em`.

Alinhamento à esquerda por omissão. `text-wrap: balance` nos títulos e
`pretty` nos parágrafos. Numerais tabulares em tudo o que é preço, quantidade
ou hora: um catálogo com algarismos desalinhados lê-se como amador.

---

## 5. A lista negra, verificada

| Proibido pelo briefing | Estado |
|---|---|
| Gradientes roxo→azul, gradientes em texto | Não existem. Não há uma única declaração `gradient` no CSS. |
| Fundos escuros com brilho radial | Não existem. |
| Glassmorphism, blur de fundo | `--blur-*: initial`. As utilidades não existem. |
| Paletas de 8 cores | Seis, mais dois estados. |
| Hero centrado com dois botões | A abertura é 7+4 assimétrica, com links de texto. |
| Três cartões iguais com ícone | Não existem. Onze categorias em texto, duas colunas editoriais. |
| Bento grid | Não existe. |
| Tudo centrado e simétrico | Alinhado à esquerda; respiros deliberadamente desiguais. |
| `border-radius` grande e sombra suave | Raios de 2–3px; `--shadow-*: initial`. A separação faz-se com filetes de 1px. |
| Inter, Poppins, Montserrat | Newsreader e Public Sans. |
| Etiquetas em maiúsculas com tracking | Nenhuma. |
| Peso 800+ em títulos gigantes | Títulos a peso 400, tecto de 44px. |
| Ícones Lucide/Heroicons a decorar | Zero ícones. Nem uma biblioteca instalada. |
| Emoji como ícone | Nenhum. O país é um código de duas letras, porque é um dado. |
| Imagens de banco ou geradas | Nenhuma. Sem fotografia real, aparece uma placa a dizê-lo. |
| Ilustrações de pessoas | Nenhuma. |
| Texto de enchimento | Nenhum. Cada frase diz algo verificável sobre esta loja. |
| Testemunhos e números inventados | Nenhuns. O 4,6 do Too Good To Go vem do levantamento. |
| Contadores animados, estatísticas | Nenhuns. |
| Scroll-reveal | Nenhum. Só transições de estado (hover, focus), a 100ms. |

**E a regra que governa as outras:** *se uma secção não tem conteúdo real, a
secção não existe.* As promoções só aparecem no menu e na página inicial
quando há promoções a correr. A página de promoções vazia tem texto escrito
para esse caso, não um painel em branco.

---

## 6. Acessibilidade

- Contraste: `ink` sobre `paper` dá ~15:1; `muted` sobre `paper` ~5,9:1;
  `falun` sobre `paper` ~7,5:1. Todos acima de AA, e o corpo acima de AAA.
- Um único estilo de foco para todo o site, `:focus-visible`, contorno de 2px
  em Falun com 2px de afastamento.
- Link "ir para o conteúdo" como primeiro elemento focável.
- Navegação completa por teclado. O menu de telemóvel é `<details>` nativo.
- Alvos de toque ≥ 44px nos elementos interactivos principais.
- `prefers-reduced-motion` reduz todas as transições a 0,01ms.
- A disponibilidade nunca é comunicada só por cor: há sempre texto.
- `alt` descritivo derivado do nome original mais a tradução.

---

## 7. O teste final do briefing

> **1. Se eu tapar o logótipo, isto podia ser o site de qualquer outro negócio?**
> Não. O vermelho de Falun, o nome nórdico sempre antes da tradução, os quatro
> estados de disponibilidade escritos para um importador de quantidades
> pequenas, e uma secção inteira a explicar porque é que não há pagamento
> online — nada disto se cola noutra loja.
>
> **2. Há aqui alguma coisa que eu não saberia explicar a um designer?**
> Cada decisão tem uma razão escrita no ficheiro onde vive. Se um elemento não
> fizesse nada, não teria sobrevivido à revisão.
>
> **3. Toda a imagem e todo o texto são reais?**
> O texto, sim. As imagens **não existem ainda** — e é por isso que o espaço
> delas diz "Fotografia por publicar" em vez de mostrar uma imagem de banco.
> Isso é a resposta honesta a esta pergunta, não uma forma de a contornar.
> Ver [CONTEUDO-PENDENTE.md](./CONTEUDO-PENDENTE.md).
>
> **4. A Gabriela reconhece a loja dela nisto?**
> É o único teste que conta e é o único que não se pode responder aqui.
> Mostrar-lhe a página `/sobre` primeiro — se ela quiser mudar as palavras, o
> tom está certo e os factos estão errados; se ela não se reconhecer de todo,
> volta-se ao princípio.
