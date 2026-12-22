"use client";

import { useState } from "react";
import { CatalogSections } from "@/components/ui/catalog-sections";
import { CommerceHero } from "@/components/ui/loja-labs-hero";

export default function Home() {
  const [query, setQuery] = useState("");
  return (
    <main className="shop min-h-screen">
      <CommerceHero query={query} onSearch={setQuery} />
      <CatalogSections query={query} clear={() => setQuery("")} />
    </main>
  );
}
