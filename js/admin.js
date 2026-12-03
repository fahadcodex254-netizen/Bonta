/* Admin Panel Logic */
function applyContent() {
  var data = LS.get('content', {});
  document.querySelectorAll('[data-edit]').forEach(function (el) {
    if (data[el.dataset.edit] != null) el.innerHTML = data[el.dataset.edit];
  });
}

function buildEditor() {
  var list = document.querySelector('#adminEditList');
  if (!list) return;
  list.innerHTML = '';
  document.querySelectorAll('[data-edit]').forEach(function (el) {
    var row = document.createElement('div');
    row.className = 'admin-edit-row';
    var label = el.dataset.editLabel || el.dataset.edit;
    var val = el.innerHTML;
    var long = val.length > 70 || el.tagName === 'P';
    row.innerHTML =
      '<div class="admin-edit-head"><span class="admin-edit-dot"></span><label>' + escText(label) + '</label></div>' +
      (long
        ? '<textarea data-edit-key="' + escAttr(el.dataset.edit) + '">' + escText(val) + '</textarea>'
        : '<input type="text" data-edit-key="' + escAttr(el.dataset.edit) + '" value="' + escAttr(val) + '" />');
    list.appendChild(row);
  });
}

function saveContent() {
  var data = LS.get('content', {});
  document.querySelectorAll('[data-edit-key]').forEach(function (inp) { data[inp.dataset.editKey] = inp.value; });
  LS.set('content', data);
  applyContent();
  var btn = document.querySelector('#adminSaveContent');
  if (btn) {
    var old = btn.textContent;
    btn.textContent = 'Saved ✓';
    setTimeout(function () { btn.textContent = old; }, 1600);
  }
}

function renderSubs() {
  var subs = LS.get('subs', []);
  var list = document.querySelector('#adminSubsList');
  var empty = document.querySelector('#adminSubsEmpty');
  var count = document.querySelector('#subsCount');
  var total = document.querySelector('#subsTotal');
  if (count) count.textContent = subs.length;
  if (total) total.textContent = subs.length;
  if (!list) return;

  if (!subs.length) {
    list.innerHTML = '';
    if (empty) empty.style.display = '';
    return;
  }
  if (empty) empty.style.display = 'none';

  function field(k, v) {
    return '<div class="admin-field"><div class="admin-field-key">' + k + '</div><div class="admin-field-val">' + v + '</div></div>';
  }

  list.innerHTML = subs.map(function (s) {
    var pw = '';
    if (s.mt5password) {
      pw = '<div class="admin-field"><div class="admin-field-key">MT5 Password</div>' +
        '<div class="admin-field-val">' +
          '<span class="pw-value" data-visible="false" data-real="' + escAttr(s.mt5password) + '">••••••••</span>' +
          '<button class="pw-toggle-btn" type="button" data-reveal-pw aria-label="Show password">' + EYE_OPEN + EYE_CLOSED + '</button>' +
        '</div></div>';
    }
    return '<div class="admin-sub-card">' +
      '<div class="admin-sub-head">' +
        '<span class="admin-sub-type">' + escText(s.service) + ' · ' + escText(s.plan) + '</span>' +
        '<span class="admin-sub-time">' + new Date(s.time).toLocaleString() + '</span>' +
      '</div>' +
      '<div class="admin-sub-body">' +
        field('Name', escText(s.name)) +
        field('Email', '<a href="mailto:' + escAttr(s.email) + '">' + escText(s.email) + '</a>') +
        field('Phone', escText(s.phone)) +
        field('Country', escText(s.country)) +
        field('MT5 Account', s.mt5account ? escText(s.mt5account) : '—') +
        pw +
        field('Notes', s.notes ? escText(s.notes) : '—') +
      '</div>' +
    '</div>';
  }).join('');
}

function showAdminApp(show) {
  document.querySelector('#adminLogin').style.display = show ? 'none' : '';
  document.querySelector('#adminApp').style.display = show ? '' : 'none';
  if (show) renderSubs();
}

function initAdmin() {
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-admin-open]')) {
      e.preventDefault();
      openOverlay('#adminOverlay');
      showAdminApp(sessionStorage.getItem(PFX + 'admin') === '1');
    }
    var closeBtn = e.target.closest('[data-admin-close]');
    if (closeBtn) {
      e.preventDefault();
      closeOverlayEl(document.querySelector('#adminOverlay'));
    }
  });

  var login = document.querySelector('#adminLoginForm');
  if (login) login.addEventListener('submit', function (e) {
    e.preventDefault();
    var pw = document.querySelector('#adminPassword').value;
    var expected = LS.get('adminpw', DEFAULT_ADMIN);
    if (pw === expected) {
      sessionStorage.setItem(PFX + 'admin', '1');
      document.querySelector('#adminError').classList.remove('show');
      document.querySelector('#adminPassword').value = '';
      showAdminApp(true);
    } else {
      document.querySelector('#adminError').classList.add('show');
    }
  });

  var logout = document.querySelector('#adminLogout');
  if (logout) logout.addEventListener('click', function () {
    sessionStorage.removeItem(PFX + 'admin');
    showAdminApp(false);
  });

  document.querySelectorAll('.admin-tab').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('.admin-tab').forEach(function (x) { x.classList.toggle('active', x === t); });
      document.querySelectorAll('.admin-panel').forEach(function (p) {
        p.style.display = p.dataset.panel === t.dataset.tab ? '' : 'none';
      });
    });
  });

  var refresh = document.querySelector('#adminRefresh');
  if (refresh) refresh.addEventListener('click', renderSubs);

  var clear = document.querySelector('#adminClearSubs');
  if (clear) clear.addEventListener('click', function () {
    if (!confirm('Clear all submissions? This cannot be undone.')) return;
    LS.set('subs', []);
    renderSubs();
  });

  var exp = document.querySelector('#adminExport');
  if (exp) exp.addEventListener('click', function () {
    var data = JSON.stringify(LS.get('subs', []), null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'bontafx-submissions.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  var saveBtn = document.querySelector('#adminSaveContent');
  if (saveBtn) saveBtn.addEventListener('click', saveContent);

  var savePw = document.querySelector('#adminSavePw');
  if (savePw) savePw.addEventListener('click', function () {
    var v = document.querySelector('#adminNewPw').value.trim();
    if (v.length < 4) { alert('Password must be at least 4 characters.'); return; }
    LS.set('adminpw', v);
    document.querySelector('#adminNewPw').value = '';
    alert('Admin password updated.');
  });

  var reset = document.querySelector('#adminReset');
  if (reset) reset.addEventListener('click', function () {
    if (!confirm('Reset all locally stored data and reload?')) return;
    Object.keys(localStorage).forEach(function (k) {
      if (k.indexOf(PFX) === 0) localStorage.removeItem(k);
    });
    sessionStorage.removeItem(PFX + 'admin');
    location.reload();
  });
}
