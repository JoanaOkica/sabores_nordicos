# Arquitectura

Para quem for mexer no código a seguir — ou para mim, daqui a um ano.

---

## Decisões de fundo

**Astro, saída estática.** 178 páginas HTML geradas no build. Não há servidor,
não há base de dados, não há código a correr quando alguém visita. Isso dá, de
borla: desempenho, uma superfície de ataque quase nula, alojamento gratuito e
um *rollback* que leva segundos.

**O catálogo é um CSV, não uma base de dados.** `data/catalogo.csv`. É a
decisão mais importante do projecto e é sobre quem o vai manter: uma loja de
duas pessoas que já trabalha em Excel. Não há painel para aprender, não há
senha a perder, e cada alteração é um commit — o que dá histórico e
*rollback* sem construir nada para isso. Ver
[GERIR-CATALOGO.md](./GERIR-CATALOGO.md).

**Sem backend de formulários.** Os formulários montam uma mensagem de WhatsApp
ou de email pré-preenchida, que a pessoa envia da sua própria conta. Não é uma
poupança: é não criar uma base de dados de nomes e telefones sob a
responsabilidade RGPD da loja, para responder a perguntas que o WhatsApp já
responde. Ver `src/scripts/pedido.ts`.

**Dois idiomas de raiz, não um plugin.** PT na raiz, EN em `/en`, com slugs
traduzidos (`/loja` e `/en/shop`). Uma chave de tradução em falta é um erro de
tipos, não uma surpresa em produção.

---

## Mapa dos ficheiros

```
data/
  catalogo.csv          ← o catálogo. É aqui que a loja trabalha.
  catalogo.meta.json    ← data da última revisão, aparece no rodapé

src/
  lib/
    site.mjs            ← morada, telefone, horário. Fonte única.
    horario.ts          ← horário → linhas visíveis + schema.org
    csv.ts              ← leitor de CSV (RFC 4180), sem dependências
    produtos-json.ts    ← o catálogo que a lista de reserva lê
  data/
    categorias.ts       ← as 11 categorias (estrutura, revista em PR)
    catalogo-parse.ts   ← AS REGRAS. Funções puras sobre texto.
    catalogo.ts         ← carrega o CSV e expõe as consultas
    receitas.ts         ← 5 receitas, bilingues, com verificação de integridade
  i18n/
    routes.ts           ← todos os caminhos do site, por idioma
    ui.ts               ← todas as cadeias de interface, nos dois idiomas
  styles/global.css     ← tokens. Apaga o Tailwind por omissão.
  components/           ← peças
  views/                ← uma por página, recebe `lang`
  pages/                ← rotas finas: `<Vista lang="pt" />`
  scripts/              ← 4 módulos de browser
  assets/products/      ← fotografias: <sku>.jpg

public/
  _headers              ← CSP e cabeçalhos de segurança
  _redirects            ← migração do WordPress
  fonts/                ← 4 ficheiros woff2, auto-alojados

scripts/
  validar-catalogo.mjs  ← valida e mede a completude
  verificar-build.mjs   ← afirma que o build respeita a CSP
  osv-scan.mjs          ← vulnerabilidades, via OSV.dev
```

### Porque é que `catalogo-parse.ts` está separado de `catalogo.ts`

Porque as regras do catálogo têm dois consumidores: o site, que recebe o CSV
embutido pelo bundler (`?raw`), e `npm run catalogo`, que o lê do disco em Node
puro. Separar as funções puras do carregamento é o que garante que **a
verificação que a loja corre é exactamente o código que constrói o site.** Duas
implementações das mesmas regras divergem — é uma questão de tempo.

### Porque é que as páginas são tão finas

`src/pages/loja/index.astro` tem quatro linhas e importa `views/Loja.astro`.
Isso permite que a mesma vista sirva `/loja` e `/en/shop` com conteúdo
traduzido e slugs diferentes, sem duplicar a página. As rotas são declarações;
a lógica está nas vistas.

---

## Onde isto deixa de servir

Honestamente, para que se saiba antes de bater na parede:

**O catálogo em CSV aguenta até umas centenas de produtos.** Com 61 está
confortável. Aos 300 o ficheiro fica incómodo de editar à mão e passa a valer
a pena um painel — [GERIR-CATALOGO.md](./GERIR-CATALOGO.md) §9 diz quais e o
que cada um custa.

**A busca filtra o DOM, com tudo na página.** Com 61 produtos é instantâneo e
funciona sem rede. Acima de uns 200 cartões o HTML fica pesado em telemóvel e
é altura de paginar ou de indexar a sério.

**As promoções dependem da reconstrução nocturna.** Se o *deploy hook* não
estiver configurado, uma promoção expirada fica no ar até alguém editar o
catálogo. Ver [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) §5.

**Não há checkout, e isso é de propósito.** A fase 2 acrescenta pagamento para
o subconjunto que é seguro enviar — mercearia seca, conservas, doces, bebidas,
casa. A estrutura de dados já prevê o crescimento; o que falta recolher é a
informação alimentar obrigatória, e isso demora. Ver [LEGAL.md](./LEGAL.md) §3.

---

## Comandos

```bash
npm run dev         # servidor de desenvolvimento
npm run build       # constrói para dist/
npm run preview     # serve dist/ localmente
npm run check       # tipos (Astro + TypeScript estrito)
npm run catalogo    # valida o catálogo e mede a completude
npm run audit       # vulnerabilidades (GitHub Advisory)
npm run osv         # vulnerabilidades (OSV.dev)
npm run verificar   # tudo o que acima, pela ordem do CI
```

`npm run verificar` é o que corre no GitHub Actions. Se passar localmente,
passa lá.
