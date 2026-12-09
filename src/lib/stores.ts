import {
  type StoreCatalog,
  type StoreTag,
  storeTagClass,
  storeTagLabels,
  storeTagSlug,
} from "@/lib/store-catalogs";

export type { StoreCatalog, StoreTag };
export { storeTagClass, storeTagLabels, storeTagSlug };

export type Store = {
  id: string;
  name: string;
  slug: string;
  presentation: string;
  address: string;
  phone: string;
  tags: StoreTag[];
  topics: string[];
  images: { src: string; alt: string }[];
  catalog: StoreCatalog;
};

/** Lojas fictícias para demonstração do projeto. */
export const stores: Store[] = [
  {
    id: "1",
    slug: "atelie-lavanda",
    name: "Ateliê Lavanda",
    presentation:
      "Especializada em interiores residenciais com paletas suaves, tecidos naturais e iluminação acolhedora. Projetos sob medida da sala ao quarto infantil.",
    address: "Rua das Hortênsias, 120 — Jardim Europa, Campinas",
    phone: "(19) 3344-2108",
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
    catalog: {
      kind: "Tecidos",
      offeredKinds: ["Linho", "Algodão", "Voil", "Veludo"],
      colors: [
        { id: "lav-c1", name: "Lavanda", hex: "#c4a3d4" },
        { id: "lav-c2", name: "Creme", hex: "#f4eee6" },
        { id: "lav-c3", name: "Sálvia", hex: "#9cba9f" },
      ],
      prints: [
        { id: "lav-p1", name: "Jardinzinho", motif: "Floral" },
        { id: "lav-p2", name: "Listra estreita", motif: "Listrada" },
        { id: "lav-p3", name: "Toile de Lavanda", motif: "Toile" },
      ],
    },
  },
  {
    id: "2",
    slug: "casa-dos-enfeites",
    name: "Casa dos Enfeites",
    presentation:
      "Cria cenários completos para festas: mesas postas, backdrops, balões e lembrancinhas. Do aniversário minimalista ao casamento ao ar livre.",
    address: "Av. das Palmeiras, 890 — Centro, Valinhos",
    phone: "(19) 3871-5540",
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
    catalog: {
      kind: "Ornamentação",
      offeredKinds: [
        "Vasos e urnas",
        "Backdrops e painéis",
        "Arcos",
        "Peças de mesa",
        "Móveis cenográficos",
      ],
      rentals: [
        {
          id: "enf-r1",
          name: "Vaso ânfora nude",
          category: "Vasos e urnas",
          quantity: 8,
          notes: "70 cm, cerâmica fosca",
        },
        {
          id: "enf-r2",
          name: "Backdrop linho cru",
          category: "Backdrops e painéis",
          quantity: 2,
          notes: "3 × 2,4 m, com suporte",
        },
        {
          id: "enf-r3",
          name: "Arco romano branco",
          category: "Arcos",
          quantity: 1,
          notes: "Locação por evento",
        },
      ],
    },
  },
  {
    id: "3",
    slug: "vila-rustica",
    name: "Vila Rústica Decorações",
    presentation:
      "Estilo campestre com madeira de demolição, plantas e peças artesanais. Ideal para casas de campo, cafeterias e espaços que pedem charme vintage.",
    address: "Estrada da Serra, km 4 — Sousas, Campinas",
    phone: "(19) 3295-7712",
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
    catalog: {
      kind: "Estruturas",
      offeredKinds: ["Pergolado", "Backdrop estrutural", "Passarela", "Torre e coluna"],
      items: [
        {
          id: "vil-i1",
          name: "Pergolado de demolição",
          detail: "4 × 3 m, madeira de lei",
        },
        {
          id: "vil-i2",
          name: "Passarela de palete",
          detail: "módulos de 1,2 m",
        },
      ],
    },
  },
  {
    id: "4",
    slug: "confeitaria-petala",
    name: "Confeitaria Pétala",
    presentation:
      "Doces temáticos, mesas de guloseimas e bolos cenográficos para casamentos, chá revelação e festas infantis, sempre alinhados à paleta do evento.",
    address: "Rua das Camélias, 45 — Cambuí, Campinas",
    phone: "(19) 3231-9088",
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
    catalog: {
      kind: "Doces",
      offeredKinds: ["Bolo de festa", "Bolo cenográfico", "Docinhos", "Mesa de guloseimas"],
      items: [
        { id: "pet-i1", name: "Bolo andares pétala", detail: "massa branca, flores de açúcar" },
        { id: "pet-i2", name: "Caixa de brigadeiros", detail: "50 unidades, paleta do evento" },
      ],
    },
  },
  {
    id: "5",
    slug: "atelier-brincante",
    name: "Ateliê Brincante",
    presentation:
      "Espaços infantis com brinquedos cenográficos, cantos de leitura e trilha sonora suave. Recreação e fotografia do evento no mesmo pacote.",
    address: "Rua do Bosque, 310 — Nova Campinas",
    phone: "(19) 3368-4410",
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
    catalog: {
      kind: "Brinquedos",
      offeredKinds: [
        "Piscina de bolinhas",
        "Casinha",
        "Cantinho de leitura",
        "Brinquedos de madeira",
      ],
      rentals: [
        {
          id: "bri-r1",
          name: "Piscina de bolinhas linho",
          category: "Piscina de bolinhas",
          quantity: 1,
          notes: "até 6 crianças, 2–6 anos",
        },
        {
          id: "bri-r2",
          name: "Casinha de chita",
          category: "Casinha",
          quantity: 1,
          notes: "tenda 1,6 m",
        },
      ],
    },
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

export function slugifyStoreName(name: string): string {
  const base = name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "loja";
}
