/* ============================================================
   BONTA FX — Application Logic (Real Live Data)
============================================================ */

// 1. CONFIG & HELPERS
const PFX = 'bontafx_';
const WA_NUMBER = '254792568714';
const TG_LINK = 'https://t.me/bontafx';
const EMAIL = 'support@bontafx.com';
const DEFAULT_ADMIN = 'bonta2024';

const EYE_OPEN = '<svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_CLOSED = '<svg class="eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><path d="M1 1l22 22"/></svg>';

const LS = {
  get: function (k, d) {
    try { var v = localStorage.getItem(PFX + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  },
  set: function (k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {} },
  del: function (k) { try { localStorage.removeItem(PFX + k); } catch (e) {} }
};

function escText(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escAttr(s) { return escText(s).replace(/"/g, '&quot;'); }

// 2. THEME & TICKER
function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  LS.set('theme', t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0B1120' : '#F8FAFC');
  
  // Update toggle button labels for accessibility
  var toggles = document.querySelectorAll('#themeToggle,[data-theme-toggle]');
  for(var i=0; i<toggles.length; i++){
      toggles[i].setAttribute('aria-label', t === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }
  
  renderTicker();
}

function initTheme() {
  var saved = LS.get('theme', 'dark');
  document.documentElement.setAttribute('data-theme', saved);
  
  var toggles = document.querySelectorAll('#themeToggle,[data-theme-toggle]');
  for (var i = 0; i < toggles.length; i++) {
    toggles[i].setAttribute('aria-label', saved === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    toggles[i].addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }
}

function renderTicker() {
  var host = document.querySelector('#tickerContainer .tradingview-widget-container__widget');
  if (!host) return;
  host.innerHTML = '';
  var s = document.createElement('script');
  s.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
  s.async = true;
  s.innerHTML = JSON.stringify({
    symbols: [
      { proName: 'FX:EURUSD', title: 'EUR/USD' }, { proName: 'FX:GBPUSD', title: 'GBP/USD' },
      { proName: 'FX:USDJPY', title: 'USD/JPY' }, { proName: 'OANDA:XAUUSD', title: 'Gold' },
      { proName: 'BITSTAMP:BTCUSD', title: 'BTC/USD' }, { proName: 'CAPITALCOM:US30', title: 'Dow 30' }
    ],
    showSymbolLogo: true, colorTheme: document.documentElement.getAttribute('data-theme') || 'dark',
    isTransparent: true, displayMode: 'adaptive', locale: 'en'
  });
  host.appendChild(s);
}

// 3. NAVIGATION
function initNav() {
  var progress = document.querySelector('#progress');
  var nav = document.querySelector('#nav');
  var toTop = document.querySelector('#toTop');
  var sections = document.querySelectorAll('section[id]');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = Math.min(100, (y / Math.max(1, height)) * 100) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 600);
    var cur = 'home';
    for (var i = 0; i < sections.length; i++) {
      if (y >= sections[i].offsetTop - 140) cur = sections[i].id;
    }
    var links = document.querySelectorAll('.nav-links a');
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle('active', links[j].getAttribute('href') === '#' + cur);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var burger = document.querySelector('#burger'), menu = document.querySelector('#mobileMenu'), overlay = document.querySelector('#overlay');
  function closeMenu() {
    if (!burger || !menu || !overlay) return;
    burger.classList.remove('open'); menu.classList.remove('open'); overlay.classList.remove('show'); burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && menu && overlay) {
    burger.addEventListener('click', function () {
      var open = !menu.classList.contains('open');
      menu.classList.toggle('open', open); overlay.classList.toggle('show', open);
      burger.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open));
    });
    overlay.addEventListener('click', closeMenu);
    var menuLinks = document.querySelectorAll('#mobileMenu a');
    for (var k = 0; k < menuLinks.length; k++) { menuLinks[k].addEventListener('click', closeMenu); }
  }
}

// 4. PRELOADER & UI
function initPreloader() {
  var p = document.getElementById('preloader');
  var percentEl = document.getElementById('loadPercent');
  var statusEl = document.getElementById('cyberStatus');
  
  if (!p || !percentEl) { if(p) p.classList.add('hide'); return; }

  var progress = 0;
  var messages = ["Connecting...", "Loading Market Data...", "Securing Connection...", "Almost Ready...", "Welcome to Bonta FX."];
  var msgIndex = 0;
  
  function typeMessage() {
    if (msgIndex >= messages.length) return;
    var msg = messages[msgIndex]; var i = 0; statusEl.textContent = "";
    var typing = setInterval(function() {
      statusEl.textContent += msg.charAt(i); i++;
      if (i >= msg.length) {
        clearInterval(typing); msgIndex++;
        if (msgIndex < messages.length) setTimeout(typeMessage, 300);
      }
    }, 30);
  }
  typeMessage();

  var counter = setInterval(function() {
    progress += Math.floor(Math.random() * 8) + 2;
    if (progress >= 100) {
      progress = 100; clearInterval(counter);
      setTimeout(function() { p.classList.add('hide'); setTimeout(function() { if (p.parentNode) p.parentNode.removeChild(p); }, 600); }, 500); 
    }
    percentEl.textContent = progress;
  }, 40);
}

function initReveal() {
  if (!('IntersectionObserver' in window)) {
    var reveals = document.querySelectorAll('[data-reveal]');
    for (var i = 0; i < reveals.length; i++) reveals[i].classList.add('in');
    var counts = document.querySelectorAll('[data-count]');
    for (var j = 0; j < counts.length; j++) counts[j].textContent = counts[j].dataset.count + (counts[j].dataset.suffix || '');
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  var reveals = document.querySelectorAll('[data-reveal]');
  for (var i = 0; i < reveals.length; i++) io.observe(reveals[i]);

  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
  }, { threshold: 0.4 });
  var counts = document.querySelectorAll('[data-count]');
  for (var j = 0; j < counts.length; j++) cio.observe(counts[j]);
}

function animateCount(el) {
  var target = Number(el.dataset.count) || 0, suffix = el.dataset.suffix || '', start = performance.now(), dur = 1400;
  function step(now) {
    var p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3), val = Math.floor(eased * target);
    el.textContent = val.toLocaleString() + (p === 1 ? suffix : '');
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initActions() {
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-action]'); if (!a) return;
    e.preventDefault();
    var act = a.dataset.action, msg = a.dataset.message || '';
    if (act === 'whatsapp') window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg || 'Hi Bonta FX!'), '_blank', 'noopener');
    else if (act === 'telegram') window.open(TG_LINK, '_blank', 'noopener');
    else if (act === 'email') window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Bonta FX enquiry') + '&body=' + encodeURIComponent(msg);
  });
}

