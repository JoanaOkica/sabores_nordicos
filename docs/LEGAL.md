# Enquadramento legal

> Isto é o registo de decisões tomadas e das razões delas. Não é um parecer
> jurídico. Antes de lançar, a decisão da secção 1 deve ser confirmada por
> advogado — mas a decisão em si já está tomada e é a conservadora.

---

## 1. Snus e bolsas de nicotina — fora do site, por completo

**Decisão: o snus e as bolsas de nicotina não existem neste site.** Sem
categoria, sem ficha de produto, sem fotografia, sem preço, sem menção em
página nenhuma. Venda apenas na loja física, presencialmente.

Isto está implementado, não é só uma intenção:

- `src/data/categorias.ts` não tem categoria para estes produtos, e o
  carregador do catálogo recusa qualquer linha cuja `categoria` não esteja na
  lista fechada — uma tentativa futura de os acrescentar ao CSV **faz o build
  falhar**, com mensagem, em vez de publicar;
- não há sku de nicotina em `data/catalogo.csv`;
- a verificação está documentada em [GERIR-CATALOGO.md](./GERIR-CATALOGO.md),
  onde quem gere o catálogo a vai ler.

### Porquê

- **O tabaco oral está proibido na União Europeia** desde a Directiva
  2014/40/UE (a Suécia tem uma isenção específica, Portugal não). Snus com
  tabaco não pode ser comercializado em Portugal.
- **As bolsas de nicotina sem tabaco** estavam numa zona cinzenta, que deixou
  de o ser. A proposta de lei aprovada em Conselho de Ministros **a 7 de Maio
  de 2026**:
  - **proíbe a venda online e o comércio à distância transfronteiriço;**
  - limita a venda a estabelecimentos autorizados, com intervenção de um
    vendedor;
  - **proíbe totalmente a publicidade**, incluindo redes sociais e marketing
    de influência.

Um catálogo online com fotografia e preço é as duas coisas ao mesmo tempo:
**publicidade** e **oferta de venda à distância**. Não há forma de o pôr no
site que não caia numa das duas.

### Aviso ao cliente — o Instagram é o mesmo risco

Esta parte tem de ser dita à Gabriela e ao Tiago, e não é confortável:

**As publicações de Instagram sobre snus e bolsas de nicotina são
publicidade.** A proibição de publicidade cobre expressamente redes sociais e
marketing de influência — uma fotografia de uma lata com o preço num *story* é
exactamente o caso previsto. O facto de a venda ser presencial não salva a
publicação: o que está em causa é a divulgação, não a transacção.

Recomendação concreta:

1. **Não publicar mais** conteúdo sobre estes produtos em canal nenhum.
2. **Rever o arquivo** e arquivar ou apagar as publicações e os destaques
   existentes sobre snus. Um destaque fixado no perfil é publicação permanente,
   não um conteúdo antigo.
3. **Não responder em público** a perguntas sobre marcas, sabores ou preços
   destes produtos. Em privado, com um cliente que já pergunta, é outra
   conversa — mas no comentário público é divulgação.
4. **Confirmar com advogado** o calendário de entrada em vigor e o regime
   transitório, e se a loja precisa de uma autorização específica para
   continuar a vender presencialmente.

O custo de não fazer isto não é o produto sair do site: é uma coima e o nome da
loja associado a ela. O custo de o fazer é perder uma categoria de uma loja que
vende outras doze.

---

## 2. Álcool

Não há produtos com álcool no catálogo. O `Glögg` que lá está é a versão sem
álcool (`glogg-alkoholfri`) e está identificado como tal no nome do produto.

Se alguma vez forem acrescentados produtos com álcool:

- a venda a menores de 18 anos é proibida (Decreto-Lei n.º 106/2015);
- a venda à distância exige verificação de idade — que este site, sem checkout,
  não faz e não deve fingir fazer;
- enquanto não houver checkout, a venda é presencial e a verificação é feita ao
  balcão, como sempre foi.

**Enquanto a fase 1 não tiver pagamento online, isto não é um problema a
resolver — é um problema a não criar.**

---

## 3. Informação alimentar: alergénios e nutrição

O Regulamento (UE) n.º 1169/2011 obriga a que, **na venda à distância**, a
informação obrigatória esteja disponível **antes de concluída a compra** e sem
custo adicional: lista de ingredientes, alergénios destacados, declaração
nutricional, condições de conservação.

**Hoje não há venda à distância neste site** — não há pagamento, não há
contrato celebrado online. A lista de reserva é um pedido de informação, não
uma compra, e a informação é dada ao balcão, como numa mercearia qualquer.

Por isso o site faz o que deve fazer e não mais: cada ficha de produto diz, de
forma visível, que os rótulos vêm em língua nórdica, que são traduzidos na
loja, e pede que quem tem alergias em casa pergunte antes de comprar.

**Para a fase 2 (com checkout), isto passa a ser obrigatório**, e é a razão
pela qual a estrutura de dados tem de prever já os campos. Acrescentar colunas
`ingredientes_pt`, `alergenios_pt` e `nutricional` ao `catalogo.csv` é trivial;
ir recolher essa informação de 61 rótulos em sueco não é. **Começar cedo.**

---

## 4. RGPD

A posição deste site é a mais simples possível, e é por desenho:

- **não há cookies** — nenhum, nem nossos nem de terceiros;
- **não há analytics** e não há píxeis de redes sociais;
- **não há recursos de terceiros** — as letras são servidas deste domínio e não
  do Google Fonts, e não há mapa embutido (há um link para o Google Maps, que
  só abre se a pessoa clicar);
- **não há formulário que envie dados para este site** — os formulários abrem o
  WhatsApp ou o cliente de email da pessoa, com a mensagem escrita, e é ela que
  a envia da sua própria conta;
- **a lista de reserva** vive no `localStorage` do navegador do visitante,
  contém códigos de produto e uma nota, e nunca sai do equipamento dele até ser
  enviada.

**Consequência prática: não é preciso banner de cookies.** Não há consentimento
a pedir porque não há tratamento a consentir. A página de privacidade diz isto
por palavras simples e é verdadeira à data.

**Isto deixa de ser verdade no minuto em que alguém acrescentar** um script de
analytics, um mapa embutido, um widget de chat, uma letra de um CDN ou um
*endpoint* de formulário. A Content-Security-Policy em `public/_headers`
bloqueia tudo isso por omissão, e é propositado: para acrescentar um recurso
externo é preciso editar a política — e quem edita a política lê o comentário
que lá está, que diz para actualizar a página de privacidade no mesmo commit.

Os registos técnicos do servidor (IP, página, hora) são da responsabilidade da
Cloudflare e estão declarados na página de privacidade.

---

## 5. Comércio electrónico — fase 2

Quando houver checkout, passa a ser necessário:

- **Termos e condições de venda**, com direito de livre resolução de 14 dias
  (Decreto-Lei n.º 24/2014) e as excepções aplicáveis a bens perecíveis — que
  são a maioria deste catálogo e têm de estar escritas com cuidado;
- **informação pré-contratual** completa: preço total, portes, prazos de
  entrega, identidade do vendedor, NIF;
- **informação alimentar obrigatória** (secção 3);
- **livro de reclamações electrónico** e menção à plataforma de resolução
  alternativa de litígios;
- **política de devoluções** adequada a produtos alimentares refrigerados, que
  na prática significa: não há devolução de refrigerados, e isso tem de estar
  escrito antes da compra, não depois.

A recomendação de não fazer e-commerce na fase 1 é comercial e operacional —
mas também poupa tudo isto até haver dados que justifiquem o custo.
