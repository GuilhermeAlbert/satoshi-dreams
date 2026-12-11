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
    eyebrow: pleasure,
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
    "/images/essentials/coffee.svg",
    tr("One good coffee", "Um bom café", "Un buen café"),
    tr(
      "Even an imaginary billionaire needs a coffee break. One cup, no private barista included.",
      "Até um bilionário imaginário precisa de uma pausa para o café. Uma xícara, sem barista particular incluído.",
      "Hasta un multimillonario imaginario necesita una pausa para el café. Una taza, sin barista privado.",
    ),
  ),
  purchase(
    "one-pizza",
    "absurd",
    22,
    "/images/webp/pizza.webp",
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
    "/images/essentials/wallet.svg",
    tr("Hardware wallet", "Carteira física", "Cartera física"),
    tr(
      "A small device for a very large imaginary fortune. One hardware wallet per purchase.",
      "Um aparelho pequeno para uma fortuna imaginária enorme. Uma carteira física por compra.",
      "Un dispositivo pequeño para una fortuna imaginaria enorme. Una cartera física por compra.",
    ),
  ),
  purchase(
    "bitcoin-node",
    "technology",
    500,
    "/images/essentials/node.svg",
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
    "/images/webp/ferrari.webp",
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
    "/images/essentials/yacht.svg",
    tr("An ocean yacht", "Um iate para o oceano", "Un yate para el océano"),
    tr(
      "One yacht for days when the island feels too crowded. Crew and fuel are separate daydreams.",
      "Um iate para os dias em que a ilha parecer cheia demais. Tripulação e combustível são outros sonhos.",
      "Un yate para los días en que la isla parezca demasiado llena. Tripulación y combustible son otros sueños.",
    ),
  ),
  purchase(
    "football-stadium",
    "sports",
    1000000000,
    "/images/essentials/stadium.svg",
    tr("A football stadium", "Um estádio de futebol", "Un estadio de fútbol"),
    tr(
      "Build a stadium and give every seat a view. One fictional construction budget, team not included.",
      "Construa um estádio com vista para o campo em cada lugar. Uma obra imaginária, sem o time incluído.",
      "Construye un estadio con vistas al campo desde cada asiento. Una obra imaginaria, sin equipo incluido.",
    ),
  ),
];