function initOverlayClosers() {
  document.addEventListener('click', function (e) {
    var closer = e.target.closest('[data-close-overlay]');
    if (closer) {
      e.preventDefault();
      var overlay = closer.closest('.page-overlay');
      if (overlay) closeOverlayEl(overlay);
    }
  });
}

function initFaq() {
  var qs = document.querySelectorAll('.faq-q');
  for (var i = 0; i < qs.length; i++) {
    qs[i].addEventListener('click', function () {
      var item = this.parentElement, wasOpen = item.classList.contains('open');
      var allItems = document.querySelectorAll('.faq-item');
      for (var j = 0; j < allItems.length; j++) {
        allItems[j].classList.remove('open');
        var a = allItems[j].querySelector('.faq-a');
        if (a) a.style.maxHeight = null;
      }
      if (!wasOpen) {
        item.classList.add('open'); var ans = item.querySelector('.faq-a');
        if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  }
}

function initSlider() {
  var slides = document.querySelector('#slides'), nav = document.querySelector('#sliderNav');
  if (!slides || !nav) return;
  var items = slides.querySelectorAll('.slide'); 
  var idx = 0, timer = null;
  for (var i = 0; i < items.length; i++) {
    (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'dot' + (i === 0 ? ' active' : '');
      b.addEventListener('click', function () { go(i); restart(); }); nav.appendChild(b);
    })(i);
  }
  var dots = nav.querySelectorAll('.dot'); 
  function go(i) {
    idx = (i + items.length) % items.length; slides.style.transform = 'translateX(-' + (idx * 100) + '%)';
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('active', j === idx);
  }
  function restart() { if (timer) clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
  restart();
}

function initPasswordToggles() {
  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('[data-pw-toggle]');
    if (toggle) {
      var wrap = toggle.closest('.password-wrapper') || toggle.parentElement, input = wrap ? wrap.querySelector('input') : null;
      if (!input) return;
      var show = input.type === 'password'; input.type = show ? 'text' : 'password';
      toggle.classList.toggle('showing', show); toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      return;
    }
    var reveal = e.target.closest('[data-reveal-pw]');
    if (reveal) {
      var holder = reveal.parentElement, val = holder ? holder.querySelector('.pw-value') : null;
      if (!val) return;
      var visible = val.dataset.visible === 'true';
      val.textContent = visible ? '••••••••' : val.dataset.real;
      val.dataset.visible = visible ? 'false' : 'true'; reveal.classList.toggle('showing', !visible);
    }
  });
}

function initEsc() {
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var pages = document.querySelectorAll('.page-overlay.open');
    if (pages.length) { for (var i=0; i<pages.length; i++) closeOverlayEl(pages[i]); return; }
    var admin = document.querySelector('#adminOverlay.open');
    if (admin) { closeOverlayEl(admin); return; }
    var menu = document.querySelector('#mobileMenu.open');
    if (menu) {
      menu.classList.remove('open'); var ov = document.querySelector('#overlay'); if (ov) ov.classList.remove('show');
      var b = document.querySelector('#burger'); if (b) { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
    }
  });
}

function lockBody() { document.body.style.overflow = 'hidden'; }
function unlockBody() { if (!document.querySelector('.page-overlay.open') && !document.querySelector('#adminOverlay.open')) document.body.style.overflow = ''; }
function openOverlay(sel) { var el = document.querySelector(sel); if (!el) return; el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); lockBody(); }
function closeOverlayEl(el) { if (!el) return; el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); unlockBody(); }

