# Briefing final — Website Maravilhas Nórdicas

> **Versão 2 — 11 de Dezembro de 2026.** Substitui o briefing de levantamento.
> Esta versão fecha as questões que estavam em aberto e incorpora as decisões
> tomadas durante a construção. O site está feito; isto é o documento que
> explica porquê, e o que falta.
>
> Levantamento: Instagram @maravilhasnordicas, site WordPress actual, imprensa
> (Visão, Magg), Too Good To Go, directórios locais.

## O que mudou desde a versão 1

| | Versão 1 | Versão 2 |
|---|---|---|
| **Snus e nicotina** | "verificar o enquadramento legal antes de publicar" | **Decidido: fora do site, por completo.** Mais um aviso sobre o Instagram. Secção 11. |
| **Referência visual** | "abrir celeiro.pt e extrair valores concretos" | **Decidido: avançar sem.** Princípios mantidos, duas referências substitutas marcadas como tal, valores concretos tirados da implementação. Secção 7. |
| **Alojamento** | Netlify ou Vercel | **Cloudflare Pages.** Secção 9. |
| **Domínio** | a decidir | Ainda a decidir; o site funciona em `.pages.dev` entretanto. Secção 9. |
| **Migração do WordPress** | não estava no briefing | **Secção nova — 15.** Plano de seis passos. |
| **Gestão de conteúdo** | "CMS: Sanity ou Keystatic" | **Decidido: CSV editável no GitHub/Excel**, com caminho de upgrade. Secção 9. |
| **Formulários** | "Formspree ou endpoint próprio" | **Decidido: sem backend.** Mensagem pré-preenchida para WhatsApp/email. Secção 9. |

---

## 1. O cliente

**Maravilhas Nórdicas** — mini-mercado de produtos nórdicos (Suécia,
Dinamarca, Noruega, Finlândia) na Parede, Cascais.

| | |
|---|---|
| **Nome comercial** | Maravilhas Nórdicas |
| **Posicionamento próprio** | "Nordic Mini Market in Lisbon, Parede" / "A taste of Scandinavia in Portugal" |
| **Morada** | Praceta Fernando Pessoa 19, Loja B, 2775-024 Parede |
| **Telefone** | +351 211 336 460 |
| **Email** | maravilhasnordicas@hotmail.com *(migrar para domínio próprio)* |
| **Horário** | Terça a sábado, 10h–14h e 15h–19h. Domingo e segunda fechado. **(por confirmar)** |
| **Instagram** | @maravilhasnordicas — ~6.300 seguidores, ~1.400 publicações |
| **Site actual** | maravilhasnordicas.wordpress.com |
| **Fundação** | Abril de 2021 (banca no Mercado de Algés); loja da Parede desde final de 2021 |
| **Fundadores** | Gabriela Cardoso (origem sueca) e Tiago Braz |
| **Origem do negócio** | Saudade da comida sueca + não existir nada parecido em Portugal. Foi a primeira loja de produtos nórdicos do país. |

### Gama de produtos

Categorias do próprio cliente, implementadas tal e qual:

Mercearia · Refrigerados · Congelados · Temperos e especiarias · Conservas ·
Molhos e condimentos · Bebidas · Chips, doces e snacks · Casa e higiene ·
Veggie / Vegan · Produtos portugueses

E ainda: Too Good To Go (sacos surpresa de excedentes), que tem página própria
mas não é categoria de catálogo.

> **Snus sem tabaco e bolsas de nicotina: fora do catálogo e fora do site.**
> Ver secção 11. Esta decisão está imposta no código, não só escrita: a lista
> de categorias é fechada e o build recusa qualquer linha fora dela.

Produtos âncora: queijos e manteigas (os mais procurados pelos portugueses),
arenque / matjessill, almôndegas, salsichas, pão, molho de arandos, chás,
chocolates e bolachas.

### Sazonalidade

Forte. Natal (cabazes personalizados — campanha activa agora), Páscoa,
Midsommar, Lucia. **Resolvido:** as campanhas sazonais fazem-se com duas
células no catálogo e uma página de promoções que se esvazia sozinha. Não é
preciso redesenho nem programador.

---

## 2. Diagnóstico do digital actual

