"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Zap, ShieldCheck, MessageCircle } from "lucide-react";
import { COMBO, NICHOS, CHECKOUT_COMBO, brl, checkout, taxaPixCakto, totalPixAvulsa } from "@/data/produtos";

const ROTACAO_MS = 4200;

/** Os quatro produtos que giram no card principal — os de maior volume. */
const DESTAQUES = [
  {
    etiqueta: "Combo",
    nome: "Combo Completo",
    contatos: COMBO.contatos,
    preco: COMBO.preco,
    href: CHECKOUT_COMBO,
    detalhe: "Todos os 12 segmentos",
    chips: ["Feminina", "Masculina", "Calçados", "Infantil", "+8 segmentos"],
    /** faixa superior do card */
    acento: "from-clay-400 to-clay-600",
  },
  ...["fornecedores-do-bras", "moda-feminina", "calcados-bolsas-acessorios"].map(
    (slug, i) => {
      const n = NICHOS.find((x) => x.slug === slug)!;
      return {
        etiqueta: ["Recorte regional", "Moda feminina", "Acessórios"][i],
        nome: n.nome,
        contatos: n.contatos,
        preco: totalPixAvulsa(n.preco),
        href: checkout(n.offerId),
        detalhe: n.chamada,
        chips:
          slug === "fornecedores-do-bras"
            ? ["Brás", "18 grupos", "Atacado SP"]
            : slug === "moda-feminina"
              ? ["Brás", "Fortaleza", "Goiânia", "São Paulo"]
              : ["Calçados", "Bolsas", "Semijoias", "Bijuteria"],
        acento: [
          "from-sky-300 to-sky-500",
          "from-rose-300 to-rose-500",
          "from-emerald-300 to-emerald-500",
        ][i],
      };
    },
  ),
];

/** tons pastel das camadas de trás da pilha */
const CAMADAS = [
  { r: "rotate-[4deg]", c: "bg-clay-200", d: 1 },
  { r: "-rotate-[3deg]", c: "bg-sky-200", d: 2 },
  { r: "rotate-[1.5deg]", c: "bg-rose-200", d: 3 },
];