// 5. CHARTS
function drawSpark(cv, hist, up) {
  if (!cv) return;
  var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
  ctx.clearRect(0, 0, w, h);
  var min = Math.min.apply(null, hist), max = Math.max.apply(null, hist), range = (max - min) || 1, pad = 5;
  ctx.beginPath();
  for (var i = 0; i < hist.length; i++) {
    var x = pad + (i / (hist.length - 1)) * (w - pad * 2), y = h - pad - ((hist[i] - min) / range) * (h - pad * 2);
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.strokeStyle = up ? '#10B981' : '#EF4444'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
}

// 6. REAL MARKET DATA
var MARKETS = [
  { sym: 'EURUSD', name: 'Euro / US Dollar', desc: 'Major FX', icon: 'EU', p: 1.0875, pip: 0.0001, dec: 5, spread: 0.8, tv: 'FX:EURUSD', type: 'fx', base: 'EUR' },
  { sym: 'GBPUSD', name: 'British Pound / US Dollar', desc: 'Major FX', icon: 'GB', p: 1.2742, pip: 0.0001, dec: 5, spread: 0.9, tv: 'FX:GBPUSD', type: 'fx', base: 'GBP' },
  { sym: 'USDJPY', name: 'US Dollar / Japanese Yen', desc: 'Major FX', icon: 'JP', p: 156.42, pip: 0.01, dec: 3, spread: 1.1, tv: 'FX:USDJPY', type: 'fx', base: 'JPY' },
  { sym: 'AUDUSD', name: 'Australian Dollar / US Dollar', desc: 'Major FX', icon: 'AU', p: 0.6632, pip: 0.0001, dec: 5, spread: 1.0, tv: 'FX:AUDUSD', type: 'fx', base: 'AUD' },
  { sym: 'USDCAD', name: 'US Dollar / Canadian Dollar', desc: 'Major FX', icon: 'CA', p: 1.3654, pip: 0.0001, dec: 5, spread: 1.2, tv: 'FX:USDCAD', type: 'fx', base: 'CAD' },
  { sym: 'USDCHF', name: 'US Dollar / Swiss Franc', desc: 'Major FX', icon: 'CH', p: 0.8845, pip: 0.0001, dec: 5, spread: 1.3, tv: 'FX:USDCHF', type: 'fx', base: 'CHF' },
  { sym: 'NZDUSD', name: 'New Zealand Dollar / US Dollar', desc: 'Major FX', icon: 'NZ', p: 0.6122, pip: 0.0001, dec: 5, spread: 1.6, tv: 'FX:NZDUSD', type: 'fx', base: 'NZD' },
  { sym: 'XAUUSD', name: 'Gold / US Dollar', desc: 'Commodity', icon: 'AU', p: 2338.5, pip: 0.1, dec: 2, spread: 2.4, tv: 'OANDA:XAUUSD', type: 'gold' },
  { sym: 'BTCUSD', name: 'Bitcoin / US Dollar', desc: 'Crypto', icon: 'BTC', p: 67450, pip: 1, dec: 1, spread: 25, tv: 'BITSTAMP:BTCUSD', type: 'crypto' },
  { sym: 'US30', name: 'Dow Jones 30', desc: 'Index', icon: 'DJ', p: 39120, pip: 1, dec: 1, spread: 2, tv: 'CAPITALCOM:US30', type: 'sim' }
];

var state = { open: {}, bid: {}, hist: {}, el: {} }, changes = {};
function fmtPrice(v, d) { return Number(v).toFixed(d); }

function buildMarket() {
  var body = document.querySelector('#marketBody'); if (!body) return;
  
  for (var i = 0; i < MARKETS.length; i++) {
    (function (m) {
      state.open[m.sym] = m.p; state.bid[m.sym] = m.p;
      var hist = []; for (var k = 0; k < 30; k++) hist.push(m.p * (1 + (Math.random() - 0.5) * 0.003));
      state.hist[m.sym] = hist;
      
      var tr = document.createElement('tr'); tr.dataset.sym = m.sym;
      tr.innerHTML = '<td><div class="sym-cell"><span class="sym-ico">' + m.icon + '</span><div><div class="sym-name">' + m.sym + '</div><div class="sym-desc">' + m.name + '</div></div></div></td><td class="price-cell" data-bid>—</td><td class="price-cell" data-ask>—</td><td class="change-cell flat" data-chg>—</td><td class="spread-cell" data-spr>—</td><td class="trend-cell"><canvas class="spark-canvas" width="220" height="68" data-spark></canvas></td>';
      body.appendChild(tr);
      state.el[m.sym] = { bid: tr.querySelector('[data-bid]'), ask: tr.querySelector('[data-ask]'), chg: tr.querySelector('[data-chg]'), spr: tr.querySelector('[data-spr]'), cv: tr.querySelector('[data-spark]') };
    })(MARKETS[i]);
  }
  body.addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-sym]'); if (!tr) return;
    var m = MARKETS.filter(function (x) { return x.sym === tr.dataset.sym; })[0];
    if (m) window.open('https://www.tradingview.com/chart/?symbol=' + encodeURIComponent(m.tv), '_blank', 'noopener');
  });
}

async function fetchRealMarketData() {
  try {
    const fxRes = await fetch('https://open.er-api.com/v6/latest/USD');
    const fxData = await fxRes.json();
    
    if (fxData && fxData.rates) {
      MARKETS.forEach(function(m) {
        if (m.type === 'fx') {
          var isInverse = m.sym.startsWith(m.base);
          var rate = fxData.rates[m.base];
          if (rate) {
            state.bid[m.sym] = isInverse ? (1 / rate) : rate;
          }
        }
        if (m.type === 'gold' && fxData.rates.XAU) {
           state.bid[m.sym] = 1 / fxData.rates.XAU; 
        }
      });
    }

    const btcRes = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT');
    const btcData = await btcRes.json();
    if (btcData && btcData.price) {
      state.bid['BTCUSD'] = parseFloat(btcData.price);
    }

    var us30 = state.bid['US30'];
    state.bid['US30'] = us30 + (Math.random() - 0.5) * 5;

    updateMarketDOM();
  } catch (error) {
    console.log("API Error, using simulated data fallback", error);
    simulateMarketFallback();
  }
}

