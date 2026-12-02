import type { IconeEvolucao } from "../conta/data";

export type TopicoId = "conta" | "leitura" | "xp" | "privacidade";

export const topicos: {
  id: TopicoId;
  titulo: string;
  descricao: string;
  icone: IconeEvolucao | "escudo" | "usuario";
}[] = [
  { id: "conta", titulo: "Conta e acesso", descricao: "Login, senha e dados do perfil.", icone: "usuario" },
  { id: "leitura", titulo: "Leitura", descricao: "Leitor, capítulos e biblioteca.", icone: "livro" },
  { id: "xp", titulo: "Níveis e XP", descricao: "Como evoluir e ganhar conquistas.", icone: "trofeu" },
  { id: "privacidade", titulo: "Privacidade", descricao: "Segurança, spoilers e perfil público.", icone: "escudo" },
];

export type Pergunta = { id: string; topico: TopicoId; pergunta: string; resposta: string };

// TODO: mover para um CMS / BACKEND
export const perguntas: Pergunta[] = [
  {
    id: "p1",
    topico: "conta",
    pergunta: "Esqueci minha senha. Como recupero o acesso?",
    resposta:
      "Na tela de login, toque em “Esqueci minha senha” e informe o e-mail da sua conta. Você receberá um link para criar uma nova senha. O link vale por 1 hora.",
  },
  {
    id: "p2",
    topico: "conta",
    pergunta: "Como altero meu nome de usuário ou e-mail?",
    resposta:
      "Vá em Configurações › Perfil, edite os campos e toque em “Salvar alterações”. O nome de usuário precisa ser único na Nexo.",
  },
  {
    id: "p3",
    topico: "conta",
    pergunta: "Como excluo minha conta?",
    resposta:
      "Em Configurações › Segurança e privacidade, toque em “Excluir minha conta”. A exclusão remove seu progresso, nível e conquistas e não pode ser desfeita.",
  },
  {
    id: "p4",
    topico: "leitura",
    pergunta: "Como mudo para rolagem contínua?",
    resposta:
      "Dentro do leitor, toque em Ajustes e escolha “Rolagem contínua”. Você também pode alternar tocando em “Página única” no rodapé do leitor. A escolha fica salva no aparelho.",
  },
  {
    id: "p5",
    topico: "leitura",
    pergunta: "Meu progresso de leitura não apareceu em outro aparelho.",
    resposta:
      "O progresso é sincronizado quando você está conectado à internet e logado na mesma conta. Abra o capítulo novamente com conexão para atualizar.",
  },
  {
    id: "p6",
    topico: "leitura",
    pergunta: "Como sou avisado de novos capítulos?",
    resposta:
      "Favorite a obra na página dela (“Favoritado · acompanhando”) ou ative o sino em Novidades › Em breve. Você escolhe os tipos de aviso em Configurações › Notificações.",
  },
  {
    id: "p7",
    topico: "xp",
    pergunta: "Como ganho XP?",
    resposta:
      "Você ganha +20 XP por capítulo concluído, +100 XP por obra terminada e +10 XP por dia ao ler pelo menos 10 minutos. Reler o mesmo capítulo não gera XP extra.",
  },
  {
    id: "p8",
    topico: "xp",
    pergunta: "Perdi minha sequência de dias. Dá para recuperar?",
    resposta:
      "A sequência conta dias seguidos com pelo menos 10 minutos de leitura. Se um dia passar em branco, ela recomeça — mas o XP e as conquistas já ganhos continuam com você.",
  },
  {
    id: "p9",
    topico: "privacidade",
    pergunta: "Quem pode ver meu nível e minhas conquistas?",
    resposta:
      "Só quem você permitir. Em Configurações › Segurança e privacidade, desative “Perfil público” para esconder seu nível e conquistas de outros leitores.",
  },
  {
    id: "p10",
    topico: "privacidade",
    pergunta: "Como evito spoilers nos comentários?",
    resposta:
      "Ative “Ocultar spoilers” em Configurações › Preferências de leitura. Comentários marcados como spoiler ficam escondidos até você tocar em “Mostrar”.",
  },
];

export const assuntos = [
  "Problema com a conta",
  "Erro no leitor",
  "Capítulo ou obra com problema",
  "Níveis, XP e conquistas",
  "Sugestão",
  "Outro assunto",
];
