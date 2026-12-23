"use client";

import { useState, useSyncExternalStore } from "react";
import { CatalogSections } from "@/components/ui/catalog-sections";
import { CommerceHero, StoreFooter } from "@/components/ui/loja-labs-hero";
import { STORE_ITEMS } from "@/lib/catalog";
import "@/components/ui/store.css";

const storageKey = "lojalabs:favoritos";
function readSaved() {
  try {
    return localStorage.getItem(storageKey) || "";
  } catch {
    return "";
  }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("favorites", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("favorites", update);
  };
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [session, setSession] = useState<string>();
  const stored = useSyncExternalStore(subscribe, readSaved, () => "");
  const ids = (session ?? stored).split(",");
  const saved = STORE_ITEMS.filter((item) => ids.includes(item.id)).map(
    (item) => item.id,
  );
  function toggle(id: string) {
    const next = (
      saved.includes(id)
        ? saved.filter((value) => value !== id)
        : [...saved, id]
    ).join(",");
    try {
      localStorage.setItem(storageKey, next);
      window.dispatchEvent(new Event("favorites"));
    } catch {
      setSession(next);
    }
  }
  function search(text: string) {
    setSavedOnly(false);
    setQuery(text);
  }
  return (
    <div className="shop">
      <CommerceHero
        query={query}
        onSearch={search}
        savedOnly={savedOnly}
        count={saved.length}
        showSaved={() => {
          setQuery("");
          setSavedOnly(!savedOnly);
        }}
      />
      <main>
        <CatalogSections
          query={query}
          clear={() => search("")}
          savedOnly={savedOnly}
          saved={saved}
          toggle={toggle}
        />
      </main>
      <StoreFooter clear={() => search("")} />
    </div>
  );
}
