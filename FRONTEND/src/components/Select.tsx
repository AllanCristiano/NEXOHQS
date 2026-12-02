"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon, ChevronDownIcon } from "./icons";

export type OpcaoSelect<T extends string> = { valor: T; rotulo: string };

type Variante = "campo" | "pilula" | "link";

const gatilhos: Record<Variante, string> = {
  // Campo de formulário (Ajuda)
  campo:
    "h-11 w-full rounded-lg border border-line bg-page px-3 text-[13px] text-ink data-[aberto=true]:border-brand/50 data-[aberto=true]:bg-white data-[aberto=true]:ring-4 data-[aberto=true]:ring-brand/10 focus-visible:border-brand/50 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand/10",
  // Filtro arredondado (Biblioteca, Explorar)
  pilula:
    "h-10 w-full rounded-full border border-line bg-white pl-4 pr-3.5 text-xs text-ink hover:border-brand/40 md:text-[13px] data-[aberto=true]:border-brand/40 data-[aberto=true]:ring-4 data-[aberto=true]:ring-brand/10 focus-visible:border-brand/40 focus-visible:ring-4 focus-visible:ring-brand/10",
  // Texto roxo dentro de uma linha (Configurações)
  link: "rounded-md py-1 pl-1.5 text-xs font-medium text-brand hover:bg-brand/5 focus-visible:ring-4 focus-visible:ring-brand/10",
};

/**
 * Select do site: substitui o <select> nativo, que abre a lista do sistema
 * (azul, sem a identidade da Nexo). Segue o padrão de combobox "só seleção":
 * setas/Home/End navegam, Enter/Espaço escolhem, Esc fecha, letras buscam.
 */
export function Select<T extends string>({
  valor,
  opcoes,
  onChange,
  variante = "campo",
  id,
  "aria-label": ariaLabel,
  alinhar = "esquerda",
  className = "",
}: {
  valor: T;
  opcoes: readonly OpcaoSelect<T>[];
  onChange: (v: T) => void;
  variante?: Variante;
  id?: string;
  "aria-label"?: string;
  alinhar?: "esquerda" | "direita";
  className?: string;
}) {
  const auto = useId();
  const idBotao = id ?? `${auto}-botao`;
  const idLista = `${auto}-lista`;
  const raizRef = useRef<HTMLDivElement>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const busca = useRef({ texto: "", ate: 0 });
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const [paraCima, setParaCima] = useState(false);

  const indiceAtual = Math.max(0, opcoes.findIndex((o) => o.valor === valor));
  const atual = opcoes[indiceAtual];

  function abrir(indice = indiceAtual) {
    setAtivo(indice);
    setAberto(true);
  }
  function escolher(i: number) {
    const o = opcoes[i];
    if (o && o.valor !== valor) onChange(o.valor);
    setAberto(false);
  }

  // Abre para cima quando não cabe embaixo
  useLayoutEffect(() => {
    if (!aberto || !raizRef.current || !listaRef.current) return;
    const r = raizRef.current.getBoundingClientRect();
    const altura = listaRef.current.offsetHeight + 8;
    setParaCima(window.innerHeight - r.bottom < altura && r.top > altura);
  }, [aberto]);

  // Mantém a opção ativa visível
  useEffect(() => {
    if (!aberto) return;
    document.getElementById(`${auto}-op-${ativo}`)?.scrollIntoView({ block: "nearest" });
  }, [aberto, ativo, auto]);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      if (!raizRef.current?.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const ultimo = opcoes.length - 1;
    const teclas: Record<string, () => void> = {
      ArrowDown: () => (aberto ? setAtivo((a) => Math.min(ultimo, a + 1)) : abrir()),
      ArrowUp: () => (aberto ? setAtivo((a) => Math.max(0, a - 1)) : abrir()),
      Home: () => (aberto ? setAtivo(0) : abrir(0)),
      End: () => (aberto ? setAtivo(ultimo) : abrir(ultimo)),
      Enter: () => (aberto ? escolher(ativo) : abrir()),
      " ": () => (aberto ? escolher(ativo) : abrir()),
      Escape: () => setAberto(false),
    };
    if (teclas[e.key]) {
      if (e.key === "Escape" && !aberto) return; // deixa o Esc fechar janelas por fora
      e.preventDefault();
      teclas[e.key]();
      return;
    }
    if (e.key === "Tab") {
      if (aberto) escolher(ativo);
      return;
    }
    // Busca pela primeira letra (ou letras digitadas em sequência)
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const agora = Date.now();
      busca.current.texto = (agora < busca.current.ate ? busca.current.texto : "") + e.key.toLowerCase();
      busca.current.ate = agora + 600;
      const i = opcoes.findIndex((o) =>
        o.rotulo
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "")
          .toLowerCase()
          .startsWith(busca.current.texto),
      );
      if (i < 0) return;
      if (aberto) setAtivo(i);
      else abrir(i);
    }
  }

  return (
    <div ref={raizRef} className={`relative ${variante === "link" ? "inline-block" : ""} ${className}`}>
      <button
        id={idBotao}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-controls={idLista}
        aria-activedescendant={aberto ? `${auto}-op-${ativo}` : undefined}
        aria-label={ariaLabel}
        data-aberto={aberto}
        onClick={() => (aberto ? setAberto(false) : abrir())}
        onKeyDown={onKeyDown}
        className={`flex cursor-pointer items-center gap-2 text-left outline-none transition ${gatilhos[variante]}`}
      >
        <span className="min-w-0 flex-1 truncate">{atual?.rotulo}</span>
        <ChevronDownIcon
          className={`shrink-0 transition-transform duration-200 ${aberto ? "rotate-180" : ""} ${
            variante === "link" ? "size-3" : "size-4 text-ink-soft"
          }`}
        />
      </button>

      <ul
        ref={listaRef}
        id={idLista}
        role="listbox"
        aria-labelledby={idBotao}
        hidden={!aberto}
        className={`absolute z-40 max-h-[280px] min-w-full overflow-y-auto rounded-xl border border-line bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(21,17,29,0.22)] ${
          alinhar === "direita" ? "right-0" : "left-0"
        } ${paraCima ? "bottom-full mb-2" : "top-full mt-2"} ${variante === "link" ? "w-max" : ""}`}
      >
        {opcoes.map((o, i) => {
          const sel = o.valor === valor;
          return (
            <li
              key={o.valor}
              id={`${auto}-op-${i}`}
              role="option"
              aria-selected={sel}
              onPointerEnter={() => setAtivo(i)}
              onClick={() => escolher(i)}
              className={`flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                sel ? "font-semibold text-brand" : "text-ink"
              } ${i === ativo ? (sel ? "bg-brand/10" : "bg-surface") : sel ? "bg-brand/5" : ""}`}
            >
              <span className="flex-1">{o.rotulo}</span>
              <CheckIcon className={`size-4 shrink-0 ${sel ? "text-brand" : "invisible"}`} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
