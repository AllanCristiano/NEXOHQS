import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leitor } from "@/components/leitura/Leitor";
import { getObra, slugsDeObras } from "@/components/obra/data";

export function generateStaticParams() {
  return slugsDeObras().flatMap((slug) =>
    getObra(slug)!.capitulos.map((c) => ({ slug, capitulo: String(c.numero) })),
  );
}

async function carregar(props: PageProps<"/leitura/[slug]/[capitulo]">) {
  const { slug, capitulo } = await props.params;
  const obra = getObra(slug);
  const cap = obra?.capitulos.find((c) => String(c.numero) === capitulo);
  return obra && cap ? { obra, cap } : null;
}

export async function generateMetadata(
  props: PageProps<"/leitura/[slug]/[capitulo]">,
): Promise<Metadata> {
  const dados = await carregar(props);
  return dados
    ? { title: `${dados.obra.titulo} · Cap. ${dados.cap.numero} · Nexo` }
    : { title: "Capítulo não encontrado · Nexo" };
}

export default async function LeituraPage(props: PageProps<"/leitura/[slug]/[capitulo]">) {
  const dados = await carregar(props);
  if (!dados) notFound();
  const { obra, cap } = dados;

  // Retoma de onde parou, se o capítulo estiver em leitura
  const paginaInicial = typeof cap.status === "object" ? cap.status.lendo : 1;

  return (
    <Leitor
      key={cap.numero}
      slug={obra.slug}
      titulo={obra.titulo}
      autor={obra.autor}
      capitulo={cap}
      capitulos={obra.capitulos}
      paginaInicial={paginaInicial}
    />
  );
}
