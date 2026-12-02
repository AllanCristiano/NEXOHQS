"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { XIcon } from "../icons";
import { Portal } from "../Portal";
import { salvarAvatar } from "./Avatar";

const AREA = 240; // tamanho do recorte na tela (px)
const SAIDA = 320; // tamanho da imagem final (px)
const MAX_BYTES = 5 * 1024 * 1024;

type Img = { el: HTMLImageElement; w: number; h: number; url: string };

/** Valida o arquivo escolhido. Retorna a mensagem de erro, se houver. */
export function validarArquivo(f: File): string | null {
  if (!/^image\/(jpeg|png|webp|gif)$/.test(f.type)) return "Use uma imagem JPG, PNG, WEBP ou GIF.";
  if (f.size > MAX_BYTES) return "A imagem precisa ter no máximo 5 MB.";
  return null;
}

/**
 * Janela para enquadrar a foto: arrastar move, o controle de zoom aproxima.
 * Gera um JPEG quadrado e salva como avatar.
 */
export function TrocarFoto({ arquivo, onFechar }: { arquivo: File | null; onFechar: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [img, setImg] = useState<Img | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const arraste = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  // Abre a janela e carrega a imagem quando chega um arquivo
  useEffect(() => {
    if (!arquivo) return;
    const url = URL.createObjectURL(arquivo);
    const el = new Image();
    el.onload = () => {
      setImg({ el, w: el.naturalWidth, h: el.naturalHeight, url });
      setZoom(1);
      setPos({ x: 0, y: 0 });
      setErro(null);
    };
    el.onerror = () => setErro("Não conseguimos abrir essa imagem. Tente outra.");
    el.src = url;
    dialogRef.current?.showModal();
    return () => URL.revokeObjectURL(url);
  }, [arquivo]);

  const escala = img ? (AREA / Math.min(img.w, img.h)) * zoom : 1;
  const largura = img ? img.w * escala : AREA;
  const altura = img ? img.h * escala : AREA;

  // Mantém a imagem cobrindo todo o círculo
  const limitar = (x: number, y: number) => ({
    x: Math.max(-(largura - AREA) / 2, Math.min((largura - AREA) / 2, x)),
    y: Math.max(-(altura - AREA) / 2, Math.min((altura - AREA) / 2, y)),
  });
  const p = limitar(pos.x, pos.y);
  const esquerda = AREA / 2 - largura / 2 + p.x;
  const topo = AREA / 2 - altura / 2 + p.y;

  function fechar() {
    dialogRef.current?.close();
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    arraste.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const a = arraste.current;
    if (!a) return;
    setPos(limitar(a.px + e.clientX - a.x, a.py + e.clientY - a.y));
  }
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const passo = 10;
    const mov: Record<string, [number, number]> = {
      ArrowLeft: [passo, 0],
      ArrowRight: [-passo, 0],
      ArrowUp: [0, passo],
      ArrowDown: [0, -passo],
    };
    const m = mov[e.key];
    if (!m) return;
    e.preventDefault();
    setPos(limitar(p.x + m[0], p.y + m[1]));
  }

  function usarFoto() {
    if (!img) return;
    const canvas = document.createElement("canvas");
    canvas.width = SAIDA;
    canvas.height = SAIDA;
    const ctx = canvas.getContext("2d")!;
    const lado = AREA / escala;
    ctx.drawImage(img.el, -esquerda / escala, -topo / escala, lado, lado, 0, 0, SAIDA, SAIDA);
    salvarAvatar(canvas.toDataURL("image/jpeg", 0.88));
    fechar();
  }

  return (
    <Portal>
      <dialog
        ref={dialogRef}
        onClose={onFechar}
        aria-labelledby="trocar-foto-titulo"
        className="m-auto w-[calc(100%-32px)] max-w-[400px] rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="trocar-foto-titulo" className="text-base font-semibold">
            Ajustar foto
          </h2>
          <button
            type="button"
            onClick={fechar}
            aria-label="Fechar"
            className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-surface hover:text-ink"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        <div className="flex flex-col items-center px-5 py-6">
          {erro ? (
            <p className="py-10 text-center text-sm text-danger">{erro}</p>
          ) : (
            <>
              <div
                role="img"
                aria-label="Prévia da foto. Arraste ou use as setas para posicionar."
                tabIndex={0}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={() => (arraste.current = null)}
                onPointerCancel={() => (arraste.current = null)}
                onKeyDown={onKeyDown}
                className="relative cursor-grab touch-none select-none overflow-hidden rounded-full bg-surface outline-none ring-brand/30 focus-visible:ring-4 active:cursor-grabbing"
                style={{ width: AREA, height: AREA }}
              >
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element -- imagem local (blob) em edição
                  <img
                    src={img.url}
                    alt=""
                    draggable={false}
                    className="absolute max-w-none"
                    style={{ width: largura, height: altura, left: esquerda, top: topo }}
                  />
                )}
              </div>
              <p className="mt-3 text-[11px] text-ink-soft">Arraste para posicionar</p>

              <label className="mt-5 flex w-full items-center gap-3 text-[11px] text-ink-soft">
                <span>Zoom</span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.01}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="flex-1 accent-brand"
                />
              </label>
            </>
          )}
        </div>

        <div className="flex gap-2 border-t border-line px-5 py-4">
          <button
            type="button"
            onClick={fechar}
            className="h-11 flex-1 rounded-lg bg-surface text-[13px] font-medium text-ink-soft hover:text-ink"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={usarFoto}
            disabled={!img || Boolean(erro)}
            className="h-11 flex-1 rounded-lg bg-brand text-[13px] font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            Usar foto
          </button>
        </div>
      </dialog>
    </Portal>
  );
}
