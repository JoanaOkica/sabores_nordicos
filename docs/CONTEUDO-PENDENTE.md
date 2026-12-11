# Conteúdo em falta

O site está construído e funciona. O que falta é conteúdo que só o cliente
tem — e, como é sempre o que atrasa os projectos, está tudo numa lista, com o
estado actual, o que acontece sem isso, e quem resolve.

Estado a **11 de Dezembro de 2026**.

| # | O que falta | Hoje o site faz | Quem | Prioridade |
|---|---|---|---|---|
| 1 | **Preços** dos 61 produtos | Mostra "Preço em loja" | Cliente | **Alta** |
| 2 | **Fotografias** dos produtos | Placa "Fotografia por publicar" | Cliente / sessão | **Alta** |
| 3 | **Horário confirmado** | Mostra Ter–Sáb 10–14 e 15–19, por confirmar | Cliente | **Alta** |
| 4 | **Estado de stock real** por produto | Tudo em "Normalmente em loja" | Cliente | Média |
| 5 | **Domínio** | `SITE.origin` aponta para `maravilhasnordicas.pt`, que ainda não existe | Cliente | **Alta** |
| 6 | **Coordenadas GPS** | Omitidas dos dados estruturados | Cliente | Média |
| 7 | **A história, em primeira pessoa** | Rascunho em `/sobre` | Gabriela | Média |
| 8 | **Logótipo em vector** | Marca de texto e um favicon provisório | Cliente / upsell | Média |
| 9 | **Email no domínio próprio** | `@hotmail.com` | Cliente | Média |
| 10 | **Número de WhatsApp Business** | Assumido igual ao da loja | Cliente | **Alta** |
| 11 | **Link directo do Too Good To Go** | Link genérico | Cliente | Baixa |
| 12 | **Imagem para partilhas (og:image)** | Não existe — nenhuma é melhor do que uma inventada | Sessão fotográfica | Média |
| 13 | **Preços dos cabazes** | Pedidos com campo de orçamento | Cliente | Média |
| 14 | **Banca do Mercado de Algés** | O site não a menciona | Cliente | Baixa |
| 15 | **Alergénios e nutrição** | Aviso a remeter para a loja | Cliente | Baixa agora, **crítica na fase 2** |

---

## O que isto significa, item a item

**1 — Preços.** É o que mais falta. Uma folha com `sku` e `preco` resolve, e
cola-se directamente na coluna. Enquanto não houver, "Preço em loja" é uma
frase verdadeira e funciona — não é um erro, é um estado. Mas o preço é um
elemento de desenho nesta grelha, e sem ele o catálogo parece mais pobre do que
é.

**2 — Fotografias.** O caminho rápido: extrair do arquivo de 1.400 publicações
do Instagram, que já é fotografia própria e com o tom certo. O caminho bom:
uma sessão nova com interior, prateleiras, a Gabriela e o Tiago ao balcão, o
exterior da loja. **Fazer as duas** — o arquivo enche o catálogo esta semana, a
sessão dá as imagens grandes das páginas editoriais e a imagem de partilha.
Nomes dos ficheiros = sku. Ver [GERIR-CATALOGO.md](./GERIR-CATALOGO.md) §5.

**3 — Horário.** O horário está no site porque é o segundo objectivo do
projecto, mas veio do levantamento e não da boca deles. Confirmar contra o
Google Business Profile e dizer se há horário diferente em Dezembro. Está
marcado com `@pending` em `src/lib/site.mjs`.

**5 — Domínio.** Bloqueia o lançamento, não o desenvolvimento. Confirmar
primeiro se `maravilhasnordicas.com` já é deles — se for, poupa-se a
discussão. Ver [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) §2.

**6 — Coordenadas.** Não foram inventadas. Os dados estruturados
`LocalBusiness` saem sem `geo` até alguém copiar a latitude e a longitude do
Google Business Profile para `SITE.geo`. Uma coordenada errada num
`LocalBusiness` manda clientes para a rua errada; nenhuma coordenada apenas
deixa o Google usar a morada, que está certa.

**7 — A história.** O que está em `/sobre` é honesto e não inventa nada, mas é
escrito *sobre* a Gabriela e não *pela* Gabriela. Trinta minutos de conversa
gravada e transcrita dão melhor texto do que qualquer pedido de "escreva-nos a
vossa história", e dão-no mais depressa.

**8 — Logótipo.** Não há vector. O site usa a marca em texto, em Newsreader,
que é uma solução decente e intencional — mas é uma solução provisória. O
favicon é um quadrado vermelho de Falun com as iniciais. Se houver trabalho de
identidade, é aqui que entra.

**10 — WhatsApp.** O número assumido é o da loja. Se for outro, uma linha em
`src/lib/site.mjs`. Se estiver errado, **todos os pedidos de reserva e de
cabaz vão para o sítio errado** — é por isso que está em prioridade alta apesar
de ser trivial.

**15 — Alergénios.** Hoje não é obrigatório, porque não há venda à distância.
Na fase 2 é. Recolher a informação de 61 rótulos em sueco demora semanas;
acrescentar as colunas ao CSV demora minutos. **Começar cedo.** Ver
[LEGAL.md](./LEGAL.md) §3.

---

## O que pedir no dia em que a proposta for aceite

Tudo de uma vez, por escrito, numa lista:

1. Folha de cálculo com `sku`, `preço`, `unidade` e `estado` — podemos mandar o
   CSV actual já preenchido com os 61 produtos, para só terem de escrever
   números.
2. Autorização para extrair fotografia do arquivo do Instagram, ou acesso ao
   arquivo original.
3. Data para a sessão de fotografia.
4. Meia hora de conversa gravada com a Gabriela.
5. Logótipo em vector, se existir em algum lado.
6. Horário definitivo e política de encomendas.
7. Acesso ao Google Business Profile (ou as coordenadas e a confirmação dos
   dados).
8. Decisão sobre o domínio.
9. Confirmação do número de WhatsApp Business.
10. Confirmação sobre a banca do Mercado de Algés.

---

## O que o site faz enquanto isto não chega

Nada disto impede o site de ir para o ar. Cada falta tem um estado honesto
desenhado de propósito:

- sem preço → "Preço em loja";
- sem fotografia → uma placa a dizê-lo, em vez de uma imagem de banco;
- sem stock confirmado → "Normalmente em loja", que é verdade;
- sem coordenadas → o dado estruturado sai sem elas, em vez de sair errado.

**Esta é a decisão de fundo do projecto e vale a pena dizê-la em voz alta: um
espaço vazio assumido é melhor do que um espaço preenchido com mentira.** Tudo
o que está na lista acima o cliente consegue ver no site, e é isso que faz com
que acabe por chegar.
