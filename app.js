'use strict';

// Demo data only. Rates, prices and balances are illustrative, not real offers.

const T = {
  ar: {
    brand: 'تريديكس', demoBar: 'نسخة تجريبية للعرض فقط. الأرقام هنا وهمية ولا يتم حفظ أي بيانات.',
    navExchanges: 'المنصات', navCalc: 'الحاسبة', navCampaigns: 'العروض', navHow: 'طريقة العمل', navDash: 'لوحة التحكم', navFaq: 'الأسئلة',
    signIn: 'دخول', signUp: 'إنشاء حساب',
    heroPill: 'استرجاع عمولة · مكافآت · متابعة', heroTitle1: 'استرجع جزء من', heroTitle2: 'عمولة تداولك كل يوم',
    heroLead: 'سجّل في المنصة من رابطنا، واربط رقم حسابك، وإحنا نرجّع لك نسبة من الرسوم اللي بتدفعها. من غير ما نلمس فلوسك.',
    heroStart: 'ابدأ دلوقتي', heroCalc: 'احسب ربحك',
    statUsers: 'مستخدم مسجّل', statPaid: 'عمولة مسترجعة', statPartners: 'منصات شريكة',
    available: 'الرصيد المتاح', pending: 'قيد المراجعة', withdrawn: 'إجمالي المسحوب',
    exEyebrow: 'الشركاء', exTitle: 'المنصات الشريكة', exSub: 'كل منصة ليها نسبة استرجاع مختلفة. اختار المنصة وسجّل من الرابط.',
    spotFee: 'رسوم فوري', cashback: 'استرجاع', join: 'سجّل من الرابط', topRate: 'أعلى نسبة', popular: 'الأكثر طلبًا',
    calcEyebrow: 'الحاسبة', calcTitle: 'احسب هتسترجع كام', calcSub: 'حرّك المؤشر على حجم تداولك الشهري واختار المنصة.',
    calcCheck1: 'الحساب بيتعمل لحظيًا', calcCheck2: 'بيدعم الفوري والعقود', calcCheck3: 'من غير تسجيل',
    calcExchange: 'المنصة', calcVolume: 'حجم التداول الشهري', spot: 'فوري', futures: 'عقود',
    calcFee: 'الرسوم الشهرية', calcBack: 'الاسترجاع الشهري', calcYear: 'الاسترجاع السنوي',
    campEyebrow: 'العروض', campTitle: 'عروض ومسابقات المنصات', campSub: 'حملات مختارة بجوايز حقيقية من المنصات الشريكة.',
    prizePool: 'إجمالي الجوايز', joined: 'مشارك', endsIn: 'تنتهي خلال', joinCamp: 'شارك',
    howEyebrow: 'البداية', howTitle: 'ثلاث خطوات بس', howSub: 'من التسجيل لحد ما الفلوس توصلك.',
    step1T: 'أنشئ حسابك', step1D: 'سجّل في تريديكس بإيميلك وفعّل الحساب.',
    step2T: 'اربط المنصة', step2D: 'سجّل في المنصة من رابطنا، وابعت رقم حسابك التعريفي للمراجعة.',
    step3T: 'اسحب أرباحك', step3D: 'العمولة بتتجمع في رصيدك، وتسحبها على محفظتك في خلال 48 ساعة.',
    secEyebrow: 'الأمان', secTitle: 'فلوسك في أمان',
    dashEyebrow: 'لوحة التحكم', dashTitle: 'شكل لوحة التحكم', dashSub: 'ده مثال للي المستخدم هيشوفه بعد ما يسجّل دخول.',
    userName: 'عزام', memberSince: 'عضو منذ 2026',
    tabOverview: 'نظرة عامة', tabAccounts: 'الحسابات المربوطة', tabWithdraw: 'السحب', tabReferral: 'الإحالات', tabAlerts: 'الإشعارات',
    monthly: 'الاسترجاع الشهري', last6: 'آخر 6 شهور', recentTx: 'آخر العمليات',
    thDate: 'التاريخ', thExchange: 'المنصة', thType: 'النوع', thAmount: 'المبلغ',
    txCommission: 'عمولة', txWithdraw: 'سحب', txReferral: 'إحالة',
    uidPh: 'رقم الحساب UID', link: 'ربط', uidHint: 'رقم الحساب بيتعرف بيه حسابك بس، ومش بيدّي أي صلاحية على فلوسك.',
    active: 'مفعّل', review: 'قيد المراجعة',
    coin: 'العملة', network: 'الشبكة', wallet: 'عنوان المحفظة', walletPh: 'الصق عنوان محفظتك هنا', amount: 'المبلغ', amountPh: 'الحد الأدنى 10 دولار', requestWd: 'اطلب السحب',
    refText: 'ادعُ أصحابك وخُد 10% من الاسترجاع بتاعهم.', copy: 'نسخ', invited: 'المدعوين', refEarn: 'أرباح الإحالة',
    revEyebrow: 'آراء', revTitle: 'المستخدمين بيقولوا إيه',
    faqEyebrow: 'مساعدة', faqTitle: 'أسئلة شائعة',
    ctaTitle: 'جاهز تسترجع عمولتك؟', ctaSub: 'سيب إيميلك ونبلغك أول ما نفتح.', emailPh: 'you@email.com', notifyMe: 'بلّغني',
    footAbout: 'منصة لاسترجاع جزء من رسوم التداول على أشهر منصات العملات الرقمية.', footProduct: 'المنتج', footHelp: 'المساعدة',
    copyright: '© 2026 تريديكس. نسخة تجريبية.', risk: 'التداول فيه مخاطرة. استرجاع العمولة مش ضمان لأي ربح.',
    name: 'الاسم', email: 'البريد الإلكتروني', password: 'كلمة السر', authHint: 'نسخة تجريبية: الاسم والإيميل بيتحفظوا في متصفحك بس، وكلمة السر مش بتتحفظ.',
    signupTitle: 'إنشاء حساب جديد', signinTitle: 'تسجيل الدخول', createBtn: 'إنشاء الحساب', loginBtn: 'دخول',
    tLinked: 'اتبعت طلب الربط للمراجعة', tWd: 'اتسجل طلب السحب بمبلغ ', tCopied: 'اتنسخ الرابط', tCopyFail: 'مقدرتش أنسخ، انسخه بإيدك',
    tJoin: 'في الموقع الحقيقي هيفتح رابط التسجيل في ', tWelcome: 'أهلًا بيك! اتعمل حساب تجريبي', tLogin: 'اتسجل الدخول (تجريبي)',
    myDash: 'لوحتي', tNews: 'تمام، هنبلغك أول ما نفتح', tCamp: 'اتسجلت في المسابقة (تجريبي)',
    days: 'ي', months: ['يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر']
  },
  en: {
    brand: 'TRIDEX', demoBar: 'Demo version for preview only. Numbers are fake and no data is saved.',
    navExchanges: 'Exchanges', navCalc: 'Calculator', navCampaigns: 'Campaigns', navHow: 'How it works', navDash: 'Dashboard', navFaq: 'FAQ',
    signIn: 'Sign in', signUp: 'Sign up',
    heroPill: 'Cashback · Rewards · Tracking', heroTitle1: 'Get back part of', heroTitle2: 'your trading fees, every day',
    heroLead: 'Sign up on the exchange through our link, connect your account ID, and we return a share of the fees you pay. We never touch your funds.',
    heroStart: 'Get started', heroCalc: 'Calculate earnings',
    statUsers: 'Registered users', statPaid: 'Cashback paid', statPartners: 'Partner exchanges',
    available: 'Available balance', pending: 'Pending review', withdrawn: 'Total withdrawn',
    exEyebrow: 'Partners', exTitle: 'Partner exchanges', exSub: 'Each exchange has its own cashback rate. Pick one and sign up through the link.',
    spotFee: 'Spot fee', cashback: 'cashback', join: 'Sign up via link', topRate: 'Top rate', popular: 'Most popular',
    calcEyebrow: 'Calculator', calcTitle: 'See how much you get back', calcSub: 'Move the slider to your monthly volume and pick an exchange.',
    calcCheck1: 'Instant results', calcCheck2: 'Spot and futures', calcCheck3: 'No sign-up needed',
    calcExchange: 'Exchange', calcVolume: 'Monthly trading volume', spot: 'Spot', futures: 'Futures',
    calcFee: 'Monthly fees', calcBack: 'Monthly cashback', calcYear: 'Yearly cashback',
    campEyebrow: 'Campaigns', campTitle: 'Exchange campaigns and contests', campSub: 'Selected campaigns with real prizes from partner exchanges.',
    prizePool: 'Prize pool', joined: 'joined', endsIn: 'Ends in', joinCamp: 'Join',
    howEyebrow: 'Getting started', howTitle: 'Just three steps', howSub: 'From sign-up to money in your wallet.',
    step1T: 'Create your account', step1D: 'Sign up to TRIDEX with your email and verify it.',
    step2T: 'Connect an exchange', step2D: 'Register on the exchange via our link and submit your account ID for review.',
    step3T: 'Withdraw earnings', step3D: 'Cashback adds up in your balance. Withdraw to your wallet within 48 hours.',
    secEyebrow: 'Security', secTitle: 'Your funds stay safe',
    dashEyebrow: 'Dashboard', dashTitle: 'Dashboard preview', dashSub: 'An example of what a user sees after signing in.',
    userName: 'Azzam', memberSince: 'Member since 2026',
    tabOverview: 'Overview', tabAccounts: 'Linked accounts', tabWithdraw: 'Withdraw', tabReferral: 'Referrals', tabAlerts: 'Notifications',
    monthly: 'Monthly cashback', last6: 'Last 6 months', recentTx: 'Recent activity',
    thDate: 'Date', thExchange: 'Exchange', thType: 'Type', thAmount: 'Amount',
    txCommission: 'Cashback', txWithdraw: 'Withdrawal', txReferral: 'Referral',
    uidPh: 'Account UID', link: 'Link', uidHint: 'Your UID only identifies your account. It gives no access to your funds.',
    active: 'Active', review: 'In review',
    coin: 'Coin', network: 'Network', wallet: 'Wallet address', walletPh: 'Paste your wallet address', amount: 'Amount', amountPh: 'Minimum $10', requestWd: 'Request withdrawal',
    refText: 'Invite friends and earn 10% of their cashback.', copy: 'Copy', invited: 'Invited', refEarn: 'Referral earnings',
    revEyebrow: 'Reviews', revTitle: 'What users say',
    faqEyebrow: 'Help', faqTitle: 'Frequently asked questions',
    ctaTitle: 'Ready to get your fees back?', ctaSub: 'Leave your email and we will tell you when we launch.', emailPh: 'you@email.com', notifyMe: 'Notify me',
    footAbout: 'A platform that returns part of your trading fees on top crypto exchanges.', footProduct: 'Product', footHelp: 'Help',
    copyright: '© 2026 TRIDEX. Demo version.', risk: 'Trading involves risk. Cashback does not guarantee any profit.',
    name: 'Name', email: 'Email', password: 'Password', authHint: 'Demo: your name and email stay in this browser only. The password is not saved.',
    signupTitle: 'Create an account', signinTitle: 'Sign in', createBtn: 'Create account', loginBtn: 'Sign in',
    tLinked: 'Link request sent for review', tWd: 'Withdrawal requested: ', tCopied: 'Link copied', tCopyFail: 'Could not copy, please copy it manually',
    tJoin: 'On the real site this opens the sign-up link for ', tWelcome: 'Welcome! Demo account created', tLogin: 'Signed in (demo)',
    myDash: 'My dashboard', tNews: 'Done, we will let you know', tCamp: 'You joined the contest (demo)',
    days: 'd', months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
  }
};

