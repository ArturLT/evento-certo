/** Rótulos canônicos das categorias (primeira letra maiúscula). */
export const storeTagLabels = [
  "Doces",
  "Ornamentação",
  "Arranjos",
  "Estruturas",
  "Tecidos",
  "Pintura",
  "Brinquedos",
  "Sons",
  "Fotos",
] as const;

export type StoreTag = (typeof storeTagLabels)[number];

export function storeTagSlug(tag: StoreTag): string {
  return tag
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export function storeTagClass(tag: StoreTag): string {
  return `store-tag store-tag--${storeTagSlug(tag)}`;
}

export type CatalogEntry = {
  id: string;
  name: string;
  detail: string;
};

export type FabricColor = {
  id: string;
  name: string;
  hex: string;
};

export type FabricPrint = {
  id: string;
  name: string;
  motif: string;
};

export type RentalObject = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  notes: string;
};

export type StoreCatalog =
  | {
      kind: "Doces";
      offeredKinds: string[];
      items: CatalogEntry[];
    }
  | {
      kind: "Ornamentação";
      offeredKinds: string[];
      rentals: RentalObject[];
    }
  | {
      kind: "Arranjos";
      offeredKinds: string[];
      items: CatalogEntry[];
    }
  | {
      kind: "Estruturas";
      offeredKinds: string[];
      items: CatalogEntry[];
    }
  | {
      kind: "Tecidos";
      offeredKinds: string[];
      colors: FabricColor[];
      prints: FabricPrint[];
    }
  | {
      kind: "Pintura";
      offeredKinds: string[];
      items: CatalogEntry[];
    }
  | {
      kind: "Brinquedos";
      offeredKinds: string[];
      rentals: RentalObject[];
    }
  | {
      kind: "Sons";
      offeredKinds: string[];
      items: CatalogEntry[];
    }
  | {
      kind: "Fotos";
      offeredKinds: string[];
      items: CatalogEntry[];
    };

export type SpecializationOfferGuide = {
  offeredLabel: string;
  offeredHint: string;
  options: string[];
  registerTitle: string;
  registerHint: string;
};

export const specializationOffers: Record<StoreTag, SpecializationOfferGuide> = {
  Doces: {
    offeredLabel: "Tipos de doce que a loja oferece",
    offeredHint: "Marque o que entra no cardápio de festa.",
    options: [
      "Bolo de festa",
      "Bolo cenográfico",
      "Docinhos",
      "Mesa de guloseimas",
      "Pirulitos e cookies",
      "Bem-casados",
    ],
    registerTitle: "Registro de itens do cardápio",
    registerHint: "Nome do doce e detalhe (sabor, paleta ou porção).",
  },
  Ornamentação: {
    offeredLabel: "Tipos de peça para locação",
    offeredHint: "Categorias de objetos que a loja aluga para o evento.",
    options: [
      "Vasos e urnas",
      "Castiçais e velas",
      "Backdrops e painéis",
      "Arcos",
      "Sousplats e louças",
      "Luminárias",
      "Móveis cenográficos",
      "Peças de mesa",
    ],
    registerTitle: "Registro de objetos para alugar",
    registerHint: "Cada linha é uma peça: categoria, quantidade e observação.",
  },
  Arranjos: {
    offeredLabel: "Tipos de arranjo oferecidos",
    offeredHint: "Formatos florais que a loja monta.",
    options: [
      "Buquê",
      "Centro de mesa",
      "Arco floral",
      "Guirlanda",
      "Arranjo de altar",
      "Mini arranjos",
    ],
    registerTitle: "Registro de arranjos",
    registerHint: "Nome da composição e flores ou estilo.",
  },
  Estruturas: {
    offeredLabel: "Tipos de estrutura oferecidos",
    offeredHint: "Peças estruturais que a loja monta ou loca.",
    options: [
      "Tenda",
      "Palco",
      "Passarela",
      "Pergolado",
      "Backdrop estrutural",
      "Torre e coluna",
    ],
    registerTitle: "Registro de estruturas",
    registerHint: "Nome da peça e medida ou material.",
  },
  Tecidos: {
    offeredLabel: "Tipos de tecido oferecidos",
    offeredHint: "Materiais que a loja trabalha em cortinas, toalhas e forração.",
    options: [
      "Algodão",
      "Linho",
      "Organza",
      "Voil",
      "Cetim",
      "Veludo",
      "Tule",
      "Jacquard",
    ],
    registerTitle: "Cores e estampas",
    registerHint: "Cadastre a paleta e cada estampa com o motivo.",
  },
  Pintura: {
    offeredLabel: "Tipos de pintura oferecidos",
    offeredHint: "Serviços de cor e acabamento.",
    options: [
      "Parede",
      "Móvel",
      "Painel artístico",
      "Lettering",
      "Textura",
      "Restauração",
    ],
    registerTitle: "Registro de serviços de pintura",
    registerHint: "Nome do serviço e técnica ou paleta.",
  },
  Brinquedos: {
    offeredLabel: "Tipos de brinquedo para locação",
    offeredHint: "Peças lúdicas que saem para festa.",
    options: [
      "Piscina de bolinhas",
      "Cama elástica",
      "Casinha",
      "Brinquedos de madeira",
      "Cantinho de leitura",
      "Fantasias",
    ],
    registerTitle: "Registro de brinquedos para alugar",
    registerHint: "Nome, categoria, quantidade e faixa etária nas notas.",
  },
  Sons: {
    offeredLabel: "Tipos de som oferecidos",
    offeredHint: "Pacotes e equipamentos de áudio.",
    options: [
      "Sonorização ambiente",
      "DJ",
      "Playlist ao vivo",
      "Microfone e palco",
      "Instrumentos",
    ],
    registerTitle: "Registro de pacotes de som",
    registerHint: "Nome do pacote e o que inclui.",
  },
  Fotos: {
    offeredLabel: "Tipos de cobertura oferecidos",
    offeredHint: "Formatos de fotografia e memória do evento.",
    options: [
      "Ensaio",
      "Cobertura do evento",
      "Polaroid",
      "Cabine de fotos",
      "Álbum impresso",
      "Filme super-8",
    ],
    registerTitle: "Registro de pacotes fotográficos",
    registerHint: "Nome do pacote e duração ou extras.",
  },
};

