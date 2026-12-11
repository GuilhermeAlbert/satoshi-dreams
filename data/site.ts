import type { Locale, NavItem } from "@/types";
export const defaultLocale: Locale = "en";
export { siteUrl } from "@/lib/site-config";
export const languageLabels: Record<Locale, string> = {
  en: "EN",
  "pt-br": "PT",
  es: "ES",
};
export const localeNames: Record<Locale, string> = {
  en: "English",
  "pt-br": "Português",
  es: "Español",
};
export const siteCopy = {
  en: {
    title: "Satoshi Dreams",
    description:
      "Try to spend an imaginary million BTC on jets, islands, art and a billion pizzas. Build your collection and share the result.",
    nav: {
      explore: "explore",
      collections: "catalog",
      about: "about",
      howItWorks: "how it works",
    },
    actions: {
      startExploring: "View catalog",
      viewAll: "view all",
      viewDetails: "view details",
      addToCollection: "add to collection",
      addedToCollection: "added",
      copyLink: "copy link",
      copied: "copied",
      share: "share",
      shared: "shared",
      openMenu: "open navigation",
      changeLanguage: "change language",
      suggestCollection: "suggest a collection",
    },
    common: {
      estimatedPrice: "price (estimated)",
      approximately: "approximately",
      localCollection: "local collection",
      searchPlaceholder: "Search jets, islands, art, rockets...",
      allCategories: "All categories",
      savedOnly: "saved locally",
      noResults: "No items found. Try another search or clear the filters.",
      savedEmpty: "Your collection is empty.",
      fortuneShare: "of your million-BTC budget",
      items: "items",
    },
    home: {
      eyebrow: "The 1,000,000 BTC spending challenge",
      title: "One million bitcoin. Spend it all.",
      subtitle:
        "Choose jets, islands or pizzas. Add them to your collection and try to bring the balance down to zero.",
      signature:
        "Choose jets, islands or pizzas. Add them to your collection and try to bring the balance down to zero.",
      metrics: [
        ["1,000,000 BTC", "imaginary budget"],
        ["15", "purchases in the catalog"],
        ["3", "languages"],
      ],
      featureTitle: "Jets, islands and the rest",
      featureText:
        "Every purchase comes out of the same million BTC. You can buy more than one of each.",
      categoriesTitle: "Explore by category",
      highlightsTitle: "Jets, islands and the rest",
      scaleTitle: "To get an idea...",
      scaleText:
        "Every purchase comes out of the same million BTC. You can buy more than one of each.",
      communityTitle: "What the community is exploring",
      closingTitle: "Pick your next purchase.",
    },
    collections: {
      eyebrow: "collections",
      title: "Choose your next purchase.",
      subtitle:
        "Every purchase comes out of the same million BTC. You can buy more than one of each.",
      cta: "how collections work",
      browserTitle: "All dreams",
    },
    item: {
      statsTitle: "key statistics",
      triviaTitle: "small absurdities",
      relatedTitle: "Other purchases for your collection",
      shareText: "See this Satoshi Dreams item",
    },
    about: {
      eyebrow: "about satoshi",
      title: "Satoshi's imaginary wallet.",
      intro:
        "Satoshi Nakamoto published the Bitcoin whitepaper in 2008. Their identity remains unknown.",
      paragraphs: [
        "This game gives you an imaginary million BTC to spend. Choose your purchases and see how much is left.",
        "The Bitcoin quote comes from Coinbase. Item prices are estimates for this game, and the purchases are fictional.",
      ],
      whitepaper: "Read the Bitcoin whitepaper",
      metrics: [
        ["1,000,000 BTC", "our imaginary budget"],
        ["21 million BTC", "Bitcoin's supply limit"],
        ["Unknown", "Satoshi's identity"],
        ["2008", "the original whitepaper"],
      ],
    },
    how: {
      eyebrow: "how it works",
      title: "Try to spend a million BTC.",
      intro:
        "Add purchases to your collection, choose quantities and follow the remaining balance.",
      steps: [
        [
          "Choose your purchases",
          "Add dreams from the catalog. Buy one or several and change quantities in your shopping bag.",
        ],
        [
          "Keep a steady quote",
          "The first purchase fixes the current BTC/USD quote for your attempt. Offline, we use the last available quote and show its date. Updating is your choice.",
        ],
        [
          "Work down the balance",
          "Every purchase comes out of the same million BTC. Filter by what you can afford and add smaller purchases to get closer to zero.",
        ],
        [
          "Share your result",
          "Your progress stays in this browser. Share a link or download a result card. Friends can continue with your quantities and quote.",
        ],
      ],
      contributeTitle: "Suggest another purchase",
      contributeText:
        "Suggest an item on GitHub, or send a pull request with an illustration, translations and a source for the price estimate.",
    },
  },
  "pt-br": {
    title: "Satoshi Dreams",
    description:
      "Tente gastar um milhão de BTC imaginários com jatos, ilhas, arte e um bilhão de pizzas. Monte sua coleção e compartilhe o resultado.",
    nav: {
      explore: "explorar",
      collections: "catálogo",
      about: "sobre",
      howItWorks: "como funciona",
    },
    actions: {
      startExploring: "Ver catálogo",
      viewAll: "ver todas",
      viewDetails: "ver detalhes",
      addToCollection: "adicionar à coleção",
      addedToCollection: "adicionado",
      copyLink: "copiar link",
      copied: "copiado",
      share: "compartilhar",
      shared: "compartilhado",
      openMenu: "abrir navegação",
      changeLanguage: "alterar idioma",
      suggestCollection: "sugerir coleção",
    },
    common: {
      estimatedPrice: "preço aproximado",
      approximately: "aproximadamente",
      localCollection: "coleção local",
      searchPlaceholder: "Busque jatos, ilhas, arte, foguetes...",
      allCategories: "Todas as categorias",
      savedOnly: "salvos localmente",
      noResults:
        "Nenhum item encontrado. Tente outra busca ou limpe os filtros.",
      savedEmpty: "Sua coleção está vazia.",
      fortuneShare: "do seu orçamento de um milhão de BTC",
      items: "itens",
    },
    home: {
      eyebrow: "O desafio de gastar 1.000.000 BTC",
      title: "Um milhão de bitcoins. Gaste tudo.",
      subtitle:
        "Escolha jatos, ilhas ou pizzas. Adicione à coleção e tente zerar o saldo.",
      signature:
        "Escolha jatos, ilhas ou pizzas. Adicione à coleção e tente zerar o saldo.",
      metrics: [
        ["1.000.000 BTC", "orçamento imaginário"],
        ["15", "compras no catálogo"],
        ["3", "idiomas"],
      ],
      featureTitle: "Jatos, ilhas e outras compras",
      featureText:
        "Cada compra sai do mesmo milhão de BTC. Você pode repetir os itens.",
      categoriesTitle: "Explore por categoria",
      highlightsTitle: "Jatos, ilhas e outras compras",
      scaleTitle: "Para ter uma ideia...",
      scaleText:
        "Cada compra sai do mesmo milhão de BTC. Você pode repetir os itens.",
      communityTitle: "O que a comunidade está explorando",
      closingTitle: "Escolha a próxima compra.",
    },
    collections: {
      eyebrow: "coleções",
      title: "Escolha sua próxima compra.",
      subtitle:
        "Cada compra sai do mesmo milhão de BTC. Você pode repetir os itens.",
      cta: "como funcionam as coleções",
      browserTitle: "Todos os sonhos",
    },
    item: {
      statsTitle: "estatísticas",
      triviaTitle: "pequenas absurdidades",
      relatedTitle: "Outras compras para a coleção",
      shareText: "Veja este item no Satoshi Dreams",
    },
    about: {
      eyebrow: "sobre satoshi",
      title: "A carteira imaginária de Satoshi.",
      intro:
        "Satoshi Nakamoto publicou o whitepaper do Bitcoin em 2008. Sua identidade continua desconhecida.",
      paragraphs: [
        "Neste jogo, você recebe um milhão de BTC imaginários para gastar. Escolha suas compras e veja quanto ainda sobra.",
        "A cotação do Bitcoin vem da Coinbase. Os preços dos itens são estimativas para o jogo, e as compras são fictícias.",
      ],
      whitepaper: "Ler o whitepaper do Bitcoin",
      metrics: [
        ["1.000.000 BTC", "nosso orçamento imaginário"],
        ["21 milhões de BTC", "limite de emissão do Bitcoin"],
        ["Desconhecida", "a identidade de Satoshi"],
        ["2008", "o whitepaper original"],
      ],
    },
    how: {
      eyebrow: "como funciona",
      title: "Tente gastar um milhão de BTC.",
      intro:
        "Adicione compras à coleção, escolha as quantidades e acompanhe o saldo restante.",
      steps: [
        [
          "Escolha suas compras",
          "Adicione sonhos do catálogo. Compre uma ou várias unidades e ajuste as quantidades no carrinho.",
        ],
        [
          "Mantenha a cotação estável",
          "A primeira compra fixa a cotação BTC/USD da tentativa. Sem conexão, usamos a última disponível e mostramos a data. Você decide quando atualizar.",
        ],
        [
          "Use o saldo que sobrar",
          "Todas as compras saem do mesmo milhão de BTC. Filtre pelo que cabe no saldo e use compras menores para chegar mais perto de zero.",
        ],
        [
          "Compartilhe o resultado",
          "Seu progresso fica neste navegador. Compartilhe um link ou baixe o cartão do resultado. Amigos podem continuar com suas quantidades e cotação.",
        ],
      ],
      contributeTitle: "Sugira outra compra",
      contributeText:
        "Sugira um item no GitHub ou envie um pull request com ilustração, traduções e uma referência para a estimativa de preço.",
    },
  },
  es: {
    title: "Satoshi Dreams",
    description:
      "Intenta gastar un millón de BTC imaginarios en jets, islas, arte y mil millones de pizzas. Crea tu colección y comparte el resultado.",
    nav: {
      explore: "explorar",
      collections: "catálogo",
      about: "sobre",
      howItWorks: "cómo funciona",
    },
    actions: {
      startExploring: "Ver catálogo",
      viewAll: "ver todas",
      viewDetails: "ver detalles",
      addToCollection: "añadir a la colección",
      addedToCollection: "añadido",
      copyLink: "copiar enlace",
      copied: "copiado",
      share: "compartir",
      shared: "compartido",
      openMenu: "abrir navegación",
      changeLanguage: "cambiar idioma",
      suggestCollection: "sugerir colección",
    },
    common: {
      estimatedPrice: "precio aproximado",
      approximately: "aproximadamente",
      localCollection: "colección local",
      searchPlaceholder: "Busca jets, islas, arte, cohetes...",
      allCategories: "Todas las categorías",
      savedOnly: "guardados localmente",
      noResults:
        "No se encontraron artículos. Prueba otra búsqueda o borra los filtros.",
      savedEmpty: "Tu colección está vacía.",
      fortuneShare: "de tu presupuesto de un millón de BTC",
      items: "items",
    },
    home: {
      eyebrow: "El desafío de gastar 1.000.000 BTC",
      title: "Un millón de bitcoins. Gástalo todo.",
      subtitle:
        "Elige jets, islas o pizzas. Añádelos a tu colección e intenta dejar el saldo en cero.",
      signature:
        "Elige jets, islas o pizzas. Añádelos a tu colección e intenta dejar el saldo en cero.",
      metrics: [
        ["1.000.000 BTC", "presupuesto imaginario"],
        ["15", "compras en el catálogo"],
        ["3", "idiomas"],
      ],
      featureTitle: "Jets, islas y otras compras",
      featureText:
        "Cada compra sale del mismo millón de BTC. Puedes repetir los artículos.",
      categoriesTitle: "Explora por categoría",
      highlightsTitle: "Jets, islas y otras compras",
      scaleTitle: "Para ponerlo en perspectiva...",
      scaleText:
        "Cada compra sale del mismo millón de BTC. Puedes repetir los artículos.",
      communityTitle: "Lo que la comunidad está explorando",
      closingTitle: "Elige la próxima compra.",
    },
    collections: {
      eyebrow: "colecciones",
      title: "Elige tu próxima compra.",
      subtitle:
        "Cada compra sale del mismo millón de BTC. Puedes repetir los artículos.",
      cta: "cómo funcionan las colecciones",
      browserTitle: "Todos los sueños",
    },
    item: {
      statsTitle: "estadísticas",
      triviaTitle: "pequeños absurdos",
      relatedTitle: "Otras compras para tu colección",
      shareText: "Mira este item en Satoshi Dreams",
    },
    about: {
      eyebrow: "sobre satoshi",
      title: "La cartera imaginaria de Satoshi.",
      intro:
        "Satoshi Nakamoto publicó el whitepaper de Bitcoin en 2008. Su identidad sigue siendo desconocida.",
      paragraphs: [
        "Este juego te da un millón de BTC imaginarios para gastar. Elige tus compras y mira cuánto queda.",
        "La cotización de Bitcoin viene de Coinbase. Los precios son estimaciones para el juego y las compras son ficticias.",
      ],
      whitepaper: "Leer el whitepaper de Bitcoin",
      metrics: [
        ["1.000.000 BTC", "nuestro presupuesto imaginario"],
        ["21 millones de BTC", "límite de emisión de Bitcoin"],
        ["Desconocida", "la identidad de Satoshi"],
        ["2008", "el whitepaper original"],
      ],
    },
    how: {
      eyebrow: "cómo funciona",
      title: "Intenta gastar un millón de BTC.",
      intro:
        "Añade compras a tu colección, elige las cantidades y sigue el saldo restante.",
      steps: [
        [
          "Elige tus compras",
          "Añade sueños del catálogo. Compra una o varias unidades y ajusta las cantidades en el carrito.",
        ],
        [
          "Mantén la cotización estable",
          "La primera compra fija la cotización BTC/USD del intento. Sin conexión, usamos la última disponible con su fecha. Tú decides cuándo actualizar.",
        ],
        [
          "Aprovecha el saldo",
          "Todas las compras salen del mismo millón de BTC. Filtra por lo que puedes pagar y añade compras pequeñas para acercarte a cero.",
        ],
        [
          "Comparte el resultado",
          "Tu progreso se queda en este navegador. Comparte un enlace o descarga una tarjeta. Tus amigos pueden continuar con tus cantidades y cotización.",
        ],
      ],
      contributeTitle: "Propón otra compra",
      contributeText:
        "Propón un artículo en GitHub o envía un pull request con una ilustración, traducciones y una referencia para el precio estimado.",
    },
  },
} as const;

export type SiteCopy = (typeof siteCopy)[Locale];

export function getSiteCopy(locale: Locale) {
  return siteCopy[locale];
}

export function getNavItems(locale: Locale): NavItem[] {
  const copy = getSiteCopy(locale);

  return [
    { label: copy.nav.explore, href: "/" },
    { label: copy.nav.collections, href: "/collections" },
    { label: copy.nav.about, href: "/about" },
    { label: copy.nav.howItWorks, href: "/how-it-works" },
  ];
}
