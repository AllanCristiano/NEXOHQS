export type Tema = "claro" | "escuro" | "sistema";
export type ModoLeitura = "pagina-unica" | "pagina-dupla" | "rolagem";

export type Configuracoes = {
  nome: string;
  usuario: string;
  email: string;
  tema: Tema;
  modoLeitura: ModoLeitura;
  ocultarSpoilers: boolean;
  notifCapitulos: boolean;
  notifConquistas: boolean;
  notifEmail: boolean;
  duasEtapas: boolean;
  perfilPublico: boolean;
};

export const usuario = {
  nome: "Marina Costa",
  avatar: "/avatars/marina.jpg",
  nivel: 3,
  titulo: "Exploradora",
  xp: 1250,
  xpProximoNivel: 1500,
};

export const configuracoesIniciais: Configuracoes = {
  nome: "Marina Costa",
  usuario: "@marina.le",
  email: "marina.costa@email.com",
  tema: "claro",
  modoLeitura: "pagina-unica",
  ocultarSpoilers: true,
  notifCapitulos: true,
  notifConquistas: true,
  notifEmail: false,
  duasEtapas: false,
  perfilPublico: true,
};

export const modosLeitura: { valor: ModoLeitura; rotulo: string }[] = [
  { valor: "pagina-unica", rotulo: "Página única" },
  { valor: "pagina-dupla", rotulo: "Página dupla" },
  { valor: "rolagem", rotulo: "Rolagem contínua" },
];

/* ---------- Minha evolução ---------- */

export type IconeEvolucao = "livro" | "trofeu" | "chama" | "estrela";

export const estatisticas: { icone: IconeEvolucao; valor: string; rotulo: string }[] = [
  { icone: "livro", valor: "35", rotulo: "Capítulos lidos" },
  { icone: "trofeu", valor: "4", rotulo: "Obras concluídas" },
  { icone: "chama", valor: "7 dias", rotulo: "Sequência atual" },
];

export const formasDeGanharXp: {
  icone: IconeEvolucao;
  titulo: string;
  descricao: string;
  xp: number;
}[] = [
  { icone: "livro", titulo: "Conclua um capítulo", descricao: "Uma vez por capítulo.", xp: 20 },
  { icone: "trofeu", titulo: "Termine uma obra", descricao: "Bônus por obra concluída.", xp: 100 },
  { icone: "chama", titulo: "Leia por 10 minutos", descricao: "Bônus diário de leitura.", xp: 10 },
];

export const niveis: { nivel: number; titulo: string; xp: number }[] = [
  { nivel: 1, titulo: "Primeira página", xp: 0 },
  { nivel: 2, titulo: "Viajante", xp: 300 },
  { nivel: 3, titulo: "Exploradora", xp: 900 },
  { nivel: 4, titulo: "Guardiã", xp: 1500 },
  { nivel: 5, titulo: "Lenda", xp: 3000 },
];

export type Conquista = {
  icone: IconeEvolucao;
  titulo: string;
  descricao: string;
  /** Quando ainda não foi conquistada, mostra o progresso. */
  progresso?: { atual: number; meta: number; unidade: string };
};

export const conquistas: Conquista[] = [
  { icone: "livro", titulo: "Primeiro capítulo", descricao: "Sua jornada começou." },
  { icone: "chama", titulo: "Uma semana de HQ", descricao: "Leia por 7 dias seguidos." },
  { icone: "estrela", titulo: "Sem fronteiras", descricao: "Explore 3 gêneros." },
  { icone: "trofeu", titulo: "Até a última página", descricao: "Conclua sua primeira obra." },
  {
    icone: "trofeu",
    titulo: "Colecionadora",
    descricao: "Conclua 10 obras.",
    progresso: { atual: 4, meta: 10, unidade: "obras" },
  },
  {
    icone: "livro",
    titulo: "Maratona de histórias",
    descricao: "Leia 100 capítulos.",
    progresso: { atual: 35, meta: 100, unidade: "capítulos" },
  },
];
