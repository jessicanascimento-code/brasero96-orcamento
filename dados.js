/* Dados padrão do Brasero 96 (tirados da proposta comercial).
   O site usa estes valores enquanto a planilha não responde, ou se o config.js estiver sem a URL do Apps Script.
   No dia a dia, edite pelo painel /admin.html, não aqui. */
window.B96_PADRAO = {
  contato: { whatsapp: "5585992180121", instagram: "brasero.96" },
  geral: { horas: 3, regiao: "Fortaleza e Região Metropolitana" },
  precos: [
    { convidados: 15, brasa: 79.8, premium: 89.8 },
    { convidados: 20, brasa: 69.9, premium: 79.9 },
    { convidados: 30, brasa: 59.9, premium: 69.9 },
    { convidados: 40, brasa: 54.9, premium: 64.9 },
    { convidados: 50, brasa: 51.9, premium: 61.9 },
    { convidados: 60, brasa: 49.9, premium: 59.9 },
    { convidados: 70, brasa: 47.9, premium: 57.9 },
    { convidados: 80, brasa: 46.9, premium: 56.9 },
    { convidados: 100, brasa: 45.9, premium: 55.9 },
    { convidados: 150, brasa: 43.9, premium: 53.9 },
    { convidados: 200, brasa: 41.9, premium: 51.9 }
  ],
  sabores: [
    { nome: "Carne / fraldinha", grupo: "Bovinos", premium: false },
    { nome: "Carne / lombinho", grupo: "Bovinos", premium: false },
    { nome: "Cupim", grupo: "Bovinos", premium: false },
    { nome: "Carne com bacon", grupo: "Bovinos", premium: false },
    { nome: "Carne de sol", grupo: "Bovinos", premium: false },
    { nome: "Frango", grupo: "Aves", premium: false },
    { nome: "Coração de frango", grupo: "Aves", premium: false },
    { nome: "Asa", grupo: "Aves", premium: false },
    { nome: "Coxinha da asa", grupo: "Aves", premium: false },
    { nome: "Frango com bacon", grupo: "Aves", premium: false },
    { nome: "Porco", grupo: "Suínos", premium: false },
    { nome: "Tripa", grupo: "Suínos", premium: false },
    { nome: "Linguiça toscana", grupo: "Suínos", premium: false },
    { nome: "Porco com bacon", grupo: "Suínos", premium: false },
    { nome: "Picanha suína", grupo: "Suínos", premium: false },
    { nome: "Queijo coalho", grupo: "Queijos", premium: false },
    { nome: "Medalhão de queijo", grupo: "Queijos", premium: false },
    { nome: "Picanha nacional", grupo: "Carnes nobres", premium: true },
    { nome: "Contrafilé", grupo: "Carnes nobres", premium: true },
    { nome: "Cupim tipo A", grupo: "Carnes nobres", premium: true },
    { nome: "Costela de carneiro", grupo: "Carnes nobres", premium: true },
    { nome: "Medalhão de carne", grupo: "Carnes nobres", premium: true },
    { nome: "Medalhão de porco", grupo: "Carnes nobres", premium: true },
    { nome: "Medalhão de frango", grupo: "Carnes nobres", premium: true }
  ],
  pacotes: {
    brasa: {
      nome: "Brasa",
      escolher: 10,
      descricao: "Churrasco completo para o seu evento.",
      inclusos: ["Churrasqueiro profissional", "Garçom", "Estrutura completa", "Montagem e desmontagem", "Vinagrete da casa", "Farofa especial", "Molhos barbecue e mostarda e mel"]
    },
    premium: {
      nome: "Premium",
      escolher: 12,
      descricao: "Churrasco premium, com seleção de carnes nobres.",
      inclusos: ["Seleção de carnes nobres", "Churrasqueiro profissional", "Garçom", "Estrutura completa", "Montagem e desmontagem", "Vinagrete da casa", "Farofa especial", "Molhos barbecue e mostarda e mel"]
    }
  },
  personalizado: {
    ativo: true, minimo: 100, pacoteDe: 5, porPessoa: 5,
    taxa: 600, /* valor fixo do serviço: estrutura, equipe e operação */
    /* cardápio do Personalizado, com preço por espeto (do orçamento atual do site) */
    sabores: [
      { nome: "Lombinho Bovino", grupo: "Carne bovina", preco: 9, premium: false },
      { nome: "Coração Bovino", grupo: "Carne bovina", preco: 6, premium: false },
      { nome: "Cupim Bovino Tipo A", grupo: "Carne bovina", preco: 8, premium: false },
      { nome: "Carne do Sol (Lombinho Bovino)", grupo: "Carne bovina", preco: 9, premium: false },
      { nome: "Lombinho Bovino e Bacon intercalados", grupo: "Carne bovina", preco: 8, premium: false },
      { nome: "Tripa", grupo: "Carne bovina", preco: 9, premium: false },
      { nome: "Fraldinha Bovina", grupo: "Carne bovina", preco: 10, premium: true },
      { nome: "Cupim Bovino Tipo A Especial", grupo: "Carne bovina", preco: 10, premium: true },
      { nome: "Picanha Nacional", grupo: "Carne bovina", preco: 12, premium: true },
      { nome: "Medalhão (Lombinho e Bacon)", grupo: "Carne bovina", preco: 10, premium: true },
      { nome: "Asa de Frango", grupo: "Frango", preco: 8, premium: false },
      { nome: "Coxinha da Asa (Drumette)", grupo: "Frango", preco: 8, premium: false },
      { nome: "Filé de Peito de Frango", grupo: "Frango", preco: 7, premium: false },
      { nome: "Coração de Frango", grupo: "Frango", preco: 9, premium: false },
      { nome: "Medalhão de Frango e Bacon", grupo: "Frango", preco: 9, premium: false },
      { nome: "Linguiça Mista", grupo: "Carne suína", preco: 8, premium: false },
      { nome: "Linguiça Apimentada", grupo: "Carne suína", preco: 8, premium: false },
      { nome: "Picanha Suína", grupo: "Carne suína", preco: 7, premium: false },
      { nome: "Costela de Carneiro", grupo: "Carneiro", preco: 11, premium: true },
      { nome: "Queijo Coalho", grupo: "Outros", preco: 7, premium: false },
      { nome: "Medalhão de Queijo e Bacon", grupo: "Outros", preco: 9, premium: false }
    ]
  },
  pagamento: {
    entrada: 50,
    desconto: 5,
    opcoes: ["50% para reservar a data e 50% no dia do evento.", "Parcelamento no cartão de crédito.", "5% de desconto no pagamento à vista."],
    bandeiras: ["Pix", "Visa", "Mastercard", "Elo", "American Express"]
  },
  regras: [
    "A data é garantida com 50% de entrada, pagamento integral ou cartão de crédito, na aprovação da proposta.",
    "Para eventos fora de Fortaleza ou Região Metropolitana, é cobrada uma taxa adicional de deslocamento (valor a combinar)."
  ]
};
