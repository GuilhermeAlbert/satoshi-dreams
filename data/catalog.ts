import type {
  Category,
  CategoryId,
  DreamItem,
  Locale,
  LocalizedCategory,
  LocalizedDreamItem,
} from "@/types";
import { smallDreams } from "./small-dreams";
import { absurdDreams } from "./absurd-dreams";
import { assetPath } from "@/lib/site-config";
import { relatedBySlug } from "./item-detail";
import { statValueCopy } from "./stat-values";

const images = {
  chambord: assetPath("/images/webp/chambord.webp"),
  daVinci: assetPath("/images/webp/da-vinci.webp"),
  ferrari: assetPath("/images/webp/art-ferrari-collection.webp"),
  gulfstream: assetPath("/images/webp/gulfstream.webp"),
  hero: assetPath("/images/webp/hero.webp"),
  monaco: assetPath("/images/webp/art-monaco.webp"),
  necker: assetPath("/images/webp/art-necker.webp"),
  pizza: assetPath("/images/webp/art-billion-pizzas.webp"),
  satoshiAbout: assetPath("/images/webp/satoshi-about.webp"),
} as const;

export const heroImage = images.hero;
export const aboutImage = assetPath("/images/webp/art-satoshi-about.webp");
export const coverImage = assetPath("/images/optimized/cover.png");

export const categories: Category[] = [
  {
    id: "luxury",
    image: assetPath("/images/webp/gulfstream.webp"),
    itemCount: 10,
    title: {
      en: "Luxury",
      "pt-br": "Luxo",
      es: "Lujo",
    },
    description: {
      en: "Private jets, sports cars and a yacht to go with the island.",
      "pt-br":
        "Jatos particulares, carros esportivos e um iate para acompanhar a ilha.",
      es: "Jets privados, deportivos y un yate para acompañar la isla.",
    },
  },
  {
    id: "territories",
    image: assetPath("/images/webp/art-necker.webp"),
    itemCount: 2,
    title: {
      en: "Islands & countries",
      "pt-br": "Ilhas e países",
      es: "Islas y países",
    },
    description: {
      en: "Choose a private island or put a whole country on the list.",
      "pt-br":
        "Escolha uma ilha particular ou coloque um país inteiro na lista.",
      es: "Elige una isla privada o añade un país entero a la lista.",
    },
  },
  {
    id: "art",
    image: assetPath("/images/webp/da-vinci.webp"),
    itemCount: 4,
    title: {
      en: "Art & castles",
      "pt-br": "Arte e castelos",
      es: "Arte y castillos",
    },
    description: {
      en: "Da Vinci's collection and a French castle to put it in.",
      "pt-br":
        "A coleção de Da Vinci e um castelo francês para guardar as obras.",
      es: "La colección de Da Vinci y un castillo francés para guardar las obras.",
    },
  },
  {
    id: "technology",
    image: assetPath("/images/webp/art-falcon-9.webp"),
    itemCount: 10,
    title: {
      en: "Bitcoin & tech",
      "pt-br": "Bitcoin e tecnologia",
      es: "Bitcoin y tecnología",
    },
    description: {
      en: "Hardware wallets, a Bitcoin node and Falcon 9 launches.",
      "pt-br": "Carteiras de hardware, um nó Bitcoin e lançamentos Falcon 9.",
      es: "Carteras físicas, un nodo Bitcoin y lanzamientos Falcon 9.",
    },
  },
  {
    id: "sports",
    image: assetPath("/images/webp/art-football-stadium.webp"),
    itemCount: 3,
    title: {
      en: "Sports",
      "pt-br": "Esportes",
      es: "Deportes",
    },
    description: {
      en: "A stadium, ten million vuvuzelas and bowling for giraffes.",
      "pt-br": "Um estádio, dez milhões de vuvuzelas e boliche para girafas.",
      es: "Un estadio, diez millones de vuvuzelas y bolos para jirafas.",
    },
  },
  {
    id: "absurd",
    image: assetPath("/images/webp/art-billion-pizzas.webp"),
    itemCount: 21,
    title: {
      en: "Food & oddities",
      "pt-br": "Comida e absurdos",
      es: "Comida y absurdos",
    },
    description: {
      en: "Coffee, a rubber duck armada and several orders to explain at home.",
      "pt-br": "Café, uma armada de patinhos e várias compras para explicar em casa.",
      es: "Café, una armada de patitos y varias compras que explicar en casa.",
    },
  },
];