const exchanges = [
  { id: 'okx', name: 'OKX', rate: 45, spotFee: 0.001, futFee: 0.0005, tag: 'popular' },
  { id: 'binance', name: 'Binance', rate: 30, spotFee: 0.001, futFee: 0.0005 },
  { id: 'bybit', name: 'Bybit', rate: 55, spotFee: 0.001, futFee: 0.00055, tag: 'topRate' },
  { id: 'bitget', name: 'Bitget', rate: 50, spotFee: 0.001, futFee: 0.0006 },
  { id: 'gate', name: 'Gate.io', rate: 40, spotFee: 0.002, futFee: 0.0005 },
  { id: 'mexc', name: 'MEXC', rate: 35, spotFee: 0.0005, futFee: 0.0002 }
];

const campaigns = [
  { ex: 'OKX', prize: 50000, joined: 1840, fill: 72, days: 6, ar: 'مسابقة تداول العقود: أعلى حجم تداول يكسب.', en: 'Futures trading contest: highest volume wins.' },
  { ex: 'Bybit', prize: 20000, joined: 960, fill: 45, days: 11, ar: 'مكافأة أول إيداع للمستخدمين الجدد.', en: 'First deposit bonus for new users.' },
  { ex: 'Bitget', prize: 30000, joined: 1320, fill: 88, days: 2, ar: 'تحدي التداول الفوري الأسبوعي.', en: 'Weekly spot trading challenge.' }
];

