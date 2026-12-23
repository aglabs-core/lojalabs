"use client";

import Image from "next/image";
import { DadosComerciais } from "@/components/dados-comerciais";
import { flushSync } from "react-dom";
import { useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Gift,
  Headset,
  Heart,
  LayoutGrid,
  PackageOpen,
  Search,
  ShoppingBag,
  Sparkles,
  Tags,
  Zap,
} from "lucide-react";
import { PACKS, PRODUCTS, PURCHASE_HELP, WHATSAPP_URL } from "@/lib/catalog";

const categories = [
  ["Destaques", "#destaques", Sparkles],
  ["Produtos", "#produtos", LayoutGrid],
  ["Serviços", "#servicos", BriefcaseBusiness],
  ["Materiais", "#packs", PackageOpen],
  ["Grátis", "#gratis", Gift],
  ["Achadinhos", "#achadinhos", Tags],
  ["Blog", "https://aglabs.ia.br/blog", BookOpen],
] as const;
const benefits = [
  [Gift, "Conteúdo grátis", "Sem cadastro", "#gratis"],
  [Zap, "Acesso direto", "Apps e ferramentas", "#produtos"],
  [ShoppingBag, "Compra única", "Materiais na Members", "#packs"],
  [Headset, "Atendimento", "Fale pelo WhatsApp", WHATSAPP_URL],
] as const;

const tom = PRODUCTS.find((p) => p.id === "tom-crm")!;
const app = PRODUCTS.find((p) => p.id === "aglabs")!;
const trip = PRODUCTS.find((p) => p.id === "viajeki")!;
const barber = PRODUCTS.find((p) => p.id === "barberias")!;
const clips = PACKS.find((p) => p.id === "cortes")!;
const slides = [
  {
    item: tom,
    title: "Venda no",
    accent: "WhatsApp",
    copy:
      "Organize conversas, contatos e vendas da equipe. Comece grátis ou adicione o Tom com IA.",
    src: tom.banner!,
  },
  {
    item: app,
    title: "Crie com",
    accent: "IA",
    copy:
      "Gere imagens, vídeos e músicas com " + app.price.split(" · ")[0] + ".",
    src: "/loja/studio.webp",
  },
  {
    item: trip,
    title: "Viaje com",
    accent: "IA",
    copy: "Monte um roteiro dia a dia e planeje a viagem com seu grupo.",
    src: "/loja/viagem-banner.webp",
  },
  {
    item: barber,
    title: "Agenda",
    accent: "online",
    copy:
      "Organize os horários da sua barbearia com " +
      barber.price.split(" · ")[1] +
      ".",
    src: "/loja/barber-banner.webp",
  },
  {
    item: clips,
    title: "Cortes",
    accent: "Virais",
    copy: "Aulas e links de vídeos para quem cria conteúdo nas redes sociais.",
    src: "/loja/cortes-banner.webp",
  },
];

function Brand() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 56 40" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 10h52l-5 28H14l2-7h-5l-4-6h17l1-2H8l-4-6h23l1-2H3z"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          d="M23 13C26-2 43-2 41 13"
        />
        <path fill="#130c1a" d="M32 15h7l-5 7h8L27 35l4-9h-6z" />
      </svg>
      <span>Loja</span>Labs
    </span>
  );
}