export const dreamItems: DreamItem[] = [
  {
    slug: "gulfstream-g650er",
    category: "luxury",
    image: assetPath("/images/webp/gulfstream.webp"),
    priceBtc: 19000,
    priceUsd: 1387000000,
    alt: {
      en: "Illustrated Gulfstream G650ER parked with a soft editorial backdrop",
      "pt-br":
        "Ilustração de um Gulfstream G650ER estacionado com fundo editorial suave",
      es: "Ilustración de un Gulfstream G650ER estacionado con fondo editorial suave",
    },
    name: {
      en: "Gulfstream G650ER",
      "pt-br": "Gulfstream G650ER",
      es: "Gulfstream G650ER",
    },
    eyebrow: {
      en: "private aviation",
      "pt-br": "aviação privada",
      es: "aviación privada",
    },
    shortDescription: {
      en: "A private jet for trips on your own schedule.",
      "pt-br": "Um jato particular para viajar no seu horário.",
      es: "Un jet privado para viajar a tu horario.",
    },
    description: {
      en: "Choose the destination and keep the cabin to yourself. Add more jets if one is not enough for your imaginary fleet.",
      "pt-br":
        "Escolha o destino e viaje numa cabine só sua. Se um jato não bastar, acrescente outros à sua frota imaginária.",
      es: "Elige el destino y viaja en una cabina para ti. Si un jet no basta, añade otros a tu flota imaginaria.",
    },
    stats: [
      {
        label: {
          en: "max speed",
          "pt-br": "velocidade máxima",
          es: "velocidad máxima",
        },
        value: "0,925 Mach",
      },
      {
        label: {
          en: "range",
          "pt-br": "alcance",
          es: "alcance",
        },
        value: "12,964 km",
      },
      {
        label: {
          en: "capacity",
          "pt-br": "capacidade",
          es: "capacidad",
        },
        value: "up to 19 passengers",
      },
      {
        label: {
          en: "year",
          "pt-br": "ano",
          es: "año",
        },
        value: "2024",
      },
    ],
    trivia: [
      {
        en: "Each unit in the cart adds another jet to the collection.",
        "pt-br": "Cada unidade no carrinho acrescenta outro jato à coleção.",
        es: "Cada unidad del carrito añade otro jet a la colección.",
      },
      {
        en: "You still have to decide who gets a window seat.",
        "pt-br": "Você ainda vai precisar decidir quem fica na janela.",
        es: "Todavía tendrás que decidir quién se sienta junto a la ventanilla.",
      },
    ],
  },
  {
    slug: "monaco",
    category: "territories",
    image: assetPath("/images/webp/art-monaco.webp"),
    priceBtc: 4200000,
    priceUsd: 306600000000,
    alt: {
      en: "Illustrated Monaco coastline with yachts, mountains and historic buildings",
      "pt-br":
        "Ilustração da costa de Mônaco com iates, montanhas e edifícios históricos",
      es: "Ilustración de la costa de Mónaco con yates, montañas y edificios históricos",
    },
    name: {
      en: "Monaco",
      "pt-br": "Mônaco",
      es: "Mónaco",
    },
    eyebrow: {
      en: "a whole country",
      "pt-br": "um país inteiro",
      es: "un país entero",
    },
    shortDescription: {
      en: "The world's second-smallest country made the shopping list.",
      "pt-br": "O segundo menor país do mundo entrou na lista de compras.",
      es: "El segundo país más pequeño del mundo entró en la lista de compras.",
    },
    description: {
      en: "The imaginary purchase includes the coastline, casinos and Formula 1 circuit. The paperwork would come along too.",
      "pt-br":
        "A compra imaginária inclui a costa, os cassinos e o circuito de Fórmula 1. A burocracia também viria junto.",
      es: "La compra imaginaria incluye la costa, los casinos y el circuito de Fórmula 1. La burocracia también vendría incluida.",
    },
    stats: [
      {
        label: {
          en: "area",
          "pt-br": "área",
          es: "área",
        },
        value: "2.02 km²",
      },
      {
        label: {
          en: "population",
          "pt-br": "população",
          es: "población",
        },
        value: "38,000",
      },
      {
        label: {
          en: "language",
          "pt-br": "idioma",
          es: "idioma",
        },
        value: "French",
      },
      {
        label: {
          en: "budget issue",
          "pt-br": "problema",
          es: "problema",
        },
        value: "> 1M BTC",
      },
    ],
    trivia: [
      {
        en: "This estimate is part of the game. Monaco is not for sale.",
        "pt-br": "Esta estimativa faz parte do jogo. Mônaco não está à venda.",
        es: "Esta estimación forma parte del juego. Mónaco no está en venta.",
      },
    ],
  },
  {
    slug: "necker-island",
    category: "territories",
    image: assetPath("/images/webp/art-necker.webp"),
    priceBtc: 78000,
    priceUsd: 5694000000,
    alt: {
      en: "Illustrated tropical private island with palm trees and clear water",
      "pt-br": "Ilustração de ilha tropical privada com palmeiras e água clara",
      es: "Ilustración de isla tropical privada con palmeras y agua clara",
    },
    name: {
      en: "Necker Island",
      "pt-br": "Ilha de Necker",
      es: "Isla Necker",
    },
    eyebrow: {
      en: "private island",
      "pt-br": "ilha privada",
      es: "isla privada",
    },
    shortDescription: {
      en: "A private island with room for a much smaller guest list.",
      "pt-br":
        "Uma ilha particular com espaço para uma lista de convidados bem menor.",
      es: "Una isla privada con espacio para una lista de invitados mucho más corta.",
    },
    description: {
      en: "Palm trees, clear water and plenty of privacy. Your next problem is deciding who gets an invitation.",
      "pt-br":
        "Uma ilha particular com palmeiras, água clara e bastante privacidade. O próximo problema é decidir quem vai receber um convite.",
      es: "Una isla privada con palmeras, agua clara y mucha privacidad. El siguiente problema es decidir quién recibe una invitación.",
    },
    stats: [
      {
        label: {
          en: "vibe",
          "pt-br": "clima",
          es: "ambiente",
        },
        value: "off-grid",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "territory",
      },
      {
        label: {
          en: "privacy",
          "pt-br": "privacidade",
          es: "privacidad",
        },
        value: "high",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "7.8%",
      },
    ],
    trivia: [
      {
        en: "For once, the delivery address is the purchase.",
        "pt-br": "Desta vez, o endereço de entrega é a própria compra.",
        es: "Esta vez, la dirección de entrega es la propia compra.",
      },
    ],
  },
  {
    slug: "chateau-de-chambord",
    category: "art",
    image: assetPath("/images/webp/chambord.webp"),
    priceBtc: 6370,
    priceUsd: 465010000,
    alt: {
      en: "Illustrated French castle with green roofs and formal grounds",
      "pt-br":
        "Ilustração de castelo francês com telhados verdes e jardins formais",
      es: "Ilustración de castillo francés con techos verdes y jardines formales",
    },
    name: {
      en: "Chambord Castle",
      "pt-br": "Castelo de Chambord",
      es: "Castillo de Chambord",
    },
    eyebrow: {
      en: "a French castle",
      "pt-br": "um castelo francês",
      es: "un castillo francés",
    },
    shortDescription: {
      en: "A Renaissance castle for the maximalist who refuses another minimalist loft.",
      "pt-br": "Um castelo renascentista para quem cansou de loft minimalista.",
      es: "Un castillo renacentista para quien se cansó del loft minimalista.",
    },
    description: {
      en: "The castle has hundreds of rooms. There is plenty of space to lose a hardware wallet and forget which room you left it in.",
      "pt-br":
        "O castelo tem centenas de salas. Dá para perder sua carteira de hardware e esquecer em qual delas deixou.",
      es: "El castillo tiene cientos de salas. Hay espacio para perder la cartera física y olvidar en cuál la dejaste.",
    },
    stats: [
      {
        label: {
          en: "rooms",
          "pt-br": "salas",
          es: "salas",
        },
        value: "400+",
      },
      {
        label: {
          en: "chimneys",
          "pt-br": "chaminés",
          es: "chimeneas",
        },
        value: "282",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "heritage",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "0.6%",
      },
    ],
    trivia: [
      {
        en: "A castle full of rooms will not help you remember where you left the keys.",
        "pt-br":
          "Um castelo cheio de salas não vai ajudar você a lembrar onde deixou as chaves.",
        es: "Un castillo lleno de salas no te ayudará a recordar dónde dejaste las llaves.",
      },
    ],
  },
  {
    slug: "da-vinci-masterpieces",
    category: "art",
    image: assetPath("/images/webp/da-vinci.webp"),
    priceBtc: 6800,
    priceUsd: 496400000,
    alt: {
      en: "Illustrated framed Renaissance painting in a warm gallery setting",
      "pt-br":
        "Ilustração de pintura renascentista emoldurada em ambiente de galeria",
      es: "Ilustración de pintura renacentista enmarcada en una galería cálida",
    },
    name: {
      en: "All works by Leonardo da Vinci",
      "pt-br": "Obras de Da Vinci",
      es: "Obras de Da Vinci",
    },
    eyebrow: {
      en: "Renaissance art",
      "pt-br": "arte renascentista",
      es: "arte renacentista",
    },
    shortDescription: {
      en: "Da Vinci's works, all in one cart.",
      "pt-br": "As obras de Da Vinci, todas no mesmo carrinho.",
      es: "Las obras de Da Vinci, todas en el mismo carrito.",
    },
    description: {
      en: "The cart accepts Da Vinci's collection. Convincing the museums to hand over the works would be another matter.",
      "pt-br":
        "O carrinho aceita a coleção de Da Vinci. Convencer os museus a entregar as obras seria outra história.",
      es: "El carrito acepta la colección de Da Vinci. Convencer a los museos de entregar las obras sería otra historia.",
    },
    stats: [
      {
        label: {
          en: "mood",
          "pt-br": "clima",
          es: "tono",
        },
        value: "museum-grade",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "art",
      },
      {
        label: {
          en: "framing",
          "pt-br": "moldura",
          es: "marco",
        },
        value: "gold",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "0.7%",
      },
    ],
    trivia: [
      {
        en: "You would need somewhere to put the collection. The castle is in the same catalog.",
        "pt-br":
          "Você precisaria de espaço para as obras. O castelo está no mesmo catálogo.",
        es: "Necesitarías espacio para las obras. El castillo está en el mismo catálogo.",
      },
    ],
  },
  {
    slug: "ferrari-collection",
    category: "luxury",
    image: assetPath("/images/webp/art-ferrari-collection.webp"),
    priceBtc: 4780,
    priceUsd: 348940000,
    alt: {
      en: "Painted collection of red and ivory Ferrari sports cars",
      "pt-br": "Coleção de Ferraris vermelhas e marfim em uma ilustração pintada",
      es: "Colección de deportivos Ferrari rojos y marfil en una ilustración pintada",
    },
    name: {
      en: "100 Ferrari Collection",
      "pt-br": "Coleção de 100 Ferraris",
      es: "Colección de 100 Ferraris",
    },
    eyebrow: {
      en: "100 cars per purchase",
      "pt-br": "100 carros por compra",
      es: "100 coches por compra",
    },
    shortDescription: {
      en: "A hundred Ferraris. Good luck finding the right key.",
      "pt-br": "Cem Ferraris. Boa sorte escolhendo a chave certa.",
      es: "Cien Ferraris. Suerte encontrando la llave correcta.",
    },
    description: {
      en: "Each purchase adds a fictional set of 100 Ferraris. Buy two sets and the collection has 200 cars.",
      "pt-br":
        "Cada compra acrescenta um lote imaginário de 100 Ferraris. Compre dois lotes e a coleção terá 200 carros.",
      es: "Cada compra añade un lote imaginario de 100 Ferraris. Compra dos lotes y la colección tendrá 200 coches.",
    },
    stats: [
      {
        label: {
          en: "units",
          "pt-br": "unidades",
          es: "unidades",
        },
        value: "100",
      },
      {
        label: {
          en: "noise",
          "pt-br": "barulho",
          es: "ruido",
        },
        value: "high",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "cars",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "0.5%",
      },
    ],
    trivia: [
      {
        en: "Tyres, insurance and servicing are left to your imagination.",
        "pt-br": "Pneus, seguro e revisão ficam por conta da sua imaginação.",
        es: "Neumáticos, seguro y revisiones quedan a tu imaginación.",
      },
    ],
  },
  {
    slug: "falcon-9-launches",
    category: "technology",
    image: assetPath("/images/webp/art-falcon-9.webp"),
    priceBtc: 1950,
    priceUsd: 142350000,
    alt: {
      en: "Painted Falcon 9 rocket lifting off above soft smoke",
      "pt-br":
        "Foguete Falcon 9 decolando sobre uma nuvem de fumaça, em uma ilustração pintada",
      es: "Cohete Falcon 9 despegando sobre una nube de humo, en una ilustración pintada",
    },
    name: {
      en: "Falcon 9 Launches",
      "pt-br": "Lançamentos Falcon 9",
      es: "Lanzamientos Falcon 9",
    },
    eyebrow: {
      en: "orbital shopping",
      "pt-br": "compras orbitais",
      es: "compras orbitales",
    },
    shortDescription: {
      en: "Because sometimes the shopping cart needs a launch window.",
      "pt-br":
        "Porque às vezes o carrinho de compras precisa de janela de lançamento.",
      es: "Porque a veces el carrito de compras necesita una ventana de lanzamiento.",
    },
    description: {
      en: "An imaginary package of Falcon 9 launches. Each unit in the cart represents the package described on this page.",
      "pt-br":
        "Um pacote imaginário de lançamentos Falcon 9. Cada unidade no carrinho representa o pacote descrito nesta página.",
      es: "Un paquete imaginario de lanzamientos Falcon 9. Cada unidad del carrito representa el paquete descrito en esta página.",
    },
    stats: [
      {
        label: {
          en: "estimated launches",
          "pt-br": "lançamentos estimados",
          es: "lanzamientos estimados",
        },
        value: "512",
      },
      {
        label: {
          en: "destination",
          "pt-br": "destino",
          es: "destino",
        },
        value: "orbit",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "future",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "0.2%",
      },
    ],
    trivia: [
      {
        en: "A launch manifest is just a very dramatic receipt.",
        "pt-br": "Um manifesto de lançamento é só um recibo muito dramático.",
        es: "Un manifiesto de lanzamiento es solo un recibo muy dramático.",
      },
    ],
  },
  {
    slug: "one-billion-pizzas",
    category: "absurd",
    image: assetPath("/images/webp/art-billion-pizzas.webp"),
    priceBtc: 300000,
    priceUsd: 21900000000,
    alt: {
      en: "Painted rows of pizzas in open cream-colored delivery boxes",
      "pt-br": "Várias pizzas em caixas de entrega abertas, em uma ilustração pintada",
      es: "Varias pizzas en cajas de entrega abiertas, en una ilustración pintada",
    },
    name: {
      en: "1 billion pizzas",
      "pt-br": "Um Bilhão de Pizzas",
      es: "Mil Millones de Pizzas",
    },
    eyebrow: {
      en: "bitcoin folklore",
      "pt-br": "folclore bitcoin",
      es: "folclore bitcoin",
    },
    shortDescription: {
      en: "A billion pizzas. Delivery might take a while.",
      "pt-br": "Um bilhão de pizzas. A entrega pode demorar um pouco.",
      es: "Mil millones de pizzas. La entrega puede tardar un poco.",
    },
    description: {
      en: "The Bitcoin Pizza Day reference got a larger order. Each unit in the cart adds a billion pizzas.",
      "pt-br":
        "A referência ao Bitcoin Pizza Day ganhou volume. Cada unidade no carrinho acrescenta um bilhão de pizzas.",
      es: "La referencia al Bitcoin Pizza Day creció en cantidad. Cada unidad del carrito añade mil millones de pizzas.",
    },
    stats: [
      {
        label: {
          en: "slices",
          "pt-br": "fatias",
          es: "porciones",
        },
        value: "8B",
      },
      {
        label: {
          en: "delivery",
          "pt-br": "entrega",
          es: "entrega",
        },
        value: "impossible",
      },
      {
        label: {
          en: "category",
          "pt-br": "categoria",
          es: "categoría",
        },
        value: "absurd",
      },
      {
        label: {
          en: "satoshi share",
          "pt-br": "fatia satoshi",
          es: "parte satoshi",
        },
        value: "30%",
      },
    ],
    trivia: [
      {
        en: "Check how much room is left in the fridge before ordering.",
        "pt-br": "Confira quanto espaço sobrou na geladeira antes de pedir.",
        es: "Revisa cuánto espacio queda en la nevera antes de pedir.",
      },
    ],
  },
  ...smallDreams,
  ...absurdDreams,
];

