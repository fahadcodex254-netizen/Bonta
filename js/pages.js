/* Services, Checkout Form & Legal Pages */
var SERVICES = {
  signals: { title: 'Premium Trading Signals', sub: 'Real-time entries, exits and full trade rationale.', cta: 'Get Signals', html: '<p>Our premium signal desk covers forex majors, indices, gold and crypto. Every alert includes entry, stop-loss, take-profit and a short written rationale so you understand the setup — not just the levels.</p><h2>What you get</h2><ul><li>15–20 high-quality signals per week on Professional</li><li>Instant push alerts to WhatsApp and Telegram</li><li>Trade management updates and partial-close guidance</li><li>Weekly performance recap with win-rate transparency</li></ul><p>Signals are designed for the London and New York sessions, with occasional Asian-session setups around major news.</p>' },
  copy: { title: 'Copy Trading', sub: 'Mirror verified traders automatically, at your chosen risk level.', cta: 'Start Copy Trading', html: '<p>Copy trading lets you allocate capital to a verified strategy and have every trade mirrored on your own account automatically.</p><h2>Why copy trade with Bonta FX?</h2><ul><li>Verified, audited track records — no screenshots</li><li>Risk presets: conservative, balanced or aggressive</li><li>Full control — stop copying or change allocation any time</li><li>Your funds stay in your own broker account</li></ul><p>Ideal for traders who want exposure to a proven system without watching charts all day.</p>' },
  management: { title: 'Account Management', sub: 'Professional portfolio management with disciplined risk models.', cta: 'Apply for Management', html: '<p>Our desk manages your account using a documented, rules-based approach built around capital preservation first.</p><h2>How it works</h2><ul><li>Discovery call to map your goals, risk tolerance and timeline</li><li>Written mandate covering max drawdown and target return</li><li>Active management with weekly reporting</li><li>Performance fee only on new high-water marks</li></ul><p>Account management is available to qualifying accounts only. Submit your details and we will schedule a suitability call.</p>' },
  education: { title: 'Education & Mentorship', sub: 'From fundamentals to advanced price-action mastery.', cta: 'Start Learning', html: '<p>Structured education that takes you from chart basics to a repeatable, risk-first trading process.</p><h2>Curriculum</h2><ul><li>Market structure, liquidity and order flow basics</li><li>Price action and multi-timeframe confluence</li><li>Risk models, position sizing and journaling</li><li>Live weekly webinars and Q&amp;A</li><li>One-on-one mentorship on VIP Elite</li></ul><p>Every module includes homework and a review so the concepts stick.</p>' },
  funded: { title: 'Funded Challenges', sub: 'Prove your skill and trade a funded account with up to 90% profit split.', cta: 'Take the Challenge', html: '<p>Pass a structured evaluation and trade firm capital — without risking your own.</p><h2>Evaluation structure</h2><ul><li>Phase 1: profit target with a defined max drawdown</li><li>Phase 2: consistency and risk discipline check</li><li>Funded phase: up to 90% profit split</li><li>Scaling plan as your account grows</li></ul><p>We also include risk training so you approach the challenge with a plan, not a gamble.</p>' },
  risk: { title: 'Risk Management Tools', sub: 'Keep your capital protected in every market condition.', cta: 'Get Risk Tools', html: '<p>Position sizing, drawdown control and portfolio heat management — the boring things that keep traders in the game.</p><h2>Included tools</h2><ul><li>Lot-size calculator with pip-value accuracy</li><li>Drawdown and daily-loss alerts</li><li>Portfolio heat-map across correlated pairs</li><li>Trade journal templates and review checklists</li></ul><p>Members get access to the full toolkit plus monthly risk audits.</p>' },
  straddle: { title: 'Straddle EA', sub: 'Automated breakout capture for MT4 and MT5.', cta: 'Get the EA', html: '<p>The Bonta Straddle EA places simultaneous buy and sell orders around key levels, capturing breakouts in either direction.</p><h2>Key features</h2><ul><li>Configurable buffer, stop-loss and take-profit</li><li>Built-in spread filter and news pause</li><li>One-trade-at-a-time mode for tight risk control</li><li>Works on forex majors, gold and indices</li></ul><p>Includes setup guide, recommended settings and email support.</p>' }
};

var currentService = 'signals';

function openService(key) {
  var d = SERVICES[key] || SERVICES.signals;
  currentService = key;
  document.querySelector('#serviceTitle').textContent = d.title;
  document.querySelector('#serviceSubtitle').textContent = d.sub;
  document.querySelector('#serviceContent').innerHTML = d.html;
  document.querySelector('#serviceCta').textContent = d.cta || 'Get Started';
  openOverlay('#serviceOverlay');
}

function openCheckout(service, plan) {
  var svc = document.querySelector('#coService');
  var pln = document.querySelector('#coPlan');
  if (svc && service) svc.value = service;
  if (pln && plan) pln.value = plan;
  openOverlay('#checkoutOverlay');
}

