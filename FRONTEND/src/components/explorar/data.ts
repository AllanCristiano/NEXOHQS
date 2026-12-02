export type StatusObra = "andamento" | "completa";

export type ItemCatalogo = {
  slug: string;
  titulo: string;
  autor: string;
  generos: string[];
  nota: number;
  leitores: number;
  capitulos: number;
  status: StatusObra;
  /** ISO da estreia — usado em "Lançamentos" */
  estreia: string;
  /** Arte da capa; sem ela, usa uma capa tipográfica com o degradê `cor` */
  capa?: string;
  cor?: [string, string];
  selo?: { texto: string; destaque: boolean };
};

export const generos = [
  "Ação",
  "Aventura",
  "Fantasia",
  "Ficção científica",
  "Mistério",
  "Romance",
  "Slice of life",
  "Terror",
] as const;

// TODO: substituir pelo catálogo do BACKEND (com paginação)
export const catalogo: ItemCatalogo[] = [
  {
    slug: "eclipse",
    titulo: "Eclipse",
    autor: "Lia Monteiro",
    generos: ["Ficção científica", "Ação"],
    nota: 4.9,
    leitores: 128_000,
    capitulos: 12,
    status: "andamento",
    estreia: "2025-02-08",
    capa: "/obras/eclipse.jpg",
    selo: { texto: "Em alta", destaque: true },
  },
  {
    slug: "a-ultima-lamina",
    titulo: "A última lâmina",
    autor: "Ren Sato",
    generos: ["Ação", "Fantasia"],
    nota: 4.8,
    leitores: 41_000,
    capitulos: 3,
    status: "andamento",
    estreia: "2026-12-02",
    capa: "/obras/ultima-lamina.jpg",
    selo: { texto: "Novo", destaque: false },
  },
  {
    slug: "alem-de-orion",
    titulo: "Além de Órion",
    autor: "Caio Torres",
    generos: ["Aventura", "Ficção científica"],
    nota: 4.9,
    leitores: 87_000,
    capitulos: 9,
    status: "andamento",
    estreia: "2026-10-14",
    capa: "/obras/alem-de-orion.jpg",
    selo: { texto: "Novo", destaque: false },
  },
  {
    slug: "jardim-das-bruxas",
    titulo: "Jardim das bruxas",
    autor: "Clara Luz",
    generos: ["Fantasia", "Romance"],
    nota: 4.7,
    leitores: 96_000,
    capitulos: 8,
    status: "completa",
    estreia: "2025-06-01",
    capa: "/obras/jardim-das-bruxas.jpg",
    selo: { texto: "Exclusivo", destaque: true },
  },
  {
    slug: "neon-silencioso",
    titulo: "Neon silencioso",
    autor: "Iara Nunes",
    generos: ["Ficção científica", "Mistério"],
    nota: 4.6,
    leitores: 33_000,
    capitulos: 14,
    status: "andamento",
    estreia: "2026-03-20",
    cor: ["#2b1055", "#0ea5e9"],
  },
  {
    slug: "coracao-de-papel",
    titulo: "Coração de papel",
    autor: "Bia Fontes",
    generos: ["Romance", "Slice of life"],
    nota: 4.5,
    leitores: 58_000,
    capitulos: 20,
    status: "completa",
    estreia: "2024-11-05",
    cor: ["#be185d", "#f9a8d4"],
  },
  {
    slug: "a-casa-da-colina",
    titulo: "A casa da colina",
    autor: "Otávio Reis",
    generos: ["Terror", "Mistério"],
    nota: 4.4,
    leitores: 27_000,
    capitulos: 7,
    status: "andamento",
    estreia: "2026-09-30",
    cor: ["#111827", "#7f1d1d"],
  },
  {
    slug: "mare-vermelha",
    titulo: "Maré vermelha",
    autor: "Duda Ramos",
    generos: ["Ação", "Aventura"],
    nota: 4.6,
    leitores: 49_000,
    capitulos: 16,
    status: "andamento",
    estreia: "2025-08-12",
    cor: ["#7c2d12", "#f97316"],
  },
  {
    slug: "pequenos-domingos",
    titulo: "Pequenos domingos",
    autor: "Lívia Prado",
    generos: ["Slice of life"],
    nota: 4.8,
    leitores: 22_000,
    capitulos: 11,
    status: "completa",
    estreia: "2025-04-27",
    cor: ["#065f46", "#a7f3d0"],
  },
  {
    slug: "o-ultimo-dragao-de-vidro",
    titulo: "O último dragão de vidro",
    autor: "Hugo Matos",
    generos: ["Fantasia", "Aventura"],
    nota: 4.7,
    leitores: 64_000,
    capitulos: 18,
    status: "andamento",
    estreia: "2026-11-18",
    cor: ["#1e3a8a", "#a78bfa"],
    selo: { texto: "Novo", destaque: false },
  },
  {
    slug: "codigo-fantasma",
    titulo: "Código fantasma",
    autor: "Téo Lins",
    generos: ["Ficção científica", "Ação"],
    nota: 4.3,
    leitores: 18_000,
    capitulos: 6,
    status: "andamento",
    estreia: "2026-07-02",
    cor: ["#0f172a", "#22c55e"],
  },
  {
    slug: "sussurros-no-porao",
    titulo: "Sussurros no porão",
    autor: "Nina Castro",
    generos: ["Terror"],
    nota: 4.5,
    leitores: 31_000,
    capitulos: 10,
    status: "completa",
    estreia: "2025-10-31",
    cor: ["#1f1b2e", "#6b21a8"],
  },
];

export const ordensCatalogo = [
  { valor: "populares", rotulo: "Mais populares" },
  { valor: "nota", rotulo: "Mais bem avaliadas" },
  { valor: "recentes", rotulo: "Lançamentos" },
  { valor: "titulo", rotulo: "Título (A–Z)" },
] as const;

export type OrdemCatalogo = (typeof ordensCatalogo)[number]["valor"];
