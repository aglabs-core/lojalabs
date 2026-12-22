"use client";

import Link from "next/link";
import { flushSync } from "react-dom";
import { useState } from "react";
import { Barlow_Condensed } from "next/font/google";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Gift,
  Headset,
  Layers,
  LayoutGrid,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  Tags,
  Zap,
} from "lucide-react";
import { PRODUCTS, PACKS, WHATSAPP_URL } from "@/lib/catalog";
import "./store.css";

const display = Barlow_Condensed({ subsets: ["latin"], weight: "800" });
const product = (name: string) => PRODUCTS.find((p) => p.name === name)!;
const travel = product("Viajeki");
const barber = product("Barberias");
const video = PACKS.find((p) => p.name === "Cortes Virais")!;
const campaigns = [
  {
    item: product("AG LABS App"),
    art: "creative",
    title: "Crie com",
    accent: "IA",
    copy: "Gere imagens, vídeos e músicas com 120 créditos grátis.",
    action: "Criar agora",
  },
  {
    item: travel,
    art: "travel",
    title: "Viaje com",
    accent: "IA",
    copy: travel.description,
    action: travel.cta,
  },
  {
    item: barber,
    art: "barber",
    title: "Agenda",
    accent: "online",
    copy: barber.description,
    action: barber.cta,
  },
  {
    item: video,
    art: "video",
    title: "Cortes",
    accent: "virais",
    copy: video.description,
    action: "Ver pack",
  },
];
const features = [
  [Gift, "Opções grátis", "Comece sem pagar"],
  [Zap, "Acesso direto", "No site de cada produto"],
  [Tags, "Preços visíveis", "Compare os planos"],
  [Headset, "Atendimento", "Fale pelo WhatsApp"],
] as const;

export function CommerceHero({
  query,
  onSearch,
}: {
  query: string;
  onSearch: (term: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const slide = campaigns[index];
  const move = (delta: number) =>
    setIndex((index + delta + campaigns.length) % campaigns.length);
  return (
    <div className="store">
      <header>
        <div className="wrap topbar">
          <Link
            onClick={() => onSearch("")}
            href="/"
            className={display.className + " brand"}
          >
            <ShoppingBag />
            LOJA<span>LABS</span>
          </Link>
          <label className="finder">
            <input
              type="search"
              placeholder="O que você procura?"
              aria-label="Buscar na loja"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") onSearch("");
              }}
            />
            <Search size={20} />
          </label>
          <a href={WHATSAPP_URL} className="support">
            <Headset />
            Atendimento
          </a>
        </div>
        <nav
          aria-label="Categorias"
          className="wrap"
          onClick={() => flushSync(() => onSearch(""))}
        >
          <a href="#destaques">
            <Sparkles />
            Destaques
          </a>
          <a href="#produtos">
            <LayoutGrid />
            Produtos
          </a>
          <a href="#servicos">
            <Layers />
            Serviços
          </a>
          <a href="#packs">
            <Package />
            Avulsos
          </a>
          <a href="https://aglabs.ia.br/blog">
            <BookOpen />
            Blog
          </a>
        </nav>
      </header>
      {!query.trim() && (
        <>
          <section
            id="destaques"
            aria-label="Destaques"
            className={"campaign " + slide.art}
            style={{ backgroundImage: "url(/cards/" + slide.art + ".webp)" }}
          >
            <div className="wrap" aria-live="polite">
              <strong>{slide.item.name}</strong>
              <h1 className={display.className}>
                {slide.title} <em>{slide.accent}</em>
              </h1>
              <p>{slide.copy}</p>
              <a className="buy" href={slide.item.href}>
                {slide.action}
                <ArrowRight size={18} />
              </a>
            </div>
            <button
              className="prev"
              onClick={() => move(-1)}
              aria-label="Anterior"
            >
              <ChevronLeft />
            </button>
            <button
              className="next"
              onClick={() => move(1)}
              aria-label="Próximo"
            >
              <ChevronRight />
            </button>
            <div className="dots">
              {campaigns.map(({ item }, i) => (
                <button
                  key={item.name}
                  aria-label={item.name}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </section>
          <div className="benefits">
            <div className="wrap">
              {features.map(([Icon, title, sub]) => (
                <div key={title}>
                  <Icon />
                  <div>
                    <b>{title}</b>
                    {sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="wrap promos">
            {campaigns.slice(1).map(({ item, art }, i) => (
              <a
                key={art}
                href={item.href}
                style={{ backgroundImage: "url(/cards/" + art + ".webp)" }}
              >
                <small>{["Viagens", "Barbearias", "Vídeos"][i]}</small>
                <b className={display.className}>{item.name}</b>
                <span>
                  Conferir <ArrowRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
