import Link from "next/link";
import {
  BellIcon,
  BookOpenIcon,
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
      className={`inline-flex items-center text-[28px] font-black tracking-[-0.04em] text-ink ${className}`}
    >
      nexo
      <SparkIcon className="ml-0.5 size-[0.7em] text-brand" />
    </Link>
  );
}

const links = [
  { href: "/", label: "Descobrir" },
  { href: "/biblioteca", label: "Minha biblioteca" },
  { href: "/novidades", label: "Novidades" },
];

export function Header({ ativo = "/" }: { ativo?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center px-6 md:h-[88px] md:px-16">
        <Logo />

        <nav className="ml-[120px] hidden items-center gap-12 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === ativo ? "page" : undefined}
              className={`text-[15px] transition-colors ${
                l.href === ativo
                  ? "font-semibold text-brand"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <form
          role="search"
          className="ml-12 hidden h-[42px] w-[293px] items-center gap-3 rounded-lg bg-surface px-4 md:flex"
        >
          <SearchIcon className="size-[18px] text-ink-soft" />
          <input
            type="search"
            placeholder="Busque sua próxima história"
            aria-label="Buscar histórias"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft"
          />
        </form>

        <div className="ml-auto flex items-center gap-8 md:ml-12 md:gap-10">
          <button aria-label="Buscar" className="text-ink md:hidden">
            <SearchIcon className="size-6" />
          </button>
          <button aria-label="Notificações" className="text-ink">
            <BellIcon className="size-[22px]" />
          </button>
          <Link href="/perfil" aria-label="Perfil" className="hidden text-ink md:block">
            <UserIcon className="size-6" />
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
  { href: "/perfil", label: "Perfil", Icon: UserIcon },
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
