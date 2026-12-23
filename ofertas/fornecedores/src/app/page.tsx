import {
  CHECKOUT_COMBO,
  COMBO,
  NICHOS,
  SEGMENTOS_COMBO,
  CIDADES,
  brl,
  checkout,
} from "@/data/produtos";
import { SLUGS_COM_PAGINA } from "@/data/paginas";
import Link from "next/link";
import {
  Section,
  Eyebrow,
  H2,
  AccentRule,
  CtaButton,
  Card,
} from "@/components/primitives";
import Hero from "@/components/ui/hero";
import {
  IconInstagram,
  IconWhatsapp,
  IconShield,
  IconCheck,
  IconArrow,
} from "@/components/icons";

const FAQ = [
  {
    q: "Os contatos respondem mesmo?",
    a: "São contatos comerciais que os próprios fornecedores divulgam publicamente para vender no atacado — é o canal que eles usam para receber pedido. Ainda assim, nem todos respondem no mesmo dia, e alguns perfis mudam ou saem do ar com o tempo. Não temos vínculo com nenhum deles.",
  },
  {
    q: "Preciso de CNPJ para comprar no atacado?",
    a: "Depende do fornecedor. Boa parte atende pessoa física com pedido mínimo, outros pedem CNPJ. Cada contato tem o Instagram e o WhatsApp — dá para perguntar as condições antes de fechar qualquer coisa.",
  },
  {
    q: "Preciso ir até São Paulo?",
    a: "Não. A lista foi montada com foco em quem negocia à distância: os contatos têm WhatsApp e Instagram, e boa parte dos fornecedores envia por transportadora para todo o Brasil.",
  },
  {
    q: "Como recebo depois de pagar?",
    a: "O link de acesso chega no seu e-mail assim que o pagamento é aprovado — no PIX, em poucos minutos. O material é um PDF que abre no celular, com cada @ e cada telefone clicável.",
  },
  {
    q: "Isso é um curso?",
    a: "Não. É uma lista de contatos de fornecedores, organizada por segmento e cidade. Não há aulas, comunidade ou promessa de resultado — o que você faz com os contatos depende do seu trabalho.",
  },
  {
    q: "E se não for para mim?",
    a: "Você tem 7 dias de garantia. Se achar que não serve, é só pedir o reembolso dentro desse prazo e devolvemos o valor integral.",
  },
];

/** Exemplo do formato da tabela. Dados mascarados de propósito. */
const AMOSTRA = [
  { n: "Fornecedor A", seg: "Moda Feminina", ig: "@•••••••••••", wpp: "(11) 9••••-••••" },
  { n: "Fornecedor B", seg: "Plus Size", ig: "@••••••••", wpp: "(85) 9••••-••••" },
  { n: "Fornecedor C", seg: "Jeans", ig: "@•••••••••••••", wpp: "(11) 9••••-••••" },
  { n: "Fornecedor D", seg: "Calçados", ig: "@••••••••••", wpp: "(62) 9••••-••••" },
];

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