**O que existe:** WordPress.com gratuito em subdomínio, a funcionar como
catálogo de posts — cada produto é uma publicação de blogue. As publicações
visíveis estão datadas de **Maio de 2023**. Diz explicitamente "We are not an
online store". Não mostra o horário. Email `@hotmail.com`. Erro ortográfico no
cabeçalho ("Practa" em vez de "Praceta"). Branding do WordPress.com visível,
com prompts de subscrição.

**O que isto custa ao negócio:**

1. **Quem procura no Google não encontra uma loja, encontra um blogue
   abandonado.** A data de 2023 mata a confiança de quem chega pela primeira vez.
2. **O tráfego orgânico está a ser capturado por terceiros** — Too Good To Go,
   TripAdvisor, Cylex, agregadores. São esses que aparecem bem posicionados.
3. **A comunicação real vive no Instagram**, que não é indexável, não tem
   catálogo navegável, e onde um post de há duas semanas desapareceu.
4. **O pedido por email com confirmação manual** consome tempo da equipa a
   responder sempre ao mesmo.
5. **Não há forma de capturar quem não pode vir à Parede.**

**Ativos a aproveitar — eles já fizeram o difícil:** marca com identidade clara
e nicho real; 6.300 seguidores engajados; 1.400 publicações de fotografia
própria; comunicação já bilingue; 4,6 no Too Good To Go; presença na imprensa;
conhecimento de produto profundo.

---

## 3. Público-alvo

**1. Nórdicos a viver em Portugal.** Procuram pelo nome da marca original, em
inglês ou em sueco. Precisam de disponibilidade e stock.
→ *Implementado:* busca que indexa o nome original, a tradução PT, a tradução
EN e a descrição, sem acentos. "Knackebrod" encontra "Knäckebröd".

**2. Portugueses curiosos.** Precisam de contexto: o que é, como se come, com
o que combina.
→ *Implementado:* cada ficha tem "O que é" e "Como se usa". Cinco receitas
ligam-se aos produtos nos dois sentidos.

**3. Visitantes e turistas na Linha.** Morada, horário e mapa em três segundos.
→ *Implementado:* banda utilitária no topo de todas as páginas, com morada,
horário, telefone e "aberto agora" calculado em hora de Lisboa.

---

## 4. Objectivos do site

1. Ser o resultado nº 1 no Google para "produtos nórdicos Portugal", "swedish
   food Lisbon", "comida sueca", "loja dinamarquesa Lisboa" e variantes.
2. Converter visita em visita física.
3. Mostrar o catálogo de forma navegável e credível, com disponibilidade honesta.
4. Permitir encomenda/reserva sem resposta manual repetida.
5. Capturar emails para campanhas sazonais. **→ Não implementado na fase 1;**
   continua a ser upsell legítimo (secção 12).
6. Servir quem não pode vir à loja — **fase 2**.

---

## 5. Recomendação estratégica: não fazer e-commerce completo na fase 1

**Mantida, e implementada.**

**Porquê não:** stock importado, irregular, com validades curtas; refrigerados
e congelados exigem logística de frio; gerir stock online a sério é trabalho
diário que uma loja pequena não tem mãos para fazer; **um site com metade dos
produtos "esgotado" é pior do que não ter e-commerce.**

**Fase 1 — feito:**

- catálogo navegável e pesquisável com disponibilidade em quatro estados;
- **lista de reserva** que junta produtos e envia num WhatsApp ou email
  estruturado, com um clique. Zero pagamento, zero risco de stock, e a fricção
  do email desaparece;
- página de cabazes com pedido estruturado;
- página Too Good To Go.

> **Nota sobre os estados de disponibilidade.** O briefing pedia três (*Em
> loja* / *Sob encomenda* / *Esgotado*). Foram implementados **quatro**. O
> acrescentado é **"Normalmente em loja"**, e existe porque é a única resposta
> honesta para um importador que ainda não mantém o stock ao dia: as
> alternativas eram prometer stock não verificado ou marcar metade da loja
> como esgotada, que é precisamente o que a secção 5 diz para não fazer. É
> também o estado por omissão, o que significa que a loja pode lançar o site
> sem ter o catálogo perfeito e ir afinando.

**Fase 2 (seis meses depois, com dados reais):** checkout para o subconjunto
seguro — mercearia seca, conservas, doces, bebidas, casa; click & collect com
pagamento antecipado; envios para Portugal continental.

---

## 6. Arquitectura de informação

Implementada, com endereços traduzidos nos dois idiomas:

| Português | English |
|---|---|
| `/` | `/en` |
| `/loja` | `/en/shop` |
| `/loja/[categoria]` | `/en/shop/[category]` |
| `/produto/[sku]` | `/en/product/[sku]` |
| `/cabazes` | `/en/hampers` |
| `/promocoes` | `/en/offers` |
| `/sobre` | `/en/about` |
| `/visitar` | `/en/visit` |
| `/too-good-to-go` | `/en/too-good-to-go` |
| `/receitas` + `/receitas/[slug]` | `/en/recipes` + `/en/recipes/[slug]` |
| `/contactos` | `/en/contact` |
| `/lista` | `/en/list` |
| `/privacidade` | `/en/privacy` |

**`/promocoes` é nova** face à versão 1: a sazonalidade é forte e precisava de
destino próprio, que aparece e desaparece sozinho conforme haja promoções.

**Receitas:** cinco publicadas, bilingues, cada uma ligada aos produtos que usa
e cada produto ligado às receitas onde entra. Dados estruturados `Recipe`.
Crescimento mensal é o que faz o SEO subir — ver secção 12.

**Idiomas:** PT e EN de raiz, slugs traduzidos, `hreflang` correcto, selector
visível no topo. Uma cadeia em falta num idioma é um erro de compilação.

---

## 7. Direcção visual

O cliente pediu: **simples, e que não pareça feito por inteligência
artificial.** Tratado como requisito funcional.

### Sobre a referência — decisão tomada

A versão 1 mandava abrir **celeiro.pt** e extrair valores concretos. **Isso não
foi feito e deixou de ser exigido**: a permissão de browser necessária não ia
ser concedida e ficar à espera bloqueava a entrega.

Em vez disso:

1. **Esta secção fica escrita em princípios** — que é o que transfere entre
   sites. A altura do cabeçalho do Celeiro não interessa; a categoria ser o
   herói, interessa.
2. **Os valores concretos estão em [DESIGN.md](./DESIGN.md) e são deste
   projecto**, medidos no código. Não são do Celeiro e não se faz de conta que
   sejam.
3. **Duas referências substitutas**, abaixo, explicitamente marcadas.

### Referências substitutas — princípio, não medida

> **Não foram abertas nem medidas.** Entram como exemplos nomeados do género
> de retalho que interessa. Nenhum valor concreto deste projecto vem delas.

- **Systembolaget (systembolaget.se)** — o retalhista estatal sueco de
  bebidas. Está **legalmente proibido de fazer publicidade**, o que o obriga a
  ser só informação: categoria, produto, ficha, disponibilidade. É a definição
  operacional de "retalho honesto, não lifestyle aspiracional".
- **Oda (oda.com)** — mercearia online norueguesa. Tira-se daqui o tratamento
  da **disponibilidade como elemento de primeira classe**, a par do preço.

### Princípios mantidos

- Retalho honesto, não lifestyle aspiracional.
- Navegação por categoria como espinha dorsal. A categoria é o herói.
- Fotografia de produto real sobre fundo limpo, grelha regular, preço visível.
- Paleta sóbria com **um** acento, aplicada com disciplina.
- Preço e disponibilidade são elementos de desenho.
- Blocos editoriais intercalados com blocos de produto.
- Rodapé denso e útil.

### Adaptação ao nicho nórdico

Funcional antes de bonito · branco generoso mas **assimétrico** · tipografia
como estrutura · materialidade de papel e madeira, não vidro e néon · calor
contido.

---

## 8. Regras de desenho — cumpridas e verificadas

A lista negra da versão 1 está integralmente cumprida. A tabela item a item,
com o estado de cada um, está em **[DESIGN.md §5](./DESIGN.md)**.

O ponto que vale a pena destacar aqui é **como** foi cumprida. O ficheiro de
estilos começa por apagar a paleta inteira do Tailwind, a escala tipográfica,
os raios, as sombras e os desfoques:

```css
@theme { --color-*: initial; --font-*: initial; --text-*: initial;
         --radius-*: initial; --shadow-*: initial; --blur-*: initial; }
```

Depois disto, `bg-indigo-500` não existe. `shadow-lg` não existe.
`rounded-xl` não existe. A forma de fazer cumprir uma proibição ao longo de
dois anos de manutenção não é escrevê-la num documento — é fazer com que o
código não compile.

