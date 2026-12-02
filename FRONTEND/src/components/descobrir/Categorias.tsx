import Link from "next/link";
import { categorias } from "./data";

/** "Para você" é a própria Descobrir; as demais abrem o Explorar já filtrado pelo gênero. */
export function Categorias() {
  return (
    <nav
      aria-label="Categorias"
      className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
    >
      {categorias.map((c) => {
        const on = !c.genero;
        return (
          <Link
            key={c.nome}
            href={c.genero ? `/explorar?genero=${encodeURIComponent(c.genero)}` : "/"}
            aria-current={on ? "page" : undefined}
            className={`flex h-9 shrink-0 items-center rounded-full border px-[25px] text-[13px] transition-colors ${
              on
                ? "border-ink bg-ink font-semibold text-white"
                : "border-line bg-white text-ink-soft hover:border-ink-soft hover:text-ink"
            }`}
          >
            <span className="md:hidden">{c.curto}</span>
            <span className="hidden md:inline">{c.nome}</span>
          </Link>
        );
      })}
    </nav>
  );
}