const security = [
  ['🔒', { ar: 'مفيش صلاحية على فلوسك', en: 'No access to your funds' }, { ar: 'بنطلب رقم الحساب بس، ومش بنطلب كلمات سر ولا مفاتيح تداول.', en: 'We only ask for your UID. Never passwords or trading keys.' }],
  ['🛡️', { ar: 'تحقق بخطوتين', en: 'Two-factor login' }, { ar: 'حماية حسابك برمز من تطبيق المصادقة.', en: 'Protect your account with an authenticator code.' }],
  ['📄', { ar: 'كل عملية مسجلة', en: 'Every action logged' }, { ar: 'سجل كامل لكل عمولة وكل سحب.', en: 'A full record of every cashback and withdrawal.' }],
  ['⚡', { ar: 'سحب خلال 48 ساعة', en: 'Payouts within 48h' }, { ar: 'مراجعة سريعة وتحويل على محفظتك مباشرة.', en: 'Fast review and direct transfer to your wallet.' }]
];

const reviews = [
  { n: 'Omar K.', ar: 'بسترجع حوالي 90 دولار كل شهر من تداولي على OKX. التسجيل كان سهل جدًا.', en: 'I get back about $90 every month from trading on OKX. Sign-up was very easy.' },
  { n: 'Sara M.', ar: 'لوحة التحكم واضحة، وبعرف كل عمولة جاية منين.', en: 'The dashboard is clear and I can see where every cashback comes from.' },
  { n: 'Youssef A.', ar: 'السحب وصلني في أقل من يوم. خدمة محترمة.', en: 'My withdrawal arrived in less than a day. Solid service.' }
];

