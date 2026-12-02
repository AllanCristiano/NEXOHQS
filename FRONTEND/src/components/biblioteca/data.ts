import { proximaObsessao, type Obra } from "../descobrir/data";

export type StatusLeitura = "lendo" | "concluida" | "quero-ler";

export type ItemBiblioteca = {
  obra: Obra;
  status: StatusLeitura;
  favorito: boolean;
  /** Capítulo atual (lendo) ou último lido (concluída) */
  capitulo?: { numero: number; titulo: string; pagina: number; paginas: number };
  capitulosLidos: number;
  totalCapitulos: number;
  /** ISO — usado para ordenar por "lidas recentemente" */
  ultimaLeitura?: string;
  quando?: string;
};

const obra = (slug: string) => proximaObsessao.find((o) => o.slug === slug)!;

// TODO: substituir pela biblioteca do usuário vinda do BACKEND
export const biblioteca: ItemBiblioteca[] = [
  {
    obra: obra("eclipse"),
    status: "lendo",
    favorito: true,
    capitulo: { numero: 5, titulo: "A cidade que não dorme", pagina: 18, paginas: 30 },
    capitulosLidos: 4,
    totalCapitulos: 12,
    ultimaLeitura: "2026-12-02T09:30:00",
    quando: "hoje",
  },
  {
    obra: obra("alem-de-orion"),
    status: "lendo",
    favorito: false,
    capitulo: { numero: 2, titulo: "Sinais de outro mundo", pagina: 8, paginas: 32 },
    capitulosLidos: 1,
    totalCapitulos: 9,
    ultimaLeitura: "2026-11-30T21:10:00",
    quando: "há 2 dias",
  },
  {
    obra: obra("jardim-das-bruxas"),
    status: "concluida",
    favorito: true,
    capitulosLidos: 8,
    totalCapitulos: 8,
    ultimaLeitura: "2026-11-21T18:00:00",
    quando: "há 11 dias",
  },
  {
    obra: obra("a-ultima-lamina"),
    status: "quero-ler",
    favorito: false,
    capitulosLidos: 0,
    totalCapitulos: 10,
  },
];

export const filtros = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "lendo", rotulo: "Lendo" },
  { valor: "favoritas", rotulo: "Favoritas" },
  { valor: "concluida", rotulo: "Concluídas" },
  { valor: "quero-ler", rotulo: "Quero ler" },
] as const;

export type Filtro = (typeof filtros)[number]["valor"];

export const ordens = [
  { valor: "recentes", rotulo: "Lidas recentemente" },
  { valor: "progresso", rotulo: "Mais avançadas" },
  { valor: "titulo", rotulo: "Título (A–Z)" },
] as const;

export type Ordem = (typeof ordens)[number]["valor"];
