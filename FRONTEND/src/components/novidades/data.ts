import { proximaObsessao, type Obra } from "../descobrir/data";

const obra = (slug: string): Obra => proximaObsessao.find((o) => o.slug === slug)!;

export type TipoNovidade = "capitulo" | "lancamento" | "anuncio";

export type Novidade = {
  id: string;
  tipo: TipoNovidade;
  grupo: "Hoje" | "Ontem" | "Esta semana";
  quando: string;
  obra?: Obra;
  titulo: string;
  descricao: string;
  /** Leitor acompanha esta obra */
  acompanhando?: boolean;
  lida: boolean;
  cta: { rotulo: string; href: string };
};

export type EmBreve = {
  id: string;
  obra: Obra;
  capitulo: string;
  dia: string;
  data: string;
  lembrete: boolean;
};

// TODO: substituir pelo feed do BACKEND
export const destaqueNovidades = {
  obra: obra("a-ultima-lamina"),
  selo: "Estreia da semana",
  subtitulo: "Uma espada, uma promessa e um império em chamas.",
  descricao:
    "A nova série de Ren Sato chega com 3 capítulos de uma vez. Ação, honra e uma das artes mais impressionantes da Nexo.",
  capitulos: 3,
};

export const novidades: Novidade[] = [
  {
    id: "n1",
    tipo: "capitulo",
    grupo: "Hoje",
    quando: "há 2 horas",
    obra: obra("eclipse"),
    titulo: "Capítulo 06 · O outro lado da sombra",
    descricao: "Maya finalmente cruza os muros. Nada será como antes.",
    acompanhando: true,
    lida: false,
    cta: { rotulo: "Ler capítulo", href: "/leitura/eclipse/6" },
  },
  {
    id: "n2",
    tipo: "lancamento",
    grupo: "Hoje",
    quando: "há 5 horas",
    obra: obra("a-ultima-lamina"),
    titulo: "Nova série · 3 capítulos disponíveis",
    descricao: "Estreia com 3 capítulos. Ação e fantasia de Ren Sato.",
    lida: false,
    cta: { rotulo: "Conhecer história", href: "/obra/a-ultima-lamina" },
  },
  {
    id: "n3",
    tipo: "capitulo",
    grupo: "Ontem",
    quando: "ontem, 18:00",
    obra: obra("alem-de-orion"),
    titulo: "Capítulo 03 · A estação abandonada",
    descricao: "O sinal vem de dentro da estação. E alguém responde.",
    acompanhando: true,
    lida: false,
    cta: { rotulo: "Ler capítulo", href: "/leitura/alem-de-orion/3" },
  },
  {
    id: "n4",
    tipo: "anuncio",
    grupo: "Ontem",
    quando: "ontem, 10:00",
    titulo: "Modo rolagem contínua chegou",
    descricao: "Agora você pode ler capítulos inteiros rolando a tela. Ative em Ajustes, dentro do leitor.",
    lida: true,
    cta: { rotulo: "Experimentar", href: "/leitura/eclipse/5" },
  },
  {
    id: "n5",
    tipo: "capitulo",
    grupo: "Esta semana",
    quando: "seg., 30 nov.",
    obra: obra("jardim-das-bruxas"),
    titulo: "Capítulo extra · Chá à meia-noite",
    descricao: "Uma história especial depois do final. Para quem sentiu saudade.",
    acompanhando: true,
    lida: true,
    cta: { rotulo: "Ler capítulo", href: "/obra/jardim-das-bruxas" },
  },
  {
    id: "n6",
    tipo: "anuncio",
    grupo: "Esta semana",
    quando: "seg., 30 nov.",
    titulo: "Desafio de dezembro: 7 dias de leitura",
    descricao: "Leia 7 dias seguidos e ganhe a conquista “Uma semana de HQ” e +150 XP.",
    lida: true,
    cta: { rotulo: "Ver minha evolução", href: "/evolucao" },
  },
];

export const emBreve: EmBreve[] = [
  {
    id: "b1",
    obra: obra("eclipse"),
    capitulo: "Capítulo 07",
    dia: "Sex",
    data: "4 dez.",
    lembrete: true,
  },
  {
    id: "b2",
    obra: obra("alem-de-orion"),
    capitulo: "Capítulo 04",
    dia: "Sáb",
    data: "5 dez.",
    lembrete: true,
  },
  {
    id: "b3",
    obra: obra("a-ultima-lamina"),
    capitulo: "Capítulo 04",
    dia: "Ter",
    data: "8 dez.",
    lembrete: false,
  },
  {
    id: "b4",
    obra: obra("jardim-das-bruxas"),
    capitulo: "Temporada 2",
    dia: "Jan",
    data: "2027",
    lembrete: false,
  },
];

export const filtrosNovidades = [
  { valor: "tudo", rotulo: "Tudo" },
  { valor: "acompanhando", rotulo: "Que acompanho" },
  { valor: "capitulo", rotulo: "Novos capítulos" },
  { valor: "lancamento", rotulo: "Lançamentos" },
  { valor: "anuncio", rotulo: "Da Nexo" },
] as const;

export type FiltroNovidade = (typeof filtrosNovidades)[number]["valor"];