function Showcase() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const move = (delta: number) =>
    setIndex((value) => (value + delta + slides.length) % slides.length);
  const slide = slides[index];
  return (
    <>
      <section
        className={"campaign " + slide.item.id}
        aria-label="Destaques"
        aria-roledescription="carrossel"
        id="destaques"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 65) move(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <Image
          className="scene"
          src={slide.src}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
        />
        {slide.item.id === "aglabs" && (
          <div className="gallery" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                style={{ backgroundPositionX: (100 * i) / 7 + "%" }}
              />
            ))}
          </div>
        )}
        <div
          className="headline"
          aria-live="polite"
          aria-atomic="true"
          key={index}
        >
          <p className="eyebrow">{slide.item.name}</p>
          <h1>
            {slide.title} <em>{slide.accent}</em>
          </h1>
          <p className="intro">{slide.copy}</p>
          <a href={slide.item.href} className="cta">
            {slide.item.cta ?? "Ver na Members"} <ChevronsRight />
          </a>
        </div>
        <button
          className="prev"
          aria-label="Destaque anterior"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="next"
          aria-label="Próximo destaque"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
        <div className="dots">
          {slides.map(({ item }, i) => (
            <button
              key={item.id}
              aria-label={item.name}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>
      <div className="benefits">
        <div className="wrap">
          {benefits.map(([Icon, title, copy, href]) => (
            <a href={href} key={title}>
              <Icon />
              <span>
                <b>{title}</b>
                {copy}
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="wrap deals">
        {[trip, barber].map((item, i) => (
          <a key={item.id} href={item.href} className={"deal " + item.id}>
            <span className="boxart">
              <Image src={item.image} alt="" width={621} height={830} />
            </span>
            <span className="deal-copy">
              <small>
                {i ? "Gestão para barbearias" : "Planejador de viagens"}
              </small>
              <b>{item.name}</b>
              <span>{item.price.split(" · ")[1]}</span>
              <span className="cta">
                {item.cta} <ChevronsRight />
              </span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}

type HeaderProps = {
  query: string;
  onSearch: (q: string) => void;
  savedOnly: boolean;
  showSaved: () => void;
  count: number;
};
export function CommerceHero({
  query,
  onSearch,
  savedOnly,
  showSaved,
  count,
}: HeaderProps) {
  return (
    <>
      <header className="mast" id="topo">
        <div className="wrap topbar">
          <div className="top-left">
            <a
              className="utility"
              href={WHATSAPP_URL}
              aria-label="Atendimento pelo WhatsApp"
            >
              <Headset />
              <span>Atendimento</span>
            </a>
            <label className="finder">
              <Search />
              <input
                type="search"
                aria-label="Buscar na loja"
                placeholder="O que você procura?"
                value={query}
                onChange={(e) => onSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onSearch("");
                }}
              />
            </label>
          </div>
          <a
            href="#topo"
            aria-label="Loja Labs, início"
            onClick={() => onSearch("")}
          >
            <Brand />
          </a>
          <div className="top-right">
            <a
              className="utility"
              href={PURCHASE_HELP}
              aria-label="Ajuda para acessar minhas compras na Members"
            >
              <ShoppingBag />
              <span>Ajuda com compras</span>
            </a>
            <button
              className="utility"
              title="Favoritos"
              aria-label={"Favoritos, " + count}
              aria-pressed={savedOnly}
              onClick={showSaved}
            >
              <Heart />
              <span>Favoritos</span>
              <b>{count}</b>
            </button>
          </div>
        </div>
        <nav
          className="wrap category"
          aria-label="Categorias"
          onClick={() => flushSync(() => onSearch(""))}
        >
          {categories.map(([name, href, Icon]) => (
            <a key={name} href={href}>
              <Icon />
              {name}
            </a>
          ))}
        </nav>
      </header>
      {!query.trim() && !savedOnly && <Showcase />}
    </>
  );
}

export function StoreFooter({ clear }: { clear: () => void }) {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <a href="#topo" onClick={clear}>
            <Brand />
          </a>
          <p>Produtos digitais e serviços da AG LABS.</p>
          <a className="contact" href={WHATSAPP_URL}>
            <Headset /> Atendimento pelo WhatsApp
          </a>
        </div>
        <nav aria-label="Explorar" onClick={() => flushSync(clear)}>
          <b>Explorar</b>
          {categories.slice(1, 6).map(([name, href]) => (
            <a key={name} href={href}>
              {name}
            </a>
          ))}
        </nav>
        <nav aria-label="Ajuda">
          <b>Atendimento</b>
          <a href={PURCHASE_HELP}>Acessar compras na Members</a>
          <a href={WHATSAPP_URL}>Tirar dúvidas</a>
          <a href="https://members.ia.br/politica-de-taxas">Taxas da Members</a>
        </nav>
        <nav aria-label="AG LABS">
          <b>AG LABS</b>
          <a href="https://aglabs.ia.br/">
            Site da AG LABS <ArrowUpRight />
          </a>
          <a href="https://aglabs.ia.br/blog">Blog</a>
          <a href="https://bio.aglabs.ia.br/">Redes sociais</a>
        </nav>
      </div>
      <div className="wrap copyright">
        <DadosComerciais />
        © AG LABS Intelligence LTDA
        <a href="#topo">
          Voltar ao topo <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
