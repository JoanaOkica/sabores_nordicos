# Segurança

Um mini-mercado de duas pessoas não tem equipa de segurança e não vai ter. A
estratégia, portanto, não é defender bem — é **não ter o que defender**. Tudo o
que se segue decorre disso.

---

## 1. Modelo de ameaça

**O que este site vale para um atacante.** Não guarda dinheiro, não guarda
cartões, não guarda contas de clientes. O que vale é o **domínio**: um site de
uma loja real, com alguma reputação no Google, serve para alojar uma página de
phishing, para redirecionar tráfego ou para distribuir malware com a
credibilidade de outra pessoa. É isso que se protege.

**Quem ataca.** Scanners automáticos, essencialmente. Varrem a internet à
procura de `/wp-login.php`, de plugins desactualizados e de formulários que
aceitem qualquer coisa. Não há aqui um adversário dedicado — há um robô, e a
defesa certa contra um robô é não ter a porta que ele procura.

**Por onde entrariam.**

| Vector | Estado |
|---|---|
| Painel de administração | **Não existe.** Não há rota de login neste site. |
| Base de dados | **Não existe.** Nada é consultado em tempo de execução. |
| Código no servidor | **Não existe.** 178 ficheiros estáticos atrás da Cloudflare. |
| Formulários | **Nenhum envia para aqui.** Abrem o WhatsApp ou o email da pessoa. |
| Upload de ficheiros | **Não existe.** |
| Dependências | 9 directas, verificadas em cada alteração contra duas bases de dados. |
| Recursos de terceiros | **Zero.** Nenhum pedido sai do domínio. Verificado em CI. |
| Conta do GitHub | **É a superfície real.** Ver a secção 5. |
| Conta da Cloudflare | **É a superfície real.** Ver a secção 5. |

Repare-se onde é que o risco verdadeiramente ficou: **nas contas das pessoas**,
não no código. É aí que vale a pena gastar o esforço.

---

## 2. Content-Security-Policy

Em `public/_headers`:

```
default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self';
font-src 'self'; connect-src 'self'; manifest-src 'self'; form-action 'self';
base-uri 'none'; frame-ancestors 'none'; object-src 'none';
upgrade-insecure-requests
```

`default-src 'none'` nega **todos** os tipos de recurso que não estejam
explicitamente listados. Não há `'unsafe-inline'` e não há `'unsafe-eval'` —
o que é raro, porque a maioria dos geradores de sites emite pelo menos um
`<style>` em linha e deixa de poder fazê-lo.

Aqui é possível porque o build não emite nenhum:

- `build.inlineStylesheets: 'never'` em `astro.config.mjs`;
- `vite.build.assetsInlineLimit: 0`, para não haver nada em `data:`;
- os scripts de browser são módulos externos, nunca `is:inline`;
- os dados estruturados são `application/ld+json`, que não é script executável.

**E isso é verificado, não assumido.** `scripts/verificar-build.mjs` percorre
as 178 páginas construídas e falha se encontrar:

- um `<script>` em linha com código;
- um `<style>` em linha;
- um atributo `onclick=` ou equivalente;
- qualquer `src`/`href` de subrecurso para outra origem;
- um `target="_blank"` sem `rel="noopener"`;
- uma página sem `lang`;
- um `_headers` em falta, ou com `'unsafe-inline'` lá dentro.

Corre em CI antes de qualquer publicação. É o que impede que alguém, daqui a
dois anos, cole um snippet de analytics e parta silenciosamente todas as
páginas em produção.

### Os outros cabeçalhos

| Cabeçalho | Porquê |
|---|---|
| `Strict-Transport-Security` | Um ano, com subdomínios. Acrescentar `preload` quando o domínio definitivo estiver estável. |
| `X-Content-Type-Options: nosniff` | Impede o browser de adivinhar o tipo de um ficheiro e de o executar. |
| `X-Frame-Options: DENY` + `frame-ancestors 'none'` | Clickjacking. O primeiro é para browsers antigos. |
| `Referrer-Policy: strict-origin-when-cross-origin` | Não vaza o caminho da página para terceiros. |
| `Cross-Origin-Opener-Policy` / `Resource-Policy` | Isola a janela e impede que outros sites incorporem estes recursos. |
| `Permissions-Policy` | Desliga câmara, microfone, geolocalização, pagamentos e o resto. Nada disto é usado; desligado é menos uma coisa que um script injectado poderia pedir. |

Confirmar depois de cada publicação em <https://securityheaders.com> (alvo: A+).

---

## 3. A lista de reserva — o único estado do site

É o único sítio onde o site guarda alguma coisa, e por isso é o único sítio
onde há uma decisão de segurança a tomar.

`localStorage` é escrito pelo visitante, por qualquer extensão que ele tenha
instalada, e por qualquer coisa que alguma vez consiga correr script nesta
origem. A regra que resolve isto é uma só:

> **O que está guardado nunca é texto que vá para a página.**

O que é guardado: códigos de produto (`/^[a-z0-9][a-z0-9-]{1,47}$/`),
quantidades inteiras, e uma nota que só é escrita com `textContent` e só entra
em URLs via `encodeURIComponent`.

