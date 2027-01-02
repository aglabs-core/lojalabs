/**
 * O combo usa a Members. As listas avulsas usam os códigos da Cakto.
 *
 * `bumpOfferId` é a oferta reduzida que aparece como order bump no checkout
 * de outro produto. Não é vendida direto, mas fica aqui para referência.
 */

export type Nicho = {
  /** rota: /{slug} — ainda não construída, só o combo por enquanto */
  slug: string;
  nome: string;
  /** rótulo curto para grids e listas */
  curto: string;
  contatos: number;
  preco: number;
  offerId: string;
  bumpOfferId: string;
  /** frase de vitrine, usada no seletor de nicho da raiz */
  chamada: string;
};

export const COMBO = {
  nome: "Combo Completo",
  contatos: 1681,
  preco: 27,

  segmentos: 12,
} as const;

export const checkout = (offerId: string) =>
  `https://pay.cakto.com.br/${offerId}`;

export const CHECKOUT_COMBO = "https://members.ia.br/checkout/lista-de-1681-fornecedores-j25ll?offer=0a2fd19f-13b3-457f-ac91-fb61f137f336";

/** Ordenado por volume — é assim que aparece no seletor da raiz. */
export const NICHOS: Nicho[] = [
  {
    slug: "fornecedores-do-bras",
    nome: "Fornecedores do Brás",
    curto: "Brás (SP)",
    contatos: 1169,
    preco: 29.9,
    offerId: "z32t23d",
    bumpOfferId: "886qc8t",
    chamada: "Recorte regional em 18 grupos de produtos.",
  },
  {
    slug: "moda-feminina",
    nome: "Moda Feminina",
    curto: "Moda Feminina",
    contatos: 987,
    preco: 27,
    offerId: "9eh5psh",
    bumpOfferId: "b6jbxqf",
    chamada: "Pesquisa por região, do Brás a Fortaleza.",
  },
  {
    slug: "moda-masculina-streetwear",
    nome: "Moda Masculina e Streetwear",
    curto: "Masculina e Streetwear",
    contatos: 145,
    preco: 19.9,
    offerId: "q7ehycq",
    bumpOfferId: "3efos7k",
    chamada: "Marcas e atacadistas de streetwear.",
  },
  {
    slug: "calcados-bolsas-acessorios",
    nome: "Calçados, Bolsas e Acessórios",
    curto: "Calçados e Bolsas",
    contatos: 119,
    preco: 19.9,
    offerId: "t9redzi",
    bumpOfferId: "6x4vuka",
    chamada: "Calçados, bolsas, semijoias e bijuteria.",
  },
  {
    slug: "moda-infantil-bebe",
    nome: "Moda Infantil e Bebê",
    curto: "Infantil e Bebê",
    contatos: 87,
    preco: 19.9,
    offerId: "qyntotc",
    bumpOfferId: "jj248ho",
    chamada: "Infantil, bebê, gestante e mãe e filha.",
  },
  {
    slug: "importados-multimarcas",
    nome: "Importados e Multimarcas",
    curto: "Importados",
    contatos: 66,
    preco: 19.9,
    offerId: "33x5due",
    bumpOfferId: "poy39de",
    chamada: "Importados, multimarcas, outlet e premium.",
  },
  {
    slug: "fornecedores-de-jeans",
    nome: "Fornecedores de Jeans",
    curto: "Jeans",
    contatos: 64,
    preco: 19.9,
    offerId: "zmu5j5q",
    bumpOfferId: "bbeeuqg",
    chamada: "Jeans feminino, masculino e denim.",
  },
  {
    slug: "moda-plus-size",
    nome: "Moda Plus Size",
    curto: "Plus Size",
    contatos: 63,
    preco: 19.9,
    offerId: "ks5k2qv",
    bumpOfferId: "ejec8ac",
    chamada: "Atacado plus size no Brás, Goiânia e Fortaleza.",
  },
  {
    slug: "beleza-maquiagem-barbearia",
    nome: "Beleza, Maquiagem e Barbearia",
    curto: "Beleza e Barbearia",
    contatos: 44,
    preco: 19.9,
    offerId: "35nggw7",
    bumpOfferId: "ty4rd9n",
    chamada: "Cosméticos, maquiagem e barbearia.",
  },
  {
    slug: "moda-evangelica-festa",
    nome: "Moda Evangélica e Moda Festa",
    curto: "Evangélica e Festa",
    contatos: 37,
    preco: 19.9,
    offerId: "6rk7wu8",
    bumpOfferId: "et9td2s",
    chamada: "Vestidos, saias e peças para festa e igreja.",
  },
  {
    slug: "fitness-praia-suplementos",
    nome: "Fitness, Praia e Suplementos",
    curto: "Fitness e Praia",
    contatos: 33,
    preco: 19.9,
    offerId: "3459j74",
    bumpOfferId: "96pkfoe",
    chamada: "Moda fitness, moda praia e suplementos.",
  },
  {
    slug: "diversos",
    nome: "Diversos",
    curto: "Diversos",
    contatos: 20,
    preco: 19.9,
    offerId: "nie9ie4",
    bumpOfferId: "b32hdxg",
    chamada: "Eletrônicos, serviços e apoio para quem compra no Brás.",
  },
  {
    slug: "moda-intima-lingerie-pijamas",
    nome: "Moda Íntima, Lingerie e Pijamas",
    curto: "Íntima e Lingerie",
    contatos: 16,
    preco: 19.9,
    offerId: "z9j7n7d",
    bumpOfferId: "izsto2i",
    chamada: "Lingerie, moda íntima e pijamas.",
  },
];

/** Segmentos que compõem o Combo, para a grade "o que tem dentro". */
export const SEGMENTOS_COMBO = NICHOS.filter(
  (n) => n.slug !== "fornecedores-do-bras",
).sort((a, b) => b.contatos - a.contatos);

export const CIDADES = [
  { nome: "São Paulo — Brás", destaque: true },
  { nome: "São Paulo (demais regiões)", destaque: false },
  { nome: "Fortaleza", destaque: false },
  { nome: "Goiânia", destaque: false },
  { nome: "Outras cidades", destaque: false },
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Resumo Pix das 13 ofertas avulsas da Cakto, conferido em 02/01/2027.
// Revalidar ao trocar de oferta ou de política de taxa. Não incluir adicionais.
const TAXA_PIX_CENTAVOS = 99;
export const taxaPixCakto = brl(TAXA_PIX_CENTAVOS / 100);
export const totalPixAvulsa = (preco: number) =>
  (Math.round(preco * 100) + TAXA_PIX_CENTAVOS) / 100;