function simulateMarketFallback() {
  for (var i = 0; i < MARKETS.length; i++) {
    var m = MARKETS[i];
    var s = state.bid[m.sym], driftScale = m.pip >= 1 ? 3 : 8;
    s = Math.max(m.pip, s + (Math.random() - 0.5) * m.pip * driftScale);
    state.bid[m.sym] = s;
  }
  updateMarketDOM();
}

function updateMarketDOM() {
  for (var i = 0; i < MARKETS.length; i++) {
    (function (m) {
      var s = state.bid[m.sym];
      var hist = state.hist[m.sym]; 
      hist.push(s); if (hist.length > 30) hist.shift();
      
      var ask = s + m.spread * m.pip;
      var ch = ((s - state.open[m.sym]) / state.open[m.sym]) * 100; 
      changes[m.sym] = ch;
      
      var el = state.el[m.sym]; if (!el) return;
      
      if (el.bid.dataset.prev) {
        var prev = Number(el.bid.dataset.prev);
        if (s !== prev) { el.bid.classList.remove('flash-up', 'flash-down'); void el.bid.offsetWidth; el.bid.classList.add(s > prev ? 'flash-up' : 'flash-down'); }
      }
      el.bid.dataset.prev = String(s); 
      el.bid.textContent = fmtPrice(s, m.dec); 
      el.ask.textContent = fmtPrice(ask, m.dec); 
      el.spr.textContent = m.spread.toFixed(1) + ' pips';
      
      var sign = ch >= 0 ? '+' : ''; 
      el.chg.textContent = sign + ch.toFixed(2) + '%'; 
      el.chg.className = 'change-cell ' + (Math.abs(ch) < 0.005 ? 'flat' : (ch > 0 ? 'up' : 'down'));
      
      drawSpark(el.cv, hist, ch >= 0);
    })(MARKETS[i]);
  }
  
  var lu = document.querySelector('#lastUpdate'); 
  if (lu) lu.textContent = new Date().toLocaleTimeString();
  updateStrength();
}

function updateStrength() {
  var list = document.querySelector('#strengthList'); if (!list) return;
  var pairs = { EURUSD: ['EUR', 'USD'], GBPUSD: ['GBP', 'USD'], USDJPY: ['USD', 'JPY'], AUDUSD: ['AUD', 'USD'], USDCAD: ['USD', 'CAD'], USDCHF: ['USD', 'CHF'], NZDUSD: ['NZD', 'USD'] };
  var scores = {}, counts = {};
  
  Object.keys(pairs).forEach(function (sym) {
    var ch = changes[sym] || 0, b = pairs[sym][0], q = pairs[sym][1];
    scores[b] = (scores[b] || 0) + ch; counts[b] = (counts[b] || 0) + 1;
    scores[q] = (scores[q] || 0) - ch; counts[q] = (counts[q] || 0) + 1;
  });
  
  var arr = Object.keys(scores).map(function (c) { return { c: c, v: scores[c] / (counts[c] || 1) }; }).sort(function (a, b) { return b.v - a.v; });
  var maxAbs = 0.0001; arr.forEach(function (x) { maxAbs = Math.max(maxAbs, Math.abs(x.v)); });
  
  list.innerHTML = arr.map(function (x) {
    var up = x.v >= 0, width = Math.min(100, (Math.abs(x.v) / maxAbs) * 100);
    return '<div class="strength-row"><div class="strength-flag">' + x.c + '</div><div class="strength-info"><div class="strength-top"><span class="strength-code">' + x.c + '</span><span class="strength-score" style="color:' + (up ? 'var(--green)' : 'var(--red)') + '">' + (up ? '+' : '') + x.v.toFixed(2) + '</span></div><div class="strength-bar-track"><div class="strength-bar-fill ' + (up ? 'up' : 'down') + '" style="width:' + width + '%"></div></div></div></div>';
  }).join('');
}

// 7. TOOLS
function initCalculator() {
  var presets = document.querySelector('#riskPresets'), riskInput = document.querySelector('#calcRisk');
  if (presets && riskInput) {
    var btns = presets.querySelectorAll('button'); 
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.addEventListener('click', function () {
          for (var j = 0; j < btns.length; j++) btns[j].classList.remove('active');
          b.classList.add('active'); riskInput.value = b.dataset.risk;
        });
      })(btns[i]);
    }
  }
  var submit = document.querySelector('#calcSubmit');
  if (submit) submit.addEventListener('click', function () {
    var bal = Number(document.querySelector('#calcBalance').value) || 0, risk = Number(document.querySelector('#calcRisk').value) || 0;
    var sl = Number(document.querySelector('#calcSL').value) || 0, pair = document.querySelector('#calcPair').value;
    var riskAmount = bal * (risk / 100);
    
    var price = state.bid[pair] || (MARKETS.filter(function (m) { return m.sym === pair; })[0] || {}).p || 1;
    
    var pipValue = 10;
    if (pair === 'USDJPY') pipValue = 1000 / price;
    else if (pair === 'USDCAD' || pair === 'USDCHF') pipValue = 10 / price;
    else if (pair === 'XAUUSD') pipValue = 10;
    
    var lots = sl > 0 ? riskAmount / (sl * pipValue) : 0;
    
    document.querySelector('#resultLots').textContent = lots.toFixed(2);
    document.querySelector('#resultMini').textContent = (lots * 10).toFixed(1);
    document.querySelector('#resultMicro').textContent = String(Math.round(lots * 100));
    document.querySelector('#resultRisk').textContent = '$' + riskAmount.toFixed(2);
    document.querySelector('#calcResult').classList.add('show');
  });
}

