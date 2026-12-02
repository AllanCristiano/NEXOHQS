import type { Metadata } from "next";
import Link from "next/link";
import { BottomNav, Footer, Header } from "@/components/layout";

export const metadata: Metadata = {
  title: "Termos de uso · Nexo",
};

// ATENÇÃO: texto-modelo provisório. Precisa ser revisado/substituído pelo jurídico antes de publicar.
const ATUALIZADO_EM = "2 de dezembro de 2026";

const secoes: { id: string; titulo: string; paragrafos: string[] }[] = [
  {
    id: "aceite",
    titulo: "1. Aceitação dos termos",
    paragrafos: [
      "Ao criar uma conta ou usar a Nexo, você concorda com estes Termos de uso. Se não concordar com alguma parte, não utilize o serviço.",
      "Podemos atualizar estes termos de tempos em tempos. Quando houver mudanças relevantes, avisaremos pelo app ou por e-mail antes de elas entrarem em vigor.",
    ],
  },
  {
    id: "conta",
    titulo: "2. Sua conta",
    paragrafos: [
      "Você é responsável por manter suas credenciais em segurança e por toda atividade realizada na sua conta. Use uma senha forte e não a compartilhe.",
      "As informações do seu cadastro devem ser verdadeiras e mantidas atualizadas. Você pode alterar seus dados ou excluir sua conta a qualquer momento em Configurações.",
    ],
  },
  {
    id: "conteudo",
    titulo: "3. Conteúdo e direitos autorais",
    paragrafos: [
      "As obras disponíveis na Nexo pertencem aos seus autores e licenciantes. O acesso é pessoal e não comercial: não é permitido copiar, redistribuir ou publicar o conteúdo fora da plataforma.",
      "As marcas, o design e o software da Nexo também são protegidos e não podem ser reproduzidos sem autorização.",
    ],
  },
  {
    id: "comunidade",
    titulo: "4. Regras da comunidade",
    paragrafos: [
      "Nos comentários e interações, trate as outras pessoas com respeito. Não são permitidos discurso de ódio, assédio, spam ou conteúdo ilegal.",
      "Marque spoilers como tal. Podemos remover conteúdos e suspender contas que violem estas regras.",
    ],
  },
  {
    id: "progresso",
    titulo: "5. XP, níveis e conquistas",
    paragrafos: [
      "XP, níveis e conquistas são recursos de engajamento dentro da Nexo, sem valor monetário, e não podem ser vendidos ou transferidos.",
      "Podemos ajustar as regras de pontuação para manter a experiência justa, incluindo a correção de pontos obtidos por uso indevido.",
    ],
  },
  {
    id: "privacidade",
    titulo: "6. Privacidade",
    paragrafos: [
      "Tratamos seus dados pessoais apenas para oferecer e melhorar o serviço, de acordo com a legislação aplicável. Você controla o que é público no seu perfil em Configurações › Segurança e privacidade.",
    ],
  },
  {
    id: "responsabilidade",
    titulo: "7. Limitação de responsabilidade",
    paragrafos: [
      "Trabalhamos para manter a Nexo disponível e segura, mas o serviço pode passar por interrupções, manutenções ou falhas. Na medida permitida pela lei, não nos responsabilizamos por danos indiretos decorrentes do uso da plataforma.",
    ],
  },
  {
    id: "contato",
    titulo: "8. Contato",
    paragrafos: [
      "Dúvidas sobre estes termos? Fale com a gente pela página de Ajuda e suporte.",
    ],
  },
];

export default function TermosPage() {
  return (
    <>
      <Header ativo="" />
      <main className="flex-1 pb-[120px] md:pb-[60px]">
        <div className="mx-auto max-w-[1440px] px-6 pt-6 md:px-16 md:pt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">Documentos</p>
          <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
            Termos de uso
          </h1>
          <p className="mt-1 text-[13px] text-ink-soft md:text-sm">Última atualização: {ATUALIZADO_EM}</p>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            {/* Sumário */}
            <nav
              aria-label="Sumário"
              className="rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-[104px] lg:w-[260px] lg:shrink-0"
            >
              <p className="text-[13px] font-semibold text-ink">Nesta página</p>
              <ol className="mt-3 flex flex-col gap-1">
                {secoes.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-lg px-2.5 py-1.5 text-xs text-ink-soft transition-colors hover:bg-page hover:text-brand"
                    >
                      {s.titulo}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Conteúdo */}
            <article className="min-w-0 flex-1 rounded-2xl border border-line bg-white p-6 md:p-10">
              <p className="rounded-xl bg-brand/10 px-4 py-3 text-xs leading-relaxed text-brand">
                Resumo: use a Nexo com respeito, proteja sua conta e não redistribua as obras. Os
                detalhes estão abaixo.
              </p>
              {secoes.map((s) => (
                <section key={s.id} id={s.id} className="mt-9 scroll-mt-[96px] first-of-type:mt-8">
                  <h2 className="text-lg font-semibold tracking-[-0.01em] text-ink md:text-xl">{s.titulo}</h2>
                  {s.paragrafos.map((p, i) => (
                    <p key={i} className="mt-3 text-[13px] leading-relaxed text-ink-soft md:text-sm md:leading-7">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
              <p className="mt-10 border-t border-line pt-6 text-xs text-ink-soft">
                Ainda com dúvidas?{" "}
                <Link href="/ajuda" className="font-semibold text-brand hover:underline">
                  Fale com a gente
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="" />
    </>
  );
}
