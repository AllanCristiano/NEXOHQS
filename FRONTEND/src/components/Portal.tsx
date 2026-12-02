"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noop = () => () => {};

/**
 * Renderiza os filhos direto no <body>. Use em janelas (<dialog>) que ficam
 * dentro de um <form>: formulário dentro de formulário não é HTML válido e
 * faria os botões da janela enviarem o formulário de fora.
 */
export function Portal({ children }: { children: ReactNode }) {
  const noCliente = useSyncExternalStore(noop, () => true, () => false);
  return noCliente ? createPortal(children, document.body) : null;
}