export default function Hero() {
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const reduzido = useRef(false);

  useEffect(() => {
    reduzido.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useEffect(() => {
    if (pausado || reduzido.current) return;
    const t = setInterval(
      () => setAtivo((p) => (p + 1) % DESTAQUES.length),
      ROTACAO_MS,
    );
    return () => clearInterval(t);
  }, [pausado]);

  const irPara = useCallback((i: number) => {
    setAtivo(i);
    setPausado(true);
  }, []);

  const atual = DESTAQUES[ativo];

  return (
    <header className="relative isolate min-h-[100svh] w-full overflow-hidden">
      {/* ---------------------------------------------------------- FUNDO */}
      <Image
        src="/fornecedores/img/hero-arara.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* lavagem creme: clareia a foto e garante leitura do texto escuro */}
      <div className="absolute inset-0 -z-10 bg-cream-50/78" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-50/70 via-cream-50/55 to-cream-50"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-1/3 -z-10 h-[36rem] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(220,155,120,0.16),transparent_70%)]"
        aria-hidden
      />

      {/* ------------------------------------------------- NAV FLUTUANTE */}
      <div className="absolute inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
        <nav className="flex w-full max-w-3xl items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 px-4 py-2.5 shadow-[0_8px_30px_-12px_rgba(35,41,55,0.18)] backdrop-blur-md sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-clay-600">
              <span className="size-3 rounded-full border-2 border-cream-50" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink-900">
              Fornecedores <span className="font-normal text-ink-400">2026</span>
            </span>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <a
              href="#o-que-recebe"
              className="text-sm text-ink-500 transition-colors hover:text-ink-900"
            >
              O que é
            </a>
            <a
              href="#nichos"
              className="text-sm text-ink-500 transition-colors hover:text-ink-900"
            >
              Nichos
            </a>
            <a
              href="#faq"
              className="text-sm text-ink-500 transition-colors hover:text-ink-900"
            >
              Dúvidas
            </a>
          </div>

          <a
            href={CHECKOUT_COMBO}
            className="flex items-center gap-1 rounded-lg bg-clay-600 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-clay-500"
          >
            Comprar
            <ArrowRight className="size-3.5" />
          </a>
        </nav>
      </div>

      {/* ------------------------------------------------------ CONTEÚDO */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
        <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-clay-600">
          Lista de fornecedores · Edição 2026
        </p>

        <h1 className="text-balance text-center text-4xl font-light leading-[1.05] tracking-tight text-ink-900 sm:text-6xl xl:text-7xl">
          {COMBO.contatos.toLocaleString("pt-BR")} registros,
          <br />
          <span className="font-semibold text-clay-600">
            12 segmentos de atacado
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-center text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
          Peça duas cotações e compare o custo com frete antes de repor o estoque.
          O PDF do combo reúne 1.675 registros com link e seis sem link.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={CHECKOUT_COMBO}
            className="group flex items-center gap-2 rounded-xl bg-clay-600 px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_34px_-14px_rgba(173,97,64,0.75)] transition hover:bg-clay-500 hover:shadow-[0_16px_40px_-14px_rgba(173,97,64,0.85)] active:translate-y-px"
          >
            Comprar por {brl(COMBO.preco)}
            <Zap className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="size-3 text-clay-600" /> PDF na Members
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3 text-clay-600" /> 7 dias de garantia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="size-3 text-sage-500" /> Pix ou cartão
            </span>
          </div>
        </div>

        {/* -------------------------------------------- CARDS EMPILHADOS */}
        <div
          className="relative mt-14 w-full max-w-2xl"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          {CAMADAS.map((l, i) => (
            <div
              key={i}
              aria-hidden
              className={`absolute inset-0 ${l.r} transition-transform duration-1000 ease-out`}
            >
              <div
                className={`h-full w-full rounded-3xl ${l.c} shadow-[0_12px_40px_-20px_rgba(35,41,55,0.45)] transition-all duration-1000 ${
                  ativo === l.d ? "scale-[1.04] opacity-100" : "opacity-70"
                }`}
              />
            </div>
          ))}

          {/* card principal */}
          <a
            href={atual.href}
            className="group relative z-10 block overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-[0_20px_50px_-24px_rgba(35,41,55,0.4)] transition-transform duration-500 hover:scale-[1.015]"
          >
            <div
              className={`h-1.5 w-full bg-gradient-to-r ${atual.acento} transition-all duration-700`}
            />
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-clay-100 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-clay-600">
                    {atual.etiqueta}
                  </span>
                  <h2 className="mt-3 text-base font-bold text-ink-900 sm:text-2xl">
                    {atual.nome}
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">{atual.detalhe}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-3xl font-extrabold leading-none tabular-nums text-clay-600 sm:text-4xl">
                    {atual.contatos.toLocaleString("pt-BR")}
                  </p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-ink-400">
                    registros
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {atual.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-lg bg-cream-100 px-2.5 py-1 text-xs text-ink-500"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-cream-200 pt-5">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-wider text-ink-400">
                    {atual.href === CHECKOUT_COMBO ? "Combo na Members" : "Total no Pix"}
                  </p>
                  <p className="text-xl font-extrabold text-ink-900 sm:text-2xl">
                    {brl(atual.preco)}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 rounded-lg bg-cream-100 px-4 py-2.5 text-sm font-semibold text-ink-900 transition group-hover:bg-cream-200">
                  Ver esta lista
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </div>
          </a>

          <p className="relative mt-5 text-center text-xs text-ink-700">
            {atual.href === CHECKOUT_COMBO
              ? "Antes de pagar, confira o valor final do combo na Members."
              : <>Inclui {taxaPixCakto} de taxa de serviço da Cakto. Adicionais são opcionais.</>}
          </p>

          {/* indicadores */}
          <div className="relative mt-7 flex items-center justify-center gap-2.5">
            {DESTAQUES.map((d, i) => (
              <button
                key={d.nome}
                onClick={() => irPara(i)}
                aria-label={`Ver ${d.nome}`}
                aria-current={ativo === i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  ativo === i
                    ? "w-7 bg-clay-500"
                    : "w-2 bg-cream-300 hover:bg-clay-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
