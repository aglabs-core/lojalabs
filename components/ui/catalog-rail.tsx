"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  title: string;
  className: string;
  children: ReactNode;
};

// A grade no desktop e o carrossel no celular compartilham os mesmos links.
export function CatalogRail({ title, className, children }: Props) {
  const rail = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const list = rail.current!;
    const update = () => {
      const end = list.scrollWidth - list.clientWidth;
      setOverflow(end > 1);
      setProgress(
        end > 1 ? Math.max(0, Math.min(1, list.scrollLeft / end)) : 0,
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      list.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [children]);

  function move(direction: number) {
    const list = rail.current!;
    const offsets = Array.from(
      list.children,
      (el) =>
        el.getBoundingClientRect().left -
        list.firstElementChild!.getBoundingClientRect().left,
    );
    const target = (direction > 0 ? offsets : offsets.reverse()).find(
      (x) => direction * (x - list.scrollLeft) > 2,
    );
    list.scrollTo({ left: target ?? (direction > 0 ? list.scrollWidth : 0) });
  }

  return (
    <>
      <ul aria-label={title} ref={rail} className={className + " catalog-rail"}>
        {children}
      </ul>
      {overflow && (
        <div className="rail-controls">
          <button
            aria-label={"Anterior em " + title}
            disabled={progress < 0.001}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <span aria-hidden="true">
            <i style={{ left: progress * 75 + "%" }} />
          </span>
          <button
            aria-label={"Próximo em " + title}
            disabled={progress > 0.999}
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
