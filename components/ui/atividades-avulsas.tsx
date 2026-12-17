import { ArrowRight, ArrowUpRight, BookOpen, Calculator, Images, ListChecks } from "lucide-react";

const atividades = [
  {
    nome: "Comparar pedidos",
    tema: "Moda no atacado",
    resumo: "Some o frete e as taxas. Compare o custo por peça e o valor de cada pedido.",
    href: "/comparar-atacado/",
    cta: "Comparar cotações",
    info: "text-sky-200 bg-sky-300/10 border-sky-300/20",
    Icon: Calculator,
  },
  {
    nome: "Criar três posts",
    tema: "Divulgação da loja",
    resumo: "Use uma foto da sua peça para montar três artes. Baixe em PNG, direto no navegador.",
    href: "/posts-para-loja/",
    cta: "Personalizar as artes",
    info: "text-amber-200 bg-amber-300/10 border-amber-300/20",
    Icon: Images,
  },
  {
    nome: "Escolher uma ideia",
    tema: "Produtos digitais",
    resumo: "Compare duas ideias de produto e baixe um roteiro para testar uma amostra.",
    href: "/escolher-produto-digital/",
    cta: "Montar meu roteiro",
    info: "text-emerald-200 bg-emerald-300/10 border-emerald-300/20",
    Icon: ListChecks,
  },
] as const;

export function AtividadesAvulsas() {
  return (
    <>
      <ul aria-label="Atividades gratuitas" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {atividades.map(({ nome, tema, resumo, href, cta, info, Icon }) => (
          <li key={href}>
            <a
              href={href}
              className="group flex h-full flex-col rounded-3xl border border-white/15 bg-muted/40 p-5 transition-colors hover:border-blue-300/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className={`rounded-xl border p-2.5 ${info}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wide text-zinc-300">{tema}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold tracking-tight text-foreground">{nome}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-300">{resumo}</p>
              <span className="flex items-center gap-2 text-sm font-semibold text-blue-200 group-hover:underline">
                {cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href="https://systems-blog-cristao.jwjtxw.easypanel.host/lucas/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-emerald-300/5 p-5 hover:border-emerald-300/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200 sm:px-6"
      >
        <span className="flex items-center gap-3">
          <BookOpen className="size-6 shrink-0 text-emerald-200" aria-hidden="true" />
          <span>
            <span className="block text-base font-semibold">Sete dias em Lucas</span>
            <span className="mt-1 block text-sm text-zinc-300">
              Leitura bíblica gratuita no Fonte Viva, com um caderno para baixar.
            </span>
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-200">
          Abrir a leitura
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </a>
      <p className="mt-4 text-sm leading-relaxed text-zinc-300">
        Já comprou pela Members?{" "}
        <a
          href="https://members.ia.br/ajuda/minhas-compras"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-200 underline underline-offset-4 hover:text-white"
        >
          Veja como acessar sua compra
        </a>
      </p>
    </>
  );
}