**Sistema:** seis cores (papel, superfície, filete, secundário, tinta, e o
vermelho de Falun como único acento) mais dois estados. Duas famílias —
Newsreader e Public Sans, nenhuma proibida, as duas auto-alojadas. Tecto
tipográfico de 44px. Raios de 2–3px, zero sombras. Zero ícones, zero emoji,
zero imagens de banco ou geradas.

**A regra que governa as outras:** se uma secção não tem conteúdo real, a
secção não existe.

### Fotografia — o estado honesto

Não há uma única fotografia neste site, porque não há nenhuma fotografia real
disponível. Onde haveria uma, há uma placa a dizer **"Fotografia por
publicar"**. Não é um atalho: é a resposta ao critério de aceitação nº 3, e é
preferível a uma imagem de banco. Assim que um ficheiro `<sku>.jpg` for
carregado para `src/assets/products/`, aparece — redimensionado, convertido e
optimizado automaticamente.

---

## 9. Stack técnica — decidida

**Prioridade mantida: o cliente tem de conseguir actualizar o catálogo sem
programador.**

| | Decisão | Porquê |
|---|---|---|
| **Framework** | **Astro 7**, saída estática | 178 páginas HTML. Sem servidor, sem base de dados, sem código em tempo de execução. |
| **Estilos** | **Tailwind 4** com tokens fechados | A paleta por omissão é apagada. Ver secção 8. |
| **Gestão de conteúdo** | **CSV em `data/catalogo.csv`** | Ver abaixo. |
| **Formulários** | **Sem backend** | Ver abaixo. |
| **Alojamento** | **Cloudflare Pages** | Grátis, rápido, `_headers` e `_redirects` versionados com o código. [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) |
| **Domínio** | `maravilhasnordicas.pt`, a confirmar | Entretanto `.pages.dev`, fechado ao Google. |
| **Analytics** | **Nenhum, para já** | Sem cookies, sem banner. Se for preciso, Plausible ou Umami auto-alojado. |

### A decisão sobre o CMS

A versão 1 recomendava Sanity ou Keystatic. **Decidiu-se contra, para já**, por
uma razão: ambos acrescentam infraestrutura — rotas de servidor, segredos,
uma conta de terceiros, uma superfície de autenticação — para resolver um
problema que uma folha de cálculo resolve para 61 produtos.

**O que ficou:** `data/catalogo.csv`, editável de três formas (no GitHub pelo
browser, no Excel/Google Sheets, ou no telemóvel pela app do GitHub). Cada
alteração é um commit, com histórico e *rollback* sem construir nada para
isso. Os dados são validados antes de publicar: se o ficheiro tiver um erro, a
publicação é recusada com a linha e a razão em português, e **o site antigo
fica intacto**. Guia completo em [GERIR-CATALOGO.md](./GERIR-CATALOGO.md).

**Quando isto deixar de servir** — à volta dos 300 produtos — os dois caminhos
estão documentados e a troca é um ficheiro, não um projecto novo.

### A decisão sobre os formulários

Sem endpoint. Os formulários de cabaz, de contacto e a lista de reserva montam
uma mensagem de WhatsApp ou de email **pré-preenchida**, que a pessoa envia da
sua própria conta.

Não é poupança: é não criar uma base de dados de nomes e telefones sob a
responsabilidade RGPD de uma loja de duas pessoas, para responder a perguntas
que o WhatsApp já responde. E é menos um servidor para manter, menos um
segredo para guardar e menos um filtro de spam para gerir.

---

## 10. Requisitos não-funcionais

**SEO local — a prioridade número um.** Implementado: `LocalBusiness` +
`GroceryStore` com morada, horário e telefone; `Product` em cada ficha (com
`offers` **só quando há preço real** — um preço publicado é um compromisso);
`Recipe` nas receitas; `BreadcrumbList`; `ItemList` nas categorias;
`hreflang` correcto entre PT e EN com `x-default`; sitemap; RSS das receitas.
Falta ligar o Google Business Profile.

**Performance.** Sem recursos de terceiros, sem JavaScript de framework, letras
auto-alojadas com apenas dois subconjuntos (85 KB), imagens em AVIF com
`srcset` e `lazy` abaixo da dobra, CSS e JS com hash de conteúdo e cache de um
ano. Medir o Lighthouse quando houver fotografias — é aí que o LCP se decide.

