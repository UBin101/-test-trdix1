'use strict';

// Demo signed-in area. Everything is stored in this browser's localStorage only.
// No password is ever stored.

const T = {
  ar: {
    brand: 'تريديكس', pOverview: 'نظرة عامة', pAccounts: 'الحسابات المربوطة', pWithdraw: 'السحب', pHistory: 'السجل', pReferrals: 'الإحالات', pSettings: 'الإعدادات',
    logout: 'تسجيل خروج', hello: 'أهلًا يا ', welcomeSub: 'دي لوحتك. اربط حساب منصة عشان تبدأ تسترجع عمولتك.', linkNow: 'اربط حساب',
    available: 'الرصيد المتاح', pending: 'قيد المراجعة', withdrawn: 'إجمالي المسحوب', linkedCount: 'حسابات مربوطة',
    monthly: 'الاسترجاع الشهري', last6: 'آخر 6 شهور', byExchange: 'حسب المنصة', recentTx: 'آخر العمليات', viewAll: 'عرض الكل',
    thDate: 'التاريخ', thExchange: 'المنصة', thType: 'النوع', thAmount: 'المبلغ',
    txCommission: 'عمولة', txWithdraw: 'سحب', txReferral: 'إحالة', allTypes: 'كل الأنواع', allEx: 'كل المنصات',
    addAccount: 'ربط حساب جديد', yourAccounts: 'حساباتك', uidPh: 'رقم الحساب UID', link: 'ربط',
    uidHint: 'رقم الحساب بيتعرف بيه حسابك بس، ومش بيدّي أي صلاحية على فلوسك.', active: 'مفعّل', review: 'قيد المراجعة', noAccounts: 'لسه مربطتش أي حساب.',
    coin: 'العملة', network: 'الشبكة', wallet: 'عنوان المحفظة', walletPh: 'الصق عنوان محفظتك هنا', amount: 'المبلغ', amountPh: 'الحد الأدنى 10 دولار',
    requestWd: 'اطلب السحب', wdNote: 'الطلبات بتتراجع خلال 24 لـ 48 ساعة.', wdRequests: 'طلبات السحب', noWd: 'مفيش طلبات سحب لسه.', processing: 'جاري التنفيذ',
    refText: 'ادعُ أصحابك بالرابط ده وخُد 10% من الاسترجاع بتاعهم.', copy: 'نسخ', invited: 'المدعوين', refEarn: 'أرباح الإحالة', refRate: 'نسبتك',
    profile: 'بياناتك', name: 'الاسم', email: 'البريد الإلكتروني', country: 'الدولة', save: 'حفظ', security: 'الأمان والإشعارات',
    twoFa: 'تفعيل التحقق بخطوتين', mailAlerts: 'إشعارات على الإيميل', resetDemo: 'مسح بيانات التجربة',
    tLinked: 'اتبعت طلب الربط للمراجعة', tDup: 'الحساب ده مربوط قبل كده', tRemoved: 'اتشال الحساب', tWd: 'اتسجل طلب السحب', tTooMuch: 'المبلغ أكبر من رصيدك',
    tCopied: 'اتنسخ الرابط', tCopyFail: 'انسخ الرابط بإيدك', tSaved: 'اتحفظت البيانات', tReset: 'اتمسحت بيانات التجربة', confirmReset: 'متأكد إنك عايز تمسح كل بيانات التجربة؟',
    t2fa: 'اتفعّل التحقق بخطوتين (تجريبي)', months: ['يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر'],
    countries: ['مصر', 'السعودية', 'الإمارات', 'الكويت', 'الأردن', 'المغرب', 'أخرى']
  },
  en: {
    brand: 'TRIDEX', pOverview: 'Overview', pAccounts: 'Linked accounts', pWithdraw: 'Withdraw', pHistory: 'History', pReferrals: 'Referrals', pSettings: 'Settings',
    logout: 'Sign out', hello: 'Welcome, ', welcomeSub: 'This is your dashboard. Link an exchange account to start earning cashback.', linkNow: 'Link account',
    available: 'Available balance', pending: 'Pending review', withdrawn: 'Total withdrawn', linkedCount: 'Linked accounts',
    monthly: 'Monthly cashback', last6: 'Last 6 months', byExchange: 'By exchange', recentTx: 'Recent activity', viewAll: 'View all',
    thDate: 'Date', thExchange: 'Exchange', thType: 'Type', thAmount: 'Amount',
    txCommission: 'Cashback', txWithdraw: 'Withdrawal', txReferral: 'Referral', allTypes: 'All types', allEx: 'All exchanges',
    addAccount: 'Link a new account', yourAccounts: 'Your accounts', uidPh: 'Account UID', link: 'Link',
    uidHint: 'Your UID only identifies your account. It gives no access to your funds.', active: 'Active', review: 'In review', noAccounts: 'No accounts linked yet.',
    coin: 'Coin', network: 'Network', wallet: 'Wallet address', walletPh: 'Paste your wallet address', amount: 'Amount', amountPh: 'Minimum $10',
    requestWd: 'Request withdrawal', wdNote: 'Requests are reviewed within 24 to 48 hours.', wdRequests: 'Withdrawal requests', noWd: 'No withdrawal requests yet.', processing: 'Processing',
    refText: 'Invite friends with this link and earn 10% of their cashback.', copy: 'Copy', invited: 'Invited', refEarn: 'Referral earnings', refRate: 'Your rate',
    profile: 'Your details', name: 'Name', email: 'Email', country: 'Country', save: 'Save', security: 'Security and notifications',
    twoFa: 'Enable two-factor login', mailAlerts: 'Email notifications', resetDemo: 'Clear demo data',
    tLinked: 'Link request sent for review', tDup: 'This account is already linked', tRemoved: 'Account removed', tWd: 'Withdrawal requested', tTooMuch: 'Amount is more than your balance',
    tCopied: 'Link copied', tCopyFail: 'Please copy the link manually', tSaved: 'Details saved', tReset: 'Demo data cleared', confirmReset: 'Clear all demo data?',
    t2fa: 'Two-factor login enabled (demo)', months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    countries: ['Egypt', 'Saudi Arabia', 'UAE', 'Kuwait', 'Jordan', 'Morocco', 'Other']
  }
};

