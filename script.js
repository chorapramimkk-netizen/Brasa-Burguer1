const cart = JSON.parse(localStorage.getItem('brasa-cart') || '[]');
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dialog = document.querySelector('#cart-dialog');
const toast = document.querySelector('#toast');
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  localStorage.setItem('brasa-cart', JSON.stringify(cart));
  document.querySelector('#cart-count').textContent = count;
  document.querySelector('#cart-total').textContent = money(total);
  document.querySelector('#checkout').disabled = count === 0;
  const list = document.querySelector('#cart-items');
  if (!cart.length) {
    list.innerHTML = '<p class="empty-cart">Sua sacola está vazia. Tem burger esperando por você.</p>';
    return;
  }
  list.innerHTML = cart.map((item, index) => `<div class="cart-row"><span>${item.name}<small>${item.quantity} × ${money(item.price)}</small></span><strong>${money(item.price * item.quantity)}</strong><button class="cart-remove" data-remove="${index}" aria-label="Remover ${item.name}">Remover</button></div>`).join('');
}
function addItem(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, quantity: 1 });
  renderCart();
  notify(`${name} adicionado à sacola`);
}

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => addItem(button.dataset.name, Number(button.dataset.price)));
});
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.is-active')?.classList.remove('is-active');
    button.classList.add('is-active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      card.hidden = filter !== 'todos' && card.dataset.category !== filter;
    });
  });
});
document.querySelector('#open-cart').addEventListener('click', () => dialog.showModal());
document.querySelector('#close-cart').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    cart.splice(Number(remove.dataset.remove), 1);
    renderCart();
  }
});
document.querySelector('#add-combo').addEventListener('click', () => addItem('Combo Cheese da Casa', 49.90));
document.querySelector('#checkout').addEventListener('click', () => {
  if (!cart.length) return;
  notify('Pedido pronto para seguir. Conecte seu canal de pedidos aqui.');
  dialog.close();
});
renderCart();

// Keep menu photos from appearing broken when an external image cannot load.
document.querySelectorAll('.product-image img, .hero-art img, .combo-image img').forEach(image => {
  image.addEventListener('error', () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = 'true';
    const productLink = image.closest('.product-image')?.getAttribute('href');
    const fallbackByPage = {
      'cheese-da-casa.html': 'photo-1568901346375-23c9450c58cd',
      'brasa-bacon.html': 'photo-1571091718767-18b5b1457add',
      'duplo-melt.html': 'photo-1561758033-d89a9ad46330',
      'verde-de-respeito.html': 'photo-1606755962773-d324e0a13086',
      'bbq-cebola.html': 'photo-1586190848861-99aa4a171e90',
      'frango-crocante.html': 'photo-1550547660-d9450f859349',
      'jalapeno-picante.html': 'photo-1594212699903-ec8a3eca50f5',
      'cogumelo-swiss.html': 'photo-1520072959219-c595dc870360',
      'batata-da-brasa.html': 'photo-1573080496219-bb080dd4f877',
      'aneis-de-cebola.html': 'photo-1639024471283-03518883512d'
    };
    const fallback = fallbackByPage[productLink] || 'photo-1568901346375-23c9450c58cd';
    image.src = `https://images.unsplash.com/${fallback}?auto=format&fit=crop&w=1000&q=80`;
  });
});
