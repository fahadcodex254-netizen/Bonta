/* Main Application Init */
function init() {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  initTheme();
  initPreloader();
  initNav();
  initReveal();
  initActions();
  initFaq();
  initSlider();
  initCalculator();
  initServices();
  initCheckout();
  initPages();
  initAdmin();
  initPasswordToggles();
  initEsc();

  applyContent();
  buildEditor();

  renderTicker();
  buildMarket();
  updateMarket();
  setInterval(updateMarket, 2500);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
