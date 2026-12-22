/* Sorvetes Davi — Informações institucionais, categorias, textos da marca e carregador de produtos.json */

export const PRODUTOS_DATA_URL = "./js/data/produtos.json";
export const PONTOS_DATA_URL = "./js/data/pontos-de-venda.json";

let produtosCache = null;

export async function loadProdutos() {
  if (!produtosCache) {
    produtosCache = fetch(PRODUTOS_DATA_URL).then((res) => {
      if (!res.ok) throw new Error(`Erro ao carregar produtos (${res.status})`);
      return res.json();
    });
  }
  return produtosCache;
}

export const BRAND = {
  nome: "Sorvetes Davi",
  razaoSocial: "J. D. da Silva Indústria e Comércio de Sorvetes ME",
  cnpj: "35.485.195/0001-91",
  mote: "Faça a vida valer a pena!",
  fraseInstitucional: "Tradição que conquista, sabor que encanta!",
  endereco: "Rua Madre Maria Vilac, 2.010, Jardim Aeroporto III, Franca/SP · CEP 14404-260",
  enderecoCurto: "Rua Madre Maria Vilac, 2.010 · Franca/SP",
  whatsappDisplay: "(16) 99419-4600",
  whatsappUrl: "https://wa.me/5516994194600?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Sorvetes%20Davi%20e%20queria%20saber%20mais.",
  whatsappRevendaUrl: "https://wa.me/5516994194600?text=Ol%C3%A1!%20Tenho%20um%20com%C3%A9rcio%20e%20quero%20saber%20como%20revender%20Sorvetes%20Davi.",
  telefoneFornecedores: "(16) 3723-4340",
  email: "contato@sorvetesdavi.com.br",
  instagramHandle: "@sorvetes.davi",
  instagramUrl: "https://instagram.com/sorvetes.davi",
  facebookUrl: "https://facebook.com/sorvetes.davi",
  horarioLoja: "Todos os dias, das 9h30 às 19h",
  horarioAtendimento: "Segunda a sexta, das 7h30 às 17h (exceto feriados)",
  fabricaMapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Madre+Maria+Vilac+2010+Jardim+Aeroporto+III+Franca+SP"
};

export const MARQUEE_FLAVORS = [
  "Coco Queimado",
  "Milho Verde",
  "Leitinho Trufado",
  "Passas ao Rum",
  "Açaí Trufado",
  "Mousse de Maracujá",
  "Céu Azul",
  "Brigadeiro",
  "Pistache",
  "Abacaxi Suíço",
  "Rochedo",
  "Skimo"
];

export const STATS = [
  { valor: 30, sufixo: "+", label: "anos de tradição" },
  { valor: 200, sufixo: "+", label: "pontos de revenda" },
  { valor: 35, sufixo: "+", label: "cidades em SP e MG" },
  { valor: 60, sufixo: "+", label: "sabores e variações" }
];

export const CATEGORIES = {
  picoles: {
    id: "picoles",
    nome: "Picolés",
    contagem: 28,
    titulo: "Tem picolé pra cada hora do dia.",
    subtitulo: "Ao leite, cremoso, de fruta, recheado, especiais e paleta mexicana. 28 sabores pra escolher.",
    imgAlt: "Picolés Sorvetes Davi em embalagem oficial"
  },
  sorvetes: {
    id: "sorvetes",
    nome: "Sorvetes",
    contagem: 29,
    titulo: "Pote cheio, família feliz.",
    subtitulo: "29 sabores em vários tamanhos, do potinho de 200 ml ao balde de 10 litros pra sorveterias.",
    imgAlt: "Potes de sorvete Sorvetes Davi de 2 L, 1,8 L e 200 ml"
  },
  acai: {
    id: "acai",
    nome: "Açaí",
    contagem: 5,
    titulo: "Açaí do jeito que você gosta.",
    subtitulo: "Puro, com morango, com iogurte, com leitinho ou trufado. Cremoso e gelado na medida.",
    imgAlt: "Pote de açaí cremoso Sorvetes Davi"
  }
};

/* Chaves (categoria/slug) dos sabores em destaque no carrossel "Bola ou palito?" da Home */
export const FEATURED_CAROUSEL_KEYS = [
  "picoles/morango",
  "picoles/limao",
  "picoles/chocolate-recheado",
  "picoles/coco-queimado",
  "sorvetes/napolitano",
  "sorvetes/pistache",
  "acai/acai-trufado",
  "picoles/milho-verde"
];

export const BRAND_VALUES = [
  { nome: "Sabor de verdade", icone: "picole", texto: "Receitas desenvolvidas com cuidado e ingredientes selecionados." },
  { nome: "Tradição", icone: "snowflake", texto: "Mais de 30 anos fazendo sorvete em Franca, do jeito que a gente acredita." },
  { nome: "Alegria", icone: "check", texto: "Sorvete é pra ser simples, gostoso e compartilhado." },
  { nome: "Proximidade", icone: "storefront", texto: "Atendimento de quem conhece o cliente pelo nome." },
  { nome: "Família", icone: "factory", texto: "Feito por uma família, pensado pra todas as outras." }
];

export const RESELLER_BENEFITS = [
  { titulo: "Portfólio completo", icone: "picole", texto: "62 sabores entre picolés, sorvetes e açaís — do picolé de 70 ml ao balde de 10 litros." },
  { titulo: "Marca conhecida na região", icone: "storefront", texto: "Mais de 30 anos de história em Franca e clientes que já procuram pela Davi." },
  { titulo: "Freezer em comodato", icone: "snowflake", texto: "Freezer personalizado da marca no seu ponto de venda pra destacar os sabores." },
  { titulo: "Entrega própria", icone: "truck", texto: "Logística direta da fábrica garantindo temperatura ideal e reposição ágil." },
  { titulo: "Material de PDV", icone: "check", texto: "Peças visuais e comunicação de campanha pra chamar atenção e girar mais rápido." },
  { titulo: "Atendimento direto com a fábrica", icone: "factory", texto: "Você fala direto com a equipe da Davi, sem intermediários e com suporte de perto." }
];

export const RESELLER_FAQ = [
  {
    pergunta: "Qual é o pedido mínimo para começar a revender?",
    resposta: "O pedido mínimo varia conforme a cidade e o mix escolhido (picolés, potes ou baldes). Preencha o formulário acima ou chame no WhatsApp que nossa equipe comercial passa as condições certinhas para o seu comércio. (Condições comerciais exatas em validação com o cliente.)"
  },
  {
    pergunta: "Quais cidades vocês atendem com entrega própria?",
    resposta: "Atendemos Franca e mais de 35 cidades no interior de São Paulo e Minas Gerais. Consulte sua cidade com nossa equipe pelo formulário ou WhatsApp."
  },
  {
    pergunta: "Como funciona o freezer em comodato?",
    resposta: "Disponibilizamos freezer personalizado Sorvetes Davi em regime de comodato conforme o perfil do ponto de venda e giro combinado no cadastro comercial."
  },
  {
    pergunta: "Quais são as formas de pagamento e prazo de entrega?",
    resposta: "Nossa equipe comercial alinha o calendário de rotas da sua região e as condições de pagamento disponíveis no primeiro atendimento."
  }
];
