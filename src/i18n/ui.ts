/**
 * Interface strings.
 *
 * Both languages are first-class: there is no machine translation layer and no
 * "default language" fallback that silently leaks Portuguese into the English
 * site. A missing key is a type error, not a runtime surprise.
 *
 * Voice: direct, informed, warm. Nordic name first, then the explanation.
 * No superlatives.
 */
import type { Lang } from './routes.ts';

export const UI = {
  pt: {
    'site.tagline': 'Mini-mercado nórdico na Parede',
    'site.descr':
      'Mini-mercado de produtos da Suécia, Dinamarca, Noruega e Finlândia, na Parede, Cascais. A primeira loja de produtos nórdicos em Portugal, aberta desde 2021.',

    'nav.loja': 'Loja',
    'nav.cabazes': 'Cabazes',
    'nav.receitas': 'Receitas',
    'nav.sobre': 'A loja',
    'nav.visitar': 'Visitar',
    'nav.contactos': 'Contactos',
    'nav.promocoes': 'Promoções',
    'nav.menu': 'Menu',
    'nav.close': 'Fechar',
    'nav.skip': 'Ir para o conteúdo',

    'lang.switch': 'English',
    'lang.switchLabel': 'Ver esta página em inglês',

    'stock.in': 'Em loja',
    'stock.order': 'Sob encomenda',
    'stock.out': 'Esgotado',
    'stock.in.help': 'Havia na prateleira na última actualização.',
    'stock.order.help': 'Não temos agora. Pedimos na próxima importação.',
    'stock.out.help': 'Sem data de reposição. Diga-nos e avisamos quando chegar.',

    'price.inStore': 'Preço em loja',
    'price.from': 'desde',
    'price.was': 'antes',
    'price.promo': 'Promoção',

    'list.add': 'Juntar à lista',
    'list.added': 'Na lista',
    'list.remove': 'Retirar',
    'list.title': 'A minha lista',
    'list.empty':
      'A lista está vazia. Vá à loja, junte o que precisa e envie-nos — respondemos a confirmar o que há.',
    'list.count': 'artigos na lista',
    'list.send': 'Enviar por WhatsApp',
    'list.sendEmail': 'Enviar por email',
    'list.clear': 'Limpar lista',
    'list.note': 'Nota para a loja (opcional)',
    'list.notePlaceholder': 'Ex.: passo na sexta à tarde; se não houver queijo, não faz nada.',
    'list.howItWorks': 'Como funciona',
    'list.disclaimer':
      'A lista fica só no seu navegador. Não há pagamento online: enviamos-lhe a confirmação do que há em stock e combinamos a recolha.',
    'list.goToShop': 'Ver a loja',
    'list.open': 'Lista',

    'catalog.all': 'Tudo',
    'catalog.categories': 'Categorias',
    'catalog.search': 'Procurar',
    'catalog.searchPlaceholder': 'Nome sueco, dinamarquês ou português',
    'catalog.searchHelp':
      'Escreva o nome como o conhece — Kalles, knäckebröd, lingon, arenque, manteiga.',
    'catalog.noResults': 'Não encontrámos nada com esse nome.',
    'catalog.noResultsHelp':
      'Pode ser que tenhamos e esteja com outro nome. Pergunte-nos — conhecemos o stock de cor.',
    'catalog.showing': 'a mostrar',
    'catalog.of': 'de',
    'catalog.products': 'produtos',
    'catalog.filterCountry': 'País',
    'catalog.filterStock': 'Disponibilidade',
    'catalog.clearFilters': 'Limpar filtros',
    'catalog.inStockOnly': 'Só o que está em loja',

    'product.origin': 'Origem',
    'product.category': 'Categoria',
    'product.howTo': 'Como se usa',
    'product.pairs': 'Vai bem com',
    'product.related': 'Também pode interessar',
    'product.recipe': 'Receita com este produto',
    'product.allergens': 'Alergénios e informação nutricional',
    'product.allergensNote':
      'Os rótulos originais estão em sueco, dinamarquês, norueguês ou finlandês. Traduzimos na loja — pergunte antes de comprar se houver alergias em casa.',
    'product.backToCategory': 'Voltar a',
    'product.photoPending': 'Fotografia por publicar',

    'recipes.title': 'Receitas e como se usa',
    'recipes.intro':
      'O que fazer com o que vendemos. Escrito por quem cozinha isto em casa, não copiado de parte nenhuma.',
    'recipes.ingredients': 'Ingredientes',
    'recipes.method': 'Preparação',
    'recipes.usedProducts': 'Produtos usados, que temos na loja',
    'recipes.time': 'Tempo',
    'recipes.serves': 'Dá para',
    'recipes.servesUnit': 'pessoas',
    'recipes.all': 'Todas as receitas',

    'hours.title': 'Horário',
    'hours.closed': 'Fechado',
    'hours.openNow': 'Aberto agora',
    'hours.closedNow': 'Fechado agora',
    'hours.weekdays.0': 'Domingo',
    'hours.weekdays.1': 'Segunda',
    'hours.weekdays.2': 'Terça',
    'hours.weekdays.3': 'Quarta',
    'hours.weekdays.4': 'Quinta',
    'hours.weekdays.5': 'Sexta',
    'hours.weekdays.6': 'Sábado',

    'contact.phone': 'Telefone',
    'contact.whatsapp': 'WhatsApp',
    'contact.email': 'Email',
    'contact.address': 'Morada',
    'contact.instagram': 'Instagram',
    'contact.maps': 'Abrir no Google Maps',

    'footer.catalogUpdated': 'Catálogo actualizado a',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.privacy': 'Privacidade e cookies',
    'footer.madeIn': 'Loja física na Parede, Cascais.',

    'promo.until': 'até',
    'promo.none': 'Não há promoções a decorrer.',
    'promo.noneHelp':
      'As promoções aparecem aqui quando há — normalmente excedentes de importação e campanhas de época. Siga o Instagram ou passe pela loja.',

    'error.404.title': 'Esta página não existe',
    'error.404.body':
      'Pode ter sido um link antigo do site anterior. A loja continua aqui, com tudo no lugar.',
    'error.404.cta': 'Ir para a loja',
  },

  en: {
    'site.tagline': 'Nordic mini-market in Parede',
    'site.descr':
      'A mini-market for Swedish, Danish, Norwegian and Finnish food in Parede, Cascais. Portugal’s first Nordic grocery, open since 2021.',

    'nav.loja': 'Shop',
    'nav.cabazes': 'Hampers',
    'nav.receitas': 'Recipes',
    'nav.sobre': 'The shop',
    'nav.visitar': 'Visit',
    'nav.contactos': 'Contact',
    'nav.promocoes': 'Offers',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.skip': 'Skip to content',

    'lang.switch': 'Português',
    'lang.switchLabel': 'View this page in Portuguese',

    'stock.in': 'In store',
    'stock.order': 'To order',
    'stock.out': 'Out of stock',
    'stock.in.help': 'On the shelf at the last update.',
    'stock.order.help': 'Not in right now. We add it to the next import.',
    'stock.out.help': 'No restock date yet. Tell us and we will let you know.',

    'price.inStore': 'Price in store',
    'price.from': 'from',
    'price.was': 'was',
    'price.promo': 'Offer',

    'list.add': 'Add to list',
    'list.added': 'On the list',
    'list.remove': 'Remove',
    'list.title': 'My list',
    'list.empty':
      'Your list is empty. Browse the shop, add what you need and send it over — we reply with what is actually in.',
    'list.count': 'items on the list',
    'list.send': 'Send on WhatsApp',
    'list.sendEmail': 'Send by email',
    'list.clear': 'Clear list',
    'list.note': 'Note for the shop (optional)',
    'list.notePlaceholder': 'e.g. coming by on Friday afternoon; skip the cheese if there is none.',
    'list.howItWorks': 'How this works',
    'list.disclaimer':
      'The list stays in your browser. There is no online payment: we confirm what is in stock and agree a pickup with you.',
    'list.goToShop': 'Browse the shop',
    'list.open': 'List',

    'catalog.all': 'Everything',
    'catalog.categories': 'Categories',
    'catalog.search': 'Search',
    'catalog.searchPlaceholder': 'Swedish, Danish or Portuguese name',
    'catalog.searchHelp':
      'Type the name you know it by — Kalles, knäckebröd, lingon, herring, butter.',
    'catalog.noResults': 'Nothing here under that name.',
    'catalog.noResultsHelp':
      'We may still have it under another name. Ask us — we know the shelves by heart.',
    'catalog.showing': 'showing',
    'catalog.of': 'of',
    'catalog.products': 'products',
    'catalog.filterCountry': 'Country',
    'catalog.filterStock': 'Availability',
    'catalog.clearFilters': 'Clear filters',
    'catalog.inStockOnly': 'In store only',

    'product.origin': 'Origin',
    'product.category': 'Category',
    'product.howTo': 'How to use it',
    'product.pairs': 'Goes well with',
    'product.related': 'You might also want',
    'product.recipe': 'A recipe using this',
    'product.allergens': 'Allergens and nutrition',
    'product.allergensNote':
      'The original labels are in Swedish, Danish, Norwegian or Finnish. We translate them in the shop — ask before buying if there are allergies at home.',
    'product.backToCategory': 'Back to',
    'product.photoPending': 'Photograph not published yet',

    'recipes.title': 'Recipes and how to use things',
    'recipes.intro':
      'What to do with what we sell. Written by the people who cook it at home, not copied from anywhere.',
    'recipes.ingredients': 'Ingredients',
    'recipes.method': 'Method',
    'recipes.usedProducts': 'Products used, which we stock',
    'recipes.time': 'Time',
    'recipes.serves': 'Serves',
    'recipes.servesUnit': 'people',
    'recipes.all': 'All recipes',

    'hours.title': 'Opening hours',
    'hours.closed': 'Closed',
    'hours.openNow': 'Open now',
    'hours.closedNow': 'Closed now',
    'hours.weekdays.0': 'Sunday',
    'hours.weekdays.1': 'Monday',
    'hours.weekdays.2': 'Tuesday',
    'hours.weekdays.3': 'Wednesday',
    'hours.weekdays.4': 'Thursday',
    'hours.weekdays.5': 'Friday',
    'hours.weekdays.6': 'Saturday',

    'contact.phone': 'Phone',
    'contact.whatsapp': 'WhatsApp',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.instagram': 'Instagram',
    'contact.maps': 'Open in Google Maps',

    'footer.catalogUpdated': 'Catalogue updated',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy and cookies',
    'footer.madeIn': 'Bricks-and-mortar shop in Parede, Cascais.',

    'promo.until': 'until',
    'promo.none': 'No offers running right now.',
    'promo.noneHelp':
      'Offers show up here when there are any — usually import surplus and seasonal campaigns. Follow the Instagram or drop by.',

    'error.404.title': 'This page does not exist',
    'error.404.body':
      'It may be an old link from the previous site. The shop is still here, all of it.',
    'error.404.cta': 'Go to the shop',
  },
} as const;

export type UIKey = keyof (typeof UI)['pt'];

/** Returns a translator bound to one language. Unknown keys are a type error. */
export function useT(lang: Lang) {
  return function t(key: UIKey): string {
    return UI[lang][key];
  };
}
