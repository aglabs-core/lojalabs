import Link from "next/link";
import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-5 py-16 sm:px-8 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-clay-600">
      {children}
    </p>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-balance text-2xl font-bold leading-tight text-ink-900 sm:text-4xl">
      {children}
    </h2>
  );
}

export function AccentRule({ className = "" }: { className?: string }) {
  return <div className={`rule-accent h-px w-full ${className}`} aria-hidden />;
}

/**
 * CTA principal. Renderiza <a> porque o destino é o checkout externo da Cakto.
 */
export function CtaButton({
  href,
  children,
  sub,
  className = "",
}: {
  href: string;
  children: ReactNode;
  sub?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group block w-full rounded-xl bg-clay-600 px-6 py-4 text-center shadow-[0_10px_30px_-12px_rgba(173,97,64,0.5)] transition hover:bg-clay-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-500 active:translate-y-px ${className}`}
    >
      <span className="block text-base font-bold text-white sm:text-lg">
        {children}
      </span>
      {sub && (
        <span className="mt-0.5 block text-xs font-medium text-white/80">
          {sub}
        </span>
      )}
    </a>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-xs font-medium text-ink-500">
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-cream-200 bg-white p-5 shadow-[0_2px_16px_-8px_rgba(35,41,55,0.12)] sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export { Link };