function initServices() {
  document.querySelectorAll('[data-service]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.card-cta')) {
        openCheckout(card.dataset.service, 'Professional');
        return;
      }
      openService(card.dataset.service);
    });
  });
  document.querySelectorAll('[data-service-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openService(a.dataset.serviceLink);
    });
  });
  var cta = document.querySelector('#serviceCta');
  if (cta) cta.addEventListener('click', function () { openCheckout(currentService, 'Professional'); });
}

function initCheckout() {
  var form = document.querySelector('#checkoutForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    var required = ['name', 'email', 'phone', 'country', 'service', 'plan'];
    for (var i = 0; i < required.length; i++) {
      if (!String(fd.get(required[i]) || '').trim()) {
        alert('Please fill in all required fields.'); return;
      }
    }
    if (!document.querySelector('#coTerms').checked) {
      alert('Please accept the Terms of Service and Risk Disclosure.'); return;
    }

    var sub = {
      name: String(fd.get('name') || '').trim(), email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(), country: String(fd.get('country') || '').trim(),
      service: String(fd.get('service') || ''), plan: String(fd.get('plan') || ''),
      mt5account: String(fd.get('mt5account') || '').trim(), mt5password: String(fd.get('mt5password') || ''),
      notes: String(fd.get('notes') || '').trim(), time: Date.now()
    };

    var subs = LS.get('subs', []);
    subs.unshift(sub);
    LS.set('subs', subs);

    var ok = document.querySelector('#checkoutSuccess');
    if (ok) ok.classList.add('show');
    form.reset();
    setTimeout(function () { if (ok) ok.classList.remove('show'); }, 5000);
  });
}

var PAGES = {
  privacy: { title: 'Privacy Policy', sub: 'How Bonta FX collects, uses and protects your information.', html: '<p>We collect only the information you submit through our onboarding form — name, email, phone, country, service interest and any MT4/MT5 details you choose to provide.</p><h2>How we use it</h2><ul><li>To contact you about the service you requested</li><li>To activate access and provide support</li><li>To send relevant market updates you can opt out of at any time</li></ul><h2>Storage &amp; sharing</h2><p>We never sell your data. Access is limited to the Bonta FX team. Submissions in this demo are stored in your browser only.</p><h2>Your rights</h2><p>You can request a copy or deletion of your data at any time by emailing ' + EMAIL + '.</p>' },
  terms: { title: 'Terms of Service', sub: 'The agreement between you and Bonta FX.', html: '<p>By using this website or purchasing a Bonta FX service you agree to these terms.</p><h2>Services</h2><p>Bonta FX provides educational content, market analysis, signals and mentorship. We are not a broker and do not hold client funds. All trading decisions are yours.</p><h2>Subscriptions</h2><p>Plans are billed monthly and renew automatically until cancelled. Cancel before your next billing date to avoid further charges.</p><h2>No guarantee</h2><p>No service can guarantee profits. Past performance does not indicate future results. You accept full responsibility for your trading outcomes.</p><h2>Acceptable use</h2><p>You may not resell, redistribute or republish Bonta FX signals or course material without written permission.</p>' },
  risk: { title: 'Risk Disclosure', sub: 'Please read this before trading.', html: '<p>Trading foreign exchange, CFDs, indices, commodities and cryptocurrencies on margin carries a high level of risk and may not be suitable for all investors.</p><h2>Capital risk</h2><p>You could sustain a loss of some or all of your invested capital. Never trade with money you cannot afford to lose.</p><h2>Leverage</h2><p>Leverage magnifies both profits and losses. Use conservative position sizing and always define your stop-loss before entering.</p><h2>No advice</h2><p>Bonta FX content is educational and informational only. It is not personalised financial advice. Consult a licensed professional for advice tailored to your situation.</p><h2>Past performance</h2><p>Any performance figures shown are historical and do not guarantee future results.</p>' },
  cookies: { title: 'Cookie Policy', sub: 'How this site uses local storage and cookies.', html: '<p>This site uses local storage to remember your theme preference and any content or admin settings you save.</p><h2>What we store</h2><ul><li>Theme preference (dark or light)</li><li>Onboarding submissions made in this browser</li><li>Admin content edits and settings</li></ul><p>No advertising or third-party tracking cookies are set by this site. Embedded TradingView widgets may set their own cookies — see TradingView\'s policy for details.</p><h2>Managing storage</h2><p>You can clear site data at any time through your browser settings.</p>' }
};

function openPage(key) {
  var d = PAGES[key];
  if (!d) return;
  document.querySelector('#pageTitle').textContent = d.title;
  document.querySelector('#pageSubtitle').textContent = d.sub;
  document.querySelector('#pageContent').innerHTML = d.html;
  document.querySelector('#pageUpdated').textContent = new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  openOverlay('#pageOverlay');
}

function initPages() {
  document.querySelectorAll('[data-page]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openPage(a.dataset.page);
    });
  });
}
