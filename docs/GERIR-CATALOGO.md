# Gerir o catálogo, os preços e as promoções

**Para quem lê isto: a Gabriela e o Tiago.** Não é preciso saber programar, nem
instalar nada, nem ligar a ninguém. Leva cinco minutos a aprender.

Tudo o que aparece na loja do site — produtos, preços, disponibilidade,
promoções — vive **num único ficheiro**: `data/catalogo.csv`. É uma folha de
cálculo. Abre no Excel, no Numbers e no Google Sheets.

Quando esse ficheiro muda, o site reconstrói-se sozinho em cerca de um minuto e
a alteração fica no ar. Não há botão de "publicar".

---

## 1. As três formas de editar

Escolham **uma** e usem sempre a mesma. A primeira é a que recomendamos.

### A. Pelo GitHub, no browser *(recomendado para começar)*

1. Abrir `data/catalogo.csv` no GitHub.
2. Carregar no lápis (**Edit this file**).
3. Mudar o que é preciso.
4. Em baixo, escrever numa linha o que mudou ("chegou manteiga", "subiu o preço
   do arenque") e carregar em **Commit changes**.

Em cerca de um minuto está no site.

**Porque é que recomendamos esta:** fica registado quem mudou o quê e quando, e
qualquer alteração pode ser desfeita com dois cliques. Se apagarem o catálogo
todo por engano numa quinta-feira à tarde, recupera-se a versão de
quinta-feira de manhã. Não há forma de perder o trabalho.

O inconveniente é que o CSV no browser é uma parede de texto. Para mudar duas
células serve bem; para carregar trinta produtos novos, usem a B.

### B. Pelo Excel ou pelo Google Sheets

1. Transferir `data/catalogo.csv` do GitHub (**Download raw file**).
2. Abrir no Excel. **Importante:** ao abrir e ao gravar, escolher
   **UTF-8** e **vírgula** como separador — senão os acentos e os caracteres
   nórdicos (å, ä, ö, ø) ficam estragados.
3. Editar à vontade, como numa folha normal.
4. Gravar como CSV e voltar a carregar para o GitHub (**Upload files**, por cima
   do ficheiro antigo).

No Google Sheets: *Ficheiro → Importar → Substituir folha*, editar, depois
*Ficheiro → Transferir → CSV*.

### C. Pelo telemóvel, na loja

A aplicação do GitHub permite editar o ficheiro directamente. Serve para o caso
mais comum de todos: mudar um produto de *Sob encomenda* para *Em loja* quando
a caixa acaba de chegar.

---

## 2. As colunas, uma a uma

| Coluna | Obrigatória | O que leva |
|---|---|---|
| `sku` | **sim** | O código do produto. Só minúsculas, números e hífenes: `matjessill`, `gravad-lax`. **Nunca mudar um sku já publicado** — é o endereço da página do produto no Google. |
| `categoria` | **sim** | Uma das onze (lista em baixo). Escrita exactamente assim. |
| `nome_original` | **sim** | O nome na embalagem: `Knäckebröd`, `Rugbrød`. É o que aparece a seguir. |
| `nome_pt` | **sim** | A tradução em português. |
| `nome_en` | **sim** | A tradução em inglês. |
| `pais` | não | `SE`, `DK`, `NO`, `FI`, `IS` ou `PT`. Vazio se não souberem. |
| `preco` | não | `4.20` ou `4,20`. **Sem o símbolo €.** Vazio mostra "Preço em loja". |
| `unidade` | não | `250 g`, `un.`, `kg`. Aparece a seguir ao preço. |
| `estado` | **sim** | Um de quatro — ver a secção 3. |
| `descricao_pt` / `descricao_en` | **sim** | O que é o produto, em duas ou três frases. Máximo 400 caracteres. |
| `uso_pt` / `uso_en` | **sim** | Como se come, com o que combina. É esta coluna que faz o site valer mais do que uma lista. |
| `promo_preco` | não | O preço de promoção. Ver a secção 4. |
| `promo_fim` | não | A data em que a promoção acaba, `2026-12-24`. |
| `destaque` | não | `1` põe o produto na página inicial. Vazio não. Usem seis a oito, não vinte. |

**Categorias válidas:** `mercearia`, `refrigerados`, `congelados`, `temperos`,
`conservas`, `molhos`, `bebidas`, `snacks`, `casa`, `veggie`, `portugueses`.

> **Snus e bolsas de nicotina não entram no catálogo.** Não há categoria para
> isso e não deve ser criada. A razão está em [LEGAL.md](./LEGAL.md) e não é
> uma questão de gosto: é venda à distância e publicidade de um produto com
> nicotina.

---

## 3. Disponibilidade: os quatro estados

| Escrever | Aparece no site | Quando usar |
|---|---|---|
| `loja` | **Em loja** (verde) | Está na prateleira, confirmado. |
| `catalogo` | **Normalmente em loja** (cinzento) | Têm habitualmente, mas não confirmaram hoje. **É o estado por omissão e não há vergonha nenhuma nisso.** |
| `encomenda` | **Sob encomenda** (âmbar) | Não há agora, pede-se na próxima importação. |
| `esgotado` | **Esgotado** (cinzento) | Acabou e não há data. O botão de juntar à lista desaparece. |

O estado `catalogo` existe por uma razão. Um site que promete *Em loja* e não
tem é pior do que um site honesto. Mantenham tudo em `catalogo` e mudem só o
que sabem ao certo — e vão mudando conforme der jeito. Não é preciso ter o
catálogo perfeito para o site funcionar.

---

## 4. Fazer uma promoção

Duas células, num produto que já tenha `preco`:

| sku | preco | promo_preco | promo_fim |
|---|---|---|---|
| `julmust` | `3.50` | `2.50` | `2026-12-24` |

E pronto. O que acontece sozinho:

- aparece **Promoções** no menu do site;
- o produto aparece na página inicial e na página de promoções;
- o preço antigo fica riscado ao lado do novo;
- **no dia 25 a promoção desaparece sozinha**, sem ninguém mexer em nada.

Essa última linha é a importante. Um site reconstrói-se todas as noites de
propósito para isto. Em Portugal um preço anunciado é uma proposta que podem
ser obrigados a cumprir; uma promoção que fica no ar seis meses depois de
acabar é um problema, não um descuido.

**Regras que o sistema impõe** (se falharem, a alteração é recusada e o site
antigo fica no ar, intacto):

- uma promoção tem sempre data de fim;
- `promo_preco` tem de ser menor do que `preco`;
- não há promoção sem preço normal — senão não há desconto visível.

---

## 5. Pôr fotografias

As fotografias são o que falta para este site ficar completo. Neste momento não
há nenhuma, e por isso todos os produtos mostram uma placa a dizer *Fotografia
por publicar* — é propositado, e é melhor do que pôr imagens de banco.

Para pôr uma:

1. Tirar a fotografia do produto sobre fundo liso, com luz natural.
2. Gravar com **o nome exacto do sku**: `matjessill.jpg`, `kottbullar.jpg`.
3. Carregar para a pasta `src/assets/products/` no GitHub (**Add file → Upload
   files**).

O site trata do resto: corta, converte para formatos modernos, gera o tamanho
certo para telemóvel e para computador. Não é preciso redimensionar nada —
carreguem o ficheiro grande.

Aceita `.jpg`, `.jpeg`, `.png`, `.webp` e `.avif`.

Para saber quantas faltam, ver a secção 7.

---

## 6. Adicionar e tirar produtos

**Adicionar:** uma linha nova no fim do ficheiro. A ordem das linhas não
importa — o site organiza por categoria.

**Tirar um produto que acabou mas vai voltar:** mudar o `estado` para
`esgotado`. **Não apagar a linha.** A página continua a existir, continua a
aparecer no Google, e quem lá chegar vê que existe e que pode pedir para ser
avisado.

**Tirar um produto que nunca mais volta:** aí sim, apagar a linha. Mas digam-nos
— a página vai dar erro 404 para quem tiver o link, e convém mandá-la para a
categoria em vez disso.

---

## 7. Ver como está o catálogo

Quem tiver o projecto no computador:

```bash
npm run catalogo
```

Mostra quantos produtos há em cada categoria, quantos ainda estão sem preço,
quantos estão sem fotografia e que promoções estão a correr. É a lista de
tarefas do catálogo, gerada a partir do próprio catálogo.

---

## 8. Quando alguma coisa corre mal

**O site não mudou passados cinco minutos.** Ver em GitHub → separador
**Actions**. Se houver uma cruz vermelha, abrir e ler a última linha: diz o
número da linha do CSV e o que está errado, em português.

**Puseram um erro no ficheiro.** O site **não** fica partido. A verificação
corre antes de publicar: se os dados estiverem inválidos, a publicação é
recusada e **o site antigo continua no ar**. Corrige-se o erro e grava-se
outra vez. Não há forma de deitar o site abaixo editando o catálogo.

**Querem voltar atrás.** GitHub → **History** no ficheiro → escolher a versão
anterior → **Revert**. Cada gravação é um ponto de restauro.

---

## 9. Mais tarde: um painel de administração

Isto que está aqui descrito resolve o problema e não custa nada. Se a dada
altura o CSV começar a incomodar — por exemplo quando forem 300 produtos em vez
de 60 — há dois caminhos, e nenhum deles obriga a refazer o site:

- **Keystatic** — um painel próprio em `/admin`, com campos e carregamento de
  fotografias, onde entram com a conta do GitHub. Continua a gravar no mesmo
  sítio, continua a dar para desfazer. Grátis. Obriga a pôr duas rotas de
  servidor, que hoje não existem.
- **Sanity** — um painel alojado por terceiros, com uma aplicação de telemóvel
  decente para actualizar stock de pé na loja. Grátis até um limite generoso.
  Em troca, o catálogo passa a viver no servidor deles e não no vosso
  repositório.

O código está organizado para que a troca seja um ficheiro
(`src/data/catalogo.ts`) e não um projecto novo.