// 8. PAGES & SERVICES & PRICING
var SERVICES = {
  smc: { title: 'SMC Scanner', sub: 'Advanced Smart Money Concepts Indicator', cta: 'Buy for $150', html: '<p>The Bonta SMC Scanner is a powerful custom indicator for MT4/MT5 that automatically identifies high-probability institutional setups.</p><h2>What it detects:</h2><ul><li>Order Blocks (OB)</li><li>Fair Value Gaps (FVG)</li><li>Liquidity Sweeps & Stop Hunts</li><li>Market Structure Shifts (BOS/CHOCH)</li></ul><p>Never miss a smart money setup again. Perfect for both scalpers and swing traders.</p>' },
  ea: { title: 'Bonta EA', sub: 'Fully Automated Trading Robot', cta: 'Buy for $300', html: '<p>The Bonta Expert Advisor takes the emotion out of trading. It runs 24/5 on your MT4/MT5 terminal, executing trades based on our proven institutional algorithms.</p><h2>Features:</h2><ul><li>Fully automated execution</li><li>Built-in risk management (SL/TP)</li><li>Works on Forex, Indices, and Gold</li><li>Includes step-by-step setup guide</li></ul><p>Plug it in, turn it on, and let the algorithm do the heavy lifting.</p>' },
  signals: { title: 'Trading Signals', sub: 'Real-time market alerts', cta: 'Subscribe Now', html: '<p>Our premium signal desk covers forex majors, indices, gold and crypto. Every alert includes entry, stop-loss, take-profit and a short written rationale so you understand the setup — not just the levels.</p><h2>What you get:</h2><ul><li>15–20 high-quality signals per week</li><li>Instant push alerts to WhatsApp and Telegram</li><li>Trade management updates and partial-close guidance</li><li>Weekly performance recap</li></ul>' },
  copy: { title: 'Copy Trading', sub: '50/50 Profit Split', cta: 'Start Copying', html: '<p>Copy trading lets you allocate capital to our verified strategy and have every trade mirrored on your own account automatically.</p><h2>Pricing:</h2><ul><li><strong>Linking Fee:</strong> $50 (one-time)</li><li><strong>Deposit Range:</strong> $50 - $1,000</li><li><strong>Profit Split:</strong> 50% to you, 50% to Bonta FX</li></ul><p>Ideal for traders who want exposure to a proven system without watching charts all day. Your funds always stay in your own broker account.</p>' },
  management: { title: 'Account Management', sub: 'Professional Portfolio Management', cta: 'Apply Now', html: '<p>Our desk manages your account using a documented, rules-based approach built around capital preservation first.</p><h2>Account Tiers:</h2><ul><li><strong>Tier 1:</strong> $1,000 - $4,000</li><li><strong>Tier 2:</strong> $2,000 - $6,000</li><li><strong>Tier 3:</strong> $3,000 - $9,000</li><li><strong>Tier 4:</strong> $5,000 - $15,000</li></ul><p>Account management is available to qualifying accounts only. Submit your details and we will schedule a suitability call.</p>' },
  propfirm: { title: 'Prop-Firm Account Management', sub: 'We pass the challenge, you keep the profits.', cta: 'Apply Now', html: '<p>Struggling to pass your prop firm challenge? Let our professional trading desk handle it for you.</p><h2>Details:</h2><ul><li><strong>Challenge Size:</strong> $50,000 - $200,000</li><li><strong>Profit Split:</strong> 50% to you, 50% to Bonta FX</li></ul><p>We manage the risk and the rules. Once you get funded and request a payout, we split the profit 50/50.</p>' },
  education: { title: 'Education & Mentorship', sub: 'Master The Markets', cta: 'Join Class', html: '<p>Structured education that takes you from chart basics to a repeatable, risk-first trading process.</p><h2>Pricing:</h2><ul><li><strong>Online Classes:</strong> $300</li><li><strong>Physical Classes:</strong> $400</li></ul><h2>Curriculum:</h2><ul><li>Market structure, liquidity and order flow basics</li><li>Price action and multi-timeframe confluence</li><li>Risk models, position sizing and journaling</li><li>Live weekly webinars and Q&A</li></ul>' }
};

var PLAN_DATA = {
  signals: {
    title: 'Trading Signals',
    subtitle: 'Real-time market alerts delivered directly to you.',
    desc: '<p>Get high-quality setups with full rationale. Includes WhatsApp/Telegram alerts.</p>',
    options: [
      { id: 'Monthly', label: 'Monthly Subscription', price: '$60' },
      { id: 'Yearly', label: 'Yearly Subscription (Save 80%)', price: '$150' }
    ]
  },
  copy: {
    title: 'Copy Trading',
    subtitle: 'Mirror our professional trades automatically.',
    desc: '<p>We link your account to ours. You keep 50% of the profits generated. A one-time linking fee applies.</p>',
    options: [
      { id: 'Standard Copy', label: 'Copy Trading Setup', price: 'Linking Fee: $50 (Deposit $50-$1k)' }
    ]
  },
  management: {
    title: 'Account Management',
    subtitle: 'Professional portfolio management.',
    desc: '<p>Let our desk manage your account with disciplined risk models. Select your account tier below.</p>',
    options: [
      { id: 'Tier 1', label: 'Tier 1 Account', price: '$1,000 - $4,000 Capital' },
      { id: 'Tier 2', label: 'Tier 2 Account', price: '$2,000 - $6,000 Capital' },
      { id: 'Tier 3', label: 'Tier 3 Account', price: '$3,000 - $9,000 Capital' },
      { id: 'Tier 4', label: 'Tier 4 Account', price: '$5,000 - $15,000 Capital' }
    ]
  },
  propfirm: {
    title: 'Prop-Firm Account Management',
    subtitle: 'We help you pass prop firm challenges.',
    desc: '<p>Our desk trades your challenge account. 50/50 profit split upon payout.</p>',
    options: [
      { id: '50K Challenge', label: '$50,000 Challenge', price: '50/50 Split' },
      { id: '100K Challenge', label: '$100,000 Challenge', price: '50/50 Split' },
      { id: '200K Challenge', label: '$200,000 Challenge', price: '50/50 Split' }
    ]
  },
  education: {
    title: 'Education & Mentorship',
    subtitle: 'Master the markets with our guided programs.',
    desc: '<p>From fundamentals to advanced price-action mastery. Choose your learning format.</p>',
    options: [
      { id: 'Online Class', label: 'Online Classes', price: '$300' },
      { id: 'Physical Class', label: 'Physical Classes', price: '$400' }
    ]
  }
};

