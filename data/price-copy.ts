import type { Locale } from "@/types";

export const priceCopy = {
  en: {
    quote: "Bitcoin, today", budget: "Satoshi's imaginary fortune", live: "Latest quote", cached: "Last available quote", updated: "Retrieved", source: "Source: Coinbase", reference: "Item prices are illustrative USD estimates. Their BTC cost and the comparisons use the BTC/USD quote shown above. If the request fails, we keep the last available quote and its date.", privacy: "Saved dreams stay in this browser. No accounts, analytics or advertising cookies. The Bitcoin quote is requested from Coinbase.", about: "Satoshi Dreams is an exercise in imagination. The Bitcoin exchange rate is real; the shopping list and its USD estimates are illustrative. Nothing is actually for sale here.",
  },
  "pt-br": {
    quote: "Bitcoin, hoje", budget: "A fortuna imaginária de Satoshi", live: "Cotação atualizada", cached: "Última cotação disponível", updated: "Consultada em", source: "Fonte: Coinbase", reference: "Os preços dos itens são estimativas ilustrativas em dólar. O custo em BTC e as comparações usam a cotação BTC/USD exibida acima. Se a consulta falhar, mantemos a última cotação disponível com a data da consulta.", privacy: "Seus sonhos ficam neste navegador. Sem contas, analytics ou cookies de publicidade. A cotação do Bitcoin é consultada na Coinbase.", about: "Satoshi Dreams é um exercício de imaginação. A cotação do Bitcoin é real; a lista de compras e os valores estimados em dólar são ilustrativos. Nada aqui está realmente à venda.",
  },
  es: {
    quote: "Bitcoin, hoy", budget: "La fortuna imaginaria de Satoshi", live: "Cotización actualizada", cached: "Última cotización disponible", updated: "Consultada el", source: "Fuente: Coinbase", reference: "Los precios de los artículos son estimaciones ilustrativas en dólares. Su coste en BTC y las comparaciones usan la cotización BTC/USD que aparece arriba. Si la consulta falla, conservamos la última cotización disponible y su fecha.", privacy: "Tus sueños se quedan en este navegador. Sin cuentas, analítica ni cookies publicitarias. La cotización de Bitcoin se consulta en Coinbase.", about: "Satoshi Dreams es un ejercicio de imaginación. La cotización de Bitcoin es real; la lista de compras y sus estimaciones en dólares son ilustrativas. Aquí no se vende nada.",
  },
} satisfies Record<Locale, Record<string, string>>;
