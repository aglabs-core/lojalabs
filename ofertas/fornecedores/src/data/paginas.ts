/**
 * Conteúdo das rotas de nicho. Só entram aqui os nichos com volume que
 * sustenta uma página própria — os demais (Beleza 44, Evangélica 37,
 * Fitness 33, Diversos 20, Íntima 16) continuam vendendo como order bump,
 * porque uma landing inteira para 16 contatos gera reembolso e é tratada
 * como página fina pelo Google.
 *
 * `quebra` vem do índice real de cada PDF — nunca inventar número aqui.
 */

export type ConteudoNicho = {
  /** título da aba e do resultado no Google */
  seoTitle: string;
  seoDesc: string;
  /** H1 — carrega a palavra que a pessoa pesquisa/ouve no criativo */
  h1: string;
  h1Destaque: string;
  sub: string;
  /** para quem é: usado no bloco de qualificação */
  paraQuem: string[];
  /** quebra real do PDF (cidade ou segmento) */
  quebraTitulo: string;
  quebra: { nome: string; n: number }[];
  /** objeção específica do nicho, além do FAQ compartilhado */
  faq: { q: string; a: string }[];
};

export const PAGINAS: Record<string, ConteudoNicho> = {
  "fornecedores-do-bras": {
    seoTitle:
      "Fornecedores do Brás: 1.169 Registros no Atacado (Edição 2026)",
    seoDesc:
      "PDF com 1.169 registros de fornecedores do Brás e região em 18 grupos. Os canais de contato variam por fornecedor.",
    h1: "1.169 registros do",
    h1Destaque: "Brás e região",
    sub: "Use os 18 grupos para planejar sua visita ao Brás ou pedir uma cotação antes de viajar.",
    paraQuem: [
      "Quer comprar no Brás mas mora longe de São Paulo",
      "Já foi ao Brás e se perdeu no meio das galerias",
      "Está montando o estoque inicial da sua loja",
      "Quer comparar preço entre vários fornecedores antes de fechar",
    ],
    quebraTitulo: "Os 18 grupos da lista do Brás",
    quebra: [
      { nome: "Moda Feminina", n: 786 },
      { nome: "Jeans", n: 63 },
      { nome: "Infantil e Bebê", n: 62 },
      { nome: "Masculina e Streetwear", n: 57 },
      { nome: "Plus Size", n: 49 },
      { nome: "Bolsas e Acessórios", n: 36 },
      { nome: "Calçados", n: 15 },
      { nome: "Moda Evangélica", n: 13 },
      { nome: "Tricô e Malharia", n: 12 },
      { nome: "Moda Praia", n: 12 },
      { nome: "Festa e Balada", n: 12 },
      { nome: "Outros / Geral", n: 11 },
      { nome: "Semijoias e Bijuteria", n: 9 },
      { nome: "Moda Fitness", n: 8 },
      { nome: "Íntima e Pijamas", n: 8 },
      { nome: "Importados", n: 6 },
      { nome: "Gestante e Mãe/Filha", n: 5 },
      { nome: "Maquiagem e Beleza", n: 5 },
    ],
    faq: [
      {
        q: "Preciso viajar até o Brás para comprar?",
        a: "Use a lista para consultar disponibilidade e envio antes da viagem. Se preferir ir pessoalmente, confirme endereço e horário antes de sair.",
      },
      {
        q: "Qual a diferença dessa lista para o Combo Completo?",
        a: "A avulsa cobre o Brás e a região em 18 grupos. O combo da Members reúne 1.681 registros em 12 segmentos de várias regiões. Pode haver fornecedores em comum.",
      },
    ],
  },

  "moda-feminina": {
    seoTitle:
      "Fornecedores de Moda Feminina no Atacado: 987 Registros (Edição 2026)",
    seoDesc:
      "PDF com 987 registros de fornecedores de moda feminina no atacado, do Brás a Fortaleza e Goiânia. Os canais de contato variam por fornecedor.",
    h1: "987 registros de",
    h1Destaque: "moda feminina no atacado",
    sub: "Filtre sua pesquisa por região. Compare o mesmo tipo de peça em duas cidades e veja como o frete muda o custo por unidade.",
    paraQuem: [
      "Revende roupa feminina pelo Instagram ou WhatsApp",
      "Quer sair do fornecedor único e ter opção de preço",
      "Está começando e não sabe onde comprar barato",
      "Quer testar peça nova sem comprar lote grande",
    ],
    quebraTitulo: "987 registros por região",
    quebra: [
      { nome: "São Paulo — Brás", n: 541 },
      { nome: "São Paulo (outras regiões)", n: 254 },
      { nome: "Outras cidades", n: 86 },
      { nome: "Fortaleza", n: 62 },
      { nome: "Goiânia", n: 43 },
      { nome: "Minas", n: 1 },
    ],
    faq: [
      {
        q: "Serve para quem vende só pelo Instagram?",
        a: "Sim. Peça o catálogo e confirme se você pode usar as fotos dos produtos na sua loja.",
      },
      {
        q: "Tem fornecedor fora de São Paulo?",
        a: "Sim. O recorte reúne 795 registros de São Paulo, 62 de Fortaleza, 43 de Goiânia, um de Minas e 86 de outras localidades.",
      },
    ],
  },

  "moda-masculina-streetwear": {
    seoTitle:
      "Fornecedores de Moda Masculina e Streetwear: 145 Registros no Atacado",
    seoDesc:
      "PDF com 145 registros de fornecedores de moda masculina e streetwear no atacado. Os canais de contato variam por fornecedor.",
    h1: "145 registros de",
    h1Destaque: "moda masculina e streetwear",
    sub: "Procure camisetas, bermudas e moletons. Compare o pedido mínimo e a grade que cada fornecedor oferece.",
    paraQuem: [
      "Vende roupa masculina e não acha fornecedor bom",
      "Quer comparar peças de streetwear",
      "Já vende feminino e quer abrir uma segunda linha",
      "Procura fornecedor fora de São Paulo",
    ],
    quebraTitulo: "145 registros por região",
    quebra: [
      { nome: "Outras cidades", n: 88 },
      { nome: "São Paulo — Brás", n: 50 },
      { nome: "São Paulo (outras regiões)", n: 7 },
    ],
    faq: [
      {
        q: "Tem fornecedor de peça de marca?",
        a: "Consulte cada fornecedor sobre a origem das peças, a emissão de nota fiscal e as condições para revenda.",
      },
      {
        q: "A maioria é de São Paulo?",
        a: "Há 88 registros em outras cidades e 57 na capital paulista. Compare prazo e frete para o seu endereço.",
      },
    ],
  },

  "calcados-bolsas-acessorios": {
    seoTitle:
      "Fornecedores de Calçados, Bolsas e Semijoias no Atacado: 119 Registros",
    seoDesc:
      "PDF com 119 registros de fornecedores de calçados, bolsas, semijoias e bijuteria no atacado. Os canais de contato variam por fornecedor.",
    h1: "119 registros de",
    h1Destaque: "calçados, bolsas e semijoias",
    sub: "Quer montar um conjunto com bolsa e calçado? Compare opções de grade, prazo e pedido mínimo antes de fechar o kit.",
    paraQuem: [
      "Já vende roupa e quer aumentar o valor de cada venda",
      "Quer comparar o custo de revenda de semijoias",
      "Procura calçado no atacado com pedido mínimo baixo",
      "Quer montar kit (roupa + acessório) para vender mais caro",
    ],
    quebraTitulo: "119 registros por categoria",
    quebra: [
      { nome: "Calçados", n: 56 },
      { nome: "Bolsas e Acessórios", n: 51 },
      { nome: "Semijoias e Bijuteria", n: 12 },
    ],
    faq: [
      {
        q: "Dá para comprar calçado sem fechar grade inteira?",
        a: "Depende do fornecedor. Pergunte se aceita pares avulsos e se permite escolher a numeração antes de calcular o pedido mínimo.",
      },
      {
        q: "Semijoia vale a pena para quem está começando?",
        a: "Compare o custo por peça com frete, embalagem e trocas. Para testar a procura, verifique se é possível começar com poucas unidades.",
      },
    ],
  },

  "moda-infantil-bebe": {
    seoTitle:
      "Fornecedores de Moda Infantil e Bebê no Atacado: 87 Registros",
    seoDesc:
      "PDF com 87 registros de fornecedores de moda infantil, bebê, gestante e mãe e filha no atacado. Os canais de contato variam por fornecedor.",
    h1: "87 registros de",
    h1Destaque: "moda infantil e bebê",
    sub: "Para repor as peças que mais saem, pergunte se pode combinar tamanhos de bebê e infantil no mesmo pedido.",
    paraQuem: [
      "Vende para mães e quer variedade de tamanho",
      "Quer um nicho com recompra natural",
      "Procura enxoval de bebê no atacado",
      "Quer entrar em mãe e filha, que vende conjunto",
    ],
    quebraTitulo: "87 registros por região",
    quebra: [
      { nome: "São Paulo — Brás", n: 59 },
      { nome: "Outras cidades", n: 19 },
      { nome: "São Paulo (outras regiões)", n: 8 },
      { nome: "Fortaleza", n: 1 },
    ],
    faq: [
      {
        q: "Tem fornecedor de enxoval e gestante?",
        a: "A lista reúne referências de moda infantil, bebê, gestante e mãe e filha. Confirme tamanhos e modelos com o fornecedor.",
      },
    ],
  },

  "importados-multimarcas": {
    seoTitle:
      "Fornecedores de Importados e Multimarcas no Atacado: 66 Registros",
    seoDesc:
      "PDF com 66 registros de fornecedores de importados, multimarcas, outlet e premium no atacado. Os canais de contato variam por fornecedor.",
    h1: "66 registros de",
    h1Destaque: "importados e multimarcas",
    sub: "Compare procedência, prazo de entrega e condições de troca ao pesquisar marcas e pontas de estoque.",
    paraQuem: [
      "Quer vender peça de ticket mais alto",
      "Já tem clientela e quer subir o padrão do que oferece",
      "Procura outlet e ponta de estoque de marca",
      "Quer fugir da guerra de preço da moda básica",
    ],
    quebraTitulo: "66 registros por região",
    quebra: [
      { nome: "Outras cidades", n: 60 },
      { nome: "São Paulo — Brás", n: 5 },
      { nome: "São Paulo (outras regiões)", n: 1 },
    ],
    faq: [
      {
        q: "São produtos originais?",
        a: "A lista não certifica a origem das peças. Verifique a procedência de cada modelo com o fornecedor.",
      },
      {
        q: "Por que quase nenhum é do Brás?",
        a: "A lista apresenta 60 dos 66 registros fora de São Paulo. Confirme a cidade de envio de cada pedido.",
      },
    ],
  },

  "fornecedores-de-jeans": {
    seoTitle: "Fornecedores de Jeans no Atacado: 64 Registros (2026)",
    seoDesc:
      "PDF com 64 registros de fornecedores de jeans feminino, masculino e denim no atacado. Os canais de contato variam por fornecedor.",
    h1: "64 registros de",
    h1Destaque: "jeans no atacado",
    sub: "Pergunte se o pedido permite misturar lavagens e tamanhos. Uma grade fechada muda o custo do seu estoque.",
    paraQuem: [
      "Vende jeans e quer fornecedor com modelagem boa",
      "Cansou de receber peça com caimento ruim",
      "Quer comparar preço entre fábricas antes de fechar",
      "Procura jeans em vários tamanhos, inclusive plus",
    ],
    quebraTitulo: "64 registros por região",
    quebra: [
      { nome: "São Paulo — Brás", n: 44 },
      { nome: "São Paulo (outras regiões)", n: 19 },
      { nome: "Fortaleza", n: 1 },
    ],
    faq: [
      {
        q: "Tem fábrica ou só revendedor?",
        a: "Use a lista para perguntar se a empresa fabrica ou distribui as peças. Compare o pedido mínimo e o custo total de cada opção.",
      },
    ],
  },

  "moda-plus-size": {
    seoTitle:
      "Fornecedores de Moda Plus Size no Atacado: 63 Registros (2026)",
    seoDesc:
      "PDF com 63 registros de fornecedores de moda plus size no atacado, incluindo Brás, Goiânia e Fortaleza. Os canais de contato variam por fornecedor.",
    h1: "63 registros de",
    h1Destaque: "moda plus size",
    sub: "Peça a tabela em centímetros antes de comparar numerações. Confirme quais tamanhos podem entrar no mesmo pedido.",
    paraQuem: [
      "Vende plus size e sofre para achar fornecedor",
      "Quer um nicho com menos concorrência que a moda comum",
      "Procura numeração acima do 46 no atacado",
      "Já tem clientela plus e quer ampliar o mix",
    ],
    quebraTitulo: "63 registros por região",
    quebra: [
      { nome: "São Paulo — Brás", n: 32 },
      { nome: "São Paulo (outras regiões)", n: 17 },
      { nome: "Outras cidades", n: 6 },
      { nome: "Goiânia", n: 5 },
      { nome: "Fortaleza", n: 3 },
    ],
    faq: [
      {
        q: "Vai até que numeração?",
        a: "A grade varia por fornecedor. Peça as medidas de busto, cintura e quadril em centímetros e confirme o estoque de cada tamanho.",
      },
    ],
  },
};

/** Slugs com página própria — usado no sitemap e no seletor da raiz. */
export const SLUGS_COM_PAGINA = Object.keys(PAGINAS);
