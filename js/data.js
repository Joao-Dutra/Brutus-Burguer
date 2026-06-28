// Dados do cardápio e configurações gerais

const MENU = {
  categorias: [
    { id: 'lanches',          nome: 'Lanches',          emoji: '🍔' },
    { id: 'acompanhamentos',  nome: 'Acompanhamentos',  emoji: '🍟' },
    { id: 'bebidas',          nome: 'Bebidas',          emoji: '🥤' }
  ],
  itens: [
    {
      id: 1, categoria: 'lanches',
      nome: 'X-Tudo',
      descricao: 'Pão brioche, 2 carnes artesanais, queijo cheddar, bacon crocante, alface, tomate, cebola crispy e molho especial da casa',
      preco: 28.90, emoji: '🍔', cor: '#7B1C00', imgFile: 'x-tudo.jpg'
    },
    {
      id: 2, categoria: 'lanches',
      nome: 'X-Salada',
      descricao: 'Pão brioche, carne artesanal, queijo, alface, tomate, cebola e maionese caseira',
      preco: 22.00, emoji: '🥗', cor: '#1B4D1B', imgFile: 'x-salada.jpg'
    },
    {
      id: 3, categoria: 'lanches',
      nome: 'X-Bacon',
      descricao: 'Pão brioche, carne artesanal, queijo cheddar duplo, bacon crocante e molho barbecue defumado',
      preco: 25.50, emoji: '🥓', cor: '#5C1A00', imgFile: 'x-bacon.jpg'
    },
    {
      id: 4, categoria: 'lanches',
      nome: 'Veggie Burger',
      descricao: 'Pão integral, burger de grão-de-bico, queijo, alface, tomate, cebola roxa e molho de iogurte com ervas',
      preco: 24.00, emoji: '🌿', cor: '#1A5C00', imgFile: 'veggie.jpg'
    },
    {
      id: 5, categoria: 'acompanhamentos',
      nome: 'Batata Frita',
      descricao: 'Batata palito crocante temperada com sal e ervas finas',
      preco: 14.00, emoji: '🍟', cor: '#7A4800', imgFile: 'batata.jpg'
    },
    {
      id: 6, categoria: 'acompanhamentos',
      nome: 'Onion Rings',
      descricao: 'Anéis de cebola empanados e fritos, acompanham molho ranch caseiro',
      preco: 16.00, emoji: '🧅', cor: '#6B3300', imgFile: 'onion-rings.jpg'
    },
    {
      id: 7, categoria: 'acompanhamentos',
      nome: 'Nuggets',
      descricao: '8 unidades de nuggets de frango crocante com molho barbecue',
      preco: 15.00, emoji: '🍗', cor: '#6B3A00', imgFile: 'nuggets.jpg'
    },
    {
      id: 8, categoria: 'bebidas',
      nome: 'Refrigerante Lata',
      descricao: 'Coca-Cola, Guaraná Antarctica ou Sprite (350 ml)',
      preco: 7.00, emoji: '🥤', cor: '#0D2B5C', imgFile: 'refrigerante.jpg'
    },
    {
      id: 9, categoria: 'bebidas',
      nome: 'Suco de Laranja',
      descricao: 'Suco de laranja natural, espremido na hora (400 ml)',
      preco: 9.00, emoji: '🍊', cor: '#7A3A00', imgFile: 'suco.jpg'
    },
    {
      id: 10, categoria: 'bebidas',
      nome: 'Água',
      descricao: 'Água mineral sem gás (500 ml)',
      preco: 5.00, emoji: '💧', cor: '#003D5C', imgFile: 'agua.jpg'
    },
    {
      id: 11, categoria: 'bebidas',
      nome: 'Milkshake',
      descricao: 'Chocolate, Morango ou Baunilha (400 ml)',
      preco: 18.00, emoji: '🥛', cor: '#5C003D', imgFile: 'milkshake.jpg'
    }
  ]
};

// Taxa de entrega aparece apenas no total final, sem explicação (Atrito #10)
const TAXA_ENTREGA = 5.00;
