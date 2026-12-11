# Sair do WordPress sem partir nada

O objectivo é que o cliente nunca veja o site em baixo e que nenhum link que
existe hoje passe a dar erro. Dá-se em seis passos e o site antigo só é
desligado no fim, quando já não serve de nada.

Hoje o site é `maravilhasnordicas.wordpress.com` — WordPress.com gratuito, em
subdomínio, com o catálogo parado em Maio de 2023.

---

## Primeiro: o que é que se ganha, em concreto

Vale a pena saber responder a isto, porque "o WordPress é inseguro" é uma frase
vaga e o cliente merece melhor.

**O que se perde ao sair:**

| No WordPress.com de hoje | No site novo |
|---|---|
| PHP e uma base de dados a correr em cada visita | Ficheiros estáticos. Não há código a correr, não há base de dados, não há sessão. |
| Login de administração exposto na internet | Não existe. Para alterar o site é preciso acesso ao repositório no GitHub, com autenticação em dois passos. |
| Plugins e temas de terceiros com acesso total ao site | Nove dependências, todas verificadas em cada alteração contra duas bases de dados de vulnerabilidades. |
| Scripts de terceiros e *prompts* de subscrição do WordPress.com | Zero recursos externos. Nenhum pedido sai do domínio. |
| Comentários e formulários a aceitar escrita de desconhecidos | Nada neste site aceita escrita. Não há onde injectar. |
| Superfície de ataque: o WordPress é o alvo mais visado da web | Superfície de ataque: um bucket de ficheiros atrás da Cloudflare. |

**A parte honesta:** o WordPress.com alojado não é o mesmo risco que um
WordPress auto-alojado e desactualizado — a Automattic trata das actualizações.
O argumento forte aqui não é só a segurança: é que **o site parado em 2023 está
a custar clientes todos os dias**, e que um site de 61 produtos indexáveis,
bilingue e com dados estruturados é um instrumento comercial e o outro é um
blogue abandonado.

---

## Passo 1 — Levantar tudo o que o site antigo tem *(antes de tocar em nada)*

O WordPress.com publica um sitemap. É a lista completa de endereços que existem
e que é preciso não partir:

```bash
curl -s https://maravilhasnordicas.wordpress.com/sitemap.xml
```

Guardar o resultado. Se houver sub-sitemaps (`sitemap-1.xml`, etc.), ir buscar
todos.

Para o conteúdo em si, as *Tools → Export* do WordPress.com dão um XML com
todas as publicações, incluindo as imagens. **Fazer isto mesmo que não se vá
usar nada** — são 1.400 publicações de arquivo e são do cliente.

Também vale a pena:

```bash
# o que o Google já indexou
# (fazer à mão no browser, é mais fiável do que programaticamente)
site:maravilhasnordicas.wordpress.com
```

---

## Passo 2 — Mapear os endereços antigos para os novos

Cada endereço do sitemap tem de ir para algum lado. Há três destinos possíveis
e só três:

1. **Uma página de produto nova.** `/2023/05/14/kalles-kaviar/` →
   `/produto/smorgaskaviar`. É o melhor caso e deve ser o mais comum.
2. **A categoria certa.** Quando a publicação antiga era sobre um produto que
   já não se vende, ou sobre vários.
3. **A loja.** Último recurso, para tudo o resto.

Escrever o mapa em `public/_redirects`, na secção 1, uma linha por endereço:

```
/2023/05/14/kalles-kaviar/   /produto/smorgaskaviar   301
```

As regras genéricas que já lá estão (`/2023/*  /loja  301`) apanham tudo o que
escapar. Elas são a rede de segurança, não o plano: um 301 para a página certa
transmite o valor do link, um 301 para a loja transmite muito menos.

> **Isto é meio dia de trabalho e é o passo que mais gente salta.** É também o
> único que recupera cinco anos de links acumulados. Faz-se uma vez.

---

## Passo 3 — Publicar o site novo em paralelo

