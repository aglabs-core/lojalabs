import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Zap, ShieldCheck, MessageCircle } from "lucide-react";

import { PAGINAS, SLUGS_COM_PAGINA } from "@/data/paginas";
import { NICHOS, COMBO, CHECKOUT_COMBO, brl, checkout, taxaPixCakto, totalPixAvulsa } from "@/data/produtos";
import { Section, Eyebrow, H2, AccentRule } from "@/components/primitives";
import {
  AmostraFormato,
  ComoFunciona,
  CaixaOferta,
  Faq,
  Rodape,
  BarraFixa,
} from "@/components/secoes";
import { IconCheck } from "@/components/icons";
import { url } from "@/lib/site";

/** FAQ comum a todas as páginas; cada nicho acrescenta as suas. */
const FAQ_BASE = [
  {
    q: "Os contatos respondem mesmo?",
    a: "O prazo de resposta varia. Perfis e telefones podem mudar. Compare pelo menos duas cotações antes de escolher.",
  },
  {
    q: "Preciso de CNPJ para comprar no atacado?",
    a: "Cada fornecedor define suas condições. Confirme se vende para pessoa física, qual é o pedido mínimo e quanto custa enviar ao seu CEP.",
  },
  {
    q: "Como recebo depois de pagar?",
    a: "Informe seu e-mail na compra. Após a aprovação, consulte as instruções da Cakto e confira a pasta de spam.",
  },
  {
    q: "E se não for para mim?",
    a: "Você tem 7 dias de garantia. Se achar que não serve, é só pedir o reembolso dentro desse prazo e devolvemos o valor integral.",
  },
];

export function generateStaticParams() {
  return SLUGS_COM_PAGINA.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = PAGINAS[slug];
  if (!c) return {};

  return {
    title: c.seoTitle,
    description: c.seoDesc,
    alternates: { canonical: url(`/${slug}`) },
    openGraph: {
      title: c.seoTitle,
      description: c.seoDesc,
      url: url(`/${slug}`),
      type: "website",
      locale: "pt_BR",
    },
  };
}

