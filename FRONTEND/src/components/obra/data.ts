export type Capitulo = {
  numero: number;
  titulo: string;
  data: string;
  paginas: number;
  /** "lido" | "lendo" (com página atual) | undefined = não lido */
  status?: "lido" | { lendo: number };
};

export type Comentario = {
  id: string;
  autor: string;
  quando: string;
  texto: string;
  curtidas: number;
  spoiler?: boolean;
};

export type ObraDetalhe = {
  slug: string;
  titulo: string;
  subtitulo: string;
  autor: string;
  genero: string;
  etiquetas: string[];
  nota: string;
  avaliacoes: string;
  sinopse: string;
  imagem: string;
  imagemMobile: string;
  agenda: string;
  capitulos: Capitulo[];
  totalComentarios: number;
  comentarios: Comentario[];
  /** Estado do leitor logado */
  favorito: boolean;
  minhaNota: number;
};

const titulosEclipse = [
  "O dia em que o sol parou",
  "Sinais no céu",
  "Além dos muros",
  "Ecos do passado",
  "A cidade que não dorme",
  "O outro lado da sombra",
  "Fragmentos de luz",
  "A torre silenciosa",
  "Quem observa o eclipse",
  "Correntes partidas",
  "O preço do amanhecer",
  "O último amanhã",
];

const datasEclipse = [
  "8 fev. 2025", "11 fev. 2025", "14 fev. 2025", "17 fev. 2025",
  "20 fev. 2025", "23 fev. 2025", "28 fev. 2025", "7 mar. 2025",
  "14 mar. 2025", "21 mar. 2025", "28 mar. 2025", "4 abr. 2025",
];

const obras: Record<string, ObraDetalhe> = {
  eclipse: {
    slug: "eclipse",
    titulo: "Eclipse",
    subtitulo: "O último amanhã",
    autor: "Lia Monteiro",
    genero: "Ficção científica",
    etiquetas: ["Em andamento", "14+", "Sci-fi"],
    nota: "4,9",
    avaliacoes: "1,2 mil avaliações",
    sinopse:
      "Quando o sol desaparece, uma nova heroína surge. Em uma cidade que nunca dorme, Maya precisa descobrir quem está por trás da escuridão.",
    imagem: "/obras/eclipse-detalhe.jpg",
    imagemMobile: "/obras/eclipse.jpg",
    agenda: "Novos capítulos às sextas-feiras.",
    capitulos: titulosEclipse.map((titulo, i) => ({
      numero: i + 1,
      titulo,
      data: datasEclipse[i],
      paginas: 30,
      status: i < 4 ? "lido" : i === 4 ? { lendo: 18 } : undefined,
    })),
    totalComentarios: 128,
    comentarios: [
      {
        id: "c1",
        autor: "Marina Costa",
        quando: "há 2 horas",
        texto: "A arte dessa cidade é incrível! Cada cenário parece contar uma história própria.",
        curtidas: 24,
      },
      {
        id: "c2",
        autor: "Pedro Alves",
        quando: "há 5 horas",
        texto: "Comecei pelo visual e fiquei pelo mistério. Ansioso pelo próximo capítulo!",
        curtidas: 18,
      },
      {
        id: "c3",
        autor: "Júlia Rocha",
        quando: "há 1 dia",
        texto: "O capítulo 4 me deixou sem ar. Quem mais acha que a Maya já sabia de tudo?",
        curtidas: 11,
        spoiler: true,
      },
      {
        id: "c4",
        autor: "Rafael Lima",
        quando: "há 2 dias",
        texto: "As cores roxas combinam demais com o clima da história.",
        curtidas: 7,
      },
    ],
    favorito: true,
    minhaNota: 4,
  },
};

export function getObra(slug: string): ObraDetalhe | undefined {
  return obras[slug];
}

export function slugsDeObras(): string[] {
  return Object.keys(obras);
}

/** URL da imagem de uma página. Por enquanto todas usam a arte de exemplo. */
export function urlDaPagina(slug: string, capitulo: number, pagina: number): string {
  // TODO: trocar pela URL real vinda do BACKEND, ex.: `/paginas/${slug}/${capitulo}/${pagina}.jpg`
  void capitulo;
  void pagina;
  return `/paginas/${slug}/exemplo.jpg`;
}
