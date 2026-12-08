export type Store = {
  id: string;
  name: string;
  slug: string;
  presentation: string;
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
];

export function getStoreBySlug(slug: string): Store | undefined {
  return stores.find((s) => s.slug === slug);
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