**Acessibilidade.** WCAG 2.1 AA. Contrastes verificados (corpo a ~15:1),
navegação completa por teclado, foco visível único, alvos de toque ≥ 44px,
`prefers-reduced-motion`, disponibilidade nunca comunicada só por cor.

**Legal.** Ver secção 11 e [LEGAL.md](./LEGAL.md).

---

## 11. Legal — snus decidido

### Snus e bolsas de nicotina: fora do site, por completo

**Decisão tomada. Sem categoria, sem ficha, sem fotografia, sem preço, sem
menção em página nenhuma. Venda apenas na loja física, presencialmente.**

**Porquê:**

- **O tabaco oral está proibido na UE** (Directiva 2014/40/UE; a Suécia tem
  isenção, Portugal não).
- **A proposta de lei aprovada em Conselho de Ministros a 7 de Maio de 2026**
  sobre bolsas de nicotina:
  - **proíbe a venda online e o comércio à distância transfronteiriço;**
  - limita a venda a estabelecimentos autorizados, com intervenção do vendedor;
  - **proíbe totalmente a publicidade**, incluindo redes sociais e marketing
    de influência.

Um catálogo online com fotografia e preço é **publicidade** e **oferta de
venda à distância** ao mesmo tempo. Não há forma de o pôr no site que não caia
numa das duas.

**Está imposto no código, não só escrito:** a lista de categorias é fechada e
o carregador do catálogo recusa qualquer linha fora dela. Uma tentativa futura
de acrescentar estes produtos ao CSV **faz o build falhar**, com mensagem, em
vez de publicar.

### ⚠ Aviso ao cliente — o Instagram é o mesmo risco

Isto tem de ser dito à Gabriela e ao Tiago, e não é confortável:

**As publicações de Instagram sobre snus e bolsas de nicotina são
publicidade.** A proibição cobre expressamente redes sociais e marketing de
influência. Uma fotografia de uma lata com o preço num *story* é exactamente o
caso previsto. O facto de a venda ser presencial não salva a publicação: o que
está em causa é a divulgação, não a transacção.

Recomendação concreta:

1. **Não publicar mais** sobre estes produtos, em canal nenhum.
2. **Rever o arquivo** e arquivar as publicações e os destaques existentes. Um
   destaque fixado no perfil é publicação permanente, não conteúdo antigo.
3. **Não responder em público** a perguntas sobre marcas, sabores ou preços.
4. **Confirmar com advogado** a entrada em vigor, o regime transitório, e se a
   loja precisa de autorização específica para continuar a vender
   presencialmente.

O custo de não fazer isto não é perder uma categoria: é uma coima com o nome da
loja associado.

### Resto

- **Álcool:** não há no catálogo. O glögg é a versão sem álcool, identificada.
- **Alergénios e nutrição:** não obrigatório hoje (não há venda à distância);
  **obrigatório na fase 2**. A estrutura de dados prevê o crescimento. Recolher
  a informação de 61 rótulos em sueco demora semanas — começar cedo.
- **RGPD:** sem cookies, sem analytics, sem recursos de terceiros, sem
  formulários que enviem dados para o site. **Sem banner de cookies, porque não
  há consentimento a pedir.** A Content-Security-Policy bloqueia por omissão
  tudo o que tornaria isto falso.

---

## 12. Estrutura da proposta comercial

Mantida da versão 1: 8 a 10 páginas, sem jargão, sem "a nossa metodologia",
sem mockups genéricos.

1. **Capa** — o nome deles, não o nosso.
2. **O que vi** — o diagnóstico da secção 2, escrito com respeito. Ganha-se ou
   perde-se aqui.
3. **O problema em números** — o catálogo parado desde 2023; o tráfego
   capturado por terceiros; o tempo da equipa gasto a responder ao mesmo; o
   público nacional que não têm como servir.
4. **A recomendação** — catálogo + reserva agora, e-commerce depois com dados
   reais. Explicar **porque não** vender uma loja online já. É contra-intuitivo
   e é o que gera confiança.
5. **Direcção visual** — **já não são mockups: é o site a funcionar.** Mostrar
   `.pages.dev` num telemóvel real, com os produtos deles e os nomes deles.
6. **Âmbito e fases** — o que entra na fase 1 e o que fica para a 2.
7. **Investimento** — três opções, a do meio recomendada. Manutenção mensal em
   linha separada.
