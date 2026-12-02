"use client";

import { useRef, useState } from "react";
import { Avatar, salvarAvatar, useAvatar } from "./Avatar";
import { TrocarFoto, validarArquivo } from "./TrocarFoto";
import { usuario } from "./data";

/** Bloco do topo do card "Perfil": foto, nome, nível e ações de foto. */
export function FotoPerfil({ nome }: { nome: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const valor = useAvatar();
  const temFoto = valor !== "nenhuma";

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label="Alterar foto de perfil"
        className="group relative shrink-0 rounded-full outline-none ring-brand/30 focus-visible:ring-4"
      >
        <Avatar tamanho={64} />
        <span className="absolute inset-0 grid place-items-center rounded-full bg-black/45 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
          Trocar
        </span>
      </button>

      <div className="min-w-0">
        <p className="truncate text-base font-semibold text-ink">{nome}</p>
        <p className="mt-1 text-[11px] font-medium text-brand">
          {usuario.titulo} · Nível {usuario.nivel}
        </p>
        <div className="mt-1 flex gap-3 text-[11px]">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="text-brand hover:underline"
          >
            Alterar foto
          </button>
          {temFoto && (
            <button
              type="button"
              onClick={() => {
                salvarAvatar("nenhuma");
                setErro(null);
              }}
              className="text-ink-soft hover:text-ink hover:underline"
            >
              Remover
            </button>
          )}
        </div>
        {erro && (
          <p role="alert" className="mt-1 text-[11px] text-[#c0263d]">
            {erro}
          </p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = ""; // permite escolher o mesmo arquivo de novo
          if (!f) return;
          const problema = validarArquivo(f);
          setErro(problema);
          if (!problema) setArquivo(f);
        }}
      />

      <TrocarFoto arquivo={arquivo} onFechar={() => setArquivo(null)} />
    </div>
  );
}
