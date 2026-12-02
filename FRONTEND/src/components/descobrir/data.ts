export type Obra = {
  slug: string;
  titulo: string;
  autor: string;
  generos: string;
  nota: string;
  capa: string;
  selo?: { texto: string; destaque: boolean };
};

export type Leitura = {
  obra: string;
  href: string;
  capa: string;
  capitulo: string;
  paginaAtual: number;
  totalPaginas: number;
};

export const destaque = {
  slug: "eclipse",
  selo: "Destaque da semana",
  titulo: "Eclipse",
  subtitulo: "O último amanhã",
  nota: "4,9",
  genero: "Ficção científica",
  capitulos: 12,
  sinopse: [
    "Quando o sol desaparece, uma nova heroína surge.",
    "Mergulhe em uma cidade onde nada é o que parece.",
  ],
  imagem: "/obras/eclipse-hero.jpg",
  imagemMobile: "/obras/eclipse.jpg",
};

/** `genero`: filtro aplicado no Explorar (/explorar?genero=…). Sem ele, a categoria é a própria Descobrir. */
export const categorias: { nome: string; curto: string; genero?: string }[] = [
  { nome: "Para você", curto: "Para você" },
  { nome: "Ação e aventura", curto: "Ação", genero: "Ação" },
  { nome: "Fantasia", curto: "Fantasia", genero: "Fantasia" },
  { nome: "Ficção científica", curto: "Sci-fi", genero: "Ficção científica" },
  { nome: "Terror", curto: "Terror", genero: "Terror" },
  { nome: "Romance", curto: "Romance", genero: "Romance" },
  { nome: "Slice of life", curto: "Slice of life", genero: "Slice of life" },
];

export const continueLendo: Leitura[] = [
  {
    obra: "Eclipse",
    href: "/leitura/eclipse/5",
    capa: "/obras/eclipse.jpg",
    capitulo: "Cap. 05 · A cidade que não dorme",
    paginaAtual: 18,
    totalPaginas: 30,
  },
  {
    obra: "Além de Órion",
    href: "/leitura/alem-de-orion/2",
    capa: "/obras/alem-de-orion.jpg",
    capitulo: "Cap. 02 · Sinais de outro mundo",
    paginaAtual: 8,
    totalPaginas: 32,
  },
];

export const proximaObsessao: Obra[] = [
  {
    slug: "eclipse",
    titulo: "Eclipse",
    autor: "Lia Monteiro",
    generos: "Ficção científica",
    nota: "4,9",
    capa: "/obras/eclipse.jpg",
    selo: { texto: "Em alta", destaque: true },
  },
  {
    slug: "a-ultima-lamina",
    titulo: "A última lâmina",
    autor: "Ren Sato",
    generos: "Ação · Fantasia",
    nota: "4,8",
    capa: "/obras/ultima-lamina.jpg",
    selo: { texto: "Novo", destaque: false },
  },
  {
    slug: "alem-de-orion",
    titulo: "Além de Órion",
    autor: "Caio Torres",
    generos: "Aventura · Sci-fi",
    nota: "4,9",
    capa: "/obras/alem-de-orion.jpg",
    selo: { texto: "Novo", destaque: false },
  },
  {
    slug: "jardim-das-bruxas",
    titulo: "Jardim das bruxas",
    autor: "Clara Luz",
    generos: "Fantasia · Magia",
    nota: "4,7",
    capa: "/obras/jardim-das-bruxas.jpg",
    selo: { texto: "Exclusivo", destaque: true },
  },
];