const EXCHANGES = ['OKX', 'Binance', 'Bybit', 'Bitget', 'Gate.io', 'MEXC'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => new Date().toISOString().slice(0, 10);

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } },
  raw(k) { try { return localStorage.getItem(k); } catch { return null; } }
};

let user = store.get('tdx-user', null);
if (!user) location.replace('index.html#signup');
user = user || { name: 'Demo', email: 'demo@example.com' };

// Each new account starts with sample data so the dashboard is not empty.
const seed = () => ({
  linked: [{ ex: 'OKX', uid: '835449167911924693', ok: true }],
  tx: [['2026-11-30', 'OKX', 'txCommission', 12.4], ['2026-11-29', 'OKX', 'txCommission', 6.1], ['2026-11-27', 'OKX', 'txCommission', 8.75], ['2026-11-26', 'OKX', 'txReferral', 3.2], ['2026-11-20', 'USDT', 'txWithdraw', -50], ['2026-11-18', 'OKX', 'txCommission', 21.9], ['2026-11-12', 'OKX', 'txCommission', 17.3]],
  withdrawals: [], pending: 31.2, monthly: [62, 78, 71, 95, 88, 112], twoFa: false
});
let data = store.get('tdx-data', null) || seed();
const save = () => store.set('tdx-data', data);

let lang = store.raw('tdx-lang') === 'en' ? 'en' : 'ar';
const t = k => T[lang][k] ?? k;

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}

const totals = () => {
  const earned = data.tx.filter(r => r[3] > 0).reduce((a, r) => a + r[3], 0);
  const out = -data.tx.filter(r => r[3] < 0).reduce((a, r) => a + r[3], 0);
  const held = data.withdrawals.filter(w => w.status === 'processing').reduce((a, w) => a + w.amount, 0);
  return { avail: Math.max(0, earned + 200 - out - held), withdrawn: out };
};

