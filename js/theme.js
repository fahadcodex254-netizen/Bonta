/* Theme Toggle & TradingView Ticker */
function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  LS.set('theme', t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#04091a' : '#f4f7fc');
  renderTicker();
}

function initTheme() {
  var saved = LS.get('theme', 'dark');
  document.documentElement.setAttribute('data-theme', saved);
  document.querySelectorAll('#themeToggle,[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });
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
      { proName: 'FX:EURUSD', title: 'EUR/USD' },
      { proName: 'FX:GBPUSD', title: 'GBP/USD' },
      { proName: 'FX:USDJPY', title: 'USD/JPY' },
      { proName: 'OANDA:XAUUSD', title: 'Gold' },
      { proName: 'BITSTAMP:BTCUSD', title: 'BTC/USD' },
      { proName: 'CAPITALCOM:US30', title: 'Dow 30' }
    ],
    showSymbolLogo: true,
    colorTheme: document.documentElement.getAttribute('data-theme') || 'dark',
    isTransparent: true,
    displayMode: 'adaptive',
    locale: 'en'
  });
  host.appendChild(s);
}
