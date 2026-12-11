/**
 * Recipes.
 *
 * The brief calls this the biggest SEO opportunity in the project, and it is:
 * "como fazer almôndegas suecas" and "o que é um smörgåsbord" are real
 * searches, and whoever searches them needs the ingredients afterwards.
 *
 * Every recipe links to the products it uses, both ways. Nothing here is
 * filler: if there is no real method to write, there is no recipe.
 *
 * Both language versions are in the same object on purpose — a recipe that
 * exists in Portuguese and silently falls back to nothing in English is the
 * failure mode of every bolt-on translation plugin.
 */
import type { Lang } from '../i18n/routes.ts';

export interface Receita {
  slugPt: string;
  slugEn: string;
  tituloPt: string;
  tituloEn: string;
  /** One honest line used in the listing and as the meta description base. */
  resumoPt: string;
  resumoEn: string;
  introPt: string;
  introEn: string;
  /** Minutes, hands-on plus waiting. */
  tempoPt: string;
  tempoEn: string;
  doses: number;
  ingredientesPt: string[];
  ingredientesEn: string[];
  passosPt: string[];
  passosEn: string[];
  /** The thing a Swede would tell you and a recipe site would not. */
  notaPt: string;
  notaEn: string;
  /** skus from data/catalogo.csv. Validated at build in this file. */
  produtos: string[];
  destaque?: boolean;
}

