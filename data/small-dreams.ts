import type { CategoryId, DreamItem, LocalizedText } from "@/types";
import { assetPath, referenceUsdPerBtc } from "@/lib/site-config";
const tr = (en: string, pt: string, es: string): LocalizedText => ({
  en,
  "pt-br": pt,
  es,
});
const pleasure = tr(
  "small pleasures",
  "pequenos prazeres",
  "pequeños placeres",
);
function purchase(
  slug: string,
  category: CategoryId,
  priceUsd: number,
  image: string,
  name: LocalizedText,
  description: LocalizedText,
): DreamItem {
  return {
    slug,
    category,
    priceUsd,
    priceBtc: priceUsd / referenceUsdPerBtc,
    image: assetPath(image),
    name,
    alt: name,
    eyebrow:
      category === "absurd"
        ? pleasure
        : category === "technology"
          ? tr("Bitcoin", "Bitcoin", "Bitcoin")
          : category === "sports"
            ? tr("football", "futebol", "fútbol")
            : tr("luxury", "luxo", "lujo"),
    shortDescription: description,
    description,
    stats: [
      {
        label: tr(
          "Units per purchase",
          "Unidades por compra",
          "Unidades por compra",
        ),
        value: "1",
      },
    ],
    trivia: [
      tr(
        "This is an illustrative price for the game. Every unit comes out of the same million-BTC balance.",
        "Este é um preço ilustrativo para o jogo. Cada unidade sai do mesmo saldo de um milhão de BTC.",
        "Este es un precio ilustrativo para el juego. Cada unidad sale del mismo saldo de un millón de BTC.",
      ),
    ],
  };
}
export const smallDreams: DreamItem[] = [
  purchase(
    "one-coffee",
    "absurd",
    3,
    "/images/webp/art-coffee.webp",
    tr("One good coffee", "Um bom café", "Un buen café"),
    tr(
      "One cup of coffee. Add another if you still have a long shopping list.",
      "Uma xícara de café. Acrescente outra se a lista de compras ainda estiver longa.",
      "Una taza de café. Añade otra si la lista de compras todavía es larga.",
    ),
  ),
  purchase(
    "one-pizza",
    "absurd",
    22,
    "/images/webp/art-one-pizza.webp",
    tr("One pizza", "Uma pizza", "Una pizza"),
    tr(
      "Start with one. You can always order another billion later.",
      "Comece com uma. Você sempre pode pedir mais um bilhão depois.",
      "Empieza con una. Siempre puedes pedir otros mil millones después.",
    ),
  ),
  purchase(
    "hardware-wallet",
    "technology",
    100,
    "/images/webp/art-hardware-wallet.webp",
    tr("Hardware wallet", "Carteira física", "Cartera física"),
    tr(
      "One hardware wallet to keep your private keys offline.",
      "Uma carteira de hardware para manter suas chaves privadas fora da internet.",
      "Una cartera física para mantener tus claves privadas fuera de internet.",
    ),
  ),
  purchase(
    "bitcoin-node",
    "technology",
    500,
    "/images/webp/art-bitcoin-node.webp",
    tr(
      "Your own Bitcoin node",
      "Seu próprio nó Bitcoin",
      "Tu propio nodo Bitcoin",
    ),
    tr(
      "A compact computer to verify the network yourself. One home-node kit.",
      "Um computador compacto para verificar a rede por conta própria. Um kit de nó doméstico.",
      "Un ordenador compacto para verificar la red por tu cuenta. Un kit de nodo doméstico.",
    ),
  ),
  purchase(
    "one-sports-car",
    "luxury",
    300000,
    "/images/webp/art-sports-car.webp",
    tr("One sports car", "Um carro esportivo", "Un deportivo"),
    tr(
      "One car, two seats and a very small dent in the budget.",
      "Um carro, dois lugares e um arranhão bem pequeno no orçamento.",
      "Un coche, dos plazas y una pequeña marca en el presupuesto.",
    ),
  ),
  purchase(
    "ocean-yacht",
    "luxury",
    10000000,
    "/images/webp/art-ocean-yacht.webp",
    tr("An ocean yacht", "Um iate para o oceano", "Un yate para el océano"),
    tr(
      "A yacht to go with the island. This estimate covers the boat; crew and fuel are separate.",
      "Um iate para acompanhar a ilha. A estimativa cobre a embarcação; tripulação e combustível ficam por fora.",
      "Un yate para acompañar la isla. La estimación cubre el barco; tripulación y combustible van aparte.",
    ),
  ),
  purchase(
    "football-stadium",
    "sports",
    1000000000,
    "/images/webp/art-football-stadium.webp",
    tr("A football stadium", "Um estádio de futebol", "Un estadio de fútbol"),
    tr(
      "Build a stadium and give every seat a view. One fictional construction budget, team not included.",
      "Construa um estádio com vista para o campo em cada lugar. Uma obra imaginária, sem o time incluído.",
      "Construye un estadio con vistas al campo desde cada asiento. Una obra imaginaria, sin equipo incluido.",
    ),
  ),
];
