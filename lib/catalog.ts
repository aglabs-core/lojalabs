// Fonte única do catálogo: as seções da página (components/ui/catalog-sections.tsx)
// e o ItemList do JSON-LD (app/layout.tsx) leem daqui. Preço mudou em algum
// produto → mudar aqui e em public/llms.txt.

export type Item = {
  id: string;
  image: string;
  tag: string;
  name: string;
  description: string;
  href: string;
  price?: string;
  priceNote?: string;
  feesHref?: string;
  cta?: string;
  infoHref?: string;
  /** Selo de lançamento ("Novo"). O produto com selo ocupa a linha inteira
   *  da prateleira, com a imagem larga em `banner`. Tirar quando deixar de
   *  ser novidade. */
  badge?: string;
  banner?: string;
};

type Product = Item & { price: string; cta: string };
type Service = Item & { price: string };
type Pack = Item;

export const PURCHASE_HELP = "https://members.ia.br/ajuda/minhas-compras";

export const WHATSAPP_URL =
  "https://wa.me/5564993259857?text=Ol%C3%A1!%20Vim%20pela%20Loja%20Labs%20e%20quero%20saber%20mais.";

// Produtos de marca própria: compra ou cadastro direto, sem conversa.
export const PRODUCTS: Product[] = [
  {
    id: "tom-crm",
    image: "/loja/tom-crm-capa.webp",
    banner: "/loja/tom-crm-hero.webp",
    badge: "Novo",
    tag: "CRM para WhatsApp com IA",
    name: "Tom CRM",
    description:
      "O WhatsApp da sua equipe em um só lugar: conversas, contatos, funil e agenda, com o Tom, assistente de IA.",
    price: "Grátis · CRM + Tom por R$ 149/mês",
    priceNote:
      "O plano grátis tem 1 número de WhatsApp, até 3 pessoas e não tem IA. No CRM + Tom, a assinatura ou o consumo da IA ficam por conta da empresa, e tarifas da Meta podem se aplicar.",
    cta: "Conhecer o Tom CRM",
    href: "https://tom.aglabs.ia.br/",
  },
  {
    id: "barberias",
    image: "/loja/barberias.webp",
    tag: "Agenda e gestão para barbearias",
    name: "Barberias",
    description:
      "Sistema de gestão para barbearias: agendamento online, equipe e relatórios.",
    price: "A partir de R$ 49/mês · 14 dias grátis",
    cta: "Testar grátis",
    href: "https://barberias.com.br/",
  },
  {
    id: "members",
    image: "/loja/members.webp",
    tag: "Hospedagem e venda de cursos",
    name: "Members",
    description:
      "Área de membros para hospedar, vender e entregar cursos e conteúdos digitais.",
    price: "6,99% por venda",
    priceNote:
      "Taxa padrão sobre o líquido após as tarifas do processador. As tarifas do Asaas são cobradas à parte.",
    feesHref: "https://members.ia.br/politica-de-taxas",
    cta: "Conhecer",
    href: "https://members.ia.br/",
  },
  {
    id: "viajeki",
    image: "/loja/viajeki.webp",
    tag: "Roteiros de viagem em grupo",
    name: "Viajeki",
    description:
      "Planejamento de viagens em grupo, com roteiro por dia, mapa, clima e IA.",
    price: "Grátis · roteiro com IA por R$ 19,90",
    cta: "Planejar viagem",
    href: "https://viajeki.com.br/",
  },
  {
    id: "aglabs",
    image: "/loja/aglabs.webp",
    tag: "Imagens, vídeos e música com IA",
    name: "AG LABS App",
    description:
      "Imagens, vídeos, narrações e músicas criadas com inteligência artificial.",
    price: "120 créditos grátis · planos a partir de R$ 26,32/mês",
    cta: "Criar agora",
    href: "https://aglabs.app.br/",
    infoHref: "https://aglabs.app.br/sobre",
  },
  {
    id: "mecard",
    image: "/loja/mecard.webp",
    tag: "Cartão de visita digital",
    name: "MeCard",
    description:
      "Cartão de visita digital e página profissional, com modelos e editor visual.",
    price: "Grátis · Pro por R$ 9,90/mês",
    cta: "Criar meu cartão",
    href: "https://mecard.com.br/",
  },
  {
    id: "vibekit",
    image: "/loja/vibekit.webp",
    tag: "52 templates React para SaaS",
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
    id: "sites",
    image: "/loja/sites.webp",
    tag: "Site com domínio .com.br",
    name: "Site profissional",
    description:
      "Landing page ou site na oferta padrão da AG LABS, com domínio .com.br incluso. Primeira versão em até 48 horas após confirmar o escopo, o pagamento e receber os materiais necessários.",
    price: "R$ 497 + R$ 97/mês",
    priceNote:
      "R$ 497 de criação + R$ 97/mês de hospedagem, SSL, suporte e uma atualização mensal. Projetos com escopo adicional recebem orçamento próprio.",
    cta: "Ver a oferta e pedir orçamento",
    href: "https://aglabs.ia.br/desenvolvimento-web",
  },
  {
    id: "atendimento",
    image: "/loja/atendimento.webp",
    tag: "Atendimento pelo WhatsApp",
    name: "Atendente de IA",
    description:
      "Atendente no WhatsApp treinado com as informações da sua empresa, que responde e registra os contatos.",
    price: "A partir de R$ 147/mês",
    href: "https://aglabs.ia.br/atendente-de-ia",
  },
  {
    id: "automacoes",
    image: "/loja/automacoes.webp",
    tag: "Integração entre sistemas",
    name: "Automações",
    description:
      "Processos e integrações entre sistemas automatizados, com escopo definido em diagnóstico.",
    price: "Sob proposta",
    href: "https://aglabs.ia.br/automacoes",
  },
];