export default async function PaginaNicho({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = PAGINAS[slug];
  const n = NICHOS.find((x) => x.slug === slug);
  if (!c || !n) notFound();

  const faq = [...c.faq, ...FAQ_BASE];
  const maiorQuebra = Math.max(...c.quebra.map((q) => q.n));


  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: n.nome,
        description: c.seoDesc,
        url: url(`/${slug}`),
        brand: { "@type": "Brand", name: "Fornecedores 2026" },
        offers: {
          "@type": "Offer",
          price: totalPixAvulsa(n.preco).toFixed(2),
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
          url: checkout(n.offerId),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: url("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: n.nome,
            item: url(`/${slug}`),
          },
        ],
      },
    ],
  };

  const outros = NICHOS.filter(
    (x) => x.slug !== slug && SLUGS_COM_PAGINA.includes(x.slug),
  );

  return (
    <main className="pb-28 sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ------------------------------------------------------------- HERO */}
      <header className="relative isolate overflow-hidden px-5 pb-16 pt-6 sm:px-8 sm:pb-20">
        <Image
          src="/fornecedores/img/hero-arara.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-cream-50/82" aria-hidden />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-50/75 via-cream-50/60 to-cream-50"
          aria-hidden
        />

        <div className="mx-auto w-full max-w-5xl">
          {/* migalha — devolve o usuário para a raiz e ajuda o rastreador */}
          <nav
            aria-label="Você está em"
            className="mb-10 flex items-center gap-2 text-xs text-ink-500"
          >
            <Link href="/" className="transition hover:text-clay-600">
              Todas as listas
            </Link>
            <span aria-hidden className="text-ink-400">
              /
            </span>
            <span className="text-ink-900">{n.nome}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-clay-600">
                Lista de fornecedores · Edição 2026
              </p>
              <h1 className="text-balance text-4xl font-light leading-[1.06] tracking-tight text-ink-900 sm:text-5xl xl:text-6xl">
                {c.h1}
                <br />
                <span className="font-semibold text-clay-600">
                  {c.h1Destaque}
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
                {c.sub}
              </p>

              <div className="mt-8 flex flex-col items-start gap-3">
                <a
                  href={checkout(n.offerId)}
                  className="group flex items-center gap-2 rounded-xl bg-clay-600 px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_34px_-14px_rgba(157,85,51,0.75)] transition hover:bg-clay-500 active:translate-y-px"
                >
                  Ver lista · {brl(totalPixAvulsa(n.preco))} no Pix
                  <Zap className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <p className="text-xs text-ink-700">Lista de {brl(n.preco)} + {taxaPixCakto} de taxa de serviço da Cakto. Adicionais são opcionais.</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="size-3 text-clay-600" /> Lista em PDF
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3 text-clay-600" /> 7 dias de
                    garantia
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="size-3 text-sage-500" /> Pagamento na Cakto
                  </span>
                </div>
              </div>
            </div>

            {/* cartão-resumo */}
            <div className="rounded-3xl border border-cream-200 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(35,41,55,0.45)] sm:p-7">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-3xl font-extrabold leading-none tabular-nums text-clay-600 sm:text-5xl">
                    {n.contatos.toLocaleString("pt-BR")}
                  </p>
                  <p className="mt-1.5 text-xs uppercase tracking-wider text-ink-400">
                    registros
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-ink-900">
                    {brl(totalPixAvulsa(n.preco))}
                  </p>
                  <p className="text-[0.65rem] text-ink-400">total no Pix</p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-cream-200 pt-5">
                {[
                  "Canais variam por fornecedor",
                  "Lista por nicho ou região",
                  "PDF que abre no celular",
                  "Sem mensalidade e sem renovação",
                ].map((i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-clay-100 text-clay-600">
                      <IconCheck className="size-2.5" />
                    </span>
                    <span className="text-sm text-ink-700">{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <AccentRule className="opacity-40" />

      {/* ------------------------------------------------------- PARA QUEM É */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow>Para quem é</Eyebrow>
            <H2>Essa lista foi feita para você se…</H2>
            <ul className="mt-7 space-y-3.5">
              {c.paraQuem.map((item) => (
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
            <p className="mt-6 text-sm leading-relaxed text-ink-500">
              Escolha os fornecedores que combinam com a sua loja. Use o canal
              disponível para pedir catálogo, valores e prazo de entrega.
            </p>
          </div>
          <AmostraFormato />
        </div>
      </Section>

      {/* ---------------------------------------------------------- A QUEBRA */}
      <section className="border-y border-cream-200 bg-cream-100 px-5 py-12 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <Eyebrow>{c.quebraTitulo}</Eyebrow>
          <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">
            Veja como a lista está dividida
          </h2>
          <p className="mt-2 text-sm text-ink-500">
            Cada linha conta como um registro. A mesma empresa pode aparecer mais de uma vez.
          </p>

          <ul className="mt-7 space-y-1.5">
            {c.quebra.map((q) => (
              <li key={q.nome} className="flex items-center gap-3">
                <span className="w-44 shrink-0 text-sm text-ink-700 sm:w-56">
                  {q.nome}
                </span>
                <span
                  className="h-2 rounded-full bg-clay-300"
                  style={{ width: `${Math.max(4, (q.n / maiorQuebra) * 100)}%` }}
                  aria-hidden
                />
                <span className="ml-auto shrink-0 text-sm font-bold tabular-nums text-clay-600">
                  {q.n}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ComoFunciona />

      {/* ----------------------------------------------------------- OFERTA */}
      <Section id="oferta">
        <CaixaOferta
          titulo={n.nome}
          preco={n.preco}
          href={checkout(n.offerId)}
          nota="Adicionais são opcionais. Confira os itens no resumo antes de pagar."
        />
      </Section>

      {/* ------------------------------------------------------ UPSELL COMBO */}
      <section className="border-y border-cream-200 bg-cream-100 px-5 py-12 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
          <div className="flex-1">
            <Eyebrow>Vende mais de um segmento?</Eyebrow>
            <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">
              O Combo Completo tem{" "}
              {COMBO.contatos.toLocaleString("pt-BR")} registros
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Os {COMBO.segmentos} segmentos em um material só, por{" "}
              {brl(COMBO.preco)} na Members. Os recortes podem ter referências
              em comum. Se já tem uma lista, compare o conteúdo antes de comprar outra.
            </p>
          </div>
          <a
            href={CHECKOUT_COMBO}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-clay-300 bg-white px-6 py-3.5 text-sm font-bold text-clay-600 transition hover:bg-clay-100"
          >
            Combo por {brl(COMBO.preco)}
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      <Faq itens={faq} />

      {/* ------------------------------------------------------ OUTRAS LISTAS */}
      <section className="border-t border-cream-200 px-5 py-12 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <Eyebrow>Outras listas</Eyebrow>
          <h2 className="text-xl font-bold text-ink-900">
            Compare os recortes por segmento ou região
          </h2>
          <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {outros.map((o) => (
              <Link
                key={o.slug}
                href={`/${o.slug}`}
                className="group flex items-center gap-3 border-b border-cream-200 py-2.5 transition hover:border-clay-300"
              >
                <span className="w-11 shrink-0 text-right text-xs font-bold tabular-nums text-clay-600">
                  {o.contatos.toLocaleString("pt-BR")}
                </span>
                <span className="min-w-0 flex-1 text-sm text-ink-700 transition group-hover:text-ink-900">
                  {o.curto}
                </span>
                <span className="shrink-0 text-xs font-semibold text-ink-500">
                  {brl(totalPixAvulsa(o.preco))} <span className="block text-right">no Pix</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Rodape />
      <BarraFixa rotulo={n.curto} preco={n.preco} href={checkout(n.offerId)} />
    </main>
  );
}