export const RECEITAS: readonly Receita[] = [
  {
    slugPt: 'almondegas-suecas-kottbullar',
    slugEn: 'swedish-meatballs-kottbullar',
    tituloPt: 'Almôndegas suecas com molho, puré e arandos',
    tituloEn: 'Swedish meatballs with gravy, mash and lingonberries',
    resumoPt:
      'As köttbullar como se comem na Suécia: pequenas, com brun sås, puré, arandos e pepino em conserva.',
    resumoEn:
      'Köttbullar as they are eaten in Sweden: small, with brun sås, mash, lingonberries and pickled cucumber.',
    introPt:
      'A almôndega sueca é pequena — do tamanho de uma noz, não de uma bola de golfe — e nunca se come sozinha. São cinco elementos no prato e a graça está no contraste: a carne salgada, o molho cremoso, o puré doce, o arando ácido e o pepino em vinagre. Tirar um estraga o conjunto. A pimenta-da-jamaica não é opcional: é o que distingue uma köttbulle de carne picada frita.',
    introEn:
      'The Swedish meatball is small — walnut-sized, not golf-ball-sized — and it is never eaten alone. Five things go on the plate and the point is the contrast: salty meat, creamy gravy, sweet mash, sharp lingonberry, sour cucumber. Remove one and the dish stops working. The allspice is not optional: it is what separates a köttbulle from fried mince.',
    tempoPt: '40 minutos',
    tempoEn: '40 minutes',
    doses: 4,
    ingredientesPt: [
      '500 g de carne picada (metade vaca, metade porco)',
      '1 fatia de pão sem côdea, demolhada em 100 ml de leite',
      '1 cebola pequena ralada e alourada em manteiga',
      '1 ovo',
      '1 colher de chá de pimenta-da-jamaica moída, sal, pimenta preta',
      'Manteiga para fritar',
      'Para o molho: 25 g de manteiga, 2 colheres de sopa de farinha, 300 ml de caldo de carne, 100 ml de nata, 1 colher de chá de molho de soja',
      'Para acompanhar: puré de batata, doce de arando vermelho, pepino em conserva',
    ],
    ingredientesEn: [
      '500 g minced meat (half beef, half pork)',
      '1 slice of crustless bread soaked in 100 ml milk',
      '1 small onion, grated and softened in butter',
      '1 egg',
      '1 tsp ground allspice, salt, black pepper',
      'Butter for frying',
      'For the gravy: 25 g butter, 2 tbsp flour, 300 ml beef stock, 100 ml cream, 1 tsp soy sauce',
      'To serve: mashed potato, lingonberry jam, pickled cucumber',
    ],
    passosPt: [
      'Misture a carne, o pão demolhado, a cebola fria, o ovo e os temperos. Trabalhe a massa só o suficiente para ligar — mais do que isso deixa a almôndega rija.',
      'Deixe repousar 15 minutos no frio. É este passo que as impede de se desfazerem na frigideira.',
      'Com as mãos húmidas, molde bolas de cerca de 20 g. Fica com 30 a 35.',
      'Frite em manteiga, em lotes pequenos, sacudindo a frigideira para rolarem. Oito a dez minutos, até estarem firmes e douradas por igual.',
      'Retire as almôndegas. Na mesma frigideira, derreta a manteiga, junte a farinha e deixe cozinhar um minuto. Adicione o caldo aos poucos, mexendo, depois a nata e o molho de soja.',
      'Devolva as almôndegas ao molho por dois minutos. Sirva com o puré, uma colherada generosa de arandos e o pepino em conserva ao lado.',
    ],
    passosEn: [
      'Mix the meat, soaked bread, cooled onion, egg and seasoning. Work it only until it binds — any more and the meatballs turn rubbery.',
      'Rest it in the fridge for 15 minutes. This is the step that stops them falling apart in the pan.',
      'With wet hands, roll 20 g balls. You should get 30 to 35.',
      'Fry in butter in small batches, shaking the pan so they roll. Eight to ten minutes, until firm and evenly browned.',
      'Lift them out. In the same pan melt the butter, stir in the flour and cook for a minute. Add the stock gradually, stirring, then the cream and the soy.',
      'Return the meatballs to the gravy for two minutes. Serve with mash, a generous spoon of lingonberries and the pickled cucumber alongside.',
    ],
    notaPt:
      'Se quiser atalhar, as köttbullar congeladas que temos são as mesmas que se compram num supermercado sueco — fritam-se em manteiga a partir de congeladas e o molho faz-se na mesma frigideira. Não é trair ninguém: é o que a maioria das famílias suecas faz a uma terça-feira.',
    notaEn:
      'If you want the short version, the frozen köttbullar we stock are the same ones you would buy in a Swedish supermarket — fry them from frozen in butter and make the gravy in the same pan. That is not cheating: it is what most Swedish families do on a Tuesday.',
    produtos: ['kottbullar', 'brun-sas', 'lingonsylt', 'kryddpeppar'],
    destaque: true,
  },

  {
    slugPt: 'como-montar-um-smorgasbord',
    slugEn: 'how-to-build-a-smorgasbord',
    tituloPt: 'Como montar um smörgåsbord',
    tituloEn: 'How to build a smörgåsbord',
    resumoPt:
      'A ordem conta. Primeiro o arenque, depois o peixe, depois as carnes frias, depois o quente. E muda-se de prato entre rondas.',
    resumoEn:
      'The order matters. Herring first, then other fish, then cold meats, then the hot dishes. And you change plates between rounds.',
    introPt:
      'Um smörgåsbord não é um bufete. É uma sequência, com regras, e as regras existem porque funcionam: se comer o presunto antes do arenque, já não sente o arenque. Come-se em quatro rondas, com um prato limpo em cada uma, e não há pressa nenhuma. É isto que se monta no Natal (julbord), na Páscoa e no midsommar, com variações.',
    introEn:
      'A smörgåsbord is not a buffet. It is a sequence, with rules, and the rules exist because they work: eat the ham before the herring and you will no longer taste the herring. It goes in four rounds, a clean plate for each, and there is no hurry at all. This is what gets laid out at Christmas (julbord), at Easter and at midsommar, with variations.',
    tempoPt: 'uma tarde a montar, uma noite a comer',
    tempoEn: 'an afternoon to lay out, an evening to eat',
    doses: 8,
    ingredientesPt: [
      'Primeira ronda: dois ou três arenques diferentes (matjessill, inlagd sill, senapssill), pão de centeio, manteiga, batata nova cozida, nata ácida, cebolinho',
      'Segunda ronda: gravad lax com hovmästarsås, ovos cozidos com smörgåskaviar, camarão',
      'Terceira ronda: carnes frias, patés, queijos (prästost, Västerbottensost), mostarda doce',
      'Quarta ronda: o quente — almôndegas, prinskorv, Janssons frestelse, couve roxa',
      'Fora de ordem: knäckebröd durante tudo, e pepparkakor com café no fim',
    ],
    ingredientesEn: [
      'Round one: two or three different herrings (matjessill, inlagd sill, senapssill), rye bread, butter, boiled new potatoes, sour cream, chives',
      'Round two: gravad lax with hovmästarsås, boiled eggs with cod roe spread, prawns',
      'Round three: cold cuts, pâtés, cheese (prästost, Västerbottensost), sweet mustard',
      'Round four: the hot dishes — meatballs, prinskorv, Janssons frestelse, red cabbage',
      'Outside the order: knäckebröd throughout, and pepparkakor with coffee at the end',
    ],
    passosPt: [
      'Monte a mesa pela ordem das rondas, da esquerda para a direita. Quem chega percebe sozinho por onde começar.',
      'Ponha pratos pequenos empilhados no início da mesa, não um por pessoa. Vão ser usados três ou quatro por cabeça.',
      'Primeira ronda: só arenque, batata, pão e nata. Nada mais no prato.',
      'Segunda ronda: prato limpo. Salmão curado, ovo, camarão. Aqui bebe-se.',
      'Terceira ronda: prato limpo. Frios e queijos, com mostarda e pão.',
      'Quarta ronda: prato limpo e quente, se possível. As almôndegas e o gratinado vêm agora, não no início.',
      'Café e pepparkakor. A mesa fica-se por aqui, e é assim que deve ser.',
    ],
    passosEn: [
      'Lay the table in round order, left to right. Anyone arriving works out where to start on their own.',
      'Put small plates in a stack at the head of the table, not one per person. Each person will use three or four.',
      'Round one: herring, potato, bread and sour cream only. Nothing else on the plate.',
      'Round two: clean plate. Cured salmon, egg, prawns. This is where the drinking starts.',
      'Round three: clean plate. Cold cuts and cheese, with mustard and bread.',
      'Round four: clean plate, warmed if you can. The meatballs and the gratin come now, not at the start.',
      'Coffee and pepparkakor. The table stops there, and that is how it should be.',
    ],
    notaPt:
      'Se for a primeira vez, não ponha surströmming. A sério. Guarde-o para quando a mesa já souber o que está a fazer, e abra-o na rua.',
    notaEn:
      'If it is your first time, leave the surströmming out. Seriously. Save it for a table that knows what it is doing, and open it outdoors.',
    produtos: ['matjessill', 'inlagd-sill', 'senapssill', 'gravad-lax', 'knackebrod', 'prastost', 'kottbullar', 'janssons'],
    destaque: true,
  },

  {
    slugPt: 'kanelbullar-paezinhos-de-canela',
    slugEn: 'kanelbullar-cinnamon-buns',
    tituloPt: 'Kanelbullar — pãezinhos de canela',
    tituloEn: 'Kanelbullar — cinnamon buns',
    resumoPt:
      'A massa leva cardamomo, o recheio leva muita manteiga e por cima vai açúcar em pérolas. Não é um cinnamon roll americano.',
    resumoEn:
      'The dough has cardamom, the filling has a lot of butter, and pearl sugar goes on top. This is not an American cinnamon roll.',
    introPt:
      'A diferença entre um kanelbulle e um cinnamon roll americano é o cardamomo na massa, a ausência de cobertura de queijo creme e o facto de ser menos doce. Come-se com café, a qualquer hora, e tem dia próprio na Suécia: 4 de Outubro. Faz-se em casa com relativa facilidade — a única coisa que não se pode apressar é a levedação.',
    introEn:
      'The difference between a kanelbulle and an American cinnamon roll is the cardamom in the dough, the absence of cream-cheese frosting, and that it is less sweet. It is eaten with coffee at any hour, and it has its own day in Sweden: 4 October. It is reasonably easy at home — the one thing you cannot rush is the proving.',
    tempoPt: '2 h 30 min, das quais 1 h 45 min de espera',
    tempoEn: '2 h 30 min, of which 1 h 45 min is waiting',
    doses: 20,
    ingredientesPt: [
      'Massa: 500 g de farinha, 250 ml de leite tépido, 75 g de manteiga amolecida, 75 g de açúcar, 25 g de levedura fresca (ou 7 g seca), 1 colher de sopa de cardamomo moído, ½ colher de chá de sal',
      'Recheio: 100 g de manteiga amolecida, 75 g de açúcar, 2 colheres de sopa de canela moída',
      'Por cima: 1 ovo batido e açúcar em pérolas',
    ],
    ingredientesEn: [
      'Dough: 500 g flour, 250 ml warm milk, 75 g soft butter, 75 g sugar, 25 g fresh yeast (or 7 g dried), 1 tbsp ground cardamom, ½ tsp salt',
      'Filling: 100 g soft butter, 75 g sugar, 2 tbsp ground cinnamon',
      'On top: 1 beaten egg and pearl sugar',
    ],
    passosPt: [
      'Dissolva a levedura no leite tépido — tépido, não quente, ou mata-a. Junte o açúcar, o sal, o cardamomo e a farinha.',
      'Amasse dez minutos, juntando a manteiga aos poucos. A massa fica macia e um pouco pegajosa. Deixe levedar 45 minutos, tapada.',
      'Estenda num retângulo de cerca de 30 × 50 cm. Espalhe o recheio em toda a superfície, até às bordas.',
      'Enrole pelo lado comprido e corte em 20 fatias. Ponha em formas de papel, numa assadeira.',
      'Deixe levedar outra hora. Vão quase duplicar — é aqui que muita gente desiste cedo e tem o resultado mais denso.',
      'Pinte com ovo, cubra com açúcar em pérolas e leve a 225 °C durante 8 a 10 minutos. Saem quando estiverem douradas, não castanhas.',
    ],
    passosEn: [
      'Dissolve the yeast in the warm milk — warm, not hot, or you kill it. Add the sugar, salt, cardamom and flour.',
      'Knead for ten minutes, adding the butter gradually. The dough stays soft and slightly tacky. Prove covered for 45 minutes.',
      'Roll out to roughly 30 × 50 cm. Spread the filling right to the edges.',
      'Roll up from the long side and cut 20 slices. Sit them in paper cases on a tray.',
      'Prove for another hour. They nearly double — this is where people stop too early and get a denser bun.',
      'Brush with egg, scatter pearl sugar and bake at 225 °C for 8 to 10 minutes. Out when golden, not brown.',
    ],
    notaPt:
      'O cardamomo tem de ser moído de fresco ou comprado em pacote nórdico, onde vem moído grosso e em quantidade. O cardamomo fino de supermercado não chega para o sabor desta massa.',
    notaEn:
      'The cardamom has to be freshly ground, or bought in a Nordic packet, where it comes coarsely ground and in quantity. Fine supermarket cardamom does not carry this dough.',
    produtos: ['kardemumma', 'parlsocker', 'vaniljsocker', 'bryggkaffe'],
  },

  {
    slugPt: 'smorrebrod-de-arenque',
    slugEn: 'herring-smorrebrod',
    tituloPt: 'Smørrebrød de arenque',
    tituloEn: 'Herring smørrebrød',
    resumoPt:
      'Pão de centeio, manteiga, arenque, cebola e ovo. Come-se com garfo e faca, e a ordem das camadas não é aleatória.',
    resumoEn:
      'Rye bread, butter, herring, onion and egg. Eaten with a knife and fork, and the order of the layers is not random.',
    introPt:
      'Smørrebrød é uma sandes aberta dinamarquesa, e a palavra significa literalmente "pão com manteiga" — a manteiga é o primeiro passo e não se salta, porque é ela que impede o pão de amolecer com o arenque. Serve-se ao almoço, com cerveja. Não se pega com a mão.',
    introEn:
      'Smørrebrød is a Danish open sandwich, and the word literally means "butter bread" — the butter is step one and is never skipped, because it is what stops the herring from soaking the bread. Served at lunch, with beer. You do not pick it up.',
    tempoPt: '15 minutos',
    tempoEn: '15 minutes',
    doses: 4,
    ingredientesPt: [
      '4 fatias finas de pão de centeio dinamarquês (rugbrød)',
      'Manteiga com sal, bastante',
      '1 frasco de arenque em vinagre ou em mostarda, escorrido',
      '2 ovos cozidos, em rodelas',
      '½ cebola roxa em meias-luas finas',
      'Aneto fresco ou seco, pimenta preta',
      'Opcional: nata ácida ou remoulade',
    ],
    ingredientesEn: [
      '4 thin slices of Danish rye bread (rugbrød)',
      'Salted butter, plenty of it',
      '1 jar of pickled or mustard herring, drained',
      '2 boiled eggs, sliced',
      '½ red onion in thin half-moons',
      'Fresh or dried dill, black pepper',
      'Optional: sour cream or remoulade',
    ],
    passosPt: [
      'Espalhe manteiga em toda a fatia, até à borda. Não poupe — é camada estrutural, não tempero.',
      'Disponha o arenque em duas ou três filas, sem cobrir toda a fatia.',
      'Junte o ovo cozido ao lado do arenque, não por cima.',
      'Termine com a cebola, o aneto e pimenta. Uma colher de nata ácida se quiser suavizar.',
      'Sirva logo, com faca e garfo. Um smørrebrød feito há meia hora já é outra coisa.',
    ],
    passosEn: [
      'Butter the whole slice, right to the edge. Do not be sparing — it is structure here, not seasoning.',
      'Lay the herring in two or three rows, without covering the whole slice.',
      'Add the sliced egg beside the herring, not on top of it.',
      'Finish with the onion, the dill and pepper. A spoon of sour cream if you want to soften it.',
      'Serve straight away, with a knife and fork. A smørrebrød made half an hour ago is a different thing.',
    ],
    notaPt:
      'Para a primeira vez, use senapssill em vez de inlagd sill: o molho de mostarda é mais doce e mais fácil. O arenque em vinagre puro é melhor, mas é um gosto que se aprende.',
    notaEn:
      'For a first go, use senapssill rather than inlagd sill: the mustard sauce is sweeter and easier. Plain pickled herring is better, but it is a taste you learn.',
    produtos: ['rugbrod', 'inlagd-sill', 'senapssill', 'svenskt-smor', 'remoulade'],
  },

  {
    slugPt: 'grot-de-aveia',
    slugEn: 'oat-grot',
    tituloPt: 'Gröt — o pequeno-almoço nórdico em cinco minutos',
    tituloEn: 'Gröt — the Nordic breakfast in five minutes',
    resumoPt:
      'Aveia, água, sal. A diferença entre gröt e porridge inglês é o sal e a ausência de leite na cozedura.',
    resumoEn:
      'Oats, water, salt. The difference between gröt and English porridge is the salt and the absence of milk in the pan.',
    introPt:
      'Metade da Escandinávia toma isto todos os dias e não é por austeridade: a aveia nórdica é laminada mais grossa e fica cremosa sem se desfazer. Coze-se em água com sal, não em leite — o leite entra frio, no fim, e é o contraste de temperaturas que faz a coisa funcionar.',
    introEn:
      'Half of Scandinavia eats this every day, and not out of austerity: Nordic oats are rolled thicker and turn creamy without collapsing. They are cooked in salted water, not milk — the milk goes in cold at the end, and the temperature contrast is what makes it work.',
    tempoPt: '5 minutos',
    tempoEn: '5 minutes',
    doses: 2,
    ingredientesPt: [
      '100 g de flocos de aveia',
      '400 ml de água',
      '¼ de colher de chá de sal',
      'Para servir: leite frio ou bebida de aveia, doce de arando vermelho ou arandos crus mexidos, canela',
    ],
    ingredientesEn: [
      '100 g rolled oats',
      '400 ml water',
      '¼ tsp salt',
      'To serve: cold milk or oat drink, lingonberry jam or stirred raw lingonberries, cinnamon',
    ],
    passosPt: [
      'Leve a água e o sal a ferver.',
      'Junte a aveia, baixe o lume e mexa durante quatro a cinco minutos.',
      'Deixe repousar um minuto fora do lume. Engrossa mais do que parece.',
      'Sirva numa tigela, abra um poço no meio e deite leite frio nesse poço.',
      'Uma colherada de arandos de um lado, canela por cima. Não misture tudo — come-se de fora para dentro.',
    ],
    passosEn: [
      'Bring the water and salt to the boil.',
      'Add the oats, lower the heat and stir for four to five minutes.',
      'Rest it off the heat for a minute. It thickens more than it looks.',
      'Serve in a bowl, make a well in the middle and pour cold milk into the well.',
      'A spoon of lingonberries to one side, cinnamon on top. Do not stir it all together — you eat from the outside in.',
    ],
    notaPt:
      'Com filmjölk em vez de leite fica outra coisa, mais ácida e mais sueca. Vale a experiência pelo menos uma vez.',
    notaEn:
      'With filmjölk instead of milk it becomes something else, sharper and more Swedish. Worth trying at least once.',
    produtos: ['havregryn', 'rarorda-lingon', 'lingonsylt', 'filmjolk', 'havredryck'],
  },
] as const;