const txRow = ([d, ex, type, amt]) =>
  `<tr><td class="num">${d}</td><td>${esc(ex)}</td><td>${t(type)}</td><td class="${amt < 0 ? 'minus' : 'plus'}"><span class="num">${money(amt)}</span></td></tr>`;

function renderOverview() {
  const { avail, withdrawn } = totals();
  $('#welcomeText').textContent = t('hello') + user.name.split(' ')[0];
  $('#kAvail').textContent = money(avail);
  $('#kPending').textContent = money(data.pending);
  $('#kWithdrawn').textContent = money(withdrawn);
  $('#kLinked').textContent = data.linked.length;
  const max = Math.max(...data.monthly);
  $('#barChart').innerHTML = data.monthly.map((v, i) => `<div class="bar"><span class="num">$${v}</span><i style="height:${Math.round(v / max * 80)}%"></i><span>${t('months')[i]}</span></div>`).join('');
  const sums = {};
  data.tx.filter(r => r[3] > 0).forEach(r => { sums[r[1]] = (sums[r[1]] || 0) + r[3]; });
  const top = Math.max(1, ...Object.values(sums));
  $('#byExchange').innerHTML = Object.entries(sums).map(([ex, v]) => `<div class="by-ex-row"><div><span>${esc(ex)}</span><b class="num">${money(v)}</b></div><div class="progress"><i style="width:${v / top * 100}%"></i></div></div>`).join('') || `<p class="empty">${t('noAccounts')}</p>`;
  $('#recentBody').innerHTML = data.tx.slice(0, 5).map(txRow).join('');
}

function renderAccounts() {
  $('#linkExchange').innerHTML = EXCHANGES.map(e => `<option>${e}</option>`).join('');
  $('#linkedList').innerHTML = data.linked.map((l, i) => `
    <div class="linked-item"><div><b>${esc(l.ex)}</b> <small class="num">UID ${esc(l.uid)}</small></div>
    <div><span class="status ${l.ok ? 'ok' : 'wait'}">${t(l.ok ? 'active' : 'review')}</span> <button class="remove" data-remove="${i}" aria-label="remove">×</button></div></div>`).join('') || `<p class="empty">${t('noAccounts')}</p>`;
}

function renderWithdraw() {
  $('#wAvail').textContent = money(totals().avail);
  $('#wdList').innerHTML = data.withdrawals.slice().reverse().map(w => `
    <div class="linked-item"><div><b class="num">${money(w.amount)}</b> <small>${esc(w.coin)} · ${esc(w.net)}</small><br><small class="num">${w.date} · ${esc(w.addr.slice(0, 6))}…${esc(w.addr.slice(-4))}</small></div>
    <span class="status wait">${t('processing')}</span></div>`).join('') || `<p class="empty">${t('noWd')}</p>`;
}

function renderHistory() {
  const keepEx = $('#fEx').value;
  $('#fEx').innerHTML = `<option value="">${t('allEx')}</option>` + [...new Set(data.tx.map(r => r[1]))].map(e => `<option>${esc(e)}</option>`).join('');
  $('#fEx').value = keepEx;
  const type = $('#fType').value, ex = $('#fEx').value;
  const rows = data.tx.filter(r => (!type || r[2] === type) && (!ex || r[1] === ex));
  $('#historyBody').innerHTML = rows.map(txRow).join('') || `<tr><td colspan="4" class="empty">—</td></tr>`;
}

function renderReferrals() {
  const code = (user.email.split('@')[0].replace(/[^a-z0-9]/gi, '').slice(0, 8) || 'TRIDEX').toUpperCase();
  $('#refLink').textContent = 'https://tridex.example/r/' + code;
}