const faqs = [
  [{ ar: 'يعني إيه استرجاع العمولة؟', en: 'What is fee cashback?' }, { ar: 'المنصة بتدفع لنا جزء من الرسوم اللي إنت بتدفعها لما تسجّل من رابطنا، وإحنا بنرجّع لك نسبة منه.', en: 'The exchange pays us part of the fees you pay when you sign up via our link, and we return a share of it to you.' }],
  [{ ar: 'هل ربط رقم الحساب بيدّيكم صلاحية على فلوسي؟', en: 'Does linking my UID give you access to my money?' }, { ar: 'لا. رقم الحساب مجرد رقم تعريفي، ومش كلمة سر ولا مفتاح تداول.', en: 'No. A UID is just an identifier, not a password or trading key.' }],
  [{ ar: 'النسبة واحدة في كل المنصات؟', en: 'Is the rate the same on every exchange?' }, { ar: 'لا. كل منصة ليها نسبة وشروط مختلفة، وتقدر تشوفها في قسم المنصات.', en: 'No. Each exchange has its own rate and terms, listed in the Exchanges section.' }],
  [{ ar: 'إمتى أقدر أسحب؟', en: 'When can I withdraw?' }, { ar: 'العمولة بتتحول لرصيد متاح بعد مراجعة من 24 لـ 48 ساعة.', en: 'Cashback becomes available after a 24 to 48 hour review.' }],
  [{ ar: 'فيه حد أدنى للسحب؟', en: 'Is there a minimum withdrawal?' }, { ar: 'أيوة، الحد الأدنى 10 دولار.', en: 'Yes, the minimum is $10.' }],
  [{ ar: 'ينفع أربط حساب قديم؟', en: 'Can I link an existing account?' }, { ar: 'ده بيعتمد على المنصة. ابعت رقم حسابك وإحنا نراجعه.', en: 'It depends on the exchange. Submit your UID and we will review it.' }]
];

