// Productos de TANITO
const PRODUCTS = {
  cheddar: { id: 'cheddar', name: 'Cheddar', price: 4500 },
  blu: { id: 'blu', name: 'Blu', price: 4800 },
  pork: { id: 'pork', name: 'Pork', price: 5000 },
  bacon: { id: 'bacon', name: 'Bacon', price: 4900 },
  chessa: { id: 'chessa', name: 'Chessa Nostra', price: 5200 }
};

const WHATSAPP_NUMBER = '5493873535343'; // +54 9 3873 53-5343

let cart = {};

function scrollToMenu() {
  const menu = document.getElementById('menu');
  if (menu) {
    menu.scrollIntoView({ behavior: 'smooth' });
  }
}

function scrollToContact() {
  const contact = document.getElementById('contacto');
  if (contact) {
    contact.scrollIntoView({ behavior: 'smooth' });
  }
}

// Carrusel: mover a izquierda/derecha
function moveCarousel(direction) {
  const row = document.getElementById('burgerCarousel');
  if (!row) return;
  const card = row.querySelector('.card');
  const amount = card ? card.getBoundingClientRect().width + 24 : 260;
  row.scrollBy({ left: direction * amount, behavior: 'smooth' });
}

// Carrito: agregar productos
function addToCart(id) {
  const product = PRODUCTS[id];
  if (!product) return;

  if (!cart[id]) {
    cart[id] = { ...product, qty: 1 };
  } else {
    cart[id].qty += 1;
  }

  renderCart();
}

// Cambiar cantidad
function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) {
    delete cart[id];
  }
  renderCart();
}

// Render del carrito en el DOM
function renderCart() {
  const list = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (!list || !totalEl) return;

  list.innerHTML = '';

  const ids = Object.keys(cart);
  if (ids.length === 0) {
    const li = document.createElement('li');
    li.className = 'cart-empty';
    li.textContent = 'Todavía no agregaste hamburguesas.';
    list.appendChild(li);
    totalEl.textContent = '$0';
    return;
  }

  let total = 0;

  ids.forEach((id) => {
    const item = cart[id];
    total += item.price * item.qty;

    const li = document.createElement('li');
    li.className = 'cart-item';

    const left = document.createElement('div');
    left.className = 'cart-item-main';
    left.innerHTML = `<span>${item.name}</span><span class="cart-item-price">$${item.price.toLocaleString('es-AR')}</span>`;

    const right = document.createElement('div');
    right.className = 'cart-item-qty';

    const minus = document.createElement('button');
    minus.className = 'cart-qty-btn';
    minus.textContent = '−';
    minus.onclick = () => changeQty(id, -1);

    const qty = document.createElement('span');
    qty.textContent = item.qty;

    const plus = document.createElement('button');
    plus.className = 'cart-qty-btn';
    plus.textContent = '+';
    plus.onclick = () => changeQty(id, 1);

    right.appendChild(minus);
    right.appendChild(qty);
    right.appendChild(plus);

    li.appendChild(left);
    li.appendChild(right);
    list.appendChild(li);
  });

  totalEl.textContent = '$' + total.toLocaleString('es-AR');
}

// Armar mensaje para WhatsApp
function buildWhatsAppMessage() {
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    return '';
  }

  let message = 'Hola TANITO! Quiero hacer el siguiente pedido:%0A';

  ids.forEach((id) => {
    const item = cart[id];
    message += `- ${item.qty} x ${item.name} ($${item.price.toLocaleString('es-AR')} c/u)%0A`;
  });

  const total = ids.reduce((acc, id) => acc + cart[id].price * cart[id].qty, 0);
  message += `%0ATotal: $${total.toLocaleString('es-AR')}`;

  const payment = document.getElementById('payment');
  if (payment && payment.value) {
    message += `%0AMétodo de pago: ${payment.value}`;
  }

  const notes = document.getElementById('notes');
  if (notes && notes.value.trim() !== '') {
    message += `%0ANotas: ${notes.value.trim()}`;
  }

  return message;
}

function sendWhatsApp() {
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    alert('Agregá al menos una hamburguesa al carrito antes de enviar el pedido.');
    return;
  }

  const msg = buildWhatsAppMessage();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  window.open(url, '_blank');
}

// Inicializamos por si acaso
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});
