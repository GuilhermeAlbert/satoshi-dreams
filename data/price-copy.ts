import type { Locale } from "@/types";
export const priceCopy = {
  en: {
    quote: "Bitcoin, today",
    budget: "Satoshi's imaginary fortune",
    live: "Latest quote",
    cached: "Last available quote",
    updated: "Retrieved",
    source: "Source: Coinbase",
    reference:
      "Prices are estimated in USD and converted to BTC using the quote shown here. Your first purchase fixes that quote for the attempt. Update it to recalculate prices and balance. If the request fails, the last available quote and its date stay visible.",
    privacy:
      "Saved dreams stay in this browser. No accounts, analytics or advertising cookies. The Bitcoin quote is requested from Coinbase.",
    about:
      "The Bitcoin quote comes from Coinbase. Item prices are estimates for this game, and the purchases are fictional.",
  },
  "pt-br": {
    quote: "Bitcoin, hoje",
    budget: "A fortuna imaginária de Satoshi",
    live: "Cotação atualizada",
    cached: "Última cotação disponível",
    updated: "Consultada em",
    source: "Fonte: Coinbase",
    reference:
      "Os preços são estimados em dólar e convertidos para BTC pela cotação exibida aqui. A primeira compra fixa essa cotação para a tentativa. Ao atualizar, os preços e o saldo são recalculados. Se a consulta falhar, mantemos a última cotação disponível e sua data.",
    privacy:
      "Seus sonhos ficam neste navegador. Sem contas, analytics ou cookies de publicidade. A cotação do Bitcoin é consultada na Coinbase.",
    about:
      "A cotação do Bitcoin vem da Coinbase. Os preços dos itens são estimativas para o jogo, e as compras são fictícias.",
  },
  es: {
    quote: "Bitcoin, hoy",
    budget: "La fortuna imaginaria de Satoshi",
    live: "Cotización actualizada",
    cached: "Última cotización disponible",
    updated: "Consultada el",
    source: "Fuente: Coinbase",
    reference:
      "Los precios se estiman en dólares y se convierten a BTC con la cotización que aparece aquí. La primera compra fija esa cotización para el intento. Actualizarla recalcula precios y saldo. Si falla la consulta, conservamos la última cotización disponible y su fecha.",
    privacy:
      "Tus sueños se quedan en este navegador. Sin cuentas, analítica ni cookies publicitarias. La cotización de Bitcoin se consulta en Coinbase.",
    about:
      "La cotización de Bitcoin viene de Coinbase. Los precios son estimaciones para el juego y las compras son ficticias.",
  },
} as const satisfies Record<Locale, object>;
