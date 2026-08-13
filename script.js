// Konda Digital - Script de demonstração
// Site institucional - Pastelaria Sabor Real Huambo

// ======= ANO AUTOMÁTICO NO FOOTER =======
document.getElementById('year').textContent = new Date().getFullYear();

// ======= MENU MOBILE =======
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Fechar menu ao clicar num link
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ======= PRODUTOS (pode ser editado / vir de API) =======
const produtos = [
  { icon: '🥐', nome: 'Pastéis de Carne', desc: 'Salgados frescos, massa folhada', preco: '150 Kz' },
  { icon: '🍰', nome: 'Bolo de Chocolate', desc: 'Cobertura de cacau angolano', preco: '2.500 Kz' },
  { icon: '🍮', nome: 'Cocada Angolana', desc: 'Receita tradicional, coco fresco', preco: '200 Kz' },
  { icon: '🥖', nome: 'Pão Caseiro', desc: 'Fornada diária 6h da manhã', preco: '100 Kz' },
  { icon: '🍪', nome: 'Biscoitos Sortidos', desc: 'Caixa com 20 unidades', preco: '800 Kz' },
  { icon: '🧁', nome: 'Cupcakes', desc: 'Sabores variados ao dia', preco: '250 Kz' },
];

const cardsContainer = document.getElementById('cards-produtos');
produtos.forEach(p => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="icon">${p.icon}</div>
    <h3>${p.nome}</h3>
    <p>${p.desc}</p>
    <div class="price">${p.preco}</div>
  `;
  cardsContainer.appendChild(card);
});

// ======= ANALYTICS SIMPLES (evento console) =======
console.log('🥐 Konda Digital - Site carregado com sucesso!');
console.log('📍 Cliente: Pastelaria Sabor Real Huambo');
console.log('🛠️  Stack: HTML5 + CSS3 + JavaScript ES6 puro');