function renderSettings() {
  $('#sName').value = user.name;
  $('#sEmail').value = user.email;
  $('#sCountry').innerHTML = t('countries').map((c, i) => `<option value="${i}">${c}</option>`).join('');
  $('#sCountry').value = String(user.country ?? 0);
  $('#s2fa').checked = !!data.twoFa;
}

function renderUser() {
  $('#userName').textContent = user.name;
  $('#userEmail').textContent = user.email;
  $('#avatar').textContent = (user.name.trim()[0] || 'T').toUpperCase();
}

function renderAll() {
  renderUser(); renderOverview(); renderAccounts(); renderWithdraw(); renderHistory(); renderReferrals(); renderSettings();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('#langToggle').textContent = lang === 'ar' ? 'EN' : 'ع';
  renderAll();
  showPage();
}

// Pages via the URL hash
const PAGES = ['overview', 'accounts', 'withdraw', 'history', 'referrals', 'settings'];
function showPage() {
  const page = PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
  $$('.page').forEach(p => p.classList.toggle('active', p.dataset.page === page));
  $$('.app-nav a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  const key = 'p' + page[0].toUpperCase() + page.slice(1);
  $('#pageTitle').textContent = t(key);
  document.title = t(key) + ' | ' + t('brand');
  $('#side').classList.remove('open');
  scrollTo({ top: 0 });
}
addEventListener('hashchange', showPage);

// Theme
const sun = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
let theme = store.raw('tdx-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
function applyTheme() { document.documentElement.dataset.theme = theme; $('#themeToggle').innerHTML = theme === 'dark' ? sun : moon; }
$('#themeToggle').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('tdx-theme', theme); } catch { } applyTheme(); });
applyTheme();

$('#langToggle').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('tdx-lang', lang); } catch { } applyLang(); });
$('#sideToggle').addEventListener('click', () => $('#side').classList.toggle('open'));

// Actions
$('#linkForm').addEventListener('submit', e => {
  e.preventDefault();
  const ex = $('#linkExchange').value, uid = $('#linkUid').value.trim();
  if (data.linked.some(l => l.ex === ex && l.uid === uid)) return toast(t('tDup'));
  data.linked.push({ ex, uid, ok: false });
  save(); e.target.reset(); renderAccounts(); renderOverview();
  toast(t('tLinked'));
});

$('#linkedList').addEventListener('click', e => {
  const b = e.target.closest('[data-remove]');
  if (!b) return;
  data.linked.splice(Number(b.dataset.remove), 1);
  save(); renderAccounts(); renderOverview();
  toast(t('tRemoved'));
});

$('#withdrawForm').addEventListener('submit', e => {
  e.preventDefault();
  const amount = Math.round(Number($('#wAmount').value) * 100) / 100;
  if (amount > totals().avail) return toast(t('tTooMuch'));
  data.withdrawals.push({ amount, coin: $('#wCoin').value, net: $('#wNet').value, addr: $('#wAddr').value.trim(), date: today(), status: 'processing' });
  save(); e.target.reset(); renderWithdraw(); renderOverview();
  toast(t('tWd'));
});

$('#fType').addEventListener('change', renderHistory);
$('#fEx').addEventListener('change', renderHistory);

$('#copyRef').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#refLink').textContent); toast(t('tCopied')); } catch { toast(t('tCopyFail')); }
});

$('#profileForm').addEventListener('submit', e => {
  e.preventDefault();
  user = { ...user, name: $('#sName').value.trim(), email: $('#sEmail').value.trim(), country: Number($('#sCountry').value) };
  store.set('tdx-user', user);
  renderUser(); renderOverview(); renderReferrals();
  toast(t('tSaved'));
});

$('#s2fa').addEventListener('change', e => { data.twoFa = e.target.checked; save(); if (data.twoFa) toast(t('t2fa')); });

$('#resetDemo').addEventListener('click', () => {
  if (!confirm(t('confirmReset'))) return;
  data = seed(); save(); renderAll();
  toast(t('tReset'));
});

$('#logout').addEventListener('click', () => {
  try { localStorage.removeItem('tdx-user'); } catch { }
  location.href = 'index.html';
});

applyLang();
