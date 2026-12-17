/* Sorvetes Davi — Dados oficiais do catálogo (62 sabores), marca, pontos de venda e conteúdos */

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
  mapsEmbedUrl: "https://www.google.com/maps/d/u/0/embed?mid=1DpSKGZwm0UEKMHLHmVnO8HhqKus3KsM&ehbc=2E312F&noprof=1",
  fabricaMapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Madre+Maria+Vilac+2010+Jardim+Aeroporto+III+Franca+SP"
};

export const HERO_SLIDES = [
  {
    id: "sorvetes",
    label: "Sorvetes",
    badge: "29 sabores · do potinho ao balde",
    themeClass: "hero--sorvetes",
    dotColor: "#C51718",
    ctaClass: "dv-botao--citrus",
    ctaSecClass: "dv-botao--contorno-claro",
    ctaHref: "./produtos.html?categoria=sorvetes",
    img: "./assets/hero/hero-sorvetes.jpg",
    imgAlt: "Potes de sorvete cremoso de chocolate e morango dentro do D da Sorvetes Davi"
  },
  {
    id: "picoles",
    label: "Picolés",
    badge: "28 sabores · fruta, cremoso, recheado e paleta",
    themeClass: "hero--picoles",
    dotColor: "#8BE8FF",
    ctaClass: "",
    ctaSecClass: "dv-botao--contorno",
    ctaHref: "./produtos.html?categoria=picoles",
    img: "./assets/hero/hero-picoles.jpg",
    imgAlt: "Picolés coloridos de frutas e cremosos dentro do D da Sorvetes Davi"
  },
  {
    id: "acai",
    label: "Açaí",
    badge: "5 sabores · puro, com morango, iogurte, leitinho e trufado",
    themeClass: "hero--acai",
    dotColor: "#4B1D3F",
    ctaClass: "dv-botao--citrus",
    ctaSecClass: "dv-botao--contorno-claro",
    ctaHref: "./produtos.html?categoria=acai",
    img: "./assets/hero/hero-acai.jpg",
    imgAlt: "Pote de açaí cremoso com colher e frutas dentro do D da Sorvetes Davi"
  }
];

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
    corClasse: "catalog-hero--picoles",
    titulo: "Tem picolé pra cada hora do dia.",
    subtitulo: "Ao leite, cremoso, de fruta, recheado, especiais e paleta mexicana. 28 sabores pra escolher.",
    cardTexto: "Do ao leite à paleta mexicana, tem picolé pra cada hora do dia.",
    cta: "Ver picolés",
    img: "./assets/produto/picoles-pack.png",
    imgAlt: "Picolés Sorvetes Davi em embalagem oficial"
  },
  sorvetes: {
    id: "sorvetes",
    nome: "Sorvetes",
    contagem: 29,
    corClasse: "catalog-hero--sorvetes",
    titulo: "Pote cheio, família feliz.",
    subtitulo: "29 sabores em vários tamanhos, do potinho de 200 ml ao balde de 10 litros pra sorveterias.",
    cardTexto: "Do potinho de 200 ml ao balde de 10 litros, pra tomar sozinho ou servir a família.",
    cta: "Ver sorvetes",
    img: "./assets/produto/sorvetes-pack.png",
    imgAlt: "Potes de sorvete Sorvetes Davi de 2 L, 1,8 L e 200 ml"
  },
  acai: {
    id: "acai",
    nome: "Açaí",
    contagem: 5,
    corClasse: "catalog-hero--acai",
    titulo: "Açaí do jeito que você gosta.",
    subtitulo: "Puro, com morango, com iogurte, com leitinho ou trufado. Cremoso e gelado na medida.",
    cardTexto: "Puro, com morango, com iogurte, com leitinho ou trufado.",
    cta: "Ver açaís",
    img: "./assets/hero/hero-acai.jpg",
    imgAlt: "Pote de açaí cremoso Sorvetes Davi"
  }
};

