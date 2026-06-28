// ============================================================
// ESTADO DA APLICAÇÃO
// ============================================================

let cart          = [];   // Array de { item, qty }
let displayedCount = 0;   // Contador DESATUALIZADO no badge (Atrito #1)
let currentScreen  = 'home';
let currentCat     = 'lanches';
let selectedItemId = null;
let detailQty      = 1;

// ============================================================
// NAVEGAÇÃO
// ============================================================

function navigateTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + screenId).classList.add('active');
  currentScreen = screenId;
  window.scrollTo(0, 0);
}

function goToCart() {
  // Ao entrar no carrinho, o badge É atualizado (Atrito #1: só aqui ele sincroniza)
  displayedCount = getTotalQty();
  updateBadge();
  renderCart();
  navigateTo('cart');
}

function goToCheckout() {
  if (cart.length === 0) return;
  renderCheckoutTotal();
  // Empurra entrada no histórico; ao pressionar "voltar" o popstate dispara (Atrito #3)
  history.pushState({ screen: 'checkout' }, '', window.location.pathname);
  navigateTo('checkout');
}

function goHome() {
  cart          = [];
  displayedCount = 0;
  updateBadge();
  setCategory('lanches');
  navigateTo('home');
}

// Captura o botão "voltar" do browser quando o usuário está no checkout.
// Ao voltar, o carrinho é esvaziado (Atrito #3).
window.addEventListener('popstate', function () {
  if (currentScreen === 'checkout') {
    cart          = [];
    displayedCount = 0;
    updateBadge();
    navigateTo('home');
  }
});

// ============================================================
// CARDÁPIO
// ============================================================

function setCategory(catId) {
  currentCat = catId;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === catId);
  });
  renderMenu();
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const itens = MENU.itens.filter(i => i.categoria === currentCat);

  // Layout iFood: texto à esquerda, foto à direita
  grid.innerHTML = itens.map(item => `
    <div class="menu-card" onclick="openDetail(${item.id})">
      <div class="card-text">
        <div class="card-name">${item.nome}</div>
        <div class="card-desc">${item.descricao}</div>
        <div class="card-bottom">
          <span class="card-price">R$&nbsp;${fmt(item.preco)}</span>
          <button class="btn-add"
                  onclick="event.stopPropagation(); addFromMenu(${item.id})">
            Adicionar
          </button>
        </div>
      </div>
      <div class="card-img-wrap" style="background:${item.cor}">
        <img src="img/${item.imgFile}" alt="${item.nome}" class="card-img-main">
      </div>
    </div>
  `).join('');
}

// ============================================================
// DETALHE DO ITEM
// ============================================================

function openDetail(itemId) {
  selectedItemId = itemId;
  detailQty      = 1;
  renderDetail();
  navigateTo('detail');
}

function renderDetail() {
  const item = MENU.itens.find(i => i.id === selectedItemId);
  const chips = item.descricao.split(',').map(s => s.trim()).filter(Boolean);
  // Layout iFood: foto grande no topo, botão overlay, barra de ação fixa
  document.getElementById('detail-content').innerHTML = `
    <div class="detail-hero" style="background:${item.cor}">
      <button class="detail-back-btn" onclick="navigateTo('home')">&#8592;</button>
      <img src="img/${item.imgFile}" alt="${item.nome}" class="detail-hero-img">
    </div>
    <div class="detail-body">
      <h2 class="detail-name">${item.nome}</h2>
      <p class="detail-desc">${item.descricao}</p>
      <div class="detail-price">R$&nbsp;${fmt(item.preco)}</div>
      <div class="detail-qty-row">
        <button class="qty-btn" onclick="changeDetailQty(-1)">−</button>
        <span class="qty-val" id="detail-qty-val">${detailQty}</span>
        <button class="qty-btn" onclick="changeDetailQty(1)">+</button>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Ingredientes</div>
        <div class="detail-chips">
          ${chips.map(ing => `<span class="detail-chip">${ing}</span>`).join('')}
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Observações <span class="label-optional">(opcional)</span></div>
        <textarea class="detail-obs" id="detail-obs"
                  placeholder="Ex.: sem cebola, maionese à parte, pão extra torrado…"
                  rows="3"></textarea>
      </div>
    </div>
    <div class="detail-bottom-bar">
      <button class="btn-primary btn-red btn-full" id="btn-incluir"
              onclick="addFromDetail()">
        Adicionar &mdash; R$&nbsp;${fmt(item.preco * detailQty)}
      </button>
    </div>
  `;
}

function changeDetailQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  document.getElementById('detail-qty-val').textContent = detailQty;
  const item = MENU.itens.find(i => i.id === selectedItemId);
  document.getElementById('btn-incluir').innerHTML =
    `Adicionar &mdash; R$&nbsp;${fmt(item.preco * detailQty)}`;
}

// ============================================================
// CARRINHO — GERENCIAMENTO
// ============================================================

function getTotalQty() {
  return cart.reduce((s, e) => s + e.qty, 0);
}

function getSubtotal() {
  return cart.reduce((s, e) => s + e.item.preco * e.qty, 0);
}

function updateBadge() {
  document.getElementById('cart-badge').textContent = displayedCount;
}

// Adiciona do cardápio — badge NÃO atualiza (Atrito #1)
function addFromMenu(itemId) {
  const item = MENU.itens.find(i => i.id === itemId);
  upsertCart(item, 1);
  // Intencionalmente não chama updateBadge() (Atrito #1)
}

