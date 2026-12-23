"use client";
import { CatalogRail } from "./catalog-rail";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronsRight,
  Heart,
  PackageOpen,
  SearchX,
  X,
} from "lucide-react";
import {
  ACTIVITIES,
  PACKS,
  PRODUCTS,
  SERVICES,
  PURCHASE_HELP,
  type Item,
} from "@/lib/catalog";
import { AtividadesAvulsas } from "./atividades-avulsas";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

type Favorites = { saved: string[]; toggle: (id: string) => void };
type CatalogProps = Favorites & {
  query: string;
  clear: () => void;
  savedOnly: boolean;
};

function Details({ item, close }: { item: Item; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="detail-name"
      onClose={(e) => {
        if (!e.currentTarget.open) close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <article className="detail">
        <button
          className="close"
          aria-label="Fechar detalhes"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Image src={item.image} alt="" width={360} height={480} />
        <div>
          <small>{item.tag}</small>
          <h2 id="detail-name">{item.name}</h2>
          <p>{item.description}</p>
          <strong>{item.price}</strong>
          {item.priceNote && (
            <p className="conditions">
              {item.priceNote}{" "}
              {item.feesHref && (
                <a
                  href={item.feesHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consulte a política de taxas.
                </a>
              )}
            </p>
          )}
          {!item.cta && item.href.includes("members.ia.br/marketplace/") && (
            <p className="conditions">
              Compra única pela Members. Confira a oferta antes de pagar.
            </p>
          )}
          <a
            href={item.href}
            className="cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.cta ??
              (item.href.includes("members.ia.br/marketplace/")
                ? "Ver na Members"
                : "Conhecer serviço")}{" "}
            <ArrowUpRight />
          </a>
          {item.infoHref && (
            <a className="more" href={item.infoHref}>
              Sobre o aplicativo
            </a>
          )}
        </div>
      </article>
    </dialog>
  );
}

function Price({ item }: { item: Item }) {
  const [main, extra] = item.price!.split(" · ");
  return (
    <span className="price">
      <b>
        {main.startsWith("A partir de ") && <small>A partir de </small>}
        {main.replace(/^A partir de /, "")}
      </b>
      {extra && <span>{extra}</span>}
      {item.feesHref && <span>+ tarifas do processador</span>}
    </span>
  );
}

function Shelf({
  items,
  kind,
  title,
  saved,
  toggle,
  open,
}: {
  items: Item[];
  kind: "produtos" | "servicos" | "packs";
  title: string;
  open: (item: Item) => void;
} & Favorites) {
  if (!items.length) return null;
  const service = kind === "servicos";
  return (
    <section id={kind} className="aisle">
      <h2>{title}</h2>
      {kind === "packs" && (
        <p className="subtitle">Compra única pela Members</p>
      )}
      <CatalogRail
        className="shelf"
        title={title}
        key={items.map((item) => item.id).join(",")}
      >
        {items.map((item) => {
          const liked = saved.includes(item.id);
          const featured = kind === "produtos" && !!item.badge;
          return (
            <li key={item.id} className={featured ? "featured" : undefined}>
              <a
                href={item.href}
                className="card"
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  open(item);
                }}
                aria-label={"Ver detalhes de " + item.name + " — " + item.price}
              >
                <span className="cover">
                  {featured && item.banner ? (
                    <picture>
                      <source media="(max-width: 760px)" srcSet={item.image} />
                      <Image
                        src={item.banner}
                        width={2172}
                        height={724}
                        alt=""
                      />
                    </picture>
                  ) : (
                    <Image src={item.image} width={620} height={830} alt="" />
                  )}
                  {item.badge && <span className="badge">{item.badge}</span>}
                </span>
                <span className="card-body">
                  <strong>{item.name}</strong>
                  <span className="tagline">{item.tag}</span>
                  {featured && (
                    <span className="summary">{item.description}</span>
                  )}
                  <Price item={item} />
                  <span className="inspect">
                    {service ? "Ver serviço" : "Ver detalhes"} <ArrowRight />
                  </span>
                </span>
              </a>
              <button
                onClick={() => toggle(item.id)}
                title={
                  liked ? "Remover dos favoritos" : "Adicionar aos favoritos"
                }
                aria-label={"Favoritar " + item.name}
                className="heart"
                aria-pressed={liked}
              >
                <Heart fill={liked ? "currentColor" : "none"} />
              </button>
            </li>
          );
        })}
      </CatalogRail>
      {kind === "packs" && (
        <a href={PURCHASE_HELP} className="help">
          <PackageOpen /> Já comprou? Veja como acessar o material{" "}
          <ArrowUpRight />
        </a>
      )}
    </section>
  );
}

export function CatalogSections({
  query,
  clear,
  savedOnly,
  saved,
  toggle,
}: CatalogProps) {
  const [details, setDetails] = useState<Item | null>(null);
  const term = normalize(query.trim());
  const matches = (item: Item, keywords = "") => {
    if (savedOnly) return saved.includes(item.id);
    const text = normalize(
      [
        item.name,
        item.tag,
        item.description,
        item.price,
        item.priceNote,
        item.cta,
        keywords,
      ].join(" "),
    );
    return term
      .split(/\s+/)
      .every((word) =>
        word === "ia"
          ? /\bia\b|inteligencia artificial/.test(text)
          : text.includes(word),
      );
  };
  const products = PRODUCTS.filter((item) => matches(item, "aplicativos apps"));
  const services = SERVICES.filter((item) => matches(item, "serviços"));
  const packs = PACKS.filter(
    (item) => item.price && matches(item, "materiais avulsos"),
  );
  const finds = PACKS.find((item) => !item.price && matches(item));
  const free = ACTIVITIES.filter(
    (item) => !savedOnly && matches(item, "grátis gratuito gratuita"),
  );
  const count =
    products.length +
    services.length +
    packs.length +
    free.length +
    Number(!!finds);
  const props = { open: setDetails, saved, toggle };
  return (
    <div className="wrap catalog">
      {(term || savedOnly) && (
        <div className="results">
          <h1 role="status">
            {savedOnly
              ? "Favoritos (" + count + ")"
              : count +
                " resultado" +
                (count === 1 ? "" : "s") +
                " para “" +
                query.trim() +
                "”"}
          </h1>
          <button onClick={clear}>
            <X /> {savedOnly ? "Ver toda a loja" : "Limpar busca"}
          </button>
        </div>
      )}
      {!count && (
        <div className="empty">
          {savedOnly ? <Heart /> : <SearchX />}
          <p>
            {savedOnly
              ? "Toque no coração de um produto para salvá-lo neste navegador."
              : "Tente outro nome ou procure por viagem, vídeos ou sites."}
          </p>
        </div>
      )}
      <Shelf
        {...props}
        kind="produtos"
        title="Produtos digitais"
        items={products}
      />
      <Shelf
        {...props}
        kind="servicos"
        title="Serviços para empresas"
        items={services}
      />
      <Shelf {...props} kind="packs" title="Materiais avulsos" items={packs} />
      {free.length > 0 && <AtividadesAvulsas items={free} />}
      {finds && (
        <a
          id="achadinhos"
          href={finds.href}
          rel="sponsored noopener noreferrer"
          target="_blank"
        >
          <Image src={finds.image} alt="" width={1600} height={533} />
          <div>
            <h2>Achadinhos</h2>
            <p>{finds.description}</p>
            <span className="cta">
              Ver seleção <ChevronsRight />
            </span>
          </div>
        </a>
      )}
      {details && <Details item={details} close={() => setDetails(null)} />}
    </div>
  );
}