const transactions = [['2026-11-30', 'OKX', 'txCommission', 12.4], ['2026-11-29', 'Bybit', 'txCommission', 6.1], ['2026-11-28', 'USDT', 'txWithdraw', -50], ['2026-11-27', 'Binance', 'txCommission', 8.75], ['2026-11-26', 'OKX', 'txReferral', 3.2]];
const monthly = [62, 78, 71, 95, 88, 112];
const alerts = [
  { ar: 'اتضاف 12.40 دولار عمولة من OKX', en: '$12.40 cashback added from OKX', t: '2h' },
  { ar: 'طلب ربط Bybit قيد المراجعة', en: 'Your Bybit link request is in review', t: '1d' },
  { ar: 'مسابقة جديدة على Bitget بدأت', en: 'A new Bitget contest has started', t: '2d' }
];
const linked = [{ ex: 'OKX', uid: '835449167911924693', ok: true }, { ex: 'Bybit', uid: '104882913', ok: false }];

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n, d = 2) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};
let lang = store.get('tdx-lang') === 'en' ? 'en' : 'ar';
const t = k => T[lang][k] ?? k;

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}

// Renderers that depend on language
function renderExchanges() {
  $('#exchangeGrid').innerHTML = exchanges.map(e => `
    <article class="exchange card">
      ${e.tag ? `<span class="ex-tag">${t(e.tag)}</span>` : ''}
      <div class="exchange-top">
        <span class="ex-logo">${e.name[0]}</span>
        <div><h3>${e.name}</h3><small>${t('spotFee')} <span class="num">${(e.spotFee * 100).toFixed(2)}%</span></small></div>
      </div>
      <div class="ex-rate"><span class="num">${e.rate}%</span><span>${t('cashback')}</span></div>
      <button class="btn btn-ghost" data-join="${e.name}">${t('join')}</button>
    </article>`).join('');
  const keep = $('#calcExchange').value || 'okx';
  $('#calcExchange').innerHTML = exchanges.map(e => `<option value="${e.id}">${e.name} (${e.rate}%)</option>`).join('');
  $('#calcExchange').value = keep;
  $('#linkExchange').innerHTML = exchanges.map(e => `<option>${e.name}</option>`).join('');
}

