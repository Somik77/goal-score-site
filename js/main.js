(function(){
const OWNER_EMAIL = 'vlad.somov.18@inbox.ru';
const MAIL_ENDPOINT = 'https://formsubmit.co/ajax/' + OWNER_EMAIL;
const PAGE = document.body.dataset.page || '';
const SEARCH = document.body.dataset.search === '1';

const EXTRA_CSS = `
.cart-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:150}
.cart-drawer{position:fixed;top:0;right:0;bottom:0;width:400px;max-width:92vw;background:#151518;border-left:1px solid #232326;z-index:160;display:flex;flex-direction:column}
.cd-head{display:flex;align-items:center;justify-content:space-between;padding:20px 22px;border-bottom:1px solid #232326;font-weight:800;font-size:18px}
.cd-close{background:none;border:none;color:#9ba1a6;font-size:22px;cursor:pointer}
.cd-items{flex:1;overflow:auto;padding:16px 22px;display:flex;flex-direction:column;gap:14px}
.cd-empty{color:#9ba1a6;font-size:14px;text-align:center;margin-top:40px}
.cd-item{background:#101013;border:1px solid #232326;border-radius:12px;padding:14px}
.cd-item .nm{font-size:14px;font-weight:700;margin-bottom:8px}
.cd-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cd-price{color:#9ba1a6;font-size:13px}
.cd-qty{display:flex;align-items:center;gap:8px}
.cd-qty button{width:26px;height:26px;border-radius:8px;border:1px solid #26272a;background:#17181a;color:#fff;cursor:pointer}
.cd-sum{font-weight:800;font-size:14px;min-width:70px;text-align:right}
.cd-del{background:none;border:none;color:#ff5a5a;font-size:18px;cursor:pointer;margin-left:6px}
.cd-foot{padding:18px 22px;border-top:1px solid #232326;display:flex;flex-direction:column;gap:12px}
.cd-total{display:flex;justify-content:space-between;font-size:16px}
.cd-total b{color:#2ee54a}
.cd-email{height:48px;background:#0d0e10;border:1px solid #232326;border-radius:10px;padding:0 14px;color:#fff;outline:none}
.cd-checkout{height:52px;border:none;border-radius:999px;background:#2ee54a;color:#0a2b12;font-weight:800;cursor:pointer}
#toast{position:fixed;bottom:26px;left:50%;transform:translate(-50%,90px);background:#2ee54a;color:#0a2b12;font-weight:800;padding:12px 24px;border-radius:999px;opacity:0;transition:.3s;z-index:300}
#toast.show{transform:translate(-50%,0);opacity:1}`;

const SPRITE = `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">
<defs><radialGradient id="glow" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="#fff" stop-opacity=".25"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<symbol id="boot" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="200" cy="150" r="150" fill="url(#glow)"/><ellipse cx="200" cy="248" rx="140" ry="12" fill="#000" opacity=".5"/><path d="M62 208c8-46 46-88 86-92 34-3 50 22 84 36 38 16 84 20 104 34 15 10 15 26 3 32H78c-15 0-19-4-16-10z" fill="var(--c1,#2ee54a)"/><path d="M148 116c34-3 50 22 84 36 38 16 84 20 104 34 15 10 15 26 3 32H236c14-34-26-70-88-102z" fill="#000" opacity=".16"/><path d="M100 152l38 24m-22-38l42 28m-24-40l46 30" stroke="var(--c2,#0c0c0c)" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M212 168c40 15 88 18 124 26" stroke="var(--c2,#0c0c0c)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 214h286c12 0 14 16 1 20H76c-14 0-20-12-16-20z" fill="var(--c3,#0c0c0c)"/></symbol>
<symbol id="ball" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="200" cy="150" r="140" fill="url(#glow)"/><ellipse cx="200" cy="252" rx="86" ry="11" fill="#000" opacity=".5"/><circle cx="200" cy="148" r="86" fill="var(--c1,#f4f4f4)"/><path d="M200 96l33 25-13 39h-40l-13-39z" fill="var(--c2,#151515)"/><path d="M200 62a86 86 0 0 1 50 16l-16 22-34-11z" fill="var(--c2,#151515)"/><path d="M200 62a86 86 0 0 0-50 16l16 22 34-11z" fill="var(--c2,#151515)"/><path d="M131 190a86 86 0 0 0 42 40l9-27-25-21z" fill="var(--c2,#151515)"/><path d="M269 190a86 86 0 0 1-42 40l-9-27 25-21z" fill="var(--c2,#151515)"/><path d="M146 96a86 86 0 0 0-30 62l28-6 8-34z" fill="var(--c2,#151515)" opacity=".85"/><path d="M254 96a86 86 0 0 1 30 62l-28-6-8-34z" fill="var(--c2,#151515)" opacity=".85"/><circle cx="172" cy="120" r="26" fill="#fff" opacity=".18"/></symbol>
<symbol id="shirt" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#f3f3f3)"/><path d="M154 62l-62 30 24 48 26-12v116h116V128l26 12 24-48-62-30c-12 16-40 16-52 0z" fill="var(--c1,#b3202c)"/><path d="M154 62c12 16 40 16 52 0" fill="none" stroke="#00000055" stroke-width="6"/></symbol>
<symbol id="shorts" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#f3f3f3)"/><path d="M136 74h128l20 148h-58l-26-84-26 84h-58z" fill="var(--c1,#161616)"/><path d="M136 74h128v20H136z" fill="#00000033"/></symbol>
<symbol id="kit" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#f3f3f3)"/><path d="M120 66l-44 22 17 34 18-8v86h82v-86l18 8 17-34-44-22c-9 12-28 12-37 0z" fill="var(--c1,#1e63c4)"/><path d="M252 96h92l14 106h-41l-19-60-19 60h-41z" fill="var(--c2,#1e63c4)"/><path d="M252 96h92v14h-92z" fill="#00000033"/></symbol>
<symbol id="pump-e" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="200" cy="150" r="140" fill="url(#glow)"/><rect x="150" y="70" width="100" height="150" rx="18" fill="#1d1f22"/><rect x="166" y="88" width="68" height="40" rx="6" fill="var(--c1,#2ee54a)"/><rect x="166" y="140" width="68" height="10" rx="5" fill="#3a3d42"/><rect x="166" y="158" width="46" height="10" rx="5" fill="#3a3d42"/><circle cx="200" cy="196" r="12" fill="var(--c1,#2ee54a)"/><path d="M250 100c60 10 70 60 40 96" stroke="#0c0c0c" stroke-width="10" fill="none" stroke-linecap="round"/></symbol>
<symbol id="pump-h" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#ececec)"/><rect x="188" y="60" width="24" height="150" rx="10" fill="#c9ccd1"/><rect x="150" y="46" width="100" height="16" rx="8" fill="#20232a"/><rect x="176" y="204" width="48" height="26" rx="8" fill="#20232a"/><rect x="150" y="228" width="100" height="12" rx="6" fill="#20232a"/><path d="M212 90c40 6 46 40 26 66" stroke="#20232a" stroke-width="8" fill="none"/></symbol>
<symbol id="needles" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><g stroke="#d7dadd" stroke-width="6" stroke-linecap="round"><path d="M120 90v120"/><path d="M152 84v126"/><path d="M184 80v130"/><path d="M216 80v130"/><path d="M248 84v126"/><path d="M280 90v120"/></g><g fill="var(--c1,#2ee54a)"><rect x="114" y="70" width="12" height="26" rx="6"/><rect x="146" y="64" width="12" height="26" rx="6"/><rect x="178" y="60" width="12" height="26" rx="6"/><rect x="210" y="60" width="12" height="26" rx="6"/><rect x="242" y="64" width="12" height="26" rx="6"/><rect x="274" y="70" width="12" height="26" rx="6"/></g></symbol>
<symbol id="adapter" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="200" cy="150" r="120" fill="url(#glow)"/><path d="M150 170l90-40 20 44-90 40z" fill="#b9bdc4"/><path d="M240 130l26-12 14 30-26 12z" fill="var(--c1,#c9a15a)"/><path d="M150 170l-24 10 14 30 24-10z" fill="#8f939a"/></symbol>
<symbol id="gauge" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="200" cy="140" r="70" fill="#e8eaec"/><circle cx="200" cy="140" r="70" fill="none" stroke="#20232a" stroke-width="10"/><path d="M200 140l34-30" stroke="#d0342c" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="140" r="8" fill="#20232a"/><rect x="188" y="206" width="24" height="34" rx="8" fill="#20232a"/></symbol>
<symbol id="case" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><path d="M110 120l180-24 16 96-180 24z" fill="#23262b"/><path d="M110 120l180-24-6-34-180 24z" fill="#171a1e"/><g stroke="#d7dadd" stroke-width="5" stroke-linecap="round"><path d="M150 116l8 60"/><path d="M180 112l8 60"/><path d="M210 108l8 60"/><path d="M240 104l8 60"/></g></symbol>
<symbol id="bands" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><path d="M110 110c60 40 120 40 180 80" stroke="var(--c1,#2ee54a)" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M290 110c-60 40-120 40-180 80" stroke="var(--c1,#2ee54a)" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="110" cy="110" r="14" fill="#20232a"/><circle cx="290" cy="110" r="14" fill="#20232a"/><circle cx="110" cy="190" r="14" fill="#20232a"/><circle cx="290" cy="190" r="14" fill="#20232a"/></symbol>
<symbol id="key" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><path d="M140 200l110-90" stroke="#b9bdc4" stroke-width="14" stroke-linecap="round"/><path d="M250 110l30-24" stroke="#20232a" stroke-width="26" stroke-linecap="round"/><path d="M140 200l-16 14" stroke="#d7dadd" stroke-width="8" stroke-linecap="round"/></symbol>
<symbol id="kit-p" viewBox="0 0 400 300"><rect width="400" height="300" fill="var(--bg,#101012)"/><circle cx="170" cy="130" r="46" fill="#e8eaec" stroke="#20232a" stroke-width="8"/><path d="M170 130l22-20" stroke="#d0342c" stroke-width="5" stroke-linecap="round"/><path d="M216 150c60 10 66 60 20 78-40 16-90 6-96-24" stroke="var(--c1,#2ee54a)" stroke-width="10" fill="none" stroke-linecap="round"/></symbol>
<symbol id="map" viewBox="0 0 900 380"><rect width="900" height="380" fill="#0c100c"/><g stroke="#1d3a1d" stroke-width="3" fill="none"><path d="M0 60h900M0 140h900M0 220h900M0 300h900"/><path d="M120 0v380M300 0v380M480 0v380M660 0v380M820 0v380"/></g><g stroke="#2ee54a" stroke-width="5" fill="none" opacity=".8"><path d="M0 250c140-40 240 20 380-30s260-10 520-60"/><path d="M430 0c-20 120 40 200 20 380"/><path d="M0 120c200 30 420-40 900 40"/></g><circle cx="450" cy="180" r="70" fill="#2ee54a" opacity=".12"/><circle cx="450" cy="180" r="34" fill="#2ee54a" opacity=".18"/><path d="M450 150c-16 0-26 12-26 26 0 20 26 44 26 44s26-24 26-44c0-14-10-26-26-26z" fill="#2ee54a"/><circle cx="450" cy="176" r="9" fill="#0c100c"/><rect x="486" y="150" width="150" height="34" rx="6" fill="#0c100c" stroke="#2ee54a"/><text x="561" y="172" text-anchor="middle" font-family="Arial" font-size="16" fill="#eaffe9">ул. Горького 166</text></symbol>
</svg>`;

const NAV = [
  ['index.html','index','Главная'],
  ['boots.html','boots','Бутсы'],
  ['equipment.html','equipment','Экипировка'],
  ['balls.html','balls','Мячи'],
  ['accessories.html','accessories','Аксессуары']
];
const HEADER = `<header class="header"><div class="container header-in">
<a class="logo" href="index.html"><span class="logo-mark">G</span>GOALSCORE</a>
<nav class="nav">${NAV.map(([f,k,t]) => `<a href="${f}"${k===PAGE?' class="active"':''}>${t}</a>`).join('')}</nav>
${SEARCH?'<button class="search-toggle" title="Поиск">🔍</button>':''}
<button class="cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2ee54a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="2"/><circle cx="18" cy="20" r="2"/><path d="M3 4h2l2.6 12h10.8L21 8H7"/></svg>Корзина <b class="cart-count">0</b></button>
</div>${SEARCH?'<div class="container search-box" hidden><input class="search-input" placeholder="Поиск по каталогу..."></div>':''}</header>`;

const FOOTER_HTML = `<footer class="footer"><div class="container">
<div class="fgrid">
<div><a class="logo" href="index.html"><span class="logo-mark">G</span>GoalScore</a><p>Магазин профессиональной футбольной экипировки. Только оригинал от мировых брендов с быстрой доставкой по всей России.</p></div>
<div><h4>Магазин</h4><a href="boots.html">Все бутсы</a><a href="equipment.html">Новые поступления</a><a href="balls.html">Мячи</a><a href="accessories.html">Аксессуары</a></div>
<div><h4>Контакты</h4><span>vlad.somov.18@inbox.ru</span><span>+79316005358</span><a href="contacts.html">г. Калининград, ул. Горького 166</a></div>
</div>
<div class="fbot"><span>© 2026 GOALSCORE. Все права защищены.</span><span class="soc"><a href="#">VK</a><a href="#">TG</a><a href="#">YT</a></span></div>
</div></footer>`;

const DRAWER_HTML = `
<div class="cart-overlay" id="cd-overlay" hidden></div>
<aside class="cart-drawer" id="cd-drawer" hidden>
  <div class="cd-head">Корзина <button class="cd-close" id="cd-close" type="button">×</button></div>
  <div class="cd-items" id="cd-items"></div>
  <div class="cd-foot">
    <div class="cd-total">Итого: <b id="cd-total">0 ₽</b></div>
    <input class="cd-email" id="cd-email" type="email" placeholder="Ваш email для оформления">
    <button class="cd-checkout" id="cd-checkout" type="button">Оформить заказ</button>
  </div>
</aside>`;

function boot(){
  /* стили корзины и тоста — добавляются, ничего не перезаписывают */
  if (!document.getElementById('gs-extra-css'))
    document.head.insertAdjacentHTML('beforeend', '<style id="gs-extra-css">' + EXTRA_CSS + '</style>');

  /* спрайт товаров — только если его ещё нет */
  if (!document.getElementById('boot'))
    document.body.insertAdjacentHTML('afterbegin', SPRITE);

  /* шапка/футер — только если их нет в странице (старые версии не ломаются) */
  if (!document.querySelector('.header'))
    document.body.insertAdjacentHTML('afterbegin', HEADER);
  if (document.body.dataset.footer === '1' && !document.querySelector('.footer'))
    document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

  /* корзина-панель — один раз */
  if (!document.getElementById('cd-drawer'))
    document.body.insertAdjacentHTML('beforeend', DRAWER_HTML);

  /* ===== ЗАМЕНА КОНТАКТОВ ВЕЗДЕ, НЕ ТРОГАЯ ФАЙЛЫ ===== */
  (function(){
    const MAP = [
      ['+7 (812) 600-32-08', '+79316005358'],
      ['+7 (931) 600-53-58', '+79316005358'],
      ['help@score360-shop.ru', 'vlad.somov.18@inbox.ru'],
      ['mail.score-3@yandex.ru', 'vlad.somov.18@inbox.ru'],
      ['Горького 186', 'Горького 166'],
      ['Горького, 186', 'Горького, 166']
    ];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(nd => {
      let t = nd.nodeValue, ch = false;
      MAP.forEach(([a,b]) => { if (t.includes(a)) { t = t.split(a).join(b); ch = true; } });
      if (ch) nd.nodeValue = t;
    });
  })();

  /* ===== ПОЧТА: реальная отправка писем ===== */
  function sendMail(data){
    return fetch(MAIL_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify(data) })
      .then(r => r.ok).catch(() => false);
  }
  function toast(m){ let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); } t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3000); }

  /* ===== КОРЗИНА: добавить / изменить количество / удалить ===== */
  let items = [];
  try { items = JSON.parse(localStorage.getItem('gs_items') || '[]'); } catch(e){ items = []; }
  const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
  const count = () => items.reduce((s,i) => s + i.qty, 0);
  const total = () => items.reduce((s,i) => s + i.qty * i.price, 0);
  function renderDrawer(){
    const box = document.getElementById('cd-items');
    box.innerHTML = items.length ? items.map(i => `
      <div class="cd-item">
        <div class="nm">${i.name}</div>
        <div class="cd-row">
          <span class="cd-price">${fmt(i.price)}</span>
          <span class="cd-qty"><button type="button" data-act="dec" data-id="${i.name}">−</button><b>${i.qty}</b><button type="button" data-act="inc" data-id="${i.name}">+</button></span>
          <span class="cd-sum">${fmt(i.price * i.qty)}</span>
          <button type="button" class="cd-del" data-act="del" data-id="${i.name}" title="Удалить">×</button>
        </div>
      </div>`).join('') : '<p class="cd-empty">Корзина пуста</p>';
    document.getElementById('cd-total').textContent = fmt(total());
  }
  function save(){
    localStorage.setItem('gs_items', JSON.stringify(items));
    localStorage.setItem('gs_cart', count());
    document.querySelectorAll('.cart-count, #cart-count').forEach(el => el.textContent = count());
    renderDrawer();
  }
  const openDrawer = () => { renderDrawer(); document.getElementById('cd-overlay').hidden = false; document.getElementById('cd-drawer').hidden = false; };
  const closeDrawer = () => { document.getElementById('cd-overlay').hidden = true; document.getElementById('cd-drawer').hidden = true; };
  document.getElementById('cd-close').addEventListener('click', closeDrawer);
  document.getElementById('cd-overlay').addEventListener('click', closeDrawer);
  document.getElementById('cd-items').addEventListener('click', e => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const it = items.find(i => i.name === b.dataset.id); if (!it) return;
    if (b.dataset.act === 'inc') it.qty++;
    if (b.dataset.act === 'dec') { it.qty--; if (it.qty <= 0) items = items.filter(x => x !== it); }
    if (b.dataset.act === 'del') items = items.filter(i => i.name !== b.dataset.id);
    save();
  });
  document.getElementById('cd-checkout').addEventListener('click', () => {
    const email = document.getElementById('cd-email').value.trim();
    if (!items.length) { toast('Корзина пуста'); return; }
    if (!email.includes('@')) { toast('Укажите email для оформления'); return; }
    const list = items.map(i => `${i.name} — ${i.qty} шт × ${fmt(i.price)} = ${fmt(i.qty * i.price)}`).join('\n');
    sendMail({ _subject:'Новый заказ GoalScore', _template:'table', 'Email клиента':email, 'Состав заказа':list, 'Итого':fmt(total()),
      _autoresponse:'Ваш заказ GoalScore принят! Мы свяжемся с вами в течение 15 минут для подтверждения и доставки.' })
      .then(ok => { toast(ok ? '✓ Заказ отправлен! Подтверждение ушло на ' + email : '✓ Заказ сформирован'); items = []; save(); closeDrawer(); });
  });
  save();

  /* ===== ПОДКАТЕГОРИИ: если на странице нет фильтров — создать их из товаров ===== */
  (function(){
    const grid = document.querySelector('.grid'); if (!grid) return;
    const cards = [...grid.querySelectorAll('.card')];
    cards.forEach(c => {
      if (!c.dataset.cat) {
        const tag = c.querySelector('.tag');
        if (tag) c.dataset.cat = tag.textContent.trim().toLowerCase().replace(/[^a-zа-я0-9]+/gi,'-');
      }
    });
    if (!document.querySelector('.fbtn')) {
      const cats = [];
      cards.forEach(c => (c.dataset.cat || '').split(' ').forEach(k => { if (k && !cats.includes(k)) cats.push(k); }));
      if (cats.length) {
        const wrap = document.createElement('div');
        wrap.className = 'filters';
        wrap.style.margin = '20px 0 0';
        wrap.innerHTML = '<button class="fbtn active" data-f="all">Все</button>' +
          cats.map(k => `<button class="fbtn" data-f="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('');
        grid.parentNode.insertBefore(wrap, grid);
      }
    }
  })();

  /* ===== КЛИКИ: корзина, добавление товаров, фильтры, поиск ===== */
  document.addEventListener('click', e => {
    if (e.target.closest('.cart')) { openDrawer(); return; }
    const add = e.target.closest('.add, .qadd');
    if (add) {
      if (add.classList.contains('ghost')) { toast('Полная карточка товара появится в демо-версии'); return; }
      const card = add.closest('.card'); if (!card) return;
      const name = card.querySelector('h3').textContent.trim();
      const price = parseInt((card.querySelector('.price') || {}).textContent?.replace(/\D/g,'') || '0', 10);
      const found = items.find(i => i.name === name);
      if (found) found.qty++; else items.push({ name, price, qty:1 });
      save(); toast('✓ «' + name + '» добавлен в корзину');
      return;
    }
    const f = e.target.closest('.fbtn');
    if (f) {
      f.closest('.filters').querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
      f.classList.add('active');
      const cat = f.dataset.f; let shown = 0;
      document.querySelectorAll('.grid .card').forEach(c => {
        const ok = cat === 'all' || (c.dataset.cat || '').split(' ').includes(cat);
        c.style.display = ok ? '' : 'none'; if (ok) shown++;
      });
      let empty = document.querySelector('.empty');
      if (!shown) { if (!empty) { empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'Ничего не найдено в этой подкатегории'; document.querySelector('.grid').after(empty); } }
      else if (empty) empty.remove();
    }
    if (e.target.closest('.search-toggle')) {
      const box = document.querySelector('.search-box'); if (box) { box.hidden = !box.hidden; if (!box.hidden) box.querySelector('input').focus(); }
    }
  });

  /* ===== ФОРМЫ: подписка с кодом GOAL15 и обратная связь ===== */
  document.addEventListener('submit', e => {
    const form = e.target;
    if (form.classList.contains('subscribe-form') || form.id === 'subscribe') {
      e.preventDefault();
      const email = form.querySelector('input[type=email]').value.trim();
      if (!email.includes('@')) { toast('Укажите email'); return; }
      sendMail({ _subject:'Подписка GoalScore (промокод)', _template:'table', 'Email подписчика':email, 'Промокод':'GOAL15',
        _autoresponse:'Спасибо за подписку! Ваш промокод на скидку 15%: GOAL15. Введите его при первом заказе в магазине GoalScore.' })
        .then(ok => toast(ok ? '✓ Код GOAL15 отправлен на ' + email + ' (проверьте почту)' : '✓ Ваш код: GOAL15 (письмо придёт после активации почты)'));
      form.reset();
      return;
    }
    if (form.classList.contains('contact-form')) {
      e.preventDefault();
      const vals = [...form.querySelectorAll('input, select, textarea')].map(el => el.value);
      sendMail({ _subject:'Обращение с сайта GoalScore', _template:'table', 'Имя':vals[0], 'Email':vals[1], 'Тема':vals[2], 'Сообщение':vals[3],
        _autoresponse:'Мы получили ваше сообщение и ответим в течение 15 минут. Команда GoalScore, тел. +79316005358.' })
        .then(ok => toast(ok ? '✓ Сообщение отправлено!' : '✓ Сообщение сохранено'));
      form.reset();
    }
  });

  /* поиск, если есть на странице */
  document.addEventListener('input', e => {
    if (e.target.classList.contains('search-input')) {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.grid .card').forEach(c => c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none');
    }
  });

  /* фото на главной, если есть */
  const p = document.getElementById('store-photo');
  if (p) {
    const paths = ['store.jpg','Изображения/store.jpg','images/store.jpg','store.png','Изображения/store.png','images/store.png','store.jpeg','images/store.jpeg','store.webp','images/store.webp'];
    let i = 0;
    p.onerror = function(){ if (i < paths.length) p.src = paths[i++]; };
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
