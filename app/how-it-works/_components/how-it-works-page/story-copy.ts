import type { Locale } from "@/types";

export const storySources = [
  {
    id: "paper",
    href: "https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html",
    publisher: "Cryptography mailing list · 2008",
  },
  {
    id: "launch",
    href: "https://satoshi.nakamotoinstitute.org/posts/p2pfoundation/1/",
    publisher: "Satoshi Nakamoto Institute · 2009",
  },
  {
    id: "farewell",
    href: "https://plan99.net/~mike/satoshi-emails/thread5.html",
    publisher: "Mike Hearn’s email archive · 2011",
  },
  {
    id: "estimate",
    href: "https://bitslog.com/2013/04/17/the-well-deserved-fortune-of-satoshi-nakamoto/",
    publisher: "Sergio Demian Lerner · 2013",
  },
  {
    id: "wallets",
    href: "https://developer.bitcoin.org/devguide/wallets.html",
    publisher: "Bitcoin Developer Guide",
  },
  {
    id: "transactions",
    href: "https://developer.bitcoin.org/devguide/transactions.html",
    publisher: "Bitcoin Developer Guide",
  },
  {
    id: "signature",
    href: "https://developer.bitcoin.org/reference/rpc/verifymessage.html",
    publisher: "Bitcoin Core RPC reference",
  },
  {
    id: "consensus",
    href: "https://bitcoin.org/en/bitcoin-core/features/validation",
    publisher: "Bitcoin Core · Bitcoin.org",
  },
  {
    id: "faq",
    href: "https://bitcoin.org/en/faq#who-controls-the-bitcoin-network",
    publisher: "Bitcoin.org",
  },
] as const;

export type StorySourceId = (typeof storySources)[number]["id"];