function renderCampaigns() {
  $('#campGrid').innerHTML = campaigns.map((c, i) => `
    <article class="camp card">
      <div class="camp-head"><span class="camp-ex">${c.ex}</span><span class="countdown" data-days="${c.days}" id="cd${i}"></span></div>
      <div><small class="hint">${t('prizePool')}</small><div class="camp-prize num">${money(c.prize, 0)}</div></div>
      <p>${c[lang]}</p>
      <div class="progress"><i style="width:${c.fill}%"></i></div>
      <div class="camp-foot"><span><span class="num">${c.joined.toLocaleString('en-US')}</span> ${t('joined')}</span><button class="btn btn-primary" data-camp>${t('joinCamp')}</button></div>
    </article>`).join('');
  tickCountdowns();
}

const campEnd = campaigns.map(c => Date.now() + c.days * 864e5);
function tickCountdowns() {
  campEnd.forEach((end, i) => {
    const el = $('#cd' + i);
    if (!el) return;
    const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const d = Math.floor(s / 86400), h = String(Math.floor(s % 86400 / 3600)).padStart(2, '0'), m = String(Math.floor(s % 3600 / 60)).padStart(2, '0'), sec = String(s % 60).padStart(2, '0');
    el.textContent = `${d}${t('days')} ${h}:${m}:${sec}`;
  });
}
setInterval(tickCountdowns, 1000);

function renderSecurity() {
  $('#secGrid').innerHTML = security.map(([icon, h, p]) => `<div class="sec card"><div class="sec-icon">${icon}</div><h3>${h[lang]}</h3><p>${p[lang]}</p></div>`).join('');
}

function renderReviews() {
  $('#revGrid').innerHTML = reviews.map(r => `<div class="rev card"><span class="stars">★★★★★</span><p>${r[lang]}</p><div class="rev-who"><span class="avatar">${r.n[0]}</span>${r.n}</div></div>`).join('');
}

function renderFaq() {
  $('#faqList').innerHTML = faqs.map(([q, a]) => `<details><summary>${q[lang]}</summary><p>${a[lang]}</p></details>`).join('');
}

function renderDashboard() {
  $('#txBody').innerHTML = transactions.map(([d, ex, type, amt]) =>
    `<tr><td class="num">${d}</td><td>${ex}</td><td>${t(type)}</td><td class="${amt < 0 ? 'minus' : 'plus'}"><span class="num">${money(amt)}</span></td></tr>`).join('');
  const max = Math.max(...monthly);
  $('#barChart').innerHTML = monthly.map((v, i) => `<div class="bar"><span class="num">$${v}</span><i style="height:${Math.round(v / max * 80)}%"></i><span>${t('months')[i]}</span></div>`).join('');
  $('#alertList').innerHTML = alerts.map(a => `<li><div>${a[lang]}<small class="num">${a.t}</small></div></li>`).join('');
  renderLinked();
}

function renderLinked() {
  $('#linkedList').innerHTML = linked.map(l => `
    <div class="linked-item"><div><b>${esc(l.ex)}</b> <small class="num">UID ${esc(l.uid)}</small></div>
    <span class="status ${l.ok ? 'ok' : 'wait'}">${t(l.ok ? 'active' : 'review')}</span></div>`).join('');
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'تريديكس | استرجاع عمولة التداول' : 'TRIDEX | Trading fee cashback';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('#langToggle').textContent = lang === 'ar' ? 'EN' : 'ع';
  renderExchanges(); renderCampaigns(); renderSecurity(); renderReviews(); renderFaq(); renderDashboard(); calc();
  if (!$('#modal').hidden) openModal($('#modal').dataset.kind);
  applyAuthState();
}

$('#langToggle').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  store.set('tdx-lang', lang);
  applyLang();
});

// Theme
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const sun = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  $('#themeToggle').innerHTML = theme === 'dark' ? sun : moon;
}
let theme = store.get('tdx-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(theme);
$('#themeToggle').addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  store.set('tdx-theme', theme);
  applyTheme(theme);
});