function slugify(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const RAW_SABORES = [
  // SORVETES (29)
  { categoria: "sorvetes", linha: "Sorvete", nome: "Abacaxi", cor: "abacaxi", embalagens: ["2 L", "5 L", "10 L"], desc: "Sorvete cremoso de abacaxi com calda da fruta. Refrescante da primeira à última colherada." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Abacaxi Francês", cor: "abacaxi-frances", embalagens: ["2 L", "5 L", "10 L"], desc: "O clássico abacaxi com toque aveludado de creme e pedacinhos doces pra deixar o dia mais leve." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Ameixa", cor: "ameixa", embalagens: ["2 L", "5 L", "10 L"], desc: "Cremoso, encorpado e com o sabor marcante da ameixa em calda que lembra sobremesa de domingo." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Chiclete", cor: "chiclete", embalagens: ["2 L", "5 L", "10 L"], desc: "Sabor divertido e nostálgico que conquista a criançada e faz os adultos voltarem no tempo." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Chocolate", cor: "chocolate", embalagens: ["2 L", "5 L", "10 L"], desc: "Chocolate cremoso de verdade, equilibrado no ponto certo pra agradar toda a família." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Chocolate Branco", cor: "chocolate-branco", embalagens: ["2 L", "5 L", "10 L"], desc: "Macio e delicado, com a doçura aveludada do chocolate branco derretendo na boca." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Chocolate com Avelã", cor: "chocolate-avela", embalagens: ["200 ml", "2 L", "5 L", "10 L"], desc: "Combinação irresistível de chocolate intenso com creme de avelã que pede sempre mais uma bola." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Chocolate Maltado", cor: "chocolate-maltado", embalagens: ["2 L", "5 L", "10 L"], desc: "Chocolate cremoso com aquele toque crocante e maltado que todo mundo reconhece na primeira colher." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Coco Supremo", cor: "coco-supremo", embalagens: ["2 L", "5 L", "10 L"], desc: "Coco bem cremoso acompanhado de chocolate pra quem ama essa dupla clássica." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Cookies", cor: "cookies", embalagens: ["1,8 L", "5 L", "10 L"], desc: "Base suave de baunilha recheada de pedacinhos crocantes de biscoito de chocolate." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Creme", cor: "creme", embalagens: ["2 L", "5 L", "10 L"], desc: "O clássico que combina com tudo: puro na casquinha, no bolo quente ou na salada de frutas." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Céu Azul", cor: "ceu-azul", embalagens: ["2 L", "5 L", "10 L"], desc: "Cor vibrante e gostinho suave de tutti-frutti que transforma qualquer tarde em festa." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Coco Branco", cor: "coco-branco", embalagens: ["2 L", "5 L", "10 L"], desc: "Sabor autêntico de coco fresquinho, leve e cremoso no jeito tradicional da Davi." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Dois Amores", cor: "dois-amores", embalagens: ["2 L", "5 L", "10 L"], desc: "Encontro perfeito entre creme macio e chocolate encorpado num mesmo pote." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Flocos", cor: "flocos", embalagens: ["200 ml", "2 L", "5 L", "10 L"], desc: "Sorvete de creme leve salpicado com flocos crocantes de chocolate em cada colherada." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Leite Condensado", cor: "leite-condensado", embalagens: ["2 L", "5 L", "10 L"], desc: "Doce na medida, ultra cremoso e com o gosto inconfundível de sobremesa caseira." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Leitinho", cor: "leitinho", embalagens: ["2 L", "5 L", "10 L"], desc: "Cremosidade envolvente de leite em pó que derrete devagar e conquista qualquer idade." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Leitinho com Morango", cor: "leitinho-morango", embalagens: ["10 L"], desc: "A suavidade do leitinho combinada com calda de morango bem frutada. Um sucesso nas sorveterias." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Leitinho Trufado", cor: "leitinho-trufado", embalagens: ["370 ml", "1,8 L", "5 L", "10 L"], desc: "Sorvete de leite em pó mesclado com trufa cremosa de chocolate. Impossível parar na primeira." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Menta", cor: "menta", embalagens: ["2 L", "5 L", "10 L"], desc: "Refrescância suave da menta com flocos de chocolate que equilibram cada colherada." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Morango", cor: "morango", embalagens: ["200 ml", "2 L", "5 L", "10 L"], desc: "O clássico de morango da Davi: cor alegre, cremosidade leve e gostinho de fruta de verdade." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Mousse de Limão", cor: "mousse-limao", embalagens: ["1,8 L", "5 L", "10 L"], desc: "Azedinho na medida e textura aerada de mousse, perfeito pra refrescar os dias quentes." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Mousse de Maracujá", cor: "mousse-maracuja", embalagens: ["1,8 L", "5 L", "10 L"], desc: "Cremoso e aromático, trazendo o equilíbrio perfeito entre o doce e o azedinho do maracujá." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Napolitano", cor: "napolitano", embalagens: ["2 L", "10 L"], desc: "Morango, creme e chocolate juntos no mesmo pote pra ninguém precisar escolher só um." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Nobresco", cor: "nobresco", embalagens: ["2 L", "5 L", "10 L"], desc: "Sorvete cremoso com pedaços generosos de biscoito de cacau com recheio branco." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Passas ao Rum", cor: "passas-ao-rum", embalagens: ["2 L", "5 L", "10 L"], desc: "Receita tradicional de creme com uvas-passas selecionadas e aroma suave de rum." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Pistache", cor: "pistache", embalagens: ["10 L"], desc: "Cremoso, aromático e delicadamente tostado — um dos queridinhos nas sorveterias parceiras." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Rochedo", cor: "rochedo", embalagens: ["370 ml", "2 L", "5 L", "10 L"], desc: "Chocolate encorpado com creme de avelã e toque crocante pra quem ama sabor marcante." },
  { categoria: "sorvetes", linha: "Sorvete", nome: "Tentação", cor: "tentacao", embalagens: ["2 L", "5 L", "10 L"], desc: "Morango cremoso combinado com mescla intensa de chocolate. Um clássico que faz jus ao nome." },

  // AÇAÍ (5)
  { categoria: "acai", linha: "Açaí", nome: "Açaí com Iogurte", cor: "acai-iogurte", embalagens: ["200 ml"], desc: "A energia do açaí equilibrada com a leveza cremosa do iogurte, pronto no potinho individual." },
  { categoria: "acai", linha: "Açaí", nome: "Açaí com Leitinho", cor: "acai-leitinho", embalagens: ["10 L"], desc: "Açaí bem cremoso mesclado com o sabor suave do leitinho. Combinação queridinha nas sorveterias." },
  { categoria: "acai", linha: "Açaí", nome: "Açaí com Morango", cor: "acai-morango", embalagens: ["1 L", "10 L"], desc: "Açaí encorpado com calda doce de morango que traz frescor a cada colherada." },
  { categoria: "acai", linha: "Açaí", nome: "Açaí Puro", cor: "acai", embalagens: ["1 L", "5 L", "10 L"], desc: "Cremoso, gelado no ponto certo e pronto pra tomar puro ou montar com seus acompanhamentos." },
  { categoria: "acai", linha: "Açaí", nome: "Açaí Trufado", cor: "acai-trufado", embalagens: ["1 L", "5 L", "10 L"], desc: "O encontro do nosso açaí cremoso com camadas generosas de trufa de chocolate." },

  // PICOLÉS (28)
  // Fruta (5)
  { categoria: "picoles", linha: "Fruta", nome: "Abacaxi", cor: "abacaxi", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Leve, refrescante e com gostinho de abacaxi gelado pra espantar o calor em segundos." },
  { categoria: "picoles", linha: "Fruta", nome: "Groselha", cor: "groselha", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Clássico da infância: docinho, vibrante e super refrescante em qualquer hora da tarde." },
  { categoria: "picoles", linha: "Fruta", nome: "Limão", cor: "limao", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Azedinho na medida e ultra refrescante — o companheiro perfeito pros dias mais quentes." },
  { categoria: "picoles", linha: "Fruta", nome: "Maracujá", cor: "maracuja", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Sabor tropical intenso com o equilíbrio certo entre o doce e o ácido do maracujá." },
  { categoria: "picoles", linha: "Fruta", nome: "Uva", cor: "uva", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Aquele picolé de uva roxinho, gelado e cheio de sabor que todo mundo ama desde criança." },

  // Cremosos (5)
  { categoria: "picoles", linha: "Cremosos", nome: "Chocolate", cor: "chocolate", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Picolé macio de chocolate no ponto certo de doçura pra matar a vontade na hora." },
  { categoria: "picoles", linha: "Cremosos", nome: "Coco Branco", cor: "coco-branco", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Cremoso e levinho, com o sabor caseiro de coco que faz parte da nossa história." },
  { categoria: "picoles", linha: "Cremosos", nome: "Leite Condensado", cor: "leite-condensado", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Textura macia e gostinho irresistível de leite condensado geladinho no palito." },
  { categoria: "picoles", linha: "Cremosos", nome: "Milho Verde", cor: "milho-verde", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Receita queridinha do interior: cremoso, aromático e com sabor autêntico de milho verde." },
  { categoria: "picoles", linha: "Cremosos", nome: "Morango", cor: "morango", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Cremoso, suave e com o sabor clássico de morango que não falta em nenhum freezer Davi." },

  // Ao leite (2)
  { categoria: "picoles", linha: "Ao leite", nome: "Coco Queimado", cor: "coco-queimado", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Sabor caramelizado de coco queimado com textura cremosa que conquista logo na primeira mordida." },
  { categoria: "picoles", linha: "Ao leite", nome: "Goiaba", cor: "goiaba", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Goiaba bem doce batida ao leite, lembrando sobremesa da roça servida bem gelada." },

  // Recheados (10)
  { categoria: "picoles", linha: "Recheados", nome: "Abacaxi Suíço", cor: "abacaxi-suico", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Casquinha refrescante de abacaxi com recheio super cremoso de leite condensado." },
  { categoria: "picoles", linha: "Recheados", nome: "Chocolate", cor: "chocolate", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Chocolate por fora e recheio cremoso por dentro — dose dupla pra quem ama chocolate." },
  { categoria: "picoles", linha: "Recheados", nome: "Coco Branco", cor: "coco-branco", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Picolé cremoso de coco com miolo generoso de leite condensado que surpreende na mordida." },
  { categoria: "picoles", linha: "Recheados", nome: "Leite Condensado", cor: "leite-condensado", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Cremoso de leite condensado com ainda mais recheio macio bem no centro do palito." },
  { categoria: "picoles", linha: "Recheados", nome: "Leitinho Trufado", cor: "leitinho-trufado", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Picolé de leitinho envolvendo um recheio farto e cremoso de trufa de chocolate." },
  { categoria: "picoles", linha: "Recheados", nome: "Limão Suíço", cor: "limao-suico", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "O contraste perfeito do limão refrescante por fora com leite condensado cremoso por dentro." },
  { categoria: "picoles", linha: "Recheados", nome: "Milho Verde", cor: "milho-verde", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Nosso clássico milho verde elevado com um recheio cremoso que derrete na boca." },
  { categoria: "picoles", linha: "Recheados", nome: "Morango", cor: "morango", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Morango frutado por fora e recheio docinho de leite condensado no meio." },
  { categoria: "picoles", linha: "Recheados", nome: "Mousse de Maracujá", cor: "mousse-maracuja", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Sabor intenso de maracujá com recheio cremoso que deixa cada mordida ainda mais especial." },
  { categoria: "picoles", linha: "Recheados", nome: "Uva", cor: "uva", formato: "95 ml", embalagens: ["95 ml · unidade"], desc: "Refrescância da uva envolvendo um recheio cremoso e doce na medida certa." },

  // Especiais (2)
  { categoria: "picoles", linha: "Especiais", nome: "Skimo", cor: "skimo", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Coração macio de creme envolvido por uma casquinha crocante de chocolate." },
  { categoria: "picoles", linha: "Especiais", nome: "Brigadeiro", cor: "brigadeiro", formato: "70 ml", embalagens: ["70 ml · unidade"], desc: "Picolé cremoso de brigadeiro com cobertura e granulado pra matar a vontade de festa." },

  // Paletas Mexicanas (4)
  { categoria: "picoles", linha: "Paletas mexicanas", nome: "Açaí com Leitinho", cor: "acai-leitinho", formato: "123 ml", embalagens: ["123 ml · unidade"], desc: "Paleta generosa de açaí recheada com creme de leitinho. Refrescante e irresistível." },
  { categoria: "picoles", linha: "Paletas mexicanas", nome: "Brigadeiro", cor: "brigadeiro", formato: "123 ml", embalagens: ["123 ml · unidade"], desc: "Paleta encorpada de chocolate com recheio cremoso de brigadeiro em tamanho especial." },
  { categoria: "picoles", linha: "Paletas mexicanas", nome: "Leitinho Trufado", cor: "leitinho-trufado", formato: "123 ml", embalagens: ["123 ml · unidade"], desc: "Paleta macia de leitinho com recheio farto de trufa cremosa de chocolate." },
  { categoria: "picoles", linha: "Paletas mexicanas", nome: "Morango", cor: "morango", formato: "123 ml", embalagens: ["123 ml · unidade"], desc: "Paleta de morango bem frutada com recheio generoso de leite condensado." }
];

// Gera lista enriquecida com slug único, flags e ficha técnica estruturada
export const SABORES = RAW_SABORES.map((item) => {
  const baseSlug = slugify(item.nome);
  const slug =
    item.categoria === "picoles" &&
    ["Recheados", "Paletas mexicanas"].includes(item.linha)
      ? `${baseSlug}-${slugify(item.linha === "Paletas mexicanas" ? "paleta" : "recheado")}`
      : baseSlug;

  const exclusivo10L =
    item.embalagens.length === 1 && item.embalagens[0] === "10 L";

  const isFrutaWater = item.categoria === "picoles" && item.linha === "Fruta";
  const isAcai = item.categoria === "acai";

  // Formato principal exibido no card
  let formatoResumo = "";
  if (item.categoria === "picoles") {
    formatoResumo = `${item.linha} · ${item.formato}`;
  } else if (exclusivo10L) {
    formatoResumo = `${item.linha} · Balde 10 L`;
  } else {
    formatoResumo = `${item.linha} · ${item.embalagens.slice(0, 3).join(", ")}`;
  }

  // Tipo de embalagem vetorial do design system
  let embTipo = "pote";
  let embVolume = item.embalagens[0] || "2 L";
  if (item.categoria === "picoles") {
    embTipo = "picole";
    embVolume = item.formato;
  } else if (exclusivo10L) {
    embTipo = "balde";
    embVolume = "10 L";
  } else if (item.embalagens.includes("200 ml") && item.embalagens.length === 1) {
    embTipo = "copo";
    embVolume = "200 ml";
  } else if (item.embalagens.includes("2 L")) {
    embTipo = "pote";
    embVolume = "2 L";
  } else if (item.embalagens.includes("1,8 L")) {
    embTipo = "pote";
    embVolume = "1,8 L";
  } else if (item.embalagens.includes("1 L")) {
    embTipo = "pote";
    embVolume = "1 L";
  }

  const isAbacaxiSorvete = item.categoria === "sorvetes" && slug === "abacaxi";

  return {
    ...item,
    slug,
    exclusivo10L,
    formatoResumo,
    embTipo,
    embVolume,
    seloAcucar: true,
    alergicos: isFrutaWater
      ? "NÃO CONTÉM GLÚTEN. PODE CONTER DERIVADOS DE LEITE E SOJA (equipamento compartilhado)."
      : isAcai
        ? "PODE CONTER LEITE E DERIVADOS DE SOJA. NÃO CONTÉM GLÚTEN. (Conferir texto integral do rótulo oficial da embalagem.)"
        : "CONTÉM LEITE E DERIVADOS E DERIVADOS DE SOJA. PODE CONTER AMENDOIM, AVELÃ, PISTACHE E TRIGO. CONTÉM LACTOSE.",
    ingredientes: isAbacaxiSorvete
      ? "água, composto lácteo, açúcar, gordura vegetal, amido de milho hidrolisado, base para gelado comestível (açúcar, maltodextrina, proteína láctea, soro de leite, amido, sal, aromatizante artificial), espessantes: goma guar e goma xantana, estabilizante: carboximetilcelulose sódica, preparado de abacaxi (abacaxi in natura, açúcar, espessante: goma xantana, amido de milho, aroma artificial de abacaxi, conservante: sorbato de potássio, antioxidante: ácido ascórbico, ésteres de mono e diglicerídeos com ácidos graxos), pó saborizante sabor abacaxi (açúcar, amido de milho, regulador de acidez: ácido fumárico, aromatizante artificial, corantes: tartrazina e amarelo crepúsculo), emulsificantes: mono e diglicerídeos de ácidos graxos, sais de ácidos graxos, monoestearato de sorbitana e polissorbato 60."
      : isFrutaWater
        ? `Água filtrada, açúcar, preparo/polpa sabor ${item.nome.toLowerCase()}, acidulante ácido cítrico, estabilizantes e aromatizantes. (Texto provisório sujeito à conferência integral com o rótulo oficial.)`
        : isAcai
          ? `Polpa de açaí selecionada, água filtrada, açúcar, xarope de glicose, estabilizantes e complemento sabor ${item.nome.toLowerCase()}. (Texto provisório sujeito à conferência integral com o rótulo oficial.)`
          : `Água filtrada, açúcar, leite em pó integral, gordura vegetal, xarope de glicose, preparo sabor ${item.nome.toLowerCase()}, emulsificantes e estabilizantes. (Texto provisório sujeito à conferência integral com o rótulo oficial.)`,
    conservacao: "Manter congelado a -18 °C ou mais frio. Depois de aberto ou descongelado, consumir imediatamente e não recongelar.",
    nutricional: {
      porcao: item.categoria === "picoles" ? `${item.formato} (1 unidade)` : "60 g (1 bola)",
      linhas: isAbacaxiSorvete
        ? [
            ["Valor energético (kcal)", "157", "94", "5"],
            ["Carboidratos (g)", "23", "14", "5"],
            ["Açúcares totais (g)", "19", "12", "-"],
            ["Açúcares adicionados (g)", "15", "8,9", "18"],
            ["Proteínas (g)", "1,7", "1", "2"],
            ["Gorduras totais (g)", "6,3", "3,8", "6"],
            ["Gorduras saturadas (g)", "3,2", "1,9", "10"],
            ["Gorduras trans (g)", "0", "0", "0"],
            ["Fibras alimentares (g)", "0,2", "0,1", "0"],
            ["Sódio (mg)", "95", "57", "3"]
          ]
        : isFrutaWater
          ? [
              ["Valor energético (kcal)", "92", "65", "3%"],
              ["Carboidratos (g)", "23", "16", "5%"],
              ["Açúcares totais (g)", "21", "15", "—"],
              ["Açúcares adicionados (g)", "19", "13", "26%"],
              ["Proteínas (g)", "0", "0", "0%"],
              ["Gorduras totais (g)", "0", "0", "0%"],
              ["Sódio (mg)", "18", "13", "1%"]
            ]
          : [
              ["Valor energético (kcal)", "195", "117", "6%"],
              ["Carboidratos (g)", "27", "16", "5%"],
              ["Açúcares totais (g)", "22", "13", "—"],
              ["Açúcares adicionados (g)", "18", "11", "22%"],
              ["Proteínas (g)", "3,1", "1,9", "4%"],
              ["Gorduras totais (g)", "8,2", "4,9", "8%"],
              ["Gorduras saturadas (g)", "5,4", "3,2", "16%"],
              ["Sódio (mg)", "58", "35", "2%"]
            ]
    }
  };
});

// 8 sabores em destaque no carrossel "Bola ou palito?" (pendencias-respostas.md #19)
export const FEATURED_CAROUSEL = [
  SABORES.find((s) => s.categoria === "picoles" && s.linha === "Cremosos" && s.nome === "Morango"),
  SABORES.find((s) => s.categoria === "picoles" && s.linha === "Fruta" && s.nome === "Limão"),
  SABORES.find((s) => s.categoria === "picoles" && s.linha === "Recheados" && s.nome === "Chocolate"),
  SABORES.find((s) => s.categoria === "picoles" && s.linha === "Ao leite" && s.nome === "Coco Queimado"),
  SABORES.find((s) => s.categoria === "sorvetes" && s.nome === "Napolitano"),
  SABORES.find((s) => s.categoria === "sorvetes" && s.nome === "Pistache"),
  SABORES.find((s) => s.categoria === "acai" && s.nome === "Açaí Trufado"),
  SABORES.find((s) => s.categoria === "picoles" && s.linha === "Cremosos" && s.nome === "Milho Verde")
].filter(Boolean);

// Linha do tempo de Quem Somos (sem marco de rebranding 2026 conforme decisão #16)
export const TIMELINE_CHAPTERS = [
  {
    ano: "Fundação (há +30 anos)",
    titulo: "Uma pequena sorveteria de bairro em Franca",
    texto: "Davi e Roseli começam a fazer sorvete em Franca, unindo receitas de casa, técnicas artesanais e muita dedicação para conquistar os primeiros vizinhos e clientes.",
    img: null,
    placeholder: "Espaço reservado para foto de arquivo do casal ou da primeira sorveteria (a coletar na entrevista com Davi e Roseli)."
  },
  {
    ano: "Crescimento familiar",
    titulo: "O sabor ganha a cidade",
    texto: "A receita passa de mão em mão, a família cresce junto com a produção e a Sorvetes Davi vira presença garantida nas sobremesas de domingo e nos dias quentes da região.",
    img: "./assets/campanha/kv-menino.png",
    imgAlt: "Criança sorrindo segurando um picolé de morango da Sorvetes Davi"
  },
  {
    ano: "Estrutura de fábrica",
    titulo: "Da sorveteria à indústria própria",
    texto: "Sem abrir mão do cuidado artesanal, a produção ganha estrutura própria de fábrica em Franca, mantendo o mesmo carinho em cada lote de picolé, sorvete e açaí.",
    img: null,
    placeholder: "Espaço reservado para foto real da fábrica e linha de produção (sessão fotográfica prevista)."
  },
  {
    ano: "2016",
    titulo: "A chegada ao mercado atacadista",
    texto: "Em 2016, a Davi expande para o atacado e passa a abastecer sorveterias, padarias, mercados e comércios parceiros com portfólio completo e atendimento de perto.",
    img: "./assets/campanha/vendedor-carrinho.png",
    imgAlt: "Vendedor uniformizado ao lado do carrinho Sorvetes Davi"
  },
  {
    ano: "Hoje",
    titulo: "Mais de 200 pontos em 35+ cidades de SP e MG",
    texto: "São 62 sabores e variações levando alegria e refrescância para famílias do interior paulista e mineiro — com a mesma essência desde o primeiro dia.",
    img: "./assets/produto/sorvetes-pack.png",
    imgAlt: "Linha atual de potes de sorvete Sorvetes Davi"
  }
];

export const VALUES_LIST = [
  { nome: "Tradição", icone: "snowflake", texto: "A receita muda de sabor, nunca de cuidado." },
  { nome: "Qualidade", icone: "check", texto: "Ingrediente bom e processo caprichado em cada lote." },
  { nome: "Dedicação", icone: "picole", texto: "Gente que acorda cedo pra fazer o seu dia mais gostoso." },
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

export const POINTS_OF_SALE = [
  {
    cidade: "Franca · SP",
    pontos: [
      { nome: "Loja da Fábrica — Sorvetes Davi", endereco: "Rua Madre Maria Vilac, 2.010 · Jardim Aeroporto III (Todos os dias, 9h30–19h)", destaque: true },
      { nome: "Atacadão do Sorvete Davi", endereco: "Região Central · Franca/SP" },
      { nome: "Sorveteria Ponto do Davi", endereco: "Parque Progresso · Franca/SP" },
      { nome: "Empório do Sorvete", endereco: "Av. São Luís · Franca/SP" },
      { nome: "Point do Sorvete", endereco: "Jardim Ângela Rosa · Franca/SP" },
      { nome: "Divino Sabor — Sorvetes Davi", endereco: "Bairro Estação · Franca/SP" }
    ]
  },
  {
    cidade: "Batatais · SP",
    pontos: [
      { nome: "Sorveteria São Miguel", endereco: "Centro · Batatais/SP" },
      { nome: "Mega Açaí e Sorveteria", endereco: "Vila Maria · Batatais/SP" }
    ]
  },
  {
    cidade: "Cristais Paulista · SP",
    pontos: [
      { nome: "Sorveteria Praça Central", endereco: "Centro · Cristais Paulista/SP" }
    ]
  },
  {
    cidade: "Patrocínio Paulista · SP",
    pontos: [
      { nome: "Point do Sorvete — Loja II", endereco: "Centro · Patrocínio Paulista/SP" }
    ]
  },
  {
    cidade: "Ibiraci · MG",
    pontos: [
      { nome: "Sorveteria da Praça", endereco: "Centro · Ibiraci/MG" }
    ]
  },
  {
    cidade: "Claraval · MG",
    pontos: [
      { nome: "Empório Gelado Claraval", endereco: "Centro · Claraval/MG" }
    ]
  },
  {
    cidade: "Cássia · MG",
    pontos: [
      { nome: "Sorveteria Sabor de Minas", endereco: "Centro · Cássia/MG" }
    ]
  }
];

export const INSTAGRAM_POSTS = [
  { img: "./assets/campanha/kv-bola-palito.png", caption: "Bola ou palito? Na dúvida, vai dos dois." },
  { img: "./assets/campanha/kv-menino.png", caption: "Faça a vida valer a pena com sabor de verdade." },
  { img: "./assets/produto/sorvetes-pack.png", caption: "Novos rótulos nos potes de 2 L, 1,8 L e 200 ml." },
  { img: "./assets/campanha/vendedor-carrinho.png", caption: "Nosso carrinho levando alegria pelas ruas de Franca." },
  { img: "./assets/hero/hero-picoles.jpg", caption: "28 sabores de picolés pra refrescar qualquer tarde." },
  { img: "./assets/hero/hero-acai.jpg", caption: "Açaí cremoso do jeitinho que você gosta." }
];

export const UFS = [
  "SP", "MG", "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
  "MT", "MS", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR",
  "SC", "SE", "TO"
];