export const categoryOrder: CategoryId[] = [
  "luxury",
  "territories",
  "art",
  "technology",
  "sports",
  "absurd",
];

export const fortuneScale = {
  en: [
    ["5.2B", "pepperoni pizzas"],
    ["2.5", "medium countries"],
    ["18", "small cities"],
    ["3", "Mars rockets"],
  ],
  "pt-br": [
    ["5,2 bi", "pizzas de pepperoni"],
    ["2,5", "países médios"],
    ["18", "cidades pequenas"],
    ["3", "foguetes para Marte"],
  ],
  es: [
    ["5,2 mil M", "pizzas de pepperoni"],
    ["2,5", "países medianos"],
    ["18", "ciudades pequeñas"],
    ["3", "cohetes a Marte"],
  ],
} as const;

export function localizeItem(
  item: DreamItem,
  locale: Locale,
): LocalizedDreamItem {
  return {
    ...item,
    alt: item.alt[locale],
    description: item.description[locale],
    eyebrow: item.eyebrow[locale],
    name: item.name[locale],
    shortDescription: item.shortDescription[locale],
    stats: item.stats.map((stat) => ({
      label: stat.label[locale],
      value: statValueCopy[stat.value]?.[locale] ?? stat.value,
    })),
    trivia: item.trivia.map((entry) => entry[locale]),
  };
}