// Calculator
function calc() {
  const e = exchanges.find(x => x.id === $('#calcExchange').value) || exchanges[0];
  const volume = Number($('#calcVolume').value) || 0;
  const type = $('input[name="calcType"]:checked').value;
  const fee = volume * (type === 'spot' ? e.spotFee : e.futFee);
  const back = fee * e.rate / 100;
  $('#calcVolumeOut').textContent = money(volume, 0);
  $('#calcFee').textContent = money(fee);
  $('#calcBack').textContent = money(back);
  $('#calcYear').textContent = money(back * 12);
}
$('#calcForm').addEventListener('input', calc);
$('#calcForm').addEventListener('submit', e => e.preventDefault());

// Dashboard tabs and forms
$$('.dash-tab').forEach(btn => btn.addEventListener('click', () => {
  $$('.dash-tab').forEach(b => b.classList.toggle('active', b === btn));
  $$('.dash-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
  if (btn.dataset.tab === 'alerts') { const c = $('.dot-count', btn); if (c) c.remove(); }
}));

$('#linkForm').addEventListener('submit', e => {
  e.preventDefault();
  linked.push({ ex: $('#linkExchange').value, uid: $('#linkUid').value.trim(), ok: false });
  renderLinked();
  e.target.reset();
  toast(t('tLinked'));
});

$('#withdrawForm').addEventListener('submit', e => {
  e.preventDefault();
  toast(t('tWd') + money(Number($('#wdAmount').value)));
  e.target.reset();
});

$('#copyRef').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#refLink').textContent); toast(t('tCopied')); }
  catch { toast(t('tCopyFail')); }
});

$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast(t('tNews')); });

document.addEventListener('click', e => {
  const join = e.target.closest('[data-join]');
  if (join) toast(t('tJoin') + join.dataset.join);
  if (e.target.closest('[data-camp]')) toast(t('tCamp'));
});

// Auth modal
const modal = $('#modal');
function openModal(kind) {
  const signup = kind === 'signup';
  $('#modalTitle').textContent = t(signup ? 'signupTitle' : 'signinTitle');
  $('#authSubmit').textContent = t(signup ? 'createBtn' : 'loginBtn');
  $$('[data-only="signup"]', modal).forEach(el => { el.hidden = !signup; });
  modal.dataset.kind = kind;
  modal.hidden = false;
}
function closeModal() { modal.hidden = true; $('#authForm').reset(); }
$$('[data-open]').forEach(b => b.addEventListener('click', () => { openModal(b.dataset.open); $('input[name="email"]', modal).focus(); }));
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const email = String(f.get('email')).trim();
  const name = String(f.get('name') || '').trim() || email.split('@')[0];
  // Demo only: keep name and email in this browser. The password is never stored.
  try { localStorage.setItem('tdx-user', JSON.stringify({ name, email })); } catch { }
  if (modal.dataset.kind === 'signup') { try { localStorage.removeItem('tdx-data'); } catch { } }
  location.href = 'dashboard.html';
});

// Signed-in visitors get a shortcut to their dashboard
function signedIn() { try { return !!localStorage.getItem('tdx-user'); } catch { return false; } }
function applyAuthState() {
  if (!signedIn()) return;
  $$('.header-actions [data-open]').forEach(b => {
    const link = document.createElement('a');
    link.className = b.className; link.href = 'dashboard.html'; if (b.dataset.open === 'signup') link.dataset.i18n = 'myDash';
    link.textContent = b.dataset.open === 'signup' ? t('myDash') : '';
    if (b.dataset.open === 'signup') b.replaceWith(link); else b.remove();
  });
}
if (location.hash === '#signup' && !signedIn()) setTimeout(() => openModal('signup'), 50);
addEventListener('hashchange', () => { if (location.hash === '#signup' && !signedIn()) openModal('signup'); });

// Mobile menu and back-to-top
$('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));
const toTop = $('#toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

// Animated counters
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
$$('[data-count]').forEach(c => io.observe(c));

applyLang();
