/* Global Configuration & Helpers */
const PFX = 'bontafx_';
const WA_NUMBER = '254700000000';
const TG_LINK = 'https://t.me/bontafx';
const EMAIL = 'support@bontafx.com';
const DEFAULT_ADMIN = 'bonta2024';

const EYE_OPEN = '<svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_CLOSED = '<svg class="eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><path d="M1 1l22 22"/></svg>';

const LS = {
  get: function (k, d) {
    try {
      var v = localStorage.getItem(PFX + k);
      return v === null ? d : JSON.parse(v);
    } catch (e) { return d; }
  },
  set: function (k, v) {
    try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {}
  },
  del: function (k) {
    try { localStorage.removeItem(PFX + k); } catch (e) {}
  }
};

function escText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escAttr(s) {
  return escText(s).replace(/"/g, '&quot;');
}
