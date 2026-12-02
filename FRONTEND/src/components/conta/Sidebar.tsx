import Link from "next/link";
import {
  BookOpenIcon,
  LogOutIcon,
  ShieldIcon,
  SlidersIcon,
  TrophyIcon,
} from "../icons";
import { Avatar } from "./Avatar";
import { usuario } from "./data";

const itens = [
  { href: "/configuracoes", label: "Configurações", Icon: SlidersIcon },
  { href: "/evolucao", label: "Minha evolução", Icon: TrophyIcon },
  { href: "/biblioteca", label: "Minha biblioteca", Icon: BookOpenIcon },
  { href: "/ajuda", label: "Ajuda e suporte", Icon: ShieldIcon },
];

/** Menu lateral da área da conta (desktop). */
export function ContaSidebar({ ativo }: { ativo: string }) {
  return (
    <aside className="hidden w-[232px] shrink-0 md:block">
      <div className="sticky top-[104px]">
        <div className="rounded-2xl border border-line bg-white p-5">
          <Avatar tamanho={48} />
          <p className="mt-3 text-[15px] font-semibold text-ink">{usuario.nome}</p>
          <p className="mt-0.5 text-xs font-medium text-brand">
            Nv. {usuario.nivel} · {usuario.titulo}
          </p>
        </div>

        <nav className="mt-2 flex flex-col gap-1" aria-label="Minha conta">
          {itens.map(({ href, label, Icon }) => {
            const on = href === ativo;
            return (
              <Link
                key={href}
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex h-11 items-center gap-3 rounded-xl px-4 text-[13px] transition-colors ${
                  on
                    ? "bg-brand/10 font-semibold text-brand"
                    : "text-ink-soft hover:bg-white hover:text-ink"
                }`}
              >
                <Icon className="size-[18px]" />
                {label}
              </Link>
            );
          })}
          <div className="my-2 border-t border-line" />
          {/* TODO: encerrar a sessão no BACKEND antes de redirecionar */}
          <Link
            href="/login"
            className="flex h-11 items-center gap-3 rounded-xl px-4 text-[13px] text-ink-soft transition-colors hover:bg-white hover:text-ink"
          >
            <LogOutIcon className="size-[18px]" />
            Sair da conta
          </Link>
        </nav>
      </div>
    </aside>
  );
}

/** Abas da área da conta (mobile). */
export function ContaTabs({ ativo }: { ativo: string }) {
  const abas = itens.slice(0, 2);
  return (
    <nav className="mt-4 grid grid-cols-2 gap-2 md:hidden" aria-label="Minha conta">
      {abas.map(({ href, label }) => {
        const on = href === ativo;
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? "page" : undefined}
            className={`flex h-11 items-center justify-center rounded-xl text-[13px] font-semibold ${
              on ? "bg-ink text-white" : "bg-white text-brand"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Menu "Mais" da área da conta (mobile): dá acesso ao que no desktop
 * fica no menu lateral — Biblioteca, Ajuda e Sair da conta.
 */
export function ContaMaisMobile({ ativo }: { ativo: string }) {
  const extras = [itens[2], itens[3]]; // Minha biblioteca, Ajuda e suporte
  return (
    <nav aria-label="Mais opções da conta" className="mt-8 md:hidden">
      <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-ink-soft">Mais</p>
      <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {extras.map(({ href, label, Icon }) => {
          const on = href === ativo;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex h-14 items-center gap-3 px-4 text-[13px] ${
                  on ? "font-semibold text-brand" : "text-ink"
                }`}
              >
                <Icon className={`size-[18px] ${on ? "text-brand" : "text-ink-soft"}`} />
                <span className="flex-1">{label}</span>
                <span aria-hidden className="text-ink-soft">›</span>
              </Link>
            </li>
          );
        })}
        <li>
          {/* TODO: encerrar a sessão no BACKEND antes de redirecionar */}
          <Link href="/login" className="flex h-14 items-center gap-3 px-4 text-[13px] font-medium text-[#c0263d]">
            <LogOutIcon className="size-[18px]" />
            Sair da conta
          </Link>
        </li>
      </ul>
      <p className="mt-4 flex gap-4 px-1 text-[11px] text-ink-soft">
        <Link href="/sobre" className="hover:text-ink">Sobre a Nexo</Link>
        <Link href="/termos" className="hover:text-ink">Termos de uso</Link>
      </p>
    </nav>
  );
}