export const storyCopy = {
  en: {
    metadataTitle: "The story behind a million bitcoin",
    metadataDescription:
      "Why the game starts with one million BTC, where the Satoshi estimate comes from, and what a lost key or a return could really change.",
    eyebrow: "The story behind the game",
    title: "Why a million bitcoin?",
    intro:
      "Satoshi created Bitcoin and stepped away. An estimate of their fortune gave us a very unreasonable shopping budget.",
    heroNote:
      "Our game starts with an imaginary 1,000,000 BTC. The number has a history. The spending habits are all yours.",
    readStory: "Follow the story",
    play: "Spend the million",
    imaginaryBudget: "Your imaginary starting budget",
    imageCaption: "An imagined portrait of Satoshi.",
    originEyebrow: "01 / The beginning",
    originTitle: "Someone built Bitcoin. Then stepped away.",
    timeline: [
      {
        date: "31 Oct 2008",
        title: "A paper arrives",
        body: "Satoshi Nakamoto emails a proposal for electronic cash without a trusted middleman.",
        source: "paper",
      },
      {
        date: "2009",
        title: "An idea becomes software",
        body: "Satoshi shares Bitcoin v0.1. People can run the code, mine and send coins.",
        source: "launch",
      },
      {
        date: "23 Apr 2011",
        title: "A quiet departure",
        body: "In an email to Mike Hearn, Satoshi says they have moved on to other things.",
        source: "farewell",
      },
      {
        date: "17 Apr 2013",
        title: "A very large estimate",
        body: "Research into early mining puts a number on the mystery: roughly one million BTC.",
        source: "estimate",
      },
    ],
    estimateEyebrow: "02 / The million",
    estimateTitle: "How early mining became a million-BTC mystery.",
    estimateBody:
      "Researcher Sergio Demian Lerner found patterns in early mining and estimated that one miner, possibly Satoshi, had earned around a million bitcoin. He also said he could not be certain the coins belonged to Satoshi.",
    estimateDetail:
      "That is an attribution from clues, not a confirmed personal balance. The rewards span many addresses. The research does not hand us a wallet file, its keys or a single magic seed phrase.",
    estimateGame:
      "We borrowed the round number for the game. It is enough to make buying an island feel like picking up milk.",
    estimateStamp: "Estimated, not confirmed",
    estimateNumber: "≈ 1 million BTC",
    estimateLabel: "The early-mining estimate that inspired the game",
    evidenceLabels: ["Visible on the blockchain", "Inferred from mining patterns", "Invented for your shopping bag"],
    evidenceValues: ["Early block rewards", "Who may have mined them", "Your million-BTC budget"],
    scenariosEyebrow: "03 / The what-ifs",
    scenariosTitle: "Then someone finds an old hard drive.",
    scenariosIntro:
      "The internet would have plenty to say. The network would still check transactions against the same rules.",
    keyEyebrow: "Scenario A",
    keyTitle: "Someone finds a key.",
    keyVisual: "One key can authorize only the coins it controls.",
    keyBody:
      "A valid private key can sign a transaction to spend the coins it controls, if their spending conditions are met. Finding one key does not unlock every early coin.",
    keyDetail:
      "Bitcoin has no central password-reset desk. A surviving key or usable backup can restore access. Without one, nobody can reset access on the owner’s behalf.",
    returnEyebrow: "Scenario B",
    returnTitle: "Satoshi comes back.",
    returnVisual: "A signature can be checked. An identity needs context.",
    returnBody:
      "A convincing return would need public, independently checkable evidence, such as a fresh message signed with a key credibly tied to Satoshi. A valid signature proves access to that key. The holder’s identity would still need more evidence.",
    returnDetail:
      "Even the creator would follow the same consensus rules. Satoshi has no admin button to take other people’s coins or unilaterally raise the 21 million limit.",
    marketTitle: "And the price?",
    marketBody:
      "News, uncertainty and actual selling could move the market. A transfer alone does not prove a sale. A guaranteed crash, rally or price target would be a guess.",
    marketLabel: "A scenario, not a forecast",
    playEyebrow: "04 / Your turn",
    playTitle: "We supplied the million. You supply the bad ideas.",
    playIntro:
      "The purchases are fictional. The difficulty of spending it all is surprisingly real.",
    rulesTitle: "Four rules for a very expensive afternoon",
    quoteNote:
      "Item prices are estimates in USD, converted with the BTC quote shown in the game. Your first purchase fixes that quote. Updating it recalculates the collection; if the request fails, the last quote and its date stay visible.",
    sourcesEyebrow: "The paper trail",
    sourcesTitle: "Read the evidence yourself.",
    sourcesIntro:
      "Original messages, the original estimate and the technical rules behind these scenarios. The scenarios themselves are ours.",
    sourceLink: "Read source",
    whitepaper: "The original Bitcoin whitepaper (PDF)",
    sourceNames: [
      "Satoshi announces the Bitcoin paper",
      "Satoshi introduces Bitcoin v0.1",
      "Satoshi’s email to Mike Hearn",
      "The original million-BTC estimate",
      "Wallets, private keys and backups",
      "Transactions and unspent outputs",
      "Verifying a signed message",
      "How nodes enforce consensus rules",
      "Who controls Bitcoin, lost keys and price",
    ],
  },
  "pt-br": {
    metadataTitle: "A história por trás de um milhão de bitcoin",
    metadataDescription:
      "Por que o jogo começa com um milhão de BTC, de onde vem a estimativa de Satoshi e o que uma chave perdida ou uma volta poderiam mudar.",
    eyebrow: "A história por trás do jogo",
    title: "Por que um milhão de bitcoin?",
    intro:
      "Satoshi criou o Bitcoin e saiu de cena. Uma estimativa de sua fortuna nos deu um saldo de compras completamente sem noção.",
    heroNote:
      "Nosso jogo começa com 1.000.000 de BTC imaginários. O número tem uma história. O gosto duvidoso nas compras fica por sua conta.",
    readStory: "Conheça a história",
    play: "Gaste o milhão",
    imaginaryBudget: "Seu saldo inicial imaginário",
    imageCaption: "Uma representação imaginária de Satoshi.",
    originEyebrow: "01 / O começo",
    originTitle: "Alguém criou o Bitcoin. Depois se afastou.",
    timeline: [
      {
        date: "31 out 2008",
        title: "Um artigo chega por e-mail",
        body: "Satoshi Nakamoto apresenta uma proposta de dinheiro eletrônico sem um intermediário de confiança.",
        source: "paper",
      },
      {
        date: "2009",
        title: "A ideia vira software",
        body: "Satoshi apresenta o Bitcoin v0.1. As pessoas podem executar o código, minerar e enviar moedas.",
        source: "launch",
      },
      {
        date: "23 abr 2011",
        title: "Uma saída discreta",
        body: "Em um e-mail a Mike Hearn, Satoshi conta que passou a se dedicar a outras coisas.",
        source: "farewell",
      },
      {
        date: "17 abr 2013",
        title: "Uma estimativa enorme",
        body: "Uma pesquisa sobre a mineração inicial dá um número ao mistério: cerca de um milhão de BTC.",
        source: "estimate",
      },
    ],
    estimateEyebrow: "02 / O milhão",
    estimateTitle: "Como a mineração virou um mistério de um milhão de BTC.",
    estimateBody:
      "O pesquisador Sergio Demian Lerner encontrou padrões na mineração inicial e estimou que um minerador, possivelmente Satoshi, teria recebido cerca de um milhão de bitcoin. Ele também disse que não podia ter certeza de que as moedas eram de Satoshi.",
    estimateDetail:
      "É uma atribuição baseada em pistas, não um saldo pessoal confirmado. As recompensas estão espalhadas por muitos endereços. A pesquisa não revela um arquivo de carteira, suas chaves ou uma frase-semente mágica.",
    estimateGame:
      "Pegamos esse número redondo emprestado para o jogo. É o bastante para comprar uma ilha com a tranquilidade de quem vai buscar pão.",
    estimateStamp: "Estimado, não confirmado",
    estimateNumber: "≈ 1 milhão de BTC",
    estimateLabel: "A estimativa de mineração que inspirou o jogo",
    evidenceLabels: ["Visível na blockchain", "Inferido de padrões de mineração", "Inventado para sua sacola"],
    evidenceValues: ["As primeiras recompensas", "Quem pode ter minerado", "Seu saldo de um milhão de BTC"],
    scenariosEyebrow: "03 / Os cenários",
    scenariosTitle: "Até que alguém encontra um HD antigo.",
    scenariosIntro:
      "A internet teria muito a dizer. A rede continuaria verificando as transações pelas mesmas regras.",
    keyEyebrow: "Cenário A",
    keyTitle: "Alguém encontra uma chave.",
    keyVisual: "Uma chave só autoriza o gasto das moedas que controla.",
    keyBody:
      "Uma chave privada válida pode assinar uma transação para gastar as moedas que controla, respeitando as condições de gasto. Encontrar uma chave não libera todas as moedas dos primeiros anos.",
    keyDetail:
      "O Bitcoin não tem um balcão central de recuperação de senha. Uma chave preservada ou um backup utilizável pode devolver o acesso. Sem isso, ninguém pode redefinir o acesso em nome do dono.",
    returnEyebrow: "Cenário B",
    returnTitle: "Satoshi reaparece.",
    returnVisual: "A assinatura pode ser verificada. A identidade exige contexto.",
    returnBody:
      "Uma volta convincente exigiria provas públicas e verificáveis, como uma mensagem nova assinada por uma chave ligada a Satoshi de forma confiável. Uma assinatura válida prova acesso à chave. A identidade de quem está com ela ainda exigiria outras evidências.",
    returnDetail:
      "Até o criador seguiria as mesmas regras de consenso. Satoshi não tem um botão de administrador para pegar moedas alheias ou aumentar sozinho o limite de 21 milhões.",
    marketTitle: "E o preço?",
    marketBody:
      "Notícias, incerteza e vendas de fato poderiam mexer com o mercado. Uma transferência, por si só, não prova uma venda. Cravar queda, alta ou preço seria chute.",
    marketLabel: "Um cenário, não uma previsão",
    playEyebrow: "04 / Sua vez",
    playTitle: "O milhão é por nossa conta. As péssimas ideias são por sua.",
    playIntro:
      "As compras são fictícias. A dificuldade de gastar tudo é surpreendentemente real.",
    rulesTitle: "Quatro regras para uma tarde bem cara",
    quoteNote:
      "Os preços são estimativas em dólar, convertidas pela cotação de BTC exibida no jogo. A primeira compra fixa essa cotação. Ao atualizá-la, a coleção é recalculada; se a consulta falhar, a última cotação e sua data continuam visíveis.",
    sourcesEyebrow: "As fontes",
    sourcesTitle: "Confira as pistas por conta própria.",
    sourcesIntro:
      "As mensagens originais, a estimativa original e as regras técnicas por trás dos cenários. Os cenários em si são nossos.",
    sourceLink: "Ler fonte",
    whitepaper: "O whitepaper original do Bitcoin (PDF)",
    sourceNames: [
      "Satoshi anuncia o artigo do Bitcoin",
      "Satoshi apresenta o Bitcoin v0.1",
      "O e-mail de Satoshi para Mike Hearn",
      "A estimativa original de um milhão de BTC",
      "Carteiras, chaves privadas e backups",
      "Transações e saídas não gastas",
      "Verificação de uma mensagem assinada",
      "Como os nós aplicam as regras de consenso",
      "Controle do Bitcoin, chaves perdidas e preço",
    ],
  },
  es: {
    metadataTitle: "La historia detrás de un millón de bitcoin",
    metadataDescription:
      "Por qué el juego empieza con un millón de BTC, de dónde viene la estimación de Satoshi y qué cambiaría una clave perdida o su regreso.",
    eyebrow: "La historia detrás del juego",
    title: "¿Por qué un millón de bitcoin?",
    intro:
      "Satoshi creó Bitcoin y se apartó. Una estimación de su fortuna nos dio un presupuesto para compras completamente absurdo.",
    heroNote:
      "El juego empieza con 1.000.000 de BTC imaginarios. La cifra tiene una historia. El dudoso gusto para las compras lo pones tú.",
    readStory: "Sigue la historia",
    play: "Gasta el millón",
    imaginaryBudget: "Tu saldo inicial imaginario",
    imageCaption: "Una representación imaginaria de Satoshi.",
    originEyebrow: "01 / El comienzo",
    originTitle: "Alguien creó Bitcoin. Después se apartó.",
    timeline: [
      {
        date: "31 oct 2008",
        title: "Llega un artículo",
        body: "Satoshi Nakamoto envía por correo una propuesta de dinero electrónico sin un intermediario de confianza.",
        source: "paper",
      },
      {
        date: "2009",
        title: "La idea se convierte en software",
        body: "Satoshi presenta Bitcoin v0.1. La gente puede ejecutar el código, minar y enviar monedas.",
        source: "launch",
      },
      {
        date: "23 abr 2011",
        title: "Una salida discreta",
        body: "En un correo a Mike Hearn, Satoshi cuenta que ha pasado a dedicarse a otras cosas.",
        source: "farewell",
      },
      {
        date: "17 abr 2013",
        title: "Una estimación enorme",
        body: "Una investigación sobre la minería inicial pone una cifra al misterio: cerca de un millón de BTC.",
        source: "estimate",
      },
    ],
    estimateEyebrow: "02 / El millón",
    estimateTitle: "Cómo la minería se volvió un misterio de un millón de BTC.",
    estimateBody:
      "El investigador Sergio Demian Lerner encontró patrones en la minería inicial y estimó que un minero, posiblemente Satoshi, habría ganado cerca de un millón de bitcoin. También aclaró que no podía asegurar que las monedas fueran de Satoshi.",
    estimateDetail:
      "Es una atribución basada en pistas, no un saldo personal confirmado. Las recompensas abarcan muchas direcciones. La investigación no revela un archivo de cartera, sus claves ni una única frase semilla mágica.",
    estimateGame:
      "Tomamos prestada esa cifra redonda para el juego. Alcanza para comprar una isla con la tranquilidad de quien baja a por leche.",
    estimateStamp: "Estimado, sin confirmar",
    estimateNumber: "≈ 1 millón de BTC",
    estimateLabel: "La estimación de minería que inspiró el juego",
    evidenceLabels: ["Visible en la blockchain", "Inferido de patrones de minería", "Inventado para tu bolsa"],
    evidenceValues: ["Las primeras recompensas", "Quién pudo haberlas minado", "Tu saldo de un millón de BTC"],
    scenariosEyebrow: "03 / Los escenarios",
    scenariosTitle: "Hasta que alguien encuentra un disco duro viejo.",
    scenariosIntro:
      "Internet tendría mucho que decir. La red seguiría verificando las transacciones con las mismas reglas.",
    keyEyebrow: "Escenario A",
    keyTitle: "Alguien encuentra una clave.",
    keyVisual: "Una clave solo autoriza el gasto de las monedas que controla.",
    keyBody:
      "Una clave privada válida puede firmar una transacción para gastar las monedas que controla, respetando las condiciones de gasto. Encontrar una clave no desbloquea todas las monedas de los primeros años.",
    keyDetail:
      "Bitcoin no tiene una oficina central para restablecer contraseñas. Una clave conservada o una copia de seguridad utilizable puede devolver el acceso. Sin ellas, nadie puede restablecerlo en nombre del dueño.",
    returnEyebrow: "Escenario B",
    returnTitle: "Satoshi reaparece.",
    returnVisual: "La firma se puede verificar. La identidad necesita contexto.",
    returnBody:
      "Un regreso convincente necesitaría pruebas públicas y verificables, como un mensaje nuevo firmado con una clave vinculada de forma creíble a Satoshi. Una firma válida demuestra acceso a esa clave. La identidad de quien la tiene aún necesitaría más pruebas.",
    returnDetail:
      "Hasta el creador seguiría las mismas reglas de consenso. Satoshi no tiene un botón de administrador para tomar monedas ajenas o aumentar por su cuenta el límite de 21 millones.",
    marketTitle: "¿Y el precio?",
    marketBody:
      "Las noticias, la incertidumbre y las ventas reales podrían mover el mercado. Una transferencia por sí sola no demuestra una venta. Asegurar una caída, una subida o un precio sería adivinar.",
    marketLabel: "Un escenario, no una predicción",
    playEyebrow: "04 / Tu turno",
    playTitle: "El millón lo ponemos nosotros. Las malas ideas las pones tú.",
    playIntro:
      "Las compras son ficticias. La dificultad de gastarlo todo es sorprendentemente real.",
    rulesTitle: "Cuatro reglas para una tarde muy cara",
    quoteNote:
      "Los precios son estimaciones en dólares, convertidas con la cotización de BTC del juego. La primera compra fija esa cotización. Actualizarla recalcula la colección; si falla la consulta, la última cotización y su fecha siguen visibles.",
    sourcesEyebrow: "Las fuentes",
    sourcesTitle: "Comprueba las pistas por tu cuenta.",
    sourcesIntro:
      "Los mensajes originales, la estimación original y las reglas técnicas detrás de estos escenarios. Los escenarios en sí son nuestros.",
    sourceLink: "Leer fuente",
    whitepaper: "El whitepaper original de Bitcoin (PDF)",
    sourceNames: [
      "Satoshi anuncia el artículo de Bitcoin",
      "Satoshi presenta Bitcoin v0.1",
      "El correo de Satoshi a Mike Hearn",
      "La estimación original de un millón de BTC",
      "Carteras, claves privadas y copias de seguridad",
      "Transacciones y salidas sin gastar",
      "Verificación de un mensaje firmado",
      "Cómo los nodos aplican las reglas de consenso",
      "Control de Bitcoin, claves perdidas y precio",
    ],
  },
} as const satisfies Record<Locale, object>;