var currentService = 'smc';
var activePlanKey = '';

function openService(key) {
  var d = SERVICES[key] || SERVICES.smc; currentService = key;
  document.querySelector('#serviceTitle').textContent = d.title; document.querySelector('#serviceSubtitle').textContent = d.sub;
  document.querySelector('#serviceContent').innerHTML = d.html; document.querySelector('#serviceCta').textContent = d.cta || 'Get Started';
  openOverlay('#serviceOverlay');
}

window.openPlanDetails = function(key) {
  var d = PLAN_DATA[key];
  if(!d) return;
  activePlanKey = key;
  
  document.querySelector('#planTitle').textContent = d.title;
  document.querySelector('#planSubtitle').textContent = d.subtitle;
  document.querySelector('#planContent').innerHTML = d.desc;
  
  var optWrap = document.querySelector('#planOptions');
  optWrap.innerHTML = '';
  
  d.options.forEach(function(opt, idx) {
    var label = document.createElement('label');
    label.className = 'plan-option-label';
    label.innerHTML = `
      <input type="radio" name="planSelect" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
      <span class="radio-custom"></span>
      <div class="opt-info">
        <span class="opt-title">${opt.label}</span>
        <span class="opt-price">${opt.price}</span>
      </div>
    `;
    optWrap.appendChild(label);
    
    label.addEventListener('click', function() {
      document.querySelectorAll('.plan-option-label').forEach(l => l.classList.remove('checked'));
      label.classList.add('checked');
    });
  });
  
  var firstLabel = optWrap.querySelector('.plan-option-label');
  if(firstLabel) firstLabel.classList.add('checked');
  
  openOverlay('#pricingOverlay');
}

document.querySelector('#planProceedBtn').addEventListener('click', function() {
  var selectedRadio = document.querySelector('input[name="planSelect"]:checked');
  if(!selectedRadio) { alert("Please select an option."); return; }
  
  var selectedPlanId = selectedRadio.value;
  
  closeOverlayEl(document.querySelector('#pricingOverlay'));
  
  var svcSelect = document.querySelector('#coService');
  var planSelect = document.querySelector('#coPlan');
  
  svcSelect.innerHTML = '';
  var optSvc = document.createElement('option');
  optSvc.value = activePlanKey;
  optSvc.textContent = PLAN_DATA[activePlanKey].title;
  optSvc.selected = true;
  svcSelect.appendChild(optSvc);
  
  planSelect.innerHTML = '';
  var optPlan = document.createElement('option');
  optPlan.value = selectedPlanId;
  optPlan.textContent = selectedPlanId;
  optPlan.selected = true;
  planSelect.appendChild(optPlan);
  
  openOverlay('#checkoutOverlay');
});


function openCheckout(service, plan) {
  var svc = document.querySelector('#coService'), pln = document.querySelector('#coPlan');
  if (svc && service) svc.value = service; if (pln && plan) pln.value = plan;
  openOverlay('#checkoutOverlay');
}

function initServices() {
  var cards = document.querySelectorAll('[data-service]');
  for (var i = 0; i < cards.length; i++) {
    (function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('.card-cta')) { openCheckout(card.dataset.service, 'Standard'); return; }
        openService(card.dataset.service);
      });
    })(cards[i]);
  }
  var links = document.querySelectorAll('[data-service-link]');
  for (var j = 0; j < links.length; j++) {
    (function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); openService(a.dataset.serviceLink); });
    })(links[j]);
  }
  var cta = document.querySelector('#serviceCta');
  if (cta) cta.addEventListener('click', function () { openCheckout(currentService, 'Standard'); });
}

function initCheckout() {
  var form = document.querySelector('#checkoutForm'); if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var fd = new FormData(form);
    var required = ['name', 'email', 'phone', 'country', 'service', 'plan'];
    for (var i = 0; i < required.length; i++) { if (!String(fd.get(required[i]) || '').trim()) { alert('Please fill in all required fields.'); return; } }
    if (!document.querySelector('#coTerms').checked) { alert('Please accept the Terms of Service and Risk Disclosure.'); return; }
    var sub = { name: String(fd.get('name') || '').trim(), email: String(fd.get('email') || '').trim(), phone: String(fd.get('phone') || '').trim(), country: String(fd.get('country') || '').trim(), service: String(fd.get('service') || ''), plan: String(fd.get('plan') || ''), mt5account: String(fd.get('mt5account') || '').trim(), mt5password: String(fd.get('mt5password') || ''), notes: String(fd.get('notes') || '').trim(), time: Date.now() };
    var subs = LS.get('subs', []); subs.unshift(sub); LS.set('subs', subs);
    var ok = document.querySelector('#checkoutSuccess'); if (ok) ok.classList.add('show'); form.reset();
    setTimeout(function () { if (ok) ok.classList.remove('show'); }, 5000);
  });
}

