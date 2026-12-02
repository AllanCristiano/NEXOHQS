import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BottomNav, Footer } from "@/components/layout";
import { getObra, slugsDeObras } from "@/components/obra/data";
import { ObraHeader, ObraHero } from "@/components/obra/Topo";
import { Avaliacao, Capitulos, Comentarios, Favorito } from "@/components/obra/Interacoes";

export function generateStaticParams() {
  return slugsDeObras().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/obra/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const obra = getObra(slug);
  return obra
    ? { title: `${obra.titulo} · Nexo`, description: obra.sinopse }
    : { title: "Obra não encontrada · Nexo" };
}

export default async function ObraPage(props: PageProps<"/obra/[slug]">) {
  const { slug } = await props.params;
  const obra = getObra(slug);
  if (!obra) notFound();

  return (
    <>
      <ObraHeader obra={obra} />
      <main className="flex-1 pb-[120px] md:pb-14">
        <ObraHero obra={obra} />
        <div className="mx-auto flex max-w-[1440px] flex-col px-6 pt-6 md:px-16">
          <Favorito inicial={obra.favorito} />
          <div className="mt-6 md:mt-[42px]">
            <Avaliacao inicial={obra.minhaNota} />
          </div>
          <div className="mt-12 md:mt-[54px]">
            <Capitulos obra={obra} />
          </div>
          <div className="mt-14 md:mt-[54px]">
            <Comentarios obra={obra} />
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/" />
    </>
  );
}
