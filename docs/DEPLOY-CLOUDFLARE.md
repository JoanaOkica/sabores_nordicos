# Publicar na Cloudflare (sem domínio próprio, por agora)

O site é estático: 178 ficheiros HTML, CSS, JavaScript e tipos de letra. Não há
base de dados, não há PHP, não há servidor a correr. Isso torna a publicação
trivial e é metade da razão pela qual se sai do WordPress.

Este guia assume **Cloudflare Pages**, que é grátis para este caso e já foi
decidido. O mesmo `dist/` funciona na Netlify sem alterações — os ficheiros
`_headers` e `_redirects` têm o mesmo formato nos dois.

---

## 1. Primeira publicação (10 minutos)

1. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.**
2. Autorizar o GitHub e escolher o repositório `JoanaOkica/sabores_nordicos`.
3. Configurar o build:

   | Campo | Valor |
   |---|---|
   | Framework preset | `Astro` |
   | Build command | `npm ci && npm run build` |
   | Build output directory | `dist` |
   | Root directory | *(vazio)* |

4. **Environment variables → Production**, adicionar:

   | Nome | Valor |
   |---|---|
   | `NODE_VERSION` | `22.12.0` |

5. **Save and Deploy.**

Fica em `https://<projecto>.pages.dev` em cerca de um minuto.

A partir daqui, cada *push* para a branch principal publica sozinho. Cada pull
request ganha um endereço de pré-visualização próprio, que é como se mostra uma
alteração ao cliente antes de ir para o ar.

---

## 2. Enquanto não há domínio

`<projecto>.pages.dev` serve perfeitamente para mostrar ao cliente, testar em
telemóveis reais e correr o Lighthouse. **Não serve para lançar**, por duas
razões concretas:

- um `.pages.dev` não constrói autoridade de SEO para a marca, e a prioridade
  número um deste projecto é o SEO local;
- o `_headers` já envia `Strict-Transport-Security` com `includeSubDomains`, o
  que num domínio partilhado como `pages.dev` é educado mas inútil.

**Enquanto está em `.pages.dev`, manter o site fora do Google.** Duas opções:

- em `public/robots.txt`, trocar `Allow: /` por `Disallow: /` até haver domínio
  — e **não esquecer de voltar atrás no dia do lançamento** (está na lista da
  secção 6); ou
- proteger a pré-visualização com **Cloudflare Access** (Zero Trust → Access →
  Applications → *self-hosted*), que pede um código por email a quem entrar.
  É a opção certa se o site for mostrado a terceiros antes do lançamento.

### Decidir o domínio

A recomendação é `maravilhasnordicas.pt`. Há indícios de que
`maravilhasnordicas.com` já esteja registado por eles — confirmar primeiro,
porque se já for deles é o domínio a usar e poupa-se a discussão.

Verificar `.pt` em <https://www.dns.pt>. Um `.pt` custa cerca de 20 € por ano.

Quando houver domínio:

1. **Pages → o projecto → Custom domains → Set up a domain.**
2. Se o domínio estiver registado fora da Cloudflare, mudar os *nameservers*
   para os da Cloudflare (o painel diz quais). Propaga em algumas horas.
3. Escolher **uma** forma canónica — `www.maravilhasnordicas.pt` ou sem `www` —
   e redirecionar a outra. Ter as duas a responder divide o SEO em dois.
4. Actualizar `SITE.origin` em `src/lib/site.mjs`. É o que gera os URLs
   canónicos, os `hreflang`, o sitemap e os dados estruturados. **Se ficar o
   valor antigo, o Google indexa o endereço errado.**
5. SSL/TLS → **Full (strict)**. E Edge Certificates → **Always Use HTTPS** ligado.

---

## 3. Confirmar que os cabeçalhos de segurança chegaram

A Cloudflare Pages lê o `public/_headers`. Vale a pena confirmar, porque é
silencioso quando não lê:

```bash
curl -sI https://<o-site> | grep -iE 'content-security|strict-transport|x-content-type|referrer|permissions'
```

Ou, mais completo, <https://securityheaders.com> — o objectivo é A+ e é
atingível com o que está no repositório, sem mexer em nada.

Se a CSP não aparecer: quase sempre é o ficheiro não ter ido para a raiz de
`dist/`. `node scripts/verificar-build.mjs` verifica isso antes de publicar.

---

## 4. Definições da Cloudflare que vale a pena ligar

Todas no plano grátis.

- **Security → WAF → Managed rules:** ligar o *Cloudflare Free Managed Ruleset*.
  Num site estático não há muito a atacar, mas filtra o ruído de scanners.
- **Security → Bots → Bot Fight Mode:** ligar.
- **Speed → Optimization → Early Hints:** ligar.
- **Caching:** deixar como está. O `_headers` já diz o que é imutável.
- **Rules → Page Rules / Redirect Rules:** nada a fazer; os redireccionamentos
  vivem em `public/_redirects`, versionados com o código, o que é melhor do que
  num painel onde ninguém se lembra de quem mexeu.
- **Não ligar** *Auto Minify* nem *Rocket Loader*. O build já minifica, e o
  Rocket Loader reescreve os scripts de forma que entra em conflito com a
  Content-Security-Policy.

---

## 5. O *deploy hook* para a reconstrução nocturna

As promoções acabam numa data, e essa decisão é tomada quando o site é
construído. Um site estático não dá por si pela meia-noite, por isso há uma
reconstrução por noite:

1. **Pages → o projecto → Settings → Builds → Deploy hooks → Add deploy hook.**
   Nome: `cron`. Branch: a principal.
2. Copiar o URL.
3. GitHub → **Settings → Secrets and variables → Actions → New repository
   secret**, com o nome `CLOUDFLARE_DEPLOY_HOOK`.

O workflow `.github/workflows/reconstruir-diario.yml` passa a correr às 04:12
UTC. Esse URL é uma senha: quem o tiver pode mandar publicar. Não o metam num
email nem numa mensagem.

---

## 6. Lista de verificação do dia do lançamento

- [ ] `SITE.origin` em `src/lib/site.mjs` tem o domínio definitivo
- [ ] `public/robots.txt` tem `Allow: /` (e não o `Disallow` da pré-visualização)
- [ ] `Sitemap:` no `robots.txt` aponta para o domínio definitivo
- [ ] `Canonical:` em `public/.well-known/security.txt` idem
- [ ] `curl -sI` mostra a CSP, o HSTS e o `X-Content-Type-Options`
- [ ] `https://` e `http://` resolvem; `www` e sem `www` convergem num só
- [ ] Sitemap submetido na Google Search Console, nas duas propriedades
- [ ] Google Business Profile com o novo endereço no campo do site
- [ ] Link na bio do Instagram trocado
- [ ] Ligação para o site antigo do WordPress cortada ([MIGRACAO-WORDPRESS.md](./MIGRACAO-WORDPRESS.md), passo 6)
- [ ] Deploy hook criado e `CLOUDFLARE_DEPLOY_HOOK` guardado no GitHub
- [ ] Lighthouse em mobile ≥ 95 nas quatro categorias
- [ ] `npm run verificar` passa
