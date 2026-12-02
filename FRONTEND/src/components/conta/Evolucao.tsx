import type { ComponentType, SVGProps } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  FlameIcon,
  LockIcon,
  StarOutlineIcon,
  TrophyIcon,
} from "../icons";
import {
  conquistas,
  estatisticas,
  formasDeGanharXp,
  niveis,
  usuario,
  type Conquista,
  type IconeEvolucao,
} from "./data";

const icones: Record<IconeEvolucao, ComponentType<SVGProps<SVGSVGElement>>> = {
  livro: BookOpenIcon,
  trofeu: TrophyIcon,
  chama: FlameIcon,
  estrela: StarOutlineIcon,
};

const fmt = (n: number) => n.toLocaleString("pt-BR");

function Titulo({ children, extra }: { children: string; extra?: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-2xl">
        {children}
      </h2>
      {extra && <span className="text-xs font-medium text-brand">{extra}</span>}
    </div>
  );
}

/* ---------- Card do nível atual ---------- */

export function NivelAtual() {
  const proximo = niveis.find((n) => n.nivel === usuario.nivel + 1);
  const atual = niveis.find((n) => n.nivel === usuario.nivel);
  // Progresso dentro do nível atual (ex.: 900 → 1.500 XP)
  const base = atual?.xp ?? 0;
  const pct = Math.min(
    100,
    Math.round(((usuario.xp - base) / (usuario.xpProximoNivel - base)) * 100),
  );
  const primeiroNome = usuario.nome.split(" ")[0];

  return (
    <section className="mt-6 rounded-2xl bg-[#1b1424] p-5 text-white md:mt-[25px] md:rounded-[18px] md:px-8 md:py-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.02em] text-white/80">
            Seu nível atual
          </p>
          <p className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.02em] md:mt-3 md:text-[40px]">
            {usuario.titulo}
          </p>
          <p className="mt-1 text-[11px] text-white/75 md:mt-2 md:text-sm">
            {primeiroNome}, o próximo universo espera por&nbsp;você.
          </p>
        </div>
        <div className="grid size-[58px] shrink-0 place-items-center rounded-xl bg-brand text-center md:size-[88px] md:rounded-2xl">
          <div>
            <p className="text-[8px] font-bold uppercase md:text-[10px]">Nível</p>
            <p className="text-[28px] font-black leading-none md:text-[44px]">{usuario.nivel}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between md:mt-6">
        <p className="text-[13px] font-semibold md:text-[15px]">{fmt(usuario.xp)} XP no total</p>
        <p className="text-[10px] text-white/75 md:text-xs">Meta: {fmt(usuario.xpProximoNivel)} XP</p>
      </div>
      <div
        role="progressbar"
        aria-label="Progresso para o próximo nível"
        aria-valuenow={usuario.xp}
        aria-valuemin={base}
        aria-valuemax={usuario.xpProximoNivel}
        className="mt-4 h-1.5 rounded-full bg-white/10 md:mt-6"
      >
        <div className="h-full rounded-full bg-brand-soft" style={{ width: `${pct}%` }} />
      </div>
      {proximo && (
        <p className="mt-4 text-[11px] text-white/85 md:mt-6 md:text-[13px]">
          Faltam {fmt(usuario.xpProximoNivel - usuario.xp)} XP para o nível {proximo.nivel} ·{" "}
          {proximo.titulo}
        </p>
      )}
    </section>
  );
}

/* ---------- Estatísticas ---------- */

