"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, EyeIcon, EyeOffIcon } from "../icons";

type Modo = "entrar" | "criar" | "recuperar";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Campo({
  label,
  erro,
  acessorio,
  ...props
}: {
  label: string;
  erro?: string;
  acessorio?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          {...props}
          className={`h-12 w-full rounded-lg border bg-page px-3.5 text-sm text-ink outline-none transition placeholder:text-ink-soft focus:bg-white focus:ring-4 ${
            acessorio ? "pr-12" : ""
          } ${
            erro
              ? "border-[#c0263d]/60 focus:ring-[#c0263d]/10"
              : "border-line focus:border-brand/50 focus:ring-brand/10"
          }`}
        />
        {acessorio && <div className="absolute inset-y-0 right-1.5 flex items-center">{acessorio}</div>}
      </div>
      {erro && (
        <p id={`${id}-erro`} className="mt-1.5 text-[11px] text-[#c0263d]">
          {erro}
        </p>
      )}
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [modo, setModo] = useState<Modo>("entrar");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [verSenha, setVerSenha] = useState(false);
  const [lembrar, setLembrar] = useState(true);
  const [tentou, setTentou] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [linkEnviado, setLinkEnviado] = useState(false);

  const erros = {
    nome: modo === "criar" && nome.trim().length < 2 ? "Conte como quer ser chamado." : undefined,
    email: !EMAIL_RE.test(email) ? "Digite um e-mail válido." : undefined,
    senha:
      modo !== "recuperar" && senha.length < 8 ? "A senha precisa ter pelo menos 8 caracteres." : undefined,
  };
  const valido = !erros.nome && !erros.email && !erros.senha;

  function trocar(m: Modo) {
    setModo(m);
    setTentou(false);
    setLinkEnviado(false);
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setTentou(true);
    if (!valido) return;
    setEnviando(true);
    // TODO: autenticar / cadastrar / enviar link pelo BACKEND
    await new Promise((r) => setTimeout(r, 700));
    setEnviando(false);
    if (modo === "recuperar") {
      setLinkEnviado(true);
      return;
    }
    router.push("/");
  }

  const titulo = {
    entrar: "Que bom te ver de novo",
    criar: "Comece sua jornada",
    recuperar: "Recuperar senha",
  }[modo];
  const subtitulo = {
    entrar: "Entre para continuar de onde parou.",
    criar: "Crie sua conta e ganhe XP a cada página.",
    recuperar: "Enviaremos um link para você criar uma nova senha.",
  }[modo];

  return (
    <div className="w-full max-w-[400px]">
      {modo !== "recuperar" && (
        <div role="tablist" aria-label="Acesso" className="grid grid-cols-2 rounded-lg bg-surface p-1">
          {(["entrar", "criar"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={modo === m}
              onClick={() => trocar(m)}
              className={`h-9 rounded-md text-[13px] transition ${
                modo === m ? "bg-white font-semibold text-brand shadow-sm" : "text-ink-soft hover:text-ink"
              }`}
            >
              {m === "entrar" ? "Entrar" : "Criar conta"}
            </button>
          ))}
        </div>
      )}

      <h1 className="mt-8 text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[30px]">{titulo}</h1>
      <p className="mt-1.5 text-[13px] text-ink-soft md:text-sm">{subtitulo}</p>

      {linkEnviado ? (
        <div className="mt-7 flex flex-col items-center rounded-2xl bg-brand/10 px-6 py-8 text-center" role="status">
          <span className="grid size-11 place-items-center rounded-full bg-brand text-white">
            <CheckIcon className="size-5" />
          </span>
          <p className="mt-3 text-[15px] font-semibold text-ink">Confira seu e-mail</p>
          <p className="mt-1 text-xs text-ink-soft">
            Se existir uma conta com <span className="font-medium text-ink">{email}</span>, o link chega em
            instantes.
          </p>
          <button
            type="button"
            onClick={() => trocar("entrar")}
            className="mt-4 text-xs font-semibold text-brand hover:underline"
          >
            Voltar para o login
          </button>
        </div>
      ) : (
        <form onSubmit={enviar} noValidate className="mt-7 flex flex-col gap-4">
          {modo === "criar" && (
            <Campo
              label="Nome"
              autoComplete="name"
              placeholder="Como quer ser chamado?"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              erro={tentou ? erros.nome : undefined}
            />
          )}
          <Campo
            label="E-mail"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            erro={tentou ? erros.email : undefined}
          />
          {modo !== "recuperar" && (
            <Campo
              label="Senha"
              type={verSenha ? "text" : "password"}
              autoComplete={modo === "criar" ? "new-password" : "current-password"}
              placeholder={modo === "criar" ? "Mínimo de 8 caracteres" : "Sua senha"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              erro={tentou ? erros.senha : undefined}
              acessorio={
                <button
                  type="button"
                  onClick={() => setVerSenha((v) => !v)}
                  aria-label={verSenha ? "Ocultar senha" : "Mostrar senha"}
                  className="grid size-9 place-items-center rounded-md text-ink-soft hover:text-ink"
                >
                  {verSenha ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
                </button>
              }
            />
          )}

          {modo === "entrar" && (
            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-soft">
                <input
                  type="checkbox"
                  checked={lembrar}
                  onChange={(e) => setLembrar(e.target.checked)}
                  className="size-3.5 accent-brand"
                />
                Lembrar de mim
              </label>
              <button
                type="button"
                onClick={() => trocar("recuperar")}
                className="text-xs font-semibold text-brand hover:underline"
              >
                Esqueci minha senha
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="mt-2 h-12 rounded-lg bg-brand text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {enviando
              ? "Aguarde…"
              : { entrar: "Entrar", criar: "Criar minha conta", recuperar: "Enviar link" }[modo]}
          </button>

          {modo === "recuperar" && (
            <button
              type="button"
              onClick={() => trocar("entrar")}
              className="text-xs font-semibold text-ink-soft hover:text-ink"
            >
              ‹ Voltar para o login
            </button>
          )}

          {modo === "criar" && (
            <p className="text-center text-[11px] leading-relaxed text-ink-soft">
              Ao criar sua conta você concorda com os{" "}
              <Link href="/termos" className="font-medium text-brand hover:underline">
                Termos de uso
              </Link>
              .
            </p>
          )}
        </form>
      )}

      <p className="mt-8 text-center text-xs text-ink-soft">
        Precisa de ajuda?{" "}
        <Link href="/ajuda" className="font-semibold text-brand hover:underline">
          Fale com a gente
        </Link>
      </p>
    </div>
  );
}
