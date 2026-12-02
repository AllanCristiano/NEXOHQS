"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { biblioteca } from "../biblioteca/data";
import { CheckIcon, EyeIcon, EyeOffIcon, XIcon } from "../icons";
import { Portal } from "../Portal";
import { conquistas, usuario } from "./data";

const PALAVRA = "EXCLUIR";

/**
 * Botão "Excluir minha conta" + janela de confirmação.
 * Pede para digitar EXCLUIR e a senha, mostra o que será perdido e só então exclui.
 */
export function ExcluirConta() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [texto, setTexto] = useState("");
  const [senha, setSenha] = useState("");
  const [verSenha, setVerSenha] = useState(false);
  const [estado, setEstado] = useState<"confirmando" | "excluindo" | "excluida">("confirmando");
  const [erro, setErro] = useState<string | null>(null);

  const conquistadas = conquistas.filter((c) => !c.progresso).length;
  const pode = texto.trim().toUpperCase() === PALAVRA && senha.length > 0 && estado === "confirmando";

  function abrir() {
    setTexto("");
    setSenha("");
    setVerSenha(false);
    setErro(null);
    setEstado("confirmando");
    dialogRef.current?.showModal();
  }

  function fechar() {
    if (estado === "excluindo") return;
    dialogRef.current?.close();
  }

  async function excluir(e: FormEvent) {
    e.preventDefault();
    if (!pode) return;
    setEstado("excluindo");
    setErro(null);
    try {
      // TODO: chamar a API do BACKEND (validar a senha e excluir a conta)
      await new Promise((r) => setTimeout(r, 900));
      // Limpa o que ficou salvo neste navegador
      Object.keys(localStorage)
        .filter((k) => k.startsWith("nexo:"))
        .forEach((k) => localStorage.removeItem(k));
      setEstado("excluida");
    } catch {
      setErro("Não foi possível excluir agora. Tente novamente em instantes.");
      setEstado("confirmando");
    }
  }

  const perdas = [
    `Nível ${usuario.nivel} · ${usuario.titulo} e ${usuario.xp.toLocaleString("pt-BR")} XP`,
    `${conquistadas} conquistas desbloqueadas`,
    `${biblioteca.length} obras na sua biblioteca e todo o progresso de leitura`,
    "Comentários, curtidas e avaliações",
  ];

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        className="mt-3 text-xs font-medium text-danger hover:underline"
      >
        Excluir minha conta
      </button>

      <Portal>
        <dialog
          ref={dialogRef}
          onCancel={(e) => {
            if (estado === "excluindo") e.preventDefault();
          }}
          aria-labelledby={`${id}-titulo`}
          aria-describedby={`${id}-desc`}
          className="m-auto w-[calc(100%-32px)] max-w-[440px] rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
        >
          {estado === "excluida" ? (
            <div className="flex flex-col items-center px-6 py-10 text-center" role="status">
              <span className="grid size-12 place-items-center rounded-full bg-surface text-ink">
                <CheckIcon className="size-6" />
              </span>
              <h2 id={`${id}-titulo`} className="mt-4 text-lg font-semibold">
                Sua conta foi excluída
              </h2>
              <p id={`${id}-desc`} className="mt-1.5 max-w-[320px] text-[13px] text-ink-soft">
                Sentiremos sua falta. Se mudar de ideia, é só criar uma nova conta — as histórias
                continuam aqui.
              </p>
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="mt-6 h-11 rounded-lg bg-brand px-8 text-[13px] font-semibold text-white hover:bg-brand-dark"
              >
                Ir para o início
              </button>
            </div>
          ) : (
            <form onSubmit={excluir}>
              <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-5">
                <div>
                  <h2 id={`${id}-titulo`} className="text-lg font-semibold">
                    Excluir sua conta?
                  </h2>
                  <p id={`${id}-desc`} className="mt-1 text-[13px] text-ink-soft">
                    Essa ação é <strong className="font-semibold text-ink">permanente</strong> e não
                    pode ser desfeita.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fechar}
                  aria-label="Fechar"
                  className="-mr-2 grid size-9 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-surface hover:text-ink"
                >
                  <XIcon className="size-5" />
                </button>
              </div>

              <div className="px-6 py-4">
                <div className="rounded-xl bg-danger/5 p-4">
                  <p className="text-xs font-semibold text-danger">
                    Você vai perder:
                  </p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {perdas.map((p) => (
                      <li key={p} className="flex gap-2 text-xs text-ink">
                        <span aria-hidden className="text-danger">
                          •
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <label htmlFor={`${id}-texto`} className="mt-5 block text-xs text-ink">
                  Para confirmar, digite <strong className="font-semibold">{PALAVRA}</strong>
                </label>
                <input
                  id={`${id}-texto`}
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={PALAVRA}
                  className="mt-2 h-11 w-full rounded-lg border border-line bg-page px-3 text-[13px] uppercase tracking-wide text-ink outline-none transition placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-soft/60 focus:border-danger/50 focus:bg-white focus:ring-4 focus:ring-danger/10"
                />

                <label htmlFor={`${id}-senha`} className="mt-4 block text-xs text-ink">
                  Sua senha
                </label>
                <div className="relative mt-2">
                  <input
                    id={`${id}-senha`}
                    type={verSenha ? "text" : "password"}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    autoComplete="current-password"
                    className="h-11 w-full rounded-lg border border-line bg-page pl-3 pr-12 text-[13px] text-ink outline-none transition focus:border-danger/50 focus:bg-white focus:ring-4 focus:ring-danger/10"
                  />
                  <button
                    type="button"
                    onClick={() => setVerSenha((v) => !v)}
                    aria-label={verSenha ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute inset-y-0 right-1 grid w-10 place-items-center text-ink-soft hover:text-ink"
                  >
                    {verSenha ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
                  </button>
                </div>

                {erro && (
                  <p role="alert" className="mt-3 text-xs text-danger">
                    {erro}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-line px-6 py-4 sm:flex-row">
                <button
                  type="button"
                  onClick={fechar}
                  disabled={estado === "excluindo"}
                  className="h-11 w-full shrink-0 rounded-lg sm:w-auto sm:flex-1 bg-brand text-[13px] font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
                >
                  Manter minha conta
                </button>
                <button
                  type="submit"
                  disabled={!pode}
                  className={`h-11 w-full shrink-0 rounded-lg sm:w-auto sm:flex-1 border border-danger text-[13px] font-semibold transition enabled:hover:bg-danger enabled:hover:text-white disabled:cursor-not-allowed ${
                    estado === "excluindo" ? "bg-danger text-white" : "text-danger disabled:opacity-40"
                  }`}
                >
                  {estado === "excluindo" ? "Excluindo…" : "Excluir para sempre"}
                </button>
              </div>
            </form>
          )}
        </dialog>
      </Portal>
    </>
  );
}
