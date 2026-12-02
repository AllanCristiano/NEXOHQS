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
