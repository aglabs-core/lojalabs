// Fonte única do catálogo: as seções da página (components/ui/catalog-sections.tsx)
// e o ItemList do JSON-LD (app/layout.tsx) leem daqui. Preço mudou em algum
// produto → mudar aqui e em public/llms.txt.

export type Product = {
  name: string;
  /** Uma linha: o que é e para quem. */
  description: string;
  /** Condição de entrada, como aparece na página do produto. */
  price: string;
  priceNote?: string;
  feesHref?: string;
  cta: string;
  href: string;
  /** Página descritiva, quando o botão leva direto para dentro do app. */
  infoHref?: string;
  logo?: string;
};

export type Service = {
  name: string;
  description: string;
  price: string;
  priceNote?: string;
  cta?: string;
  image: string;
  href: string;
};

export type Pack = {
  price?: string;
  name: string;
  description: string;
  image: string;
  href: string;
};

export const WHATSAPP_URL =
  "https://wa.me/5564993259857?text=Ol%C3%A1!%20Vim%20pela%20Loja%20Labs%20e%20quero%20saber%20mais.";

// Produtos de marca própria: compra ou cadastro direto, sem conversa.
export const PRODUCTS: Product[] = [
  {
    name: "Barberias",
    description:
      "Sistema de gestão para barbearias: agendamento online, equipe e relatórios.",
    price: "A partir de R$ 49/mês · 14 dias grátis",
    cta: "Testar grátis",
    href: "https://barberias.com.br/",
    logo: "/logos/barberias.png",
  },
  {
    name: "Members",
    description:
      "Área de membros para hospedar, vender e entregar cursos e conteúdos digitais.",
    price: "6,99% por venda",
    priceNote:
      "Taxa padrão sobre o líquido após as tarifas do processador. As tarifas do Asaas são cobradas à parte.",
    feesHref: "https://members.ia.br/politica-de-taxas",
    cta: "Conhecer",
    href: "https://members.ia.br/",
    logo: "/logos/members.png",
  },
  {
    name: "Viajeki",
    description:
      "Planejamento de viagens em grupo, com roteiro por dia, mapa, clima e IA.",
    price: "Grátis · roteiro com IA por R$ 19,90",
    cta: "Planejar viagem",
    href: "https://viajeki.com.br/",
    logo: "/logos/viajeki.png",
  },
  {
    name: "AG LABS App",
    description:
      "Imagens, vídeos, narrações e músicas criadas com inteligência artificial.",
    price: "120 créditos grátis · planos a partir de R$ 26,32/mês",
    cta: "Criar agora",
    href: "https://aglabs.app.br/",
    infoHref: "https://aglabs.app.br/sobre",
    logo: "/logos/app-aglabs.png",
  },
  {
    name: "MeCard",
    description:
      "Cartão de visita digital e página profissional, com modelos e editor visual.",
    price: "Grátis · Pro por R$ 9,90/mês",
    cta: "Criar meu cartão",
    href: "https://mecard.com.br/",
    logo: "/logos/mecard.png",
  },
  {
    name: "VibeKit",
    description:
      "52 templates React com design system, para começar um SaaS com base pronta.",
    price: "R$ 97 · pagamento único",
    cta: "Ver templates",
    href: "https://templates.aglabs.ia.br/",
  },
];

// Serviços da AG LABS: têm escopo, então o caminho passa por uma página
// de detalhes ou pelo atendimento.
export const SERVICES: Service[] = [
  {
    name: "Site profissional",
    description:
      "Landing page ou site na oferta padrão da AG LABS, com domínio .com.br incluso. Primeira versão em até 48 horas após confirmar o escopo, o pagamento e receber os materiais necessários.",
    price: "R$ 497 + R$ 97/mês",
    priceNote:
      "R$ 497 de criação + R$ 97/mês de hospedagem, SSL, suporte e uma atualização mensal. Projetos com escopo adicional recebem orçamento próprio.",
    cta: "Ver a oferta e pedir orçamento",
    image: "/cards/websites.webp",
    href: "https://lp.aglabs.ia.br/",
  },
  {
    name: "Atendente de IA",
    description:
      "Atendente no WhatsApp treinado com as informações da sua empresa, que responde e registra os contatos.",
    price: "A partir de R$ 147/mês",
    image: "/cards/agentes.webp",
    href: "https://rag.aglabs.ia.br/",
  },
  {
    name: "Automações",
    description:
      "Processos e integrações entre sistemas automatizados, com escopo definido em diagnóstico.",
    price: "Sob proposta",
    image: "/cards/automacoes.webp",
    href: "https://wf.aglabs.ia.br/",
  },
];

// Os preços abaixo correspondem às ofertas padrão da Members.
export const PACKS: Pack[] = [
  {
    name: "Fornecedores de moda",
    description: "PDF com contatos de atacado em 12 segmentos. Consulte o pedido mínimo e o frete com cada fornecedor.",
    image: "/cards/avulsos/fornecedores-moda.svg",
    href: "https://members.ia.br/marketplace/lista-de-1681-fornecedores-j25ll",
    price: "R$ 27",
  },
  {
    name: "Pack de Templates Canva",
    description: "Modelos por tema. Aulas de lançamentos, roupas e promoção no módulo Lojas. Alguns elementos podem exigir Canva Pro.",
    image: "/cards/avulsos/templates-canva.svg",
    href: "https://members.ia.br/marketplace/123",
    price: "R$ 17",
  },
  {
    name: "Lista de 20 Produtos",
    description: "Uma lista em PDF de duas páginas para comparar ideias. Confira as condições de uso e revenda de cada item.",
    image: "/cards/avulsos/lista-20-produtos.svg",
    href: "https://members.ia.br/marketplace/20-produtos-digitais-que-vendem-ab5zf",
    price: "R$ 27",
  },
  {
    name: "Cortes Virais",
    description: "Aulas com links externos. Confira a origem e as permissões de cada vídeo antes de usar ou publicar.",
    image: "/cards/avulsos/cortes-virais.svg",
    href: "https://members.ia.br/marketplace/canva-pro",
    price: "R$ 17",
  },
  {
    name: "Achadinhos",
    description: "Seleção de produtos recomendados, com links de afiliado.",
    image: "/cards/achadinhos.webp",
    href: "https://afiliados-aeq.pages.dev/amz/",
  },
];
