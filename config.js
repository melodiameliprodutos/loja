/* ============================================================
   MELODIA · Mel e Própolis — configurações da loja
   Edite só este arquivo para mudar WhatsApp, preços e produtos.
   ============================================================ */

const LOJA = {
  nome: "Melodia Meliprodutos do Cerrado",

  // Número do WhatsApp que recebe os pedidos:
  // 55 + DDD + número, só algarismos. Exemplo: "5567999998888"
  whatsapp: "5562999344957",

  // Como o número aparece escrito no site
  whatsappExibicao: "(62) 99934-4957",

  // Texto sobre a entrega, mostrado no site
  entrega: "Entrega ou retirada combinada pelo WhatsApp.",

  // Rodapé (deixe "" para não mostrar)
  cnpj: "66.579.732/0001-96",
  instagram: "https://instagram.com/melodia.meliprodutos",

  // Formas de pagamento aceitas (aparecem na escolha do pedido)
  pagamentos: ["Pix", "Cartão na entrega", "Dinheiro"]
};

/* Para incluir um produto novo, copie um bloco { ... }, cole no fim
   da lista e troque os dados. Coloque a foto na pasta "img".
   Categorias disponíveis nos filtros: "mel-organico", "mel", "propolis".
   Use organico: true para exibir o selo Produto Orgânico Brasil na foto. */
const PRODUTOS = [
  {
    id: "mel-org-280",
    nome: "Mel Orgânico 280 g",
    preco: 24.00,
    foto: "img/mel-organico-280.jpg",
    fundo: "foto",
    organico: true,
    selo: "Orgânico · Prático",
    categoria: "mel-organico",
    descricao: "Mel orgânico certificado na bisnaga de 280 g.",
    detalhes: "Produzido em áreas preservadas, livre de agrotóxicos e com selo Produto Orgânico Brasil. Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água ou use para adoçar chás, frutas, iogurtes e receitas."
  },
  {
    id: "mel-org-500",
    nome: "Mel Orgânico 500 g",
    preco: 38.00,
    foto: "img/mel-organico-500.jpg",
    fundo: "foto",
    organico: true,
    selo: "Orgânico Certificado",
    categoria: "mel-organico",
    descricao: "Mel orgânico certificado na bisnaga de 500 g.",
    detalhes: "Produzido em áreas preservadas, livre de agrotóxicos e com selo Produto Orgânico Brasil. Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água ou use para adoçar chás, frutas, iogurtes e receitas."
  },
  {
    id: "mel-org-1kg",
    nome: "Mel Orgânico 1 kg",
    preco: 69.00,
    foto: "img/mel-organico-1kg.jpg",
    fundo: "foto",
    organico: true,
    selo: "Orgânico · Custo-benefício",
    categoria: "mel-organico",
    descricao: "Mel orgânico certificado na bisnaga de 1 kg.",
    detalhes: "Produzido em áreas preservadas, livre de agrotóxicos e com selo Produto Orgânico Brasil. Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água ou use para adoçar chás, frutas, iogurtes e receitas."
  },
  {
    id: "mel-280",
    nome: "Mel 280 g",
    preco: 21.00,
    foto: "img/mel-280.jpg",
    fundo: "foto",
    selo: "Prático",
    categoria: "mel",
    descricao: "Mel de abelhas Apis na bisnaga de 280 g.",
    detalhes: "Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água para melhor aproveitamento de seus benefícios nutricionais. Use também para adoçar chás, frutas, iogurtes e as receitas de sua preferência."
  },
  {
    id: "mel-500",
    nome: "Mel 500 g",
    preco: 34.00,
    foto: "img/mel-500.jpg",
    fundo: "foto",
    selo: "Mais vendido",
    categoria: "mel",
    descricao: "Mel de abelhas Apis na bisnaga de 500 g.",
    detalhes: "Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água para melhor aproveitamento de seus benefícios nutricionais. Use também para adoçar chás, frutas, iogurtes e as receitas de sua preferência."
  },
  {
    id: "mel-1kg",
    nome: "Mel 1 kg",
    preco: 64.00,
    foto: "img/mel-1kg.jpg",
    fundo: "foto",
    selo: "Melhor custo-benefício",
    categoria: "mel",
    descricao: "Mel de abelhas Apis na bisnaga de 1 kg.",
    detalhes: "Bisnaga com tampa dosadora que evita desperdícios. Consuma misturado em água para melhor aproveitamento de seus benefícios nutricionais. Use também para adoçar chás, frutas, iogurtes e as receitas de sua preferência."
  },
  {
    id: "extrato-mel-propolis-30",
    nome: "Composto de Mel e Extrato de Própolis",
    preco: 12.00,
    foto: "img/extrato-mel-propolis.jpg",
    fundo: "foto",
    selo: "Spray Prático",
    categoria: "propolis",
    aviso: "Composto em spray · 30 ml",
    descricao: "Composto de mel e extrato de própolis em spray de 30 ml.",
    detalhes: "Une a suavidade do mel à ação protetora da própolis em um frasco spray prático para levar sempre com você. Ideal para cuidar da garganta, refrescar o hálito e apoiar o bem-estar diário."
  },
  {
    id: "composto-roma-gengibre",
    nome: "Composto de Mel e Extrato de Própolis Sabores Romã e Gengibre",
    preco: 12.00,
    foto: "img/composto-roma-gengibre.jpg",
    fundo: "foto",
    selo: "Romã e Gengibre",
    categoria: "propolis",
    aviso: "Composto em spray · 30 ml",
    descricao: "Composto de mel e extrato de própolis sabores romã e gengibre em spray de 30 ml.",
    detalhes: "Combina o mel e o extrato de própolis com o toque aromático da romã e do gengibre em um frasco spray prático de 30 ml. Ideal para cuidar da garganta, refrescar o hálito e apoiar o bem-estar diário."
  },
  {
    id: "propolis-30",
    nome: "Própolis Verde Orgânica 20% · 30 ml",
    preco: 50.00,
    foto: "img/propolis.jpg",
    fundo: "foto",
    contorno: "verde",
    selo: "Imunidade",
    categoria: "propolis",
    aviso: "Extrato alcoólico concentrado a 20%",
    descricao: "Extrato alcoólico de própolis verde, concentrado a 20%.",
    detalhes: "Complemento alimentar rico em compostos bioativos naturais. Sugestão de uso adulto: diluir de 15 a 20 gotas em água. Acrescente 1 colher de sopa de mel para potencializar sua ação. Consuma diariamente. Para melhor absorção pelo organismo, utilizar 40 minutos antes ou depois de se alimentar."
  }
];
