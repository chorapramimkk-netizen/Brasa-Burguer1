const name = document.body.dataset.name;
const price = Number(document.body.dataset.price);
const feedback = document.querySelector('#detail-feedback');
document.querySelector('#detail-add').addEventListener('click', () => {
  const saved = JSON.parse(localStorage.getItem('brasa-cart') || '[]');
  const existing = saved.find(item => item.name === name);
  if (existing) existing.quantity += 1;
  else saved.push({ name, price, quantity: 1 });
  localStorage.setItem('brasa-cart', JSON.stringify(saved));
  feedback.textContent = `${name} adicionado à sacola. Você pode continuar escolhendo no cardápio.`;
});

const burgerBackups = {
  'Cheese da Casa': 'photo-1568901346375-23c9450c58cd',
  'Brasa Bacon': 'photo-1571091718767-18b5b1457add',
  'Duplo Melt': 'photo-1561758033-d89a9ad46330',
  'Verde de Respeito': 'photo-1606755962773-d324e0a13086',
  'BBQ Cebola': 'photo-1586190848861-99aa4a171e90',
  'Frango Crocante': 'photo-1550547660-d9450f859349',
  'Jalapeño Picante': 'photo-1594212699903-ec8a3eca50f5',
  'Cogumelo & Swiss': 'photo-1520072959219-c595dc870360'
};
document.querySelector('.detail-photo img').addEventListener('error', event => {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = 'true';
  const backup = burgerBackups[name] || 'photo-1573080496219-bb080dd4f877';
  image.src = `https://images.unsplash.com/${backup}?auto=format&fit=crop&w=1000&q=80`;
});
