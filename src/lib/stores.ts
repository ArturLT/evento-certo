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

export type Store = {
  id: string;
  name: string;
  slug: string;
  presentation: string;
  tags: StoreTag[];
  topics: string[];
  images: { src: string; alt: string }[];
};

/** Lojas fictícias para demonstração do projeto. */
export const stores: Store[] = [
  {
    id: "1",
    slug: "atelie-lavanda",
    name: "Ateliê Lavanda",
    presentation:
      "Especializada em interiores residenciais com paletas suaves, tecidos naturais e iluminação acolhedora. Projetos sob medida da sala ao quarto infantil.",
    tags: ["Tecidos", "Pintura"],
    topics: [
      "Consultoria de cores e ambientes",
      "Cortinas, almofadas e tapetes sob encomenda",
      "Decoração de varandas e home office",
    ],
    images: [
      { src: "/photos/room-1.svg", alt: "Sala com tons lavanda e janela ampla" },
      { src: "/photos/landscape-1.svg", alt: "Paisagem suave em tons de verde" },
      { src: "/photos/room-2.svg", alt: "Ambiente aconchegante com detalhes em lilás" },
    ],
  },
  {
    id: "2",
    slug: "casa-dos-enfeites",
    name: "Casa dos Enfeites",
    presentation:
      "Cria cenários completos para festas: mesas postas, backdrops, balões e lembrancinhas. Do aniversário minimalista ao casamento ao ar livre.",
    tags: ["Ornamentação", "Arranjos"],
    topics: [
      "Festas infantis e batizados",
      "Casamentos e mini weddings",
      "Locação de peças decorativas",
    ],
    images: [
      { src: "/photos/party-1.svg", alt: "Mesa de festa com balões" },
      { src: "/photos/party-2.svg", alt: "Convite e composição delicada" },
      { src: "/photos/party-3.svg", alt: "Arco floral para cerimônia" },
    ],
  },
  {
    id: "3",
    slug: "vila-rustica",
    name: "Vila Rústica Decorações",
    presentation:
      "Estilo campestre com madeira de demolição, plantas e peças artesanais. Ideal para casas de campo, cafeterias e espaços que pedem charme vintage.",
    tags: ["Estruturas", "Arranjos"],
    topics: [
      "Móveis e prateleiras em madeira",
      "Composição de plantas e vasos",
      "Painéis e letreiros personalizados",
    ],
    images: [
      { src: "/photos/room-3.svg", alt: "Casa de campo com telhado rústico" },
      { src: "/photos/landscape-2.svg", alt: "Colinas verdes ao entardecer" },
      { src: "/photos/landscape-3.svg", alt: "Campo aberto sob céu azul" },
    ],
  },
  {
    id: "4",
    slug: "confeitaria-petala",
    name: "Confeitaria Pétala",
    presentation:
      "Doces temáticos, mesas de guloseimas e bolos cenográficos para casamentos, chá revelação e festas infantis, sempre alinhados à paleta do evento.",
    tags: ["Doces", "Ornamentação"],
    topics: [
      "Bolos cenográficos e mesas de doces",
      "Brigadeiros e docinhos personalizados",
      "Harmonização da mesa com a decoração",
    ],
    images: [
      { src: "/photos/party-2.svg", alt: "Mesa de doces com detalhes florais" },
      { src: "/photos/party-1.svg", alt: "Composição de festa com guloseimas" },
      { src: "/photos/party-3.svg", alt: "Arco decorativo para mesa de bolo" },
    ],
  },
  {
    id: "5",
    slug: "atelier-brincante",
    name: "Ateliê Brincante",
    presentation:
      "Espaços infantis com brinquedos cenográficos, cantos de leitura e trilha sonora suave. Recreação e fotografia do evento no mesmo pacote.",
    tags: ["Brinquedos", "Sons", "Fotos"],
    topics: [
      "Locação de brinquedos e cantinhos lúdicos",
      "Sonorização ambiente para festas",
      "Ensaio e cobertura fotográfica",
    ],
    images: [
      { src: "/photos/room-2.svg", alt: "Cantinho infantil em tons suaves" },
      { src: "/photos/party-1.svg", alt: "Área de recreação decorada" },
      { src: "/photos/landscape-1.svg", alt: "Ensaio ao ar livre" },
    ],
  },
];

export function getStoreBySlug(slug: string): Store | undefined {
  return stores.find((s) => s.slug === slug);
}

export function getStoreFromPathname(pathname: string): Store | undefined {
  const match = pathname.match(/^\/lojas\/([^/]+)$/);
  if (!match) return undefined;
  return getStoreBySlug(match[1]);
}

export function getHomeStackImages(): { src: string; alt: string }[] {
  return [
    { src: "/photos/landscape-1.svg", alt: "Paisagem com colinas" },
    { src: "/photos/room-1.svg", alt: "Sala aconchegante" },
    { src: "/photos/party-1.svg", alt: "Decoração de festa" },
    { src: "/photos/landscape-2.svg", alt: "Campo ao sol" },
    { src: "/photos/room-2.svg", alt: "Ambiente em lilás" },
    { src: "/photos/room-3.svg", alt: "Casa rústica" },
  ];
}