export function Estatisticas() {
  return (
    <section className="mt-6 grid grid-cols-3 gap-2.5 md:gap-4">
      {estatisticas.map((e) => {
        const Icon = icones[e.icone];
        return (
          <div
            key={e.rotulo}
            className="flex flex-col items-center rounded-2xl border border-line bg-white px-2 py-4 text-center md:flex-row md:items-center md:gap-4 md:px-5 md:py-6 md:text-left"
          >
            <Icon className="size-6 text-brand md:size-7" />
            <div className="mt-2 md:mt-0">
              <p className="text-xl font-bold text-ink md:text-[28px] md:leading-tight">{e.valor}</p>
              <p className="mt-1 text-[9px] text-ink-soft md:text-[11px]">{e.rotulo}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ---------- Ganhe XP ---------- */

export function GanheXp() {
  return (
    <section className="mt-8 md:mt-7">
      <Titulo>Ganhe XP lendo</Titulo>
      <div className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
        {formasDeGanharXp.map((f) => {
          const Icon = icones[f.icone];
          return (
            <div
              key={f.titulo}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 md:min-h-[152px] md:flex-col md:items-start md:gap-0 md:p-4"
            >
              <Icon className="size-6 shrink-0 text-brand md:size-5" />
              <div className="min-w-0 flex-1 md:mt-5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-ink md:text-[13px]">{f.titulo}</p>
                  <span className="text-[11px] font-bold text-brand md:hidden">+{f.xp} XP</span>
                </div>
                <p className="mt-2 text-[11px] text-ink-soft md:mt-3 md:text-[10px]">{f.descricao}</p>
                <p className="mt-2 hidden text-[15px] font-bold text-brand md:block">+{f.xp} XP</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] text-ink-soft md:mt-5 md:text-xs">
        O XP é acumulativo. Reler o mesmo capítulo não gera XP extra.
      </p>
    </section>
  );
}

/* ---------- Sua jornada ---------- */

export function Jornada() {
  return (
    <section className="mt-8">
      <Titulo>Sua jornada</Titulo>
      <ol className="mt-4 grid gap-2.5 md:grid-cols-5 md:gap-3">
        {niveis.map((n) => {
          const estado =
            n.nivel < usuario.nivel ? "feito" : n.nivel === usuario.nivel ? "atual" : "bloqueado";
          const rotuloXp = { feito: "Alcançado", atual: "Atual", bloqueado: "A alcançar" }[estado];
          const rotuloEstado = { feito: "Concluído", atual: "Você está aqui", bloqueado: "Bloqueado" }[
            estado
          ];

          return (
            <li
              key={n.nivel}
              aria-current={estado === "atual" ? "step" : undefined}
              className={`flex items-center gap-3 rounded-xl border p-3 md:min-h-[148px] md:flex-col md:items-start md:gap-0 md:p-4 ${
                estado === "atual" ? "border-brand/60 bg-brand/10" : "border-line bg-white"
              }`}
            >
              <span
                className={`grid size-[30px] shrink-0 place-items-center rounded-lg text-sm font-semibold ${
                  estado === "feito"
                    ? "bg-ink text-white"
                    : estado === "atual"
                      ? "bg-brand text-white"
                      : "bg-surface text-ink-soft"
                }`}
              >
                {n.nivel}
              </span>
              <div className="min-w-0 flex-1 md:mt-4">
                <p
                  className={`text-[13px] font-semibold ${
                    estado === "atual" ? "text-brand" : "text-ink"
                  }`}
                >
                  {n.titulo}
                </p>
                <p className="mt-1 text-[9px] text-ink-soft">
                  {fmt(n.xp)} XP · {rotuloXp}
                </p>
                <p
                  className={`mt-3 hidden text-[9px] md:block ${
                    estado === "atual" ? "font-semibold text-brand" : "text-ink-soft"
                  }`}
                >
                  {rotuloEstado}
                </p>
              </div>
              {/* Indicador à direita (mobile) */}
              <span className="pr-3 md:hidden" aria-label={rotuloEstado}>
                {estado === "feito" && <CheckIcon className="size-4 text-brand" />}
                {estado === "atual" && <span className="text-[10px] font-semibold text-brand">Atual</span>}
                {estado === "bloqueado" && <LockIcon className="size-4 text-ink-soft" />}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- Conquistas ---------- */

function CardConquista({ c }: { c: Conquista }) {
  const ganha = !c.progresso;
  const Icon = ganha ? icones[c.icone] : LockIcon;
  return (
    <li className="flex min-h-[160px] flex-col items-center rounded-2xl border border-line bg-white px-3 py-5 text-center md:min-h-[172px]">
      <span
        className={`grid size-[44px] place-items-center rounded-full ${
          ganha ? "bg-brand/10 text-brand" : "bg-surface text-ink-soft"
        }`}
      >
        <Icon className="size-5" />
      </span>
      <p className={`mt-4 text-xs font-semibold md:text-[13px] ${ganha ? "text-ink" : "text-ink-soft"}`}>
        {c.titulo}
      </p>
      <p className="mt-1.5 text-[9px] text-ink-soft md:text-[11px]">{c.descricao}</p>
      {ganha ? (
        <p className="mt-2 text-[9px] font-semibold text-brand md:text-[10px]">Conquistada</p>
      ) : (
        <p className="mt-2 text-[9px] text-ink-soft md:text-[10px]">
          {c.progresso!.atual} / {c.progresso!.meta} {c.progresso!.unidade}
        </p>
      )}
    </li>
  );
}

export function Conquistas() {
  const desbloqueadas = conquistas.filter((c) => !c.progresso).length;
  return (
    <section className="mt-8">
      <Titulo extra={`${desbloqueadas} de ${conquistas.length} desbloqueadas`}>Conquistas</Titulo>
      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-3.5">
        {conquistas.map((c) => (
          <CardConquista key={c.titulo} c={c} />
        ))}
      </ul>
    </section>
  );
}
