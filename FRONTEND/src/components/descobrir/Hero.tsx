import Image from "next/image";
import Link from "next/link";
import { BookOpenIcon, BookmarkIcon, StarIcon } from "../icons";
import { destaque } from "./data";

export function Hero() {
  const d = destaque;
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      {/* Arte: no desktop ocupa a direita; no mobile, o fundo inteiro */}
      <div className="absolute inset-0 -z-10 md:left-auto md:w-[68%]">
        <Image
          src={d.imagem}
          alt=""
          fill
          fetchPriority="high"
          sizes="(min-width: 768px) 68vw, 100vw"
          className="hidden object-cover md:block"
        />
        <Image
          src={d.imagemMobile}
          alt=""
          fill
          sizes="100vw"
          fetchPriority="high"
          className="object-cover object-[30%_center] md:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night/40 to-night md:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-night to-transparent md:block" />
      </div>

      <div className="mx-auto flex min-h-[488px] max-w-[1440px] flex-col justify-end px-6 pb-[74px] pt-48 md:min-h-[438px] md:justify-center md:px-16 md:py-14">
        <span className="w-fit rounded-md bg-brand px-[25px] py-1.5 text-[11px] font-bold uppercase tracking-[0.02em] md:rounded md:text-[10px]">
          {d.selo}
        </span>

        <h1 className="mt-3 text-[46px] font-black uppercase leading-none tracking-[-0.02em] md:mt-[22px] md:text-[72px]">
          {d.titulo}
        </h1>
        <p className="mt-3 text-xl md:mt-5 md:text-[25px]">{d.subtitulo}</p>

        <p className="mt-3 flex items-center gap-2 text-[13px] text-white/70 md:mt-[18px]">
          <span className="flex items-center gap-1 text-sm font-semibold text-white">
            <StarIcon className="size-3.5 text-white/80" /> {d.nota}
          </span>
          <span className="ml-1">{d.genero}</span>
          <span aria-hidden>•</span>
          <span>{d.capitulos} capítulos</span>
        </p>

        <p className="mt-6 hidden max-w-[420px] text-[15px] leading-6 text-white/85 md:block">
          {d.sinopse.join(" ")}
        </p>

        <div className="mt-4 flex gap-2.5 md:mt-5">
          <Link
            href={`/obra/${d.slug}`}
            className="flex h-[46px] flex-1 items-center justify-center gap-2.5 rounded-lg bg-brand px-7 text-[15px] font-semibold transition-colors hover:bg-brand-dark md:flex-none"
          >
            <BookOpenIcon className="size-5" />
            Começar a ler
          </Link>
          <button
            aria-label="Salvar na biblioteca"
            className="grid size-[46px] place-items-center rounded-lg bg-white/15 backdrop-blur transition-colors hover:bg-white/25"
          >
            <BookmarkIcon className="size-5" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-7 right-[110px] hidden items-center gap-1.5 md:flex" aria-hidden>
        <span className="h-1 w-[30px] rounded-full bg-brand-soft" />
        <span className="size-1 rounded-full bg-white/40" />
        <span className="size-1 rounded-full bg-white/40" />
      </div>
    </section>
  );
}