export const fabricPrintMotifs = [
  "Lisa",
  "Floral",
  "Geométrica",
  "Listrada",
  "Xadrez",
  "Toile",
  "Arabesco",
  "Infantil",
] as const;

export function emptyCatalog(kind: StoreTag): StoreCatalog {
  switch (kind) {
    case "Ornamentação":
      return { kind, offeredKinds: [], rentals: [] };
    case "Brinquedos":
      return { kind, offeredKinds: [], rentals: [] };
    case "Tecidos":
      return { kind, offeredKinds: [], colors: [], prints: [] };
    case "Doces":
    case "Arranjos":
    case "Estruturas":
    case "Pintura":
    case "Sons":
    case "Fotos":
      return { kind, offeredKinds: [], items: [] };
  }
}

export const defaultStoreImages: Record<
  StoreTag,
  { src: string; alt: string }[]
> = {
  Doces: [
    { src: "/photos/party-2.svg", alt: "Mesa de doces" },
    { src: "/photos/party-1.svg", alt: "Composição de festa" },
  ],
  Ornamentação: [
    { src: "/photos/party-1.svg", alt: "Decoração de festa" },
    { src: "/photos/party-3.svg", alt: "Arco decorativo" },
  ],
  Arranjos: [
    { src: "/photos/party-3.svg", alt: "Arranjo floral" },
    { src: "/photos/landscape-1.svg", alt: "Paisagem com flores" },
  ],
  Estruturas: [
    { src: "/photos/room-3.svg", alt: "Estrutura rústica" },
    { src: "/photos/landscape-2.svg", alt: "Espaço ao ar livre" },
  ],
  Tecidos: [
    { src: "/photos/room-1.svg", alt: "Ambiente com tecidos" },
    { src: "/photos/room-2.svg", alt: "Sala em tons suaves" },
  ],
  Pintura: [
    { src: "/photos/room-2.svg", alt: "Ambiente pintado" },
    { src: "/photos/room-1.svg", alt: "Parede em destaque" },
  ],
  Brinquedos: [
    { src: "/photos/room-2.svg", alt: "Cantinho infantil" },
    { src: "/photos/party-1.svg", alt: "Área de recreação" },
  ],
  Sons: [
    { src: "/photos/party-1.svg", alt: "Festa com som ambiente" },
    { src: "/photos/landscape-3.svg", alt: "Espaço aberto" },
  ],
  Fotos: [
    { src: "/photos/landscape-1.svg", alt: "Ensaio ao ar livre" },
    { src: "/photos/party-3.svg", alt: "Registro de cerimônia" },
  ],
};
