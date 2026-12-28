'use strict';
// Set the bakery's approved public WhatsApp number here (country code + digits).
const WHATSAPP = '';
const products = [
 {id:'classic',name:'Classic Choc Chunk',desc:'Buttery, golden and loaded with chocolate chunks.',price:199,tag:'THE CLASSIC',img:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80'},
 {id:'double',name:'Double Chocolate',desc:'Rich cocoa cookie with generous chocolate pieces.',price:219,tag:'CHOCOLATE LOVER',img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80'},
 {id:'red',name:'Red Velvet',desc:'A soft, cocoa-kissed favourite with a pretty finish.',price:229,tag:'A LITTLE FANCY',img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80'},
 {id:'pistachio',name:'Pistachio Dream',desc:'A nutty, indulgent treat for something different.',price:259,tag:'SPECIAL PICK',img:'https://images.unsplash.com/photo-1590080877777-4d6b2d7f5e4c?auto=format&fit=crop&w=700&q=80'}
];
const byId = id => products.find(p => p.id === id);
const el = id => document.getElementById(id);
const money = n => '₹' + n.toLocaleString('en-IN');
let cart = {};
try {
 const saved = JSON.parse(localStorage.getItem('kashyap-cart-v2') || '{}');
 for (const p of products) if (Number.isInteger(saved?.[p.id]) && saved[p.id] > 0) cart[p.id] = Math.min(saved[p.id],99);
} catch (_) {}
el('year').textContent = new Date().getFullYear();
function renderProducts(filter = 'all') {
 const visible = products.filter(p => filter === 'all' || (filter === 'chocolate' ? ['classic','double','red'].includes(p.id) : p.id === 'pistachio'));
 el('productGrid').innerHTML = visible.map(p => `<article class="product-card"><div class="product-image" role="img" aria-label="${p.name}" style="background-image:url('${p.img}')"><span class="product-tag">${p.tag}</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-foot"><b>${money(p.price)} <small>/ box</small></b><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></article>`).join('');
}
function renderCart() {
 const entries = Object.entries(cart).filter(([id,q]) => byId(id) && q > 0);
 const count = entries.reduce((s,[,q]) => s+q,0);
 const total = entries.reduce((s,[id,q]) => s+byId(id).price*q,0);
 el('cartCount').textContent = count;
 el('drawerCount').textContent = '('+count+')';
 el('subtotal').textContent = money(total);
 el('cartItems').innerHTML = entries.length ? entries.map(([id,q]) => `<div class="cart-line"><div><b>${byId(id).name}</b><small>${money(byId(id).price)} / box</small></div><div class="qty-controls"><button aria-label="Remove one ${byId(id).name}" data-qty="${id}" data-delta="-1">−</button><b>${q}</b><button aria-label="Add one ${byId(id).name}" data-qty="${id}" data-delta="1">+</button></div></div>`).join('') : '<p class="empty-cart">Your bag is waiting for something sweet.</p>';
 el('checkout').disabled = !count;
 try { localStorage.setItem('kashyap-cart-v2',JSON.stringify(cart)); } catch (_) {}
}
let previousFocus;
function drawer(open) {
 if (open) previousFocus = document.activeElement;
 el('cartDrawer').classList.toggle('show',open);
 el('cartOverlay').classList.toggle('show',open);
 el('cartDrawer').inert = !open;
 el('cartDrawer').setAttribute('aria-hidden',String(!open));
 document.body.classList.toggle('drawer-open',open);
 if (open) el('cartClose').focus(); else previousFocus?.focus();
}
document.addEventListener('click', e => {
 const add = e.target.closest('[data-add]');
 if (add) { cart[add.dataset.add] = Math.min(99,(cart[add.dataset.add] || 0)+1); renderCart(); drawer(true); }
 const qty = e.target.closest('[data-qty]');
 if (qty) {
  const id = qty.dataset.qty;
  cart[id] = Math.max(0,Math.min(99,(cart[id] || 0)+Number(qty.dataset.delta)));
  const delta = qty.dataset.delta;
  renderCart();
  (el('cartItems').querySelector(`[data-qty="${id}"][data-delta="${delta}"]`) || el('cartClose')).focus();
 }
 const filter = e.target.closest('[data-filter]');
 if (filter) {
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b===filter)));
  renderProducts(filter.dataset.filter);
 }
});
el('cartOpen').onclick = () => drawer(true);
el('cartClose').onclick = () => drawer(false);
el('cartOverlay').onclick = () => drawer(false);
document.addEventListener('keydown',e => {
 if (!el('cartDrawer').classList.contains('show')) return;
 if (e.key === 'Escape') drawer(false);
 if (e.key === 'Tab') {
  const nodes = [...el('cartDrawer').querySelectorAll('button:not(:disabled),a[href]')];
  if (e.shiftKey && document.activeElement === nodes[0]) {e.preventDefault();nodes.at(-1).focus();}
  else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {e.preventDefault();nodes[0].focus();}
 }
});
function whatsapp(message) {
 window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
}
el('checkout').onclick = () => {
 const entries = Object.entries(cart).filter(([id,q]) => byId(id) && q > 0);
 if (!entries.length) return;
 const lines = entries.map(([id,q]) => byId(id).name+' x '+q);
 const total = entries.reduce((s,[id,q]) => s+byId(id).price*q,0);
 whatsapp(['Hello Kashyap Cookies! I would like to order:',...lines,'Estimated subtotal: '+money(total),'Please confirm availability, delivery and payment details.'].join('\n'));
};
el('preorderForm').addEventListener('submit',e => {
 e.preventDefault();
 const d = Object.fromEntries(new FormData(e.target));
 whatsapp(['Hello Kashyap Cookies! I would like to enquire about a pre-order.','Name: '+d.name,'Occasion: '+d.occasion,'Date: '+d.date,'Quantity: '+d.quantity,'Flavours: '+(d.flavours || 'Open to suggestions'),'Customisation: '+(d.custom || 'None specified'),'Please confirm availability and pricing.'].join('\n'));
});
const dateInput = document.querySelector('input[name="date"]');
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate()+1);
dateInput.min = [tomorrow.getFullYear(),String(tomorrow.getMonth()+1).padStart(2,'0'),String(tomorrow.getDate()).padStart(2,'0')].join('-');
el('cartDrawer').inert = true;
el('cartDrawer').setAttribute('aria-hidden','true');
renderProducts();
renderCart();