/* --- Integrity: a recipe may not reference a product that does not exist. --- */
import { produtoBySku } from './catalogo.ts';

for (const r of RECEITAS) {
  for (const sku of r.produtos) {
    if (!produtoBySku(sku)) {
      throw new Error(
        `src/data/receitas.ts: a receita "${r.slugPt}" refere o sku "${sku}", que não existe em data/catalogo.csv.`,
      );
    }
  }
}
const slugs = RECEITAS.flatMap((r) => [r.slugPt, r.slugEn]);
if (new Set(slugs).size !== slugs.length) {
  throw new Error('src/data/receitas.ts: há slugs de receita repetidos.');
}

/* --- Accessors --- */
export function receitaSlug(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.slugPt : r.slugEn;
}
export function receitaTitulo(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.tituloPt : r.tituloEn;
}
export function receitaResumo(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.resumoPt : r.resumoEn;
}
export function receitaIntro(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.introPt : r.introEn;
}
export function receitaTempo(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.tempoPt : r.tempoEn;
}
export function receitaIngredientes(r: Receita, lang: Lang): readonly string[] {
  return lang === 'pt' ? r.ingredientesPt : r.ingredientesEn;
}
export function receitaPassos(r: Receita, lang: Lang): readonly string[] {
  return lang === 'pt' ? r.passosPt : r.passosEn;
}
export function receitaNota(r: Receita, lang: Lang): string {
  return lang === 'pt' ? r.notaPt : r.notaEn;
}
export function receitaBySlug(slug: string, lang: Lang): Receita | undefined {
  return RECEITAS.find((r) => receitaSlug(r, lang) === slug);
}
/** Recipes that use a given product, for the product page. */
export function receitasComProduto(sku: string): Receita[] {
  return RECEITAS.filter((r) => r.produtos.includes(sku));
}