// Adiciona do detalhe — badge NÃO atualiza (Atrito #1)
function addFromDetail() {
  const item = MENU.itens.find(i => i.id === selectedItemId);
  upsertCart(item, detailQty);
  // Intencionalmente não chama updateBadge() (Atrito #1)
  navigateTo('home');
}

function upsertCart(item, qty) {
  const entry = cart.find(e => e.item.id === item.id);
  if (entry) {
    entry.qty += qty;
  } else {
    cart.push({ item, qty });
  }
}

// Rótulo "+" no carrinho (Atrito #4)
function incrementCart(itemId) {
  const e = cart.find(e => e.item.id === itemId);
  if (e) { e.qty++; renderCart(); }
}

function decrementCart(itemId) {
  const e = cart.find(e => e.item.id === itemId);
  if (e) {
    e.qty--;
    if (e.qty <= 0) cart = cart.filter(x => x.item.id !== itemId);
    renderCart();
  }
}

// Sem caixa de confirmação (Atrito #6)
function clearCart() {
  cart          = [];
  displayedCount = 0;
  updateBadge();
  renderCart();
}

// ============================================================
// CARRINHO — RENDERIZAÇÃO
// ============================================================

function renderCart() {
  const el = document.getElementById('cart-content');

  if (cart.length === 0) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <p class="empty-text">Seu carrinho está vazio</p>
        <button class="btn-primary btn-orange btn-full" onclick="navigateTo('home')">
          Ver cardápio
        </button>
      </div>`;
    return;
  }

  const subtotal = getSubtotal();

  el.innerHTML = `
    <div class="cart-list">
      ${cart.map(e => `
        <div class="cart-row">
          <span class="cart-emoji">${e.item.emoji}</span>
          <div class="cart-info">
            <div class="cart-item-name">${e.item.nome}</div>
            <div class="cart-item-price">R$&nbsp;${fmt(e.item.preco * e.qty)}</div>
          </div>
          <div class="cart-controls">
            <button class="qty-btn sm" onclick="decrementCart(${e.item.id})">−</button>
            <span class="qty-val">${e.qty}</span>
            <button class="btn-add-cart" onclick="incrementCart(${e.item.id})">Adicionar</button>
          </div>
        </div>`).join('')}
    </div>

    <div class="cart-footer">
      <div class="subtotal-row">
        <span>Subtotal</span>
        <span>R$&nbsp;${fmt(subtotal)}</span>
      </div>
      <!-- Sem confirmação ao limpar (Atrito #6) -->
      <button class="btn-clear" onclick="clearCart()">🗑&nbsp; Limpar carrinho</button>
      <button class="btn-primary btn-orange btn-full" onclick="goToCheckout()">
        Ir para o checkout
      </button>
    </div>`;
}

// ============================================================
// CHECKOUT
// ============================================================

function renderCheckoutTotal() {
  const subtotal = getSubtotal();
  const total    = subtotal + TAXA_ENTREGA;
  document.getElementById('checkout-total').innerHTML = `
    <div class="total-line">
      <span>Subtotal</span>
      <span>R$&nbsp;${fmt(subtotal)}</span>
    </div>
    <div class="total-line">
      <span>Taxa de entrega</span>
      <span>R$&nbsp;${fmt(TAXA_ENTREGA)}</span>
    </div>
    <div class="total-line total-final">
      <span>Total</span>
      <span>R$&nbsp;${fmt(total)}</span>
    </div>`;
}

function submitOrder(event) {
  event.preventDefault();

  const nome     = document.getElementById('f-nome').value.trim();
  const endereco = document.getElementById('f-endereco').value.trim();
  const cep      = document.getElementById('f-cep').value.trim();
  const telefone = document.getElementById('f-telefone').value.trim();
  const errEl    = document.getElementById('error-msg');

  // Atrito MANTER #3: mensagem genérica sem indicar qual campo está errado
  if (!nome || !endereco || !cep || !telefone) {
    errEl.textContent = 'Erro ao processar';
    errEl.style.display = 'block';
    window.scrollTo(0, 0);
    return;
  }

  errEl.style.display = 'none';

  // Salva dados do pedido antes do timeout (cart será limpo dentro do callback)
  const orderItems = cart.map(e => ({ item: e.item, qty: e.qty }));
  const orderNum   = Math.floor(10000 + Math.random() * 90000);
  const total      = getSubtotal() + TAXA_ENTREGA;

  // Atrito MANTER #1: sem feedback algum — botão não desabilita, sem spinner.
  // Tela de confirmação aparece após ~2 s de espera silenciosa.
  setTimeout(() => {
    document.getElementById('confirm-order-num').textContent = `Pedido #${orderNum}`;
    document.getElementById('confirm-items').innerHTML = orderItems
      .map(e => `
        <div class="confirm-item-row">
          <span>${e.qty}× ${e.item.nome}</span>
          <span>R$&nbsp;${fmt(e.item.preco * e.qty)}</span>
        </div>`)
      .join('');
    document.getElementById('confirm-total').innerHTML = `R$&nbsp;${fmt(total)}`;

    navigateTo('confirm');
    cart          = [];
    displayedCount = 0;
    updateBadge();
  }, 2000);
}

// ============================================================
// UTILITÁRIOS
// ============================================================

function fmt(n) {
  return n.toFixed(2).replace('.', ',');
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  updateBadge();
});