// Os preços abaixo correspondem às ofertas padrão da Members.
export const PACKS: Pack[] = [
  {
    id: "figurinhas",
    image: "/loja/figurinhas-383.webp",
    tag: "Stories, Status e WhatsApp",
    name: "Figurinhas que Vendem",
    description:
      "383 figurinhas e selos para lojas, consultórios e advocacia, 11 vídeos com som, 91 respostas editáveis e 4 bônus em PDF.",
    href: "https://lojalabs.com.br/figurinhas/",
    price: "R$ 19,90",
    cta: "Ver o pack",
  },
  {
    id: "moda",
    image: "/loja/moda.webp",
    tag: "PDF de contatos de atacado",
    name: "Fornecedores de moda",
    description:
      "PDF com contatos de atacado em 12 segmentos. Consulte o pedido mínimo e o frete com cada fornecedor.",
    href: "https://lojalabs.com.br/fornecedores/",
    cta: "Ver oferta",
    price: "R$ 27",
  },
  {
    id: "canva",
    image: "/loja/canva.webp",
    tag: "Modelos para redes sociais",
    name: "Pack de Templates Canva",
    description:
      "Modelos por tema. Aulas de lançamentos, roupas e promoção no módulo Lojas. Alguns elementos podem exigir Canva Pro.",
    href: "https://lojalabs.com.br/templates-canva/",
    cta: "Ver oferta",
    price: "R$ 17",
  },
  {
    id: "produtos",
    image: "/loja/produtos.webp",
    tag: "PDF com ideias de produtos",
    name: "Lista de 20 Produtos",
    description:
      "Uma lista em PDF de duas páginas para comparar ideias. Confira as condições de uso e revenda de cada item.",
    href: "https://members.ia.br/marketplace/20-produtos-digitais-que-vendem-ab5zf",
    price: "R$ 27",
  },
  {
    id: "cortes",
    image: "/loja/cortes.webp",
    tag: "Aulas e links para vídeos",
    name: "Cortes Virais",
    description:
      "Aulas com links externos. Confira a origem e as permissões de cada vídeo antes de usar ou publicar.",
    href: "https://lojalabs.com.br/cortes-virais/",
    cta: "Ver oferta",
    price: "R$ 17",
  },
  {
    id: "achadinhos",
    image: "/loja/achadinhos.webp",
    tag: "Seleção de produtos",
    name: "Achadinhos",
    description: "Achados da Afag para casa, cozinha, beleza e pets, com links de afiliado.",
    href: "https://afag.shop/achados/",
  },
];
export const ACTIVITIES: Item[] = [
  {
    id: "pedidos",
    name: "Comparar pedidos",
    tag: "Moda no atacado",
    description: "Compare o custo por peça de dois pedidos com frete e taxas.",
    href: "/comparar-atacado/",
    image: "/loja/pedidos.webp",
    cta: "Calcular custos",
  },
  {
    id: "posts",
    name: "Criar três posts",
    tag: "Divulgação da loja",
    description:
      "Transforme a foto de uma peça em três posts para baixar em PNG.",
    href: "/posts-para-loja/",
    image: "/loja/posts.webp",
    cta: "Criar posts",
  },
  {
    id: "ideias",
    name: "Escolher uma ideia",
    tag: "Produtos digitais",
    description:
      "Compare duas ideias de produto e baixe um roteiro para testar uma amostra.",
    href: "/escolher-produto-digital/",
    image: "/loja/ideias.webp",
    cta: "Montar roteiro",
  },
  {
    id: "lucas",
    name: "Sete dias em Lucas",
    tag: "Fonte Viva",
    description:
      "Leitura bíblica no Fonte Viva com um caderno de atividades para baixar.",
    href: "https://systems-blog-cristao.jwjtxw.easypanel.host/lucas/",
    image: "/loja/lucas.webp",
    cta: "Abrir leitura",
  },
];

export const STORE_ITEMS = [...PRODUCTS, ...SERVICES, ...PACKS, ...ACTIVITIES];
