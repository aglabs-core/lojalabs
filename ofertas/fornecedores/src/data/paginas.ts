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
      "Fornecedores do Brás: 1.169 Contatos Diretos no Atacado (Edição 2026)",
    seoDesc:
      "Lista com 1.169 fornecedores do Brás e região, em 18 segmentos, com Instagram e WhatsApp clicáveis. Negocie por WhatsApp sem precisar ir a São Paulo.",
    h1: "1.169 fornecedores do",
    h1Destaque: "Brás, no seu WhatsApp",
    sub: "O maior polo de moda no atacado do país, organizado em 18 segmentos. Você fala com o fornecedor direto, sem atravessador e sem pegar estrada.",
    paraQuem: [
      "Quer comprar no Brás mas mora longe de São Paulo",
      "Já foi ao Brás e se perdeu no meio das galerias",
      "Está montando o estoque inicial da sua loja",
      "Quer comparar preço entre vários fornecedores antes de fechar",
    ],
    quebraTitulo: "Os 18 segmentos do Brás",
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
        a: "Não. Todos os contatos têm WhatsApp ou Instagram, e boa parte dos fornecedores do Brás fecha pedido por mensagem e envia por transportadora. Se você for presencialmente, a lista serve como roteiro para não perder tempo.",
      },
      {
        q: "Qual a diferença dessa lista para o Combo Completo?",
        a: "Esta é focada no Brás e região de São Paulo. O Combo tem 1.681 contatos e inclui fornecedores de Fortaleza, Goiânia e outras cidades, além de segmentos que aqui aparecem em menor número, como calçados e beleza.",
      },
    ],
  },

  "moda-feminina": {
    seoTitle:
      "Fornecedores de Moda Feminina no Atacado: 987 Contatos (Edição 2026)",
    seoDesc:
      "987 fornecedores de moda feminina no atacado, do Brás a Fortaleza e Goiânia, com Instagram e WhatsApp clicáveis. Entrega imediata em PDF.",
    h1: "987 fornecedores de",
    h1Destaque: "moda feminina no atacado",
    sub: "O segmento que mais gira na revenda, com contatos em quatro polos do país. De peça básica a festa — tudo com o @ e o WhatsApp na mão.",
    paraQuem: [
      "Revende roupa feminina pelo Instagram ou WhatsApp",
      "Quer sair do fornecedor único e ter opção de preço",
      "Está começando e não sabe onde comprar barato",
      "Quer testar peça nova sem comprar lote grande",
    ],
    quebraTitulo: "Onde estão os 987 fornecedores",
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
        a: "Sim — é justamente o caso mais comum. Boa parte desses fornecedores atende revendedora que vende por rede social, com pedido mínimo baixo, e vários mandam foto do mostruário no WhatsApp para você repassar.",
      },
      {
        q: "Tem fornecedor fora de São Paulo?",
        a: "Tem. Além dos 795 de São Paulo, a lista traz 62 de Fortaleza, 43 de Goiânia e 86 de outras cidades — útil para reduzir frete dependendo de onde você mora.",
      },
    ],
  },

  "moda-masculina-streetwear": {
    seoTitle:
      "Fornecedores de Moda Masculina e Streetwear: 145 Contatos no Atacado",
    seoDesc:
      "145 fornecedores de moda masculina e streetwear no atacado, com Instagram e WhatsApp clicáveis. Camiseta, moletom e peças de marca no atacado.",
    h1: "145 fornecedores de",
    h1Destaque: "masculina e streetwear",
    sub: "Camiseta, moletom, bermuda e peça de marca no atacado. Um nicho com menos revendedor disputando e ticket médio mais alto que o feminino.",
    paraQuem: [
      "Vende roupa masculina e não acha fornecedor bom",
      "Quer entrar em streetwear, que tem menos concorrência",
      "Já vende feminino e quer abrir uma segunda linha",
      "Procura fornecedor fora de São Paulo",
    ],
    quebraTitulo: "Onde estão os 145 fornecedores",
    quebra: [
      { nome: "Outras cidades", n: 88 },
      { nome: "São Paulo — Brás", n: 50 },
      { nome: "São Paulo (outras regiões)", n: 7 },
    ],
    faq: [
      {
        q: "Tem fornecedor de peça de marca?",
        a: "A lista inclui atacadistas e marcas de streetwear que vendem no atacado. Sobre autenticidade, política de revenda e exigência de CNPJ, cada fornecedor tem a sua regra — pergunte direto no WhatsApp antes de fechar.",
      },
      {
        q: "A maioria é de São Paulo?",
        a: "Não. Neste segmento a maior parte está fora de São Paulo: são 88 contatos em outras cidades contra 57 na capital, o que ajuda quem quer diversificar frete e prazo.",
      },
    ],
  },

  "calcados-bolsas-acessorios": {
    seoTitle:
      "Fornecedores de Calçados, Bolsas e Semijoias no Atacado: 119 Contatos",
    seoDesc:
      "119 fornecedores de calçados, bolsas, semijoias e bijuteria no atacado, com Instagram e WhatsApp clicáveis. Entrega imediata em PDF.",
    h1: "119 fornecedores de",
    h1Destaque: "calçados, bolsas e semijoias",
    sub: "O complemento que aumenta o ticket de quem já vende roupa. Cliente que compra vestido leva bolsa junto — e acessório tem margem melhor.",
    paraQuem: [
      "Já vende roupa e quer aumentar o valor de cada venda",
      "Quer vender semijoia, que tem margem alta e frete barato",
      "Procura calçado no atacado com pedido mínimo baixo",
      "Quer montar kit (roupa + acessório) para vender mais caro",
    ],
    quebraTitulo: "A divisão dos 119 fornecedores",
    quebra: [
      { nome: "Calçados", n: 56 },
      { nome: "Bolsas e Acessórios", n: 51 },
      { nome: "Semijoias e Bijuteria", n: 12 },
    ],
    faq: [
      {
        q: "Dá para comprar calçado sem fechar grade inteira?",
        a: "Depende do fornecedor. Alguns trabalham com grade fechada (uma numeração de cada), outros aceitam pedido avulso. Como você tem o WhatsApp de 56 fornecedores de calçado, dá para perguntar em vários e escolher a condição que cabe no seu caixa.",
      },
      {
        q: "Semijoia vale a pena para quem está começando?",
        a: "É o item com melhor relação margem/frete da lista: ocupa pouco espaço, quebra pouco e o valor agregado é alto. Por isso muita revendedora começa por acessório antes de estocar roupa.",
      },
    ],
  },

  "moda-infantil-bebe": {
    seoTitle:
      "Fornecedores de Moda Infantil e Bebê no Atacado: 87 Contatos Diretos",
    seoDesc:
      "87 fornecedores de moda infantil, bebê, gestante e mãe e filha no atacado, com Instagram e WhatsApp clicáveis. Entrega imediata.",
    h1: "87 fornecedores de",
    h1Destaque: "moda infantil e bebê",
    sub: "Infantil, bebê, gestante e mãe e filha. Um nicho que repete compra sozinho: criança cresce e a mãe volta a comprar a cada estação.",
    paraQuem: [
      "Vende para mães e quer variedade de tamanho",
      "Quer um nicho com recompra natural",
      "Procura enxoval de bebê no atacado",
      "Quer entrar em mãe e filha, que vende conjunto",
    ],
    quebraTitulo: "Onde estão os 87 fornecedores",
    quebra: [
      { nome: "São Paulo — Brás", n: 59 },
      { nome: "Outras cidades", n: 19 },
      { nome: "São Paulo (outras regiões)", n: 8 },
      { nome: "Fortaleza", n: 1 },
    ],
    faq: [
      {
        q: "Tem fornecedor de enxoval e gestante?",
        a: "Sim, a lista cobre infantil, bebê, gestante e mãe e filha. A quantidade por subsegmento varia — o índice do PDF mostra onde está cada um antes de você começar a chamar.",
      },
    ],
  },

  "importados-multimarcas": {
    seoTitle:
      "Fornecedores de Importados e Multimarcas no Atacado: 66 Contatos",
    seoDesc:
      "66 fornecedores de importados, multimarcas, outlet e premium no atacado, com Instagram e WhatsApp clicáveis. Entrega imediata em PDF.",
    h1: "66 fornecedores de",
    h1Destaque: "importados e multimarcas",
    sub: "Importado, multimarca, outlet e premium. Ticket mais alto por peça e um público que pesquisa menos preço do que o de moda básica.",
    paraQuem: [
      "Quer vender peça de ticket mais alto",
      "Já tem clientela e quer subir o padrão do que oferece",
      "Procura outlet e ponta de estoque de marca",
      "Quer fugir da guerra de preço da moda básica",
    ],
    quebraTitulo: "Onde estão os 66 fornecedores",
    quebra: [
      { nome: "Outras cidades", n: 60 },
      { nome: "São Paulo — Brás", n: 5 },
      { nome: "São Paulo (outras regiões)", n: 1 },
    ],
    faq: [
      {
        q: "São produtos originais?",
        a: "Não temos como atestar a procedência do que cada fornecedor vende — não há vínculo comercial com nenhum deles. Peça nota fiscal e informação de origem antes de comprar, principalmente em peça de marca.",
      },
      {
        q: "Por que quase nenhum é do Brás?",
        a: "Porque importado e multimarca se concentram em outros polos, não no Brás. Dos 66 contatos, 60 estão fora de São Paulo — é um perfil de fornecedor diferente do resto da lista.",
      },
    ],
  },

  "fornecedores-de-jeans": {
    seoTitle: "Fornecedores de Jeans no Atacado: 64 Contatos Diretos (2026)",
    seoDesc:
      "64 fornecedores de jeans feminino, masculino e denim no atacado, com Instagram e WhatsApp clicáveis. Entrega imediata em PDF.",
    h1: "64 fornecedores de",
    h1Destaque: "jeans no atacado",
    sub: "Jeans feminino, masculino e denim. A peça que mais sai o ano inteiro e a que a cliente menos negocia preço — desde que sirva bem.",
    paraQuem: [
      "Vende jeans e quer fornecedor com modelagem boa",
      "Cansou de receber peça com caimento ruim",
      "Quer comparar preço entre fábricas antes de fechar",
      "Procura jeans em vários tamanhos, inclusive plus",
    ],
    quebraTitulo: "Onde estão os 64 fornecedores",
    quebra: [
      { nome: "São Paulo — Brás", n: 44 },
      { nome: "São Paulo (outras regiões)", n: 19 },
      { nome: "Fortaleza", n: 1 },
    ],
    faq: [
      {
        q: "Tem fábrica ou só revendedor?",
        a: "A lista mistura fábricas e atacadistas. Quem compra de fábrica costuma conseguir preço melhor a partir de um volume maior — pergunte no WhatsApp qual é o caso e qual o pedido mínimo.",
      },
    ],
  },

  "moda-plus-size": {
    seoTitle:
      "Fornecedores de Moda Plus Size no Atacado: 63 Contatos Diretos (2026)",
    seoDesc:
      "63 fornecedores de moda plus size no atacado, no Brás, Goiânia e Fortaleza, com Instagram e WhatsApp clicáveis. Entrega imediata em PDF.",
    h1: "63 fornecedores de",
    h1Destaque: "moda plus size",
    sub: "Um nicho com demanda alta e pouca oferta boa. A cliente plus size é fiel a quem tem numeração de verdade — e volta sempre.",
    paraQuem: [
      "Vende plus size e sofre para achar fornecedor",
      "Quer um nicho com menos concorrência que a moda comum",
      "Procura numeração acima do 46 no atacado",
      "Já tem clientela plus e quer ampliar o mix",
    ],
    quebraTitulo: "Onde estão os 63 fornecedores",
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
        a: "Varia por fornecedor. Alguns trabalham até o 48, outros vão além. Como a lista traz o WhatsApp de todos, dá para perguntar a grade antes de comprar em vez de descobrir depois que a peça chegou.",
      },
    ],
  },
};

/** Slugs com página própria — usado no sitemap e no seletor da raiz. */
export const SLUGS_COM_PAGINA = Object.keys(PAGINAS);
