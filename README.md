# Maravilhas Nórdicas — website

Site da **Maravilhas Nórdicas**, mini-mercado de produtos suecos, dinamarqueses,
noruegueses e finlandeses na Parede, Cascais. Substitui o WordPress.com que
está no ar com o catálogo parado desde Maio de 2023.

**Astro · estático · bilingue (PT/EN) · sem cookies · sem recursos de terceiros**

---

## Começar

```bash
npm ci
npm run dev
```

Antes de qualquer commit:

```bash
npm run verificar
```

Tipos, catálogo, build, verificação de segurança do build, e duas auditorias
de dependências. É o mesmo que corre no CI.

---

## Para a loja: como mudar o site

**Produtos, preços, stock, promoções e fotografias:**
→ [docs/GERIR-CATALOGO.md](./docs/GERIR-CATALOGO.md)

Tudo vive numa folha de cálculo, `data/catalogo.csv`. Não é preciso saber
programar nem instalar nada. Quando o ficheiro muda, o site reconstrói-se
sozinho em cerca de um minuto, e se os dados tiverem um erro a publicação é
recusada e o site antigo fica intacto.

---

## Documentação

| Documento | Para quê |
|---|---|
| [GERIR-CATALOGO.md](./docs/GERIR-CATALOGO.md) | **Para o cliente.** Produtos, preços, promoções, fotografias. |
| [MIGRACAO-WORDPRESS.md](./docs/MIGRACAO-WORDPRESS.md) | Plano de troca em seis passos, sem partir links. |
| [DEPLOY-CLOUDFLARE.md](./docs/DEPLOY-CLOUDFLARE.md) | Publicar, com e sem domínio próprio. |
| [SEGURANCA.md](./docs/SEGURANCA.md) | Modelo de ameaça, CSP, dependências, contas. |
| [LEGAL.md](./docs/LEGAL.md) | Snus, álcool, alergénios, RGPD. |
| [DESIGN.md](./docs/DESIGN.md) | O sistema de desenho e a lista negra, verificada. |
| [ARQUITETURA.md](./docs/ARQUITETURA.md) | Como o código está organizado, e onde deixa de servir. |
| [CONTEUDO-PENDENTE.md](./docs/CONTEUDO-PENDENTE.md) | O que falta pedir ao cliente. |
| [briefing-final.md](./docs/briefing-final.md) | O briefing do projecto, revisto. |

---

## O que o site faz

- **Catálogo** de 61 produtos em 11 categorias, com nome original nórdico
  primeiro, tradução, descrição, como se usa e disponibilidade em quatro
  estados honestos.
- **Busca e filtros** que funcionam por nome sueco, dinamarquês ou português,
  sem rede e sem pedidos ao servidor.
- **Lista de reserva** sem pagamento online: o visitante junta produtos e
  envia-os num WhatsApp ou email estruturado, com um clique.
- **Cabazes** com pedido estruturado.
- **Receitas** — cinco, bilingues, ligadas aos produtos nos dois sentidos. É a
  maior oportunidade de SEO do projecto.
- **Promoções** com data de fim, que desaparecem sozinhas.
- **SEO local** com `LocalBusiness`, `GroceryStore`, `Product`, `Recipe`,
  `BreadcrumbList`, `hreflang` e sitemap.
- **PT e EN de raiz**, com endereços traduzidos.

## O que o site não faz, de propósito

- Não vende online. [Fase 1 é catálogo e reserva](./docs/ARQUITETURA.md) —
  o stock é importado, irregular e com validades curtas, e um site com metade
  dos produtos "esgotado" é pior do que não ter loja online.
- Não tem cookies, analytics nem píxeis. Por isso não tem banner de cookies.
- Não carrega nada de terceiros. Nem letras, nem mapas, nem widgets. Verificado
  no CI em cada build.
- Não lista snus nem bolsas de nicotina. [Porquê](./docs/LEGAL.md#1-snus-e-bolsas-de-nicotina--fora-do-site-por-completo).
- Não mostra uma única imagem de banco nem gerada. Onde não há fotografia real,
  há uma placa a dizê-lo.

---

## Estado

O site está construído e pronto a publicar. **Faltam preços, fotografias e a
confirmação do horário** — tudo conteúdo que só o cliente tem, listado em
[CONTEUDO-PENDENTE.md](./docs/CONTEUDO-PENDENTE.md). Cada falta tem um estado
honesto desenhado de propósito, por isso nenhuma delas impede o lançamento.