export function localizeCategory(
  category: Category,
  locale: Locale,
): LocalizedCategory {
  return {
    ...category,
    description: category.description[locale],
    itemCount: dreamItems.filter((item) => item.category === category.id)
      .length,
    title: category.title[locale],
  };
}

export function getLocalizedItems(locale: Locale) {
  return dreamItems.map((item) => localizeItem(item, locale));
}

export function getLocalizedCategories(locale: Locale) {
  return categories.map((category) => localizeCategory(category, locale));
}

export function getLocalizedItem(slug: string, locale: Locale) {
  const item = dreamItems.find((entry) => entry.slug === slug);
  return item ? localizeItem(item, locale) : null;
}

export function getRelatedItems(slug: string, locale: Locale) {
  const explicitRelated = relatedBySlug[slug];

  if (explicitRelated) {
    return explicitRelated
      .map((relatedSlug) =>
        dreamItems.find((item) => item.slug === relatedSlug),
      )
      .filter((item): item is DreamItem => Boolean(item))
      .map((item) => localizeItem(item, locale));
  }

  const current = dreamItems.find((item) => item.slug === slug);
  const sameCategory = current
    ? dreamItems.filter(
        (item) => item.category === current.category && item.slug !== slug,
      )
    : [];
  const fallback = dreamItems.filter(
    (item) => item.slug !== slug && item.category !== current?.category,
  );

  return [...sameCategory, ...fallback]
    .slice(0, 5)
    .map((item) => localizeItem(item, locale));
}
