'use strict';

// Demo data only. Rates and balances are illustrative, not real offers.
const exchanges = [
  { id: 'okx', name: 'OKX', color: '#111', rate: 45, spotFee: 0.001, futFee: 0.0005 },
  { id: 'binance', name: 'Binance', color: '#d4a106', rate: 30, spotFee: 0.001, futFee: 0.0005 },
  { id: 'bybit', name: 'Bybit', color: '#e08a00', rate: 55, spotFee: 0.001, futFee: 0.00055 },
  { id: 'bitget', name: 'Bitget', color: '#0ba5b5', rate: 50, spotFee: 0.001, futFee: 0.0006 },
  { id: 'gate', name: 'Gate.io', color: '#2354e6', rate: 40, spotFee: 0.002, futFee: 0.0005 },
  { id: 'mexc', name: 'MEXC', color: '#1972e2', rate: 35, spotFee: 0.0005, futFee: 0.0002 }
];

const faqs = [
  ['يعني إيه استرجاع العمولة؟', 'المنصة بتدفع لنا جزء من الرسوم اللي إنت بتدفعها لما تسجّل من رابطنا، وإحنا بنرجّع لك نسبة منه.'],
  ['هل ربط رقم الحساب بيدّيكم صلاحية على فلوسي؟', 'لا. رقم الحساب مجرد رقم تعريفي، ومش كلمة سر ولا مفتاح تداول. مقدرش نتداول ولا نسحب من حسابك.'],
  ['النسبة واحدة في كل المنصات؟', 'لا. كل منصة ليها نسبة وشروط مختلفة، وتقدر تشوفها في قسم المنصات.'],
  ['إمتى أقدر أسحب؟', 'العمولة بتتحول لرصيد متاح بعد مراجعة من 24 لـ 48 ساعة، وبعدها تطلب السحب على محفظتك.'],
  ['فيه حد أدنى للسحب؟', 'أيوة، الحد الأدنى 10 دولار.'],
  ['ينفع أربط حساب قديم؟', 'ده بيعتمد على المنصة. ابعت رقم حسابك وإحنا نراجعه ونقولك.']
];

const transactions = [
  ['2026-11-30', 'OKX', 'عمولة', 12.4],
  ['2026-11-29', 'Bybit', 'عمولة', 6.1],
  ['2026-11-28', 'USDT', 'سحب', -50],
  ['2026-11-27', 'Binance', 'عمولة', 8.75],
  ['2026-11-26', 'OKX', 'إحالة', 3.2]
];

const linked = [
  { ex: 'OKX', uid: '835449167911924693', ok: true },
  { ex: 'Bybit', uid: '104882913', ok: false }
];

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const money = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

// Exchanges
$('#exchangeGrid').innerHTML = exchanges.map(e => `
  <article class="exchange card">
    <div class="exchange-top">
      <span class="ex-logo" style="background:${e.color}">${e.name[0]}</span>
      <div><h3>${e.name}</h3><small>رسوم فوري ${(e.spotFee * 100).toFixed(2)}%</small></div>
    </div>
    <div class="ex-rate">${e.rate}%<span>استرجاع</span></div>
    <button class="btn btn-ghost" data-join="${e.name}">سجّل من الرابط</button>
  </article>`).join('');

const options = exchanges.map(e => `<option value="${e.id}">${e.name} (${e.rate}%)</option>`).join('');
$('#calcExchange').innerHTML = options;
$('#linkExchange').innerHTML = exchanges.map(e => `<option>${e.name}</option>`).join('');

// Calculator
function calc() {
  const e = exchanges.find(x => x.id === $('#calcExchange').value);
  const volume = Math.max(0, Number($('#calcVolume').value) || 0);
  const fee = volume * ($('#calcType').value === 'spot' ? e.spotFee : e.futFee);
  const back = fee * e.rate / 100;
  $('#calcFee').textContent = money(fee);
  $('#calcBack').textContent = money(back);
  $('#calcYear').textContent = money(back * 12);
}
$('#calcForm').addEventListener('input', calc);
$('#calcForm').addEventListener('submit', e => e.preventDefault());
calc();

// FAQ
$('#faqList').innerHTML = faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

// Dashboard
$('#txBody').innerHTML = transactions.map(([d, ex, type, amt]) =>
  `<tr><td>${d}</td><td>${ex}</td><td>${type}</td><td class="${amt < 0 ? 'minus' : 'plus'}" dir="ltr">${money(amt)}</td></tr>`).join('');

function renderLinked() {
  $('#linkedList').innerHTML = linked.map(l => `
    <div class="linked-item"><div><b>${esc(l.ex)}</b> <small dir="ltr">UID ${esc(l.uid)}</small></div>
    <span class="status ${l.ok ? 'ok' : 'wait'}">${l.ok ? 'مفعّل' : 'قيد المراجعة'}</span></div>`).join('');
}
renderLinked();

$$('.dash-tab').forEach(btn => btn.addEventListener('click', () => {
  $$('.dash-tab').forEach(b => b.classList.toggle('active', b === btn));
  $$('.dash-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
}));

$('#linkForm').addEventListener('submit', e => {
  e.preventDefault();
  const uid = $('#linkUid').value.trim();
  linked.push({ ex: $('#linkExchange').value, uid, ok: false });
  renderLinked();
  e.target.reset();
  toast('اتبعت طلب الربط للمراجعة');
});

$('#withdrawForm').addEventListener('submit', e => {
  e.preventDefault();
  toast('اتسجل طلب السحب بمبلغ ' + money(Number($('#wdAmount').value)));
  e.target.reset();
});

$('#copyRef').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#refLink').textContent); toast('اتنسخ الرابط'); }
  catch { toast('مقدرتش أنسخ، انسخه بإيدك'); }
});

// Join buttons
document.addEventListener('click', e => {
  const join = e.target.closest('[data-join]');
  if (join) toast('في الموقع الحقيقي هيفتح رابط التسجيل في ' + join.dataset.join);
});

// Auth modal
const modal = $('#modal');
function openModal(kind) {
  const signup = kind === 'signup';
  $('#modalTitle').textContent = signup ? 'إنشاء حساب جديد' : 'تسجيل الدخول';
  $('#authSubmit').textContent = signup ? 'إنشاء الحساب' : 'دخول';
  $$('[data-only="signup"]', modal).forEach(el => { el.hidden = !signup; });
  modal.dataset.kind = kind;
  modal.hidden = false;
  $('input[name="email"]', modal).focus();
}
function closeModal() { modal.hidden = true; $('#authForm').reset(); }
$$('[data-open]').forEach(b => b.addEventListener('click', () => openModal(b.dataset.open)));
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  const kind = modal.dataset.kind;
  closeModal();
  toast(kind === 'signup' ? 'أهلًا بيك! اتعمل حساب تجريبي' : 'اتسجل الدخول (تجريبي)');
  location.hash = 'dashboard';
});

// Mobile menu
$('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));

// Animated counters
const counters = $$('[data-count]');
const io = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const el = entry.target, end = Number(el.dataset.count), pre = el.dataset.prefix || '';
  const start = performance.now();
  const step = now => {
    const p = Math.min(1, (now - start) / 1200);
    el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  io.unobserve(el);
}));
counters.forEach(c => io.observe(c));
