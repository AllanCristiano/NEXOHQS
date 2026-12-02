"use client";

import { useState } from "react";
import { categorias } from "./data";

export function Categorias() {
  const [ativa, setAtiva] = useState(categorias[0].nome);

  return (
    <div
      role="tablist"
      aria-label="Categorias"
      className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
    >
      {categorias.map((c) => {
        const on = c.nome === ativa;
        return (
          <button
            key={c.nome}
            role="tab"
            aria-selected={on}
            onClick={() => setAtiva(c.nome)}
            className={`h-9 shrink-0 rounded-full border px-[25px] text-[13px] transition-colors ${
              on
                ? "border-ink bg-ink font-semibold text-white"
                : "border-line bg-white text-ink-soft hover:border-ink-soft"
            }`}
          >
            <span className="md:hidden">{c.curto}</span>
            <span className="hidden md:inline">{c.nome}</span>
          </button>
        );
      })}
    </div>
  );
}
