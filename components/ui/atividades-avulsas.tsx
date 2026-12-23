import { CatalogRail } from "./catalog-rail";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Item } from "@/lib/catalog";

export function AtividadesAvulsas({ items }: { items: Item[] }) {
  return (
    <section className="aisle" id="gratis">
      <h2>Conteúdo grátis</h2>
      <CatalogRail
        className="activities"
        title="Atividades gratuitas"
        key={items.map((item) => item.id).join(",")}
      >
        {items.map((item) => (
          <li key={item.id}>
            <a href={item.href}>
              <Image src={item.image} width={762} height={506} alt="" />
              <small>{item.tag}</small>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span>
                {item.cta} <ArrowRight />
              </span>
            </a>
          </li>
        ))}
      </CatalogRail>
    </section>
  );
}