Seguir [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md). O site novo fica em
`<projecto>.pages.dev` e o WordPress continua no ar, intocado.

Com `Disallow: /` no `robots.txt` enquanto estiver em pré-visualização, para o
Google não indexar duas versões do mesmo conteúdo.

Nesta fase: mostrar ao cliente, testar em telemóveis reais, preencher preços e
fotografias com calma. **Não há pressa nenhuma** — nada está em risco.

---

## Passo 4 — Apontar o domínio

Quando houver domínio próprio (`maravilhasnordicas.pt`), apontá-lo para a
Cloudflare Pages. O WordPress continua no ar no seu subdomínio.

Ligar o `robots.txt` (`Allow: /`), actualizar `SITE.origin`, submeter o sitemap
na Search Console.

A partir daqui há dois sites no ar. Está certo — é a semana de sobreposição.

---

## Passo 5 — Mandar o WordPress apontar para cá

É o passo que faz a transferência de autoridade acontecer.

No WordPress.com gratuito **não há redireccionamento 301 automático** — o
*Site Redirect* é um extra pago (uns 13 € por ano). Duas hipóteses:

- **Com o extra pago (recomendado, uma vez só):** *Settings → Site Redirect*,
  apontar para o domínio novo. Faz 301 de tudo, que é exactamente o que se quer,
  e mantém-se durante um ano. Treze euros para não deitar fora cinco anos de
  SEO é a decisão fácil deste projecto.
- **Sem pagar:** editar cada publicação do WordPress e pôr no topo um link
  visível para a página nova, e mudar o título da página inicial. Funciona mal
  para o Google e funciona razoavelmente para pessoas. Só vale a pena se o
  extra for mesmo recusado.

Em qualquer dos casos, mudar **já**:

- o link na bio do Instagram;
- o campo do site no Google Business Profile;
- a ficha do Too Good To Go;
- as fichas nos directórios (Cylex, TripAdvisor e o resto).

---

## Passo 6 — Desligar, passados três meses

Três meses depois, com a Search Console a mostrar o site novo a receber o
tráfego que era do antigo:

- **não apagar** o WordPress enquanto o Site Redirect estiver pago e activo —
  está a fazer trabalho;
- quando expirar, deixar expirar. O arquivo já foi exportado no passo 1.

---

## Riscos, e o que se faz a cada um

| Risco | Probabilidade | O que fazer |
|---|---|---|
| Perder posições no Google nas primeiras semanas | Alta, e é normal | Esperar. Com 301 correctos recupera-se em quatro a oito semanas, normalmente acima do ponto de partida. |
| Um link antigo dá 404 | Média | As regras genéricas do `_redirects` apanham. Vigiar a Search Console → *Páginas → Não encontradas* durante um mês. |
| Conteúdo duplicado entre os dois sites | Média | É por isso que o `robots.txt` está fechado durante a pré-visualização e que os canónicos apontam para o domínio definitivo. |
| O cliente não consegue actualizar o catálogo | **É o risco real** | [GERIR-CATALOGO.md](./GERIR-CATALOGO.md) e uma sessão de 30 minutos com os dois, com eles ao teclado e não a ver. |
| O domínio `.pt` demora a propagar | Baixa | Horas, não dias. Fazer a mudança numa segunda-feira de manhã, não numa sexta à tarde. |

---

## O que **não** se migra

- **Os comentários do WordPress.** Não há comentários no site novo, de
  propósito: é uma caixa onde desconhecidos escrevem, e numa loja de duas
  pessoas ninguém a vai moderar. A conversa já acontece no Instagram.
- **Os widgets de subscrição do WordPress.com.** A captura de emails para as
  campanhas sazonais é um projecto à parte, feito em condições.
- **As publicações como publicações.** As 1.400 do Instagram e as do blogue são
  arquivo fotográfico, não conteúdo do site. O que delas interessa são as
  fotografias dos produtos — ver [CONTEUDO-PENDENTE.md](./CONTEUDO-PENDENTE.md).
