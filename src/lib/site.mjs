/**
 * Single source of truth for the business data (NAP: name, address, phone).
 *
 * Everything here is used by the footer, the /visitar page, the structured
 * data and the WhatsApp/e-mail handoff. Change it once, it changes everywhere.
 *
 * Fields marked `@pending` are NOT yet confirmed by the client — see
 * docs/CONTEUDO-PENDENTE.md. They must be verified before going live.
 */

/**
 * @typedef {Object} BlocoHorario
 * @property {number[]} days   Weekday numbers, 0 = Sunday.
 * @property {string}  opens   "HH:MM", 24-hour.
 * @property {string}  closes  "HH:MM", 24-hour.
 */

/**
 * @typedef {Object} Morada
 * @property {string} street
 * @property {string} postalCode
 * @property {string} locality
 * @property {string} region
 * @property {string} country
 */

/**
 * @typedef {Object} Loja
 * @property {string} origin
 * @property {string} name
 * @property {string} legalName
 * @property {string} founded
 * @property {Morada} address
 * @property {string} phone
 * @property {string} phoneDisplay
 * @property {string} email
 * @property {string} whatsapp
 * @property {string} instagram
 * @property {BlocoHorario[]} hours
 * @property {number[]} closedDays
 * @property {{'@type': string, latitude: number, longitude: number} | null} geo
 * @property {string} mapsUrl
 * @property {string} tooGoodToGoUrl
 * @property {string} priceRange
 */

/** @type {Loja} */
export const SITE = {
  /** Production origin. Update when the domain is decided (docs/CONTEUDO-PENDENTE.md #8). */
  origin: 'https://www.maravilhasnordicas.pt',

  name: 'Maravilhas Nórdicas',
  legalName: 'Maravilhas Nórdicas',
  founded: '2021-04',

  address: {
    street: 'Praceta Fernando Pessoa 19, Loja B',
    postalCode: '2775-024',
    locality: 'Parede',
    region: 'Cascais',
    country: 'PT',
  },

  phone: '+351211336460',
  phoneDisplay: '+351 211 336 460',

  /** @pending The client currently uses a @hotmail.com address. Migrating to the
   *  own domain is part of the proposal; keep the known-good address until then. */
  email: 'maravilhasnordicas@hotmail.com',

  /** @pending WhatsApp Business number — assumed to be the shop line until confirmed. */
  whatsapp: '351211336460',

  instagram: 'maravilhasnordicas',

  /** @pending Confirm against the Google Business Profile before launch. */
  hours: [
    { days: [2, 3, 4, 5, 6], opens: '10:00', closes: '14:00' },
    { days: [2, 3, 4, 5, 6], opens: '15:00', closes: '19:00' },
  ],
  closedDays: [0, 1],

  /** No coordinates are invented here. Take them from the Google Business
   *  Profile and add them — only then is `geo` emitted in the structured data. */
  geo: null,

  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Maravilhas+N%C3%B3rdicas%2C+Praceta+Fernando+Pessoa+19%2C+2775-024+Parede',

  tooGoodToGoUrl: 'https://www.toogoodtogo.com/',

  priceRange: '€€',
};

export const LOCALES = /** @type {const} */ (['pt', 'en']);
export const DEFAULT_LOCALE = 'pt';
