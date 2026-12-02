"use client";

import { useSyncExternalStore } from "react";
import { usuario } from "./data";

/*
 * Foto de perfil compartilhada entre as telas.
 * Valor salvo: null = foto padrão da conta · "nenhuma" = sem foto (iniciais) · data URL = foto nova.
 * TODO: enviar a imagem para o BACKEND e guardar só a URL retornada.
 */
const CHAVE = "nexo:avatar";
const EVENTO = "nexo:avatar";

export type ValorAvatar = string | null;

function ler(): ValorAvatar {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

export function salvarAvatar(valor: ValorAvatar) {
  try {
    if (valor === null) localStorage.removeItem(CHAVE);
    else localStorage.setItem(CHAVE, valor);
  } catch {
    // Armazenamento cheio ou bloqueado: a troca vale só nesta visita
  }
  window.dispatchEvent(new Event(EVENTO));
}

function assinar(cb: () => void) {
  window.addEventListener(EVENTO, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENTO, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useAvatar(): ValorAvatar {
  // No servidor (e na hidratação) usa a foto padrão; depois lê o valor salvo
  return useSyncExternalStore(assinar, ler, () => null);
}

const iniciais = (nome: string) =>
  nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

export function Avatar({ tamanho, className = "" }: { tamanho: number; className?: string }) {
  const valor = useAvatar();
  const base = `shrink-0 rounded-full ${className}`;

  if (valor === "nenhuma") {
    return (
      <span
        aria-hidden
        className={`${base} grid place-items-center bg-brand/15 font-semibold text-brand`}
        style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.36 }}
      >
        {iniciais(usuario.nome)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- pode ser data URL gerada no navegador
    <img
      src={valor ?? usuario.avatar}
      alt=""
      width={tamanho}
      height={tamanho}
      className={`${base} object-cover`}
      style={{ width: tamanho, height: tamanho }}
    />
  );
}
