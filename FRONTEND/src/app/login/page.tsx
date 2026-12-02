import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/layout";
import { LoginForm } from "@/components/login/LoginForm";
import { StarIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Entrar · Nexo",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white md:flex-row">
      {/* Arte (topo no mobile, metade esquerda no desktop) */}
      <section className="relative isolate flex h-[240px] shrink-0 flex-col overflow-hidden bg-night text-white md:h-auto md:w-1/2 lg:w-[56%]">
        {/* No desktop a arte fica no topo em proporção natural e se dissolve no fundo escuro */}
        <div className="absolute inset-0 -z-10 md:bottom-auto md:aspect-[970/438]">
          <Image
            src="/obras/eclipse-hero.jpg"
            alt=""
            fill
            fetchPriority="high"
            sizes="(min-width: 768px) 56vw, 100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-2/3 bg-[radial-gradient(ellipse_at_bottom_left,rgb(123_63_242/0.35),transparent_65%)] md:block" />

        <div className="p-6 md:p-12">
          <Logo className="!text-white [&_svg]:!text-brand-soft" />
        </div>

        <div className="mt-auto hidden p-12 md:block">
          <p className="max-w-[460px] text-[40px] font-black leading-[1.05] tracking-[-0.02em] lg:text-[52px]">
            Um universo em cada página.
          </p>
          <p className="mt-4 max-w-[420px] text-[15px] leading-6 text-white/80">
            Leia HQs incríveis, acompanhe suas séries favoritas e evolua a cada capítulo.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-xl bg-white/10 p-3 pr-5 w-fit backdrop-blur-md">
            <span className="grid size-10 place-items-center rounded-lg bg-brand text-[11px] font-black">+20</span>
            <div>
              <p className="text-[13px] font-semibold">XP a cada capítulo concluído</p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/70">
                <StarIcon className="size-3 text-brand-soft" /> Suba de nível e desbloqueie conquistas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <main className="relative z-10 -mt-5 flex flex-1 items-start justify-center rounded-t-3xl bg-white px-6 pb-10 pt-8 md:mt-0 md:items-center md:rounded-none md:px-12 md:py-16">
        <LoginForm />
      </main>
    </div>
  );
}