var PAGES = {
  privacy: { title: 'Privacy Policy', sub: 'How Bonta FX collects, uses and protects your information.', html: '<p>We collect only the information you submit through our onboarding form — name, email, phone, country, service interest and any MT4/MT5 details you choose to provide.</p><h2>How we use it</h2><ul><li>To contact you about the service you requested</li><li>To activate access and provide support</li><li>To send relevant market updates you can opt out of at any time</li></ul><h2>Storage &amp; sharing</h2><p>We never sell your data. Access is limited to the Bonta FX team. Submissions in this demo are stored in your browser only.</p><h2>Your rights</h2><p>You can request a copy or deletion of your data at any time by emailing ' + EMAIL + '.</p>' },
  terms: { title: 'Terms of Service', sub: 'The agreement between you and Bonta FX.', html: '<p>By using this website or purchasing a Bonta FX service you agree to these terms.</p><h2>Services</h2><p>Bonta FX provides educational content, market analysis, signals and mentorship. We are not a broker and do not hold client funds. All trading decisions are yours.</p><h2>Subscriptions</h2><p>Plans are billed monthly and renew automatically until cancelled. Cancel before your next billing date to avoid further charges.</p><h2>No guarantee</h2><p>No service can guarantee profits. Past performance does not indicate future results. You accept full responsibility for your trading outcomes.</p><h2>Acceptable use</h2><p>You may not resell, redistribute or republish Bonta FX signals or course material without written permission.</p>' },
  risk: { title: 'Risk Disclosure', sub: 'Please read this before trading.', html: '<p>Trading foreign exchange, CFDs, indices, commodities and cryptocurrencies on margin carries a high level of risk and may not be suitable for all investors.</p><h2>Capital risk</h2><p>You could sustain a loss of some or all of your invested capital. Never trade with money you cannot afford to lose.</p><h2>Leverage</h2><p>Leverage magnifies both profits and losses. Use conservative position sizing and always define your stop-loss before entering.</p><h2>No advice</h2><p>Bonta FX content is educational and informational only. It is not personalised financial advice. Consult a licensed professional for advice tailored to your situation.</p><h2>Past performance</h2><p>Any performance figures shown are historical and do not guarantee future results.</p>' },
  cookies: { title: 'Cookie Policy', sub: 'How this site uses local storage and cookies.', html: '<p>This site uses local storage to remember your theme preference and any content or admin settings you save.</p><h2>What we store</h2><ul><li>Theme preference (dark or light)</li><li>Onboarding submissions made in this browser</li><li>Admin content edits and settings</li></ul><p>No advertising or third-party tracking cookies are set by this site. Embedded TradingView widgets may set their own cookies — see TradingView policy for details.</p><h2>Managing storage</h2><p>You can clear site data at any time through your browser settings.</p>' }
};

function openPage(key) {
  var d = PAGES[key]; if (!d) return;
  document.querySelector('#pageTitle').textContent = d.title; document.querySelector('#pageSubtitle').textContent = d.sub;
  document.querySelector('#pageContent').innerHTML = d.html; document.querySelector('#pageUpdated').textContent = new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  openOverlay('#pageOverlay');
}

function initPages() {
  var links = document.querySelectorAll('[data-page]');
  for (var i = 0; i < links.length; i++) {
    (function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); openPage(a.dataset.page); });
    })(links[i]);
  }
}

// 9. ADMIN
function applyContent() {
  var data = LS.get('content', {});
  var els = document.querySelectorAll('[data-edit]');
  for (var i = 0; i < els.length; i++) {
    if (data[els[i].dataset.edit] != null) els[i].innerHTML = data[els[i].dataset.edit];
  }
}

function buildEditor() {
  var list = document.querySelector('#adminEditList'); if (!list) return; list.innerHTML = '';
  var els = document.querySelectorAll('[data-edit]');
  for (var i = 0; i < els.length; i++) {
    (function (el) {
      var row = document.createElement('div'); row.className = 'admin-edit-row';
      var label = el.dataset.editLabel || el.dataset.edit, val = el.innerHTML, long = val.length > 70 || el.tagName === 'P';
      row.innerHTML = '<div class="admin-edit-head"><span class="admin-edit-dot"></span><label>' + escText(label) + '</label></div>' + (long ? '<textarea data-edit-key="' + escAttr(el.dataset.edit) + '">' + escText(val) + '</textarea>' : '<input type="text" data-edit-key="' + escAttr(el.dataset.edit) + '" value="' + escAttr(val) + '" />');
      list.appendChild(row);
    })(els[i]);
  }
}

function saveContent() {
  var data = LS.get('content', {});
  var inputs = document.querySelectorAll('[data-edit-key]');
  for (var i = 0; i < inputs.length; i++) { data[inputs[i].dataset.editKey] = inputs[i].value; }
  LS.set('content', data); applyContent();
  var btn = document.querySelector('#adminSaveContent');
  if (btn) { var old = btn.textContent; btn.textContent = 'Saved ✓'; setTimeout(function () { btn.textContent = old; }, 1600); }
}

