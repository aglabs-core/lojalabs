/**
 * Blocos reaproveitados entre a raiz e as rotas de nicho.
 * Server components — nada aqui precisa de estado.
 */
import { Section, Eyebrow, H2, Card, CtaButton } from "@/components/primitives";
import {
  IconInstagram,
  IconWhatsapp,
  IconShield,
  IconArrow,
} from "@/components/icons";
import { brl } from "@/data/produtos";

/** Exemplo do formato da tabela. Dados mascarados de propósito. */
const AMOSTRA = [
  { n: "Fornecedor A", seg: "Moda Feminina", ig: "@•••••••••••", wpp: "(11) 9••••-••••" },
  { n: "Fornecedor B", seg: "Plus Size", ig: "@••••••••", wpp: "(85) 9••••-••••" },
  { n: "Fornecedor C", seg: "Jeans", ig: "@•••••••••••••", wpp: "(11) 9••••-••••" },
  { n: "Fornecedor D", seg: "Calçados", ig: "@••••••••••", wpp: "(62) 9••••-••••" },
];

export function AmostraFormato() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-cream-200 px-5 py-3.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-clay-600">
          Exemplo do formato
        </span>
        <span className="text-[0.65rem] text-ink-400">
          dados ocultos nesta prévia
        </span>
      </div>
      <div className="divide-y divide-cream-200">
        {AMOSTRA.map((f) => (
          <div key={f.n} className="px-5 py-3.5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold text-ink-900">{f.n}</p>
              <p className="shrink-0 text-[0.7rem] text-ink-400">{f.seg}</p>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-clay-600">
                <IconInstagram className="size-3.5" />
                {f.ig}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-sage-500">
                <IconWhatsapp className="size-3.5" />
                {f.wpp}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="border-t border-cream-200 px-5 py-3 text-[0.7rem] leading-relaxed text-ink-400">
        Na lista completa, cada @ e cada telefone é um link real e clicável.
      </p>
    </Card>
  );
}

const PASSOS = [
  {
    t: "Você paga no PIX",
    d: "Aprovação em poucos minutos. Cartão também funciona, com parcelamento.",
  },
  {
    t: "O acesso chega no e-mail",
    d: "Um link com o PDF completo. Não expira e abre quantas vezes quiser.",
  },
  {
    t: "Você chama no WhatsApp",
    d: "Abre no segmento que vende, toca no contato e negocia direto.",
  },
];

export function ComoFunciona() {
  return (
    <Section>
      <div className="text-center">
        <Eyebrow>Como funciona</Eyebrow>
        <H2>Do pagamento à primeira conversa</H2>
      </div>

      <ol className="relative mt-12">
        <div
          className="absolute left-[1.4rem] bottom-3 top-3 w-px bg-gradient-to-b from-clay-300 to-transparent sm:inset-x-0 sm:bottom-auto sm:left-0 sm:right-0 sm:top-[1.4rem] sm:h-px sm:w-auto sm:bg-gradient-to-r sm:from-transparent sm:via-clay-300 sm:to-transparent"
          aria-hidden
        />
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {PASSOS.map((p, i) => (
            <li
              key={p.t}
              className="relative flex gap-4 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
            >
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-clay-200 bg-white text-base font-bold text-clay-600 shadow-[0_0_0_6px_var(--color-cream-50)]">
                {i + 1}
              </span>
              <div className="sm:mt-5">
                <h3 className="font-semibold text-ink-900">{p.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  {p.d}
                </p>
              </div>
            </li>
          ))}
        </div>
      </ol>
    </Section>
  );
}

export function CaixaOferta({
  titulo,
  precoDe,
  preco,
  href,
  nota,
}: {
  titulo: string;
  precoDe?: number;
  preco: number;
  href: string;
  nota?: string;
}) {
  return (
    <div className="relative mx-auto max-w-xl">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(50%_50%_at_50%_40%,rgba(220,155,120,0.16),transparent_70%)]"
        aria-hidden
      />
      <div className="relative rounded-3xl border border-clay-200 bg-white p-7 text-center shadow-[0_20px_50px_-30px_rgba(35,41,55,0.45)] sm:p-10">
        <h2 className="text-balance text-2xl font-bold text-ink-900 sm:text-3xl">
          {titulo}
        </h2>

        <div className="my-8">
          {precoDe && (
            <p className="text-sm text-ink-400">
              Comprando separado sairia{" "}
              <span className="line-through decoration-ink-400">
                {brl(precoDe)}
              </span>
            </p>
          )}
          <p className="mt-2 text-5xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
            {brl(preco)}
          </p>
          <p className="mt-2 text-sm text-ink-500">
            pagamento único · ou parcelado no cartão
          </p>
        </div>

        <CtaButton href={href} sub="Você recebe o acesso por e-mail">
          Comprar agora
        </CtaButton>

        {nota && <p className="mt-4 text-xs text-ink-400">{nota}</p>}

        <div className="mt-7 flex items-start gap-3 rounded-xl border border-cream-200 bg-cream-100 p-4 text-left">
          <IconShield className="mt-0.5 size-5 shrink-0 text-clay-600" />
          <p className="text-xs leading-relaxed text-ink-700">
            <strong className="text-ink-900">7 dias de garantia.</strong> Abra,
            confira os contatos e teste. Se não servir para você, devolvemos o
            valor integral — sem precisar justificar.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Faq({ itens }: { itens: { q: string; a: string }[] }) {
  return (
    <Section id="faq">
      <div className="text-center">
        <Eyebrow>Antes de comprar</Eyebrow>
        <H2>Perguntas frequentes</H2>
      </div>
      <div className="mx-auto mt-10 max-w-2xl divide-y divide-cream-200 border-y border-cream-200">
        {itens.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink-900 transition hover:text-clay-600 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="shrink-0 text-clay-600 transition group-open:rotate-45">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </summary>
            <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-700">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-cream-200 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-xs leading-relaxed text-ink-400">
          Os contatos desta lista são comerciais e foram divulgados publicamente
          pelos próprios fornecedores. Não temos vínculo com eles e não
          respondemos por negociações, preços, prazos ou qualidade dos produtos.
          Perfis podem mudar ou sair do ar.
        </p>
        <p className="text-xs text-ink-400">
          Este material é uma lista de contatos. Não é curso e não promete
          resultado financeiro.
        </p>
        <p className="pt-2 text-xs text-ink-400">
          © {new Date().getFullYear()} · Pagamento processado pela Cakto ·
          Suporte: antoniogsouza.ag<span>@</span>gmail.com
        </p>
      </div>
    </footer>
  );
}

export function BarraFixa({
  rotulo,
  preco,
  href,
}: {
  rotulo: string;
  preco: number;
  href: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          <p className="text-[0.65rem] leading-none text-ink-400">{rotulo}</p>
          <p className="mt-1 text-lg font-extrabold leading-none text-ink-900">
            {brl(preco)}
          </p>
        </div>
        <a
          href={href}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-clay-600 px-4 py-3 text-center text-sm font-bold text-white transition active:translate-y-px"
        >
          Quero minha lista
          <IconArrow className="size-4" />
        </a>
      </div>
    </div>
  );
}