O que **não** é guardado: nomes, preços, URLs, HTML.

Os nomes, os preços e os links vêm de `/produtos.json`, gerado no build a
partir de `data/catalogo.csv`. Um código que não esteja nesse ficheiro é
descartado — **o catálogo é uma lista de permissões, não uma sugestão**. Em
`src/scripts/lista.ts` não existe `innerHTML`, nem `insertAdjacentHTML`, nem
`document.write`.

Resultado: não há caminho entre armazenamento adulterado e marcação. Testado:
com `{"sku": "<img src=x onerror=alert(1)>"}` forçado no `localStorage`, a
entrada é descartada em silêncio e a página desenha o resto normalmente.

---

## 4. Dependências

Nove dependências directas, 379 na árvore completa. Em cada alteração correm
duas verificações, contra bases de dados diferentes:

```bash
npm run audit   # GitHub Advisory Database
npm run osv     # OSV.dev — agrega GitHub, distros, e costuma saber primeiro
```

Ambas falham o CI. Estado actual: **zero vulnerabilidades conhecidas.**

### O `override` do `css-what`

`package.json` tem:

```json
"overrides": { "css-what": "8.1.0" }
```

O Astro traz `svgo`, que traz `css-select`, que traz `css-what@7`, que tem três
avisos (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff). O
`npm audit` propunha "corrigir" descendo o Astro de 7.5 para 5.15 — o que é
andar para trás, não para a frente.

O `override` força a versão 8.1.0, que corrige os três. Foi verificado que o
`svgo` continua a funcionar com ela (um SVG com `<style>` foi optimizado
correctamente, o que prova que o `css-select` ainda analisa selectores). O
risco era, de qualquer forma, apenas em tempo de build e sobre selectores CSS
que nós próprios escrevemos — mas um `npm audit` que grita é um alarme que as
pessoas aprendem a ignorar, e isso custa mais do que a correcção.

**Rever o override** sempre que o Astro subir de versão maior: se entretanto
passar a trazer `css-what@8`, o override deixa de ser preciso e deve sair.

### `.osv-ignore.json`

Para quando houver um aviso sem correcção disponível e sem risco alcançável.
Cada entrada precisa de **motivo escrito e data**. Rever de três em três meses.
Uma lista de excepções que só cresce é um alarme desligado.

---

## 5. As contas — o risco que sobra

Isto não é código, e é a parte que realmente protege o site.

**GitHub** (quem tem acesso ao repositório publica o que quiser no site):

- autenticação em dois passos **obrigatória** para todos os colaboradores;
- chaves de acesso pessoais com prazo, nunca permanentes;
- branch principal protegida: o CI tem de passar antes de haver merge;
- rever a lista de colaboradores de seis em seis meses. Sai quem já não
  trabalha no projecto, no dia em que deixa de trabalhar.

**Cloudflare:**

- autenticação em dois passos;
- o URL do *deploy hook* é uma senha — não vai por email nem por WhatsApp;
- rever quem tem acesso à conta com a mesma frequência.

**Os workflows do GitHub Actions** correm com `permissions: contents: read`.
Lêem o código e não escrevem nada. O `checkout` corre com
`persist-credentials: false`, para que o token não fique disponível aos passos
seguintes.

**Por fazer:** as actions estão fixadas por tag (`@v5`), não por SHA. Uma tag é
móvel — quem controlar o repositório da action pode apontar `v5` para outro
código, que correrá neste workflow. Fixar assim:

```bash
gh api repos/actions/checkout/git/ref/tags/v5 --jq .object.sha
```

e substituir `@v5` por `@<sha>  # v5`. O Dependabot está configurado para
manter esses SHAs actualizados depois disso.

---

## 6. O que fazer se alguma coisa correr mal

**Suspeita de conteúdo alterado no site:** Cloudflare Pages → *Deployments* →
**Rollback** para a última publicação boa. Leva segundos. Depois descobrir
como aconteceu — quase de certeza uma conta comprometida, não o código.

**Suspeita de conta comprometida:** revogar sessões e tokens no GitHub
(*Settings → Sessions* e *Developer settings → Tokens*), mudar a senha, rever
o histórico de commits à procura do que não se reconhece.

**Alguém comunica uma falha:** `public/.well-known/security.txt` dá um email e
diz em que línguas se responde. Responder, mesmo que seja para dizer que não é
aplicável — quem comunica de borla e é ignorado da próxima vez publica.

---

## 7. Rotina

| Quando | O quê |
|---|---|
| Cada commit | `npm run verificar` (tipos, catálogo, build, verificação do build, audit, OSV) |
| Semanal | Pull requests do Dependabot |
| Mensal | `curl -sI` aos cabeçalhos em produção, ou securityheaders.com |
| Trimestral | Rever `.osv-ignore.json`, rever quem tem acesso ao GitHub e à Cloudflare |
| Anual | Rever este documento. Em particular a secção 1: o que mudou no que o site faz? |