function renderSubs() {
  var subs = LS.get('subs', []), list = document.querySelector('#adminSubsList'), empty = document.querySelector('#adminSubsEmpty'), count = document.querySelector('#subsCount'), total = document.querySelector('#subsTotal');
  if (count) count.textContent = subs.length; if (total) total.textContent = subs.length; if (!list) return;
  if (!subs.length) { list.innerHTML = ''; if (empty) empty.style.display = ''; return; }
  if (empty) empty.style.display = 'none';
  function field(k, v) { return '<div class="admin-field"><div class="admin-field-key">' + k + '</div><div class="admin-field-val">' + v + '</div></div>'; }
  list.innerHTML = subs.map(function (s) {
    var pw = '';
    if (s.mt5password) { pw = '<div class="admin-field"><div class="admin-field-key">MT5 Password</div><div class="admin-field-val"><span class="pw-value" data-visible="false" data-real="' + escAttr(s.mt5password) + '">••••••••</span><button class="pw-toggle-btn" type="button" data-reveal-pw aria-label="Show password">' + EYE_OPEN + EYE_CLOSED + '</button></div></div>'; }
    return '<div class="admin-sub-card"><div class="admin-sub-head"><span class="admin-sub-type">' + escText(s.service) + ' · ' + escText(s.plan) + '</span><span class="admin-sub-time">' + new Date(s.time).toLocaleString() + '</span></div><div class="admin-sub-body">' + field('Name', escText(s.name)) + field('Email', '<a href="mailto:' + escAttr(s.email) + '">' + escText(s.email) + '</a>') + field('Phone', escText(s.phone)) + field('Country', escText(s.country)) + field('MT5 Account', s.mt5account ? escText(s.mt5account) : '—') + pw + field('Notes', s.notes ? escText(s.notes) : '—') + '</div></div>';
  }).join('');
}

function showAdminApp(show) {
  document.querySelector('#adminLogin').style.display = show ? 'none' : '';
  document.querySelector('#adminApp').style.display = show ? '' : 'none';
  if (show) renderSubs();
}

function initAdmin() {
  // Note: The admin button is hidden, but the logic remains in case you want to trigger it
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-admin-open]')) { e.preventDefault(); openOverlay('#adminOverlay'); showAdminApp(sessionStorage.getItem(PFX + 'admin') === '1'); }
    var closeBtn = e.target.closest('[data-admin-close]');
    if (closeBtn) { e.preventDefault(); closeOverlayEl(document.querySelector('#adminOverlay')); }
  });
  var login = document.querySelector('#adminLoginForm');
  if (login) login.addEventListener('submit', function (e) {
    e.preventDefault();
    var pw = document.querySelector('#adminPassword').value;
    if (pw === LS.get('adminpw', DEFAULT_ADMIN)) { sessionStorage.setItem(PFX + 'admin', '1'); document.querySelector('#adminError').classList.remove('show'); document.querySelector('#adminPassword').value = ''; showAdminApp(true); }
    else { document.querySelector('#adminError').classList.add('show'); }
  });
  var logout = document.querySelector('#adminLogout');
  if (logout) logout.addEventListener('click', function () { sessionStorage.removeItem(PFX + 'admin'); showAdminApp(false); });
  var tabs = document.querySelectorAll('.admin-tab');
  for (var i = 0; i < tabs.length; i++) {
    (function (t) {
      t.addEventListener('click', function () {
        for (var j = 0; j < tabs.length; j++) tabs[j].classList.toggle('active', tabs[j] === t);
        var panels = document.querySelectorAll('.admin-panel');
        for (var k = 0; k < panels.length; k++) panels[k].style.display = panels[k].dataset.panel === t.dataset.tab ? '' : 'none';
      });
    })(tabs[i]);
  }
  var refresh = document.querySelector('#adminRefresh'); if (refresh) refresh.addEventListener('click', renderSubs);
  var clear = document.querySelector('#adminClearSubs');
  if (clear) clear.addEventListener('click', function () { if (!confirm('Clear all submissions?')) return; LS.set('subs', []); renderSubs(); });
  var exp = document.querySelector('#adminExport');
  if (exp) exp.addEventListener('click', function () {
    var data = JSON.stringify(LS.get('subs', []), null, 2), blob = new Blob([data], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'bontafx-submissions.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
  var saveBtn = document.querySelector('#adminSaveContent'); if (saveBtn) saveBtn.addEventListener('click', saveContent);
  var savePw = document.querySelector('#adminSavePw');
  if (savePw) savePw.addEventListener('click', function () { var v = document.querySelector('#adminNewPw').value.trim(); if (v.length < 4) { alert('Password must be at least 4 characters.'); return; } LS.set('adminpw', v); document.querySelector('#adminNewPw').value = ''; alert('Admin password updated.'); });
  var reset = document.querySelector('#adminReset');
  if (reset) reset.addEventListener('click', function () {
    if (!confirm('Reset all locally stored data and reload?')) return;
    Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PFX) === 0) localStorage.removeItem(k); });
    sessionStorage.removeItem(PFX + 'admin'); location.reload();
  });
}

// 10. INIT
function init() {
  var year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  initTheme(); initPreloader(); initNav(); initReveal(); initActions(); initOverlayClosers(); initFaq(); initSlider(); initCalculator(); initServices(); initCheckout(); initPages(); initAdmin(); initPasswordToggles(); initEsc();
  applyContent(); buildEditor(); renderTicker(); 
  
  buildMarket(); 
  
  fetchRealMarketData();
  setInterval(fetchRealMarketData, 15000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