8. **Prazos** — semanas, com marcos e com o que depende deles.
9. **Próximo passo** — uma acção concreta, com data.

### Upsells legítimos

- **Sessão de fotografia** de produto e de loja. **É o que falta para o site
  ficar completo** — ver [CONTEUDO-PENDENTE.md](./CONTEUDO-PENDENTE.md) §2.
- **Revisão de identidade visual.** Não há logótipo em vector; o site usa uma
  marca de texto, que é uma solução intencional mas provisória.
- **Email marketing** para as campanhas sazonais. Têm 6.300 seguidores e
  provavelmente zero emails capturados. O objectivo 5 da secção 4 não está
  implementado e é este o trabalho que o implementa.
- **Conteúdo contínuo:** receitas mensais. Cinco estão feitas; é o crescimento
  que faz o SEO subir.

---

## 13. Tarefas de preparação — estado

- [x] ~~Abrir celeiro.pt e documentar valores~~ — **cancelado**, ver secção 7
- [ ] Rever 20 a 30 publicações do Instagram para extrair fotografia — **é a
      tarefa nº 1 que resta**
- [ ] Verificar `maravilhasnordicas.pt` e o estado de `maravilhasnordicas.com`
- [ ] Confirmar o horário no Google Business Profile
- [x] Ver referências do nicho — substituídas e marcadas, secção 7
- [x] Clarificar a questão legal do snus — **decidido**, secção 11
- [ ] Verificar se a banca do Mercado de Algés ainda está activa

---

## 14. Critério final de aceitação

**1. Se eu tapar o logótipo, isto podia ser o site de qualquer outro negócio?**
Não. O vermelho de Falun, o nome nórdico sempre antes da tradução, os quatro
estados de disponibilidade escritos para um importador de quantidades
pequenas, e uma secção inteira a explicar porque é que não há pagamento online.

**2. Há aqui alguma coisa que eu não saberia explicar a um designer?**
Cada decisão tem a razão escrita no ficheiro onde vive.

**3. Toda a imagem e todo o texto são reais?**
O texto, sim — nenhuma frase diz algo que não se possa verificar sobre esta
loja. As imagens **não existem ainda**, e é por isso que o espaço delas diz
"Fotografia por publicar" em vez de mostrar uma imagem de banco. **Esta é a
resposta honesta à pergunta, não uma forma de a contornar.** O site não está
pronto até isto estar resolvido.

**4. A Gabriela reconhece a loja dela nisto?**
É o único teste que conta e é o único que não se responde aqui. Mostrar-lhe a
página `/sobre` primeiro. Se ela quiser mudar as palavras, o tom está certo e
os factos estão errados. Se não se reconhecer de todo, volta-se ao princípio.

---

## 15. Migração do WordPress *(secção nova)*

Resumo. O plano completo está em
[MIGRACAO-WORDPRESS.md](./MIGRACAO-WORDPRESS.md).

**O objectivo:** o cliente nunca vê o site em baixo, e nenhum link que existe
hoje passa a dar erro.

1. **Levantar** o sitemap e exportar o conteúdo do WordPress. Antes de tocar em
   nada.
2. **Mapear** cada endereço antigo para o novo, em `public/_redirects`. Meio
   dia de trabalho, e é o passo que recupera cinco anos de links acumulados.
   As regras genéricas que já lá estão são a rede de segurança, não o plano.
3. **Publicar em paralelo** em `.pages.dev`, fechado ao Google. O WordPress
   continua no ar, intocado. Preencher preços e fotografias com calma.
4. **Apontar o domínio** para a Cloudflare. Semana de sobreposição.
5. **Redireccionar o WordPress.** No WordPress.com gratuito não há 301
   automático: o *Site Redirect* custa cerca de 13 € por ano. **Treze euros
   para não deitar fora cinco anos de SEO é a decisão fácil deste projecto.**
   Em simultâneo: link da bio do Instagram, Google Business Profile, Too Good
   To Go, directórios.
6. **Desligar**, passados três meses, com a Search Console a confirmar que o
   tráfego migrou.

**O risco verdadeiro não é técnico.** Está na tabela de riscos do documento e é
este: *o cliente não conseguir actualizar o catálogo*. A mitigação é
[GERIR-CATALOGO.md](./GERIR-CATALOGO.md) e meia hora com os dois ao teclado —
não a ver.
