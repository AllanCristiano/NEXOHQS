import type { ReactNode } from "react";
import Link from "next/link";
import {
  BellIcon,
  BookOpenIcon,
  ChevronLeftIcon,
  HomeIcon,
  SearchIcon,
  SparkIcon,
  UserIcon,
} from "./icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Nexo — início"
      className={`inline-flex shrink-0 items-center text-[26px] font-black leading-none tracking-[-0.04em] text-ink ${className}`}
    >
      nexo
      <SparkIcon className="ml-0.5 size-[0.7em] text-brand" />
    </Link>
  );
}

function IconButton({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface ${className}`}
    >
      {children}
    </button>
  );
}

const links = [
  { href: "/", label: "Descobrir" },
  { href: "/biblioteca", label: "Minha biblioteca" },
  { href: "/novidades", label: "Novidades" },
];

type Voltar = { href: string; label: string };

/**
 * `voltar`: no mobile, troca o header padrão por uma barra
 * "‹ título ........ logo" (usada em telas internas como Configurações).
 */
export function Header({ ativo = "/", voltar }: { ativo?: string; voltar?: Voltar }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      {voltar && (
        <div className="flex h-16 items-center px-6 md:hidden">
          <Link
            href={voltar.href}
            className="-ml-2 flex items-center gap-2 rounded-full py-2 pl-2 pr-3 text-[15px] font-medium text-ink"
          >
            <ChevronLeftIcon className="size-5" />
            {voltar.label}
          </Link>
          <Logo className="ml-auto !text-[22px] [&_svg]:text-ink" />
        </div>
      )}
      <div
        className={`mx-auto h-16 max-w-[1440px] items-center gap-10 px-6 md:h-[72px] md:px-16 ${
          voltar ? "hidden md:flex" : "flex"
        }`}
      >
        <Logo />

        {/* Navegação: cada link ocupa a altura toda para o indicador encostar na borda */}
        <nav className="hidden h-full items-stretch gap-8 lg:flex">
          {links.map((l) => {
            const on = l.href === ativo;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex items-center text-[15px] transition-colors ${
                  on ? "font-semibold text-ink" : "font-medium text-ink-soft hover:text-ink"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand transition-opacity ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="-mr-2 ml-auto flex items-center gap-1 md:mr-0 md:gap-2">
          <form
            role="search"
            className="mr-2 hidden h-10 w-[260px] items-center gap-2.5 rounded-full border border-transparent bg-surface px-4 transition-colors focus-within:border-brand/40 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/10 md:flex xl:w-[320px]"
          >
            <SearchIcon className="size-[18px] shrink-0 text-ink-soft" />
            <input
              type="search"
              placeholder="Busque sua próxima história"
              aria-label="Buscar histórias"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft"
            />
          </form>

          <IconButton label="Buscar" className="md:hidden">
            <SearchIcon className="size-[22px]" />
          </IconButton>
          <Link
            href="/novidades"
            aria-label="Novidades"
            aria-current={ativo === "/novidades" ? "page" : undefined}
            className={`relative grid size-10 place-items-center rounded-full transition-colors hover:bg-surface ${
              ativo === "/novidades" ? "bg-brand/10 text-brand" : "text-ink"
            }`}
          >
            <BellIcon className="size-[22px]" />
            {/* TODO: mostrar só quando houver novidades não lidas (BACKEND) */}
            <span className="absolute right-2.5 top-2 size-2 rounded-full bg-brand ring-2 ring-white" />
          </Link>

          <Link
            href="/configuracoes"
            aria-label="Perfil"
            className="ml-1 hidden size-10 place-items-center rounded-full bg-brand/10 text-brand ring-brand/30 transition hover:ring-2 md:grid"
          >
            <UserIcon className="size-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="hidden border-t border-line bg-white md:block">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center gap-5 px-16">
        <Logo className="!text-[22px] [&_svg]:text-ink" />
        <p className="text-[13px] text-ink-soft">Um universo em cada página.</p>
        <nav className="ml-auto flex gap-7 text-[13px] text-ink-soft">
          <Link href="/sobre" className="hover:text-ink">Sobre a Nexo</Link>
          <Link href="/ajuda" className="hover:text-ink">Ajuda</Link>
          <Link href="/termos" className="hover:text-ink">Termos de uso</Link>
        </nav>
      </div>
    </footer>
  );
}

const tabs = [
  { href: "/", label: "Início", Icon: HomeIcon },
  { href: "/explorar", label: "Explorar", Icon: SearchIcon },
  { href: "/biblioteca", label: "Biblioteca", Icon: BookOpenIcon },
  { href: "/configuracoes", label: "Perfil", Icon: UserIcon },
];

export function BottomNav({ ativo = "/" }: { ativo?: string }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid h-[82px] grid-cols-4">
        {tabs.map(({ href, label, Icon }) => {
          const on = href === ativo;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-1.5 text-[10px] ${
                  on ? "font-semibold text-brand" : "text-ink-soft"
                }`}
              >
                <Icon className="size-[22px]" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