export default function Home() {
  return (
    <main className="pb-28 sm:pb-0">
      <Hero />

      <AccentRule className="opacity-40" />

      {/* ------------------------------------------------------- O QUE RECEBE */}
      <Section id="o-que-recebe">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow>O que você recebe</Eyebrow>
            <H2>Uma agenda pronta, não um monte de link solto.</H2>
            <p className="mt-5 text-pretty leading-relaxed text-ink-700">
              Cada linha é um fornecedor: nome, segmento, Instagram e WhatsApp.
              No celular, o @ abre o perfil e o telefone abre a conversa — sem
              copiar, colar ou procurar.
            </p>

            <ul className="mt-7 space-y-3.5">
              {[
                "Índice que leva direto ao segmento que você vende",
                "Separação por cidade: Brás, São Paulo, Fortaleza e Goiânia",
                "Instagram e WhatsApp clicáveis, um toque para falar",
                "PDF que abre no celular, sem app e sem login",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-clay-100 text-clay-600">
                    <IconCheck className="size-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-700 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Card className="overflow-hidden bg-white p-0">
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
                    <p className="shrink-0 text-[0.7rem] text-ink-400">
                      {f.seg}
                    </p>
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
              Na lista completa, cada @ e cada telefone é um link real e
              clicável.
            </p>
          </Card>
        </div>
      </Section>

      {/* ------------------------------------------- SEGMENTOS (faixa compacta) */}
      <section className="border-y border-cream-200 bg-cream-100 px-5 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
            <div className="shrink-0 lg:w-56">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-clay-600">
                Dentro do combo
              </p>
              <p className="mt-1.5 text-lg font-bold leading-snug text-ink-900">
                {COMBO.segmentos} segmentos ·{" "}
                <span className="text-clay-600">
                  {COMBO.contatos.toLocaleString("pt-BR")}
                </span>{" "}
                contatos
              </p>
            </div>

            {/* lista densa: número + nome, uma linha por segmento */}
            <ul className="grid flex-1 grid-cols-2 gap-x-5 gap-y-1.5 sm:grid-cols-3">
              {SEGMENTOS_COMBO.map((s) => (
                <li
                  key={s.slug}
                  className="flex items-baseline justify-between gap-2 border-b border-cream-200 py-1"
                >
                  <span className="truncate text-xs text-ink-500">
                    {s.curto}
                  </span>
                  <span className="shrink-0 text-xs font-bold tabular-nums text-clay-600">
                    {s.contatos}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-cream-200 pt-5">
            <span className="text-[0.7rem] uppercase tracking-wider text-ink-500">
              Cidades
            </span>
            {CIDADES.map((c) => (
              <span
                key={c.nome}
                className={`rounded-full px-2.5 py-1 text-[0.7rem] ${
                  c.destaque
                    ? "bg-clay-100 text-clay-600 ring-1 ring-clay-200"
                    : "bg-white text-ink-500 ring-1 ring-cream-200"
                }`}
              >
                {c.nome}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- COMO FUNCIONA (steps) */}
      <Section>
        <div className="text-center">
          <Eyebrow>Como funciona</Eyebrow>
          <H2>Do pagamento à primeira conversa</H2>
        </div>

        <ol className="relative mt-12">
          {/* trilho: horizontal no desktop, vertical no mobile */}
          <div
            className="absolute left-[1.4rem] top-3 bottom-3 w-px bg-gradient-to-b from-clay-600/50 via-clay-600/25 to-transparent sm:left-0 sm:right-0 sm:top-[1.4rem] sm:bottom-auto sm:h-px sm:w-auto sm:bg-gradient-to-r sm:from-transparent sm:via-clay-600/35 sm:to-transparent"
            aria-hidden
          />
          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {PASSOS.map((p, i) => (
              <li
                key={p.t}
                className="relative flex gap-4 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
              >
                <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-clay-600/40 bg-cream-50 text-base font-bold text-clay-600 shadow-[0_0_0_6px_rgba(7,13,28,1)]">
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

      {/* ---------------------------------------------------------------- OFERTA */}
      <Section id="oferta">
        <div className="relative mx-auto max-w-xl">
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(50%_50%_at_50%_40%,rgba(220,195,154,0.12),transparent_70%)]"
            aria-hidden
          />
          <div className="relative rounded-3xl border border-clay-600/30 bg-white p-7 text-center sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay-600">
              Combo Completo
            </p>
            <h2 className="mt-3 text-balance text-2xl font-bold sm:text-3xl">
              Todos os {COMBO.segmentos} segmentos em um material
            </h2>

            <div className="my-8">
              <p className="text-sm text-ink-400">
                Comprando os nichos separados, sairia{" "}
                <span className="line-through decoration-ink-400">
                  {brl(NICHOS.reduce((s, n) => s + n.preco, 0))}
                </span>
              </p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
                {brl(COMBO.preco)}
              </p>
              <p className="mt-2 text-sm text-ink-500">
                pagamento único · ou parcelado no cartão
              </p>
            </div>

            <CtaButton href={CHECKOUT_COMBO} sub="Você recebe o acesso por e-mail">
              Comprar agora
            </CtaButton>

            <div className="mt-7 flex items-start gap-3 rounded-xl border border-cream-200 bg-cream-100 p-4 text-left">
              <IconShield className="mt-0.5 size-5 shrink-0 text-clay-600" />
              <p className="text-xs leading-relaxed text-ink-700">
                <strong className="text-ink-900">7 dias de garantia.</strong>{" "}
                Abra, confira os contatos e teste. Se não servir para você,
                devolvemos o valor integral — sem precisar justificar.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- NICHOS */}
      <section
        id="nichos"
        className="border-t border-cream-200 bg-cream-100 px-5 py-14 sm:px-8"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Eyebrow>Prefere só um segmento?</Eyebrow>
              <h2 className="text-xl font-bold sm:text-2xl">
                Leve apenas o nicho que você vende
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ink-500">
              Listas independentes por segmento, com pagamento pela Cakto.
            </p>
          </div>

          {/* linhas densas: 1 col no mobile, 2 no tablet, 3 no desktop.
              Nichos com página própria linkam para a rota (o link interno é o
              que dá ao Google um caminho até elas); os demais vão direto ao
              checkout, porque não têm volume que sustente uma landing. */}
          <div className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {NICHOS.map((n) => {
              const temPagina = SLUGS_COM_PAGINA.includes(n.slug);
              const Tag = temPagina ? Link : "a";
              const destino = temPagina
                ? { href: `/${n.slug}` }
                : { href: checkout(n.offerId) };
              return (
              <Tag
                key={n.slug}
                {...destino}
                title={n.chamada}
                className="group flex items-center gap-3 border-b border-cream-200 py-2.5 transition hover:border-clay-600/40"
              >
                <span className="w-11 shrink-0 text-right text-xs font-bold tabular-nums text-clay-600">
                  {n.contatos.toLocaleString("pt-BR")}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-ink-700 transition group-hover:text-ink-900">
                  {n.curto}
                </span>
                <span className="shrink-0 text-xs font-semibold text-ink-500 transition group-hover:text-clay-600">
                  {brl(n.preco)}
                </span>
                <IconArrow className="size-3.5 shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-clay-600" />
              </Tag>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- FAQ */}
      <Section id="faq">
        <div className="text-center">
          <Eyebrow>Antes de comprar</Eyebrow>
          <H2>Perguntas frequentes</H2>
        </div>
        <div className="mx-auto mt-10 max-w-2xl divide-y divide-cream-200 border-y border-cream-200">
          {FAQ.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink-900 transition hover:text-ink-900 [&::-webkit-details-marker]:hidden">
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
              <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-500">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------------- RODAPÉ */}
      <footer className="border-t border-cream-200 px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-xs leading-relaxed text-ink-400">
            Os contatos desta lista são comerciais e foram divulgados
            publicamente pelos próprios fornecedores. Não temos vínculo com eles
            e não respondemos por negociações, preços, prazos ou qualidade dos
            produtos. Perfis podem mudar ou sair do ar.
          </p>
          <p className="text-xs text-ink-400">
            Este material é uma lista de contatos. Não é curso e não promete
            resultado financeiro.
          </p>
          <p className="pt-2 text-xs text-ink-400">
            © {new Date().getFullYear()} · Combo pela Members · Listas avulsas pela Cakto ·
            Suporte: antoniogsouza.ag<span>@</span>gmail.com
          </p>
        </div>
      </footer>

      {/* ------------------------------------------------- BARRA FIXA (MOBILE) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-200 bg-cream-50/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="text-[0.65rem] leading-none text-ink-400">
              Combo completo
            </p>
            <p className="mt-1 text-lg font-extrabold leading-none text-ink-900">
              {brl(COMBO.preco)}
            </p>
          </div>
          <a
            href={CHECKOUT_COMBO}
            className="flex-1 rounded-lg bg-clay-600 px-4 py-3 text-center text-sm font-bold text-white transition active:translate-y-px"
          >
            Quero minha lista
          </a>
        </div>
      </div>
    </main>
  );
}
