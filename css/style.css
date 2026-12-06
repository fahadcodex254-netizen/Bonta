/* ============================================================
   BONTA FX — Premium Navy & Gold Theme
============================================================ */

/* 1. THEME TOKENS */
:root, [data-theme="dark"]{
  --bg: #0B1120;
  --bg-2: #0F172A;
  --card: #1E293B;
  --card-2: #334155;
  --line: rgba(245, 158, 11, 0.15);
  --line-2: rgba(245, 158, 11, 0.3);
  --txt: #F8FAFC;
  --muted: #94A3B8;
  
  --accent: #F59E0B; /* Amber Gold */
  --accent-2: #3B82F6; /* Royal Blue */
  --accent-rgb: 245, 158, 11;
  --accent-2-rgb: 59, 130, 246;
  
  --green: #10B981;
  --red: #EF4444;
  
  --shadow: 0 24px 60px -24px rgba(0,0,0,.9);
  --nav-bg: rgba(11, 17, 32, 0.85);
  --soft-bg: rgba(255,255,255,0.03);
  --soft-bg-2: rgba(255,255,255,0.06);
  
  --hero-overlay-1: rgba(245, 158, 11, 0.08);
  --hero-overlay-2: rgba(59, 130, 246, 0.08);
  
  --input-bg: rgba(15, 23, 42, 0.8);
  --form-card-bg: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
}

[data-theme="light"]{
  --bg: #F8FAFC;
  --bg-2: #F1F5F9;
  --card: #FFFFFF;
  --card-2: #E2E8F0;
  --line: rgba(15, 23, 42, 0.08);
  --line-2: rgba(15, 23, 42, 0.15);
  --txt: #0F172A;
  --muted: #64748B;
  
  --accent: #D97706;
  --accent-2: #2563EB;
  --accent-rgb: 217, 119, 6;
  --accent-2-rgb: 37, 99, 235;
  
  --green: #059669;
  --red: #DC2626;
  
  --shadow: 0 20px 50px -22px rgba(15, 23, 42, .15);
  --nav-bg: rgba(248, 250, 252, 0.85);
  --soft-bg: rgba(15, 23, 42, 0.03);
  --soft-bg-2: rgba(15, 23, 42, 0.06);
  
  --hero-overlay-1: rgba(217, 119, 6, 0.05);
  --hero-overlay-2: rgba(37, 99, 235, 0.05);
  
  --input-bg: rgba(255, 255, 255, 0.9);
  --form-card-bg: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
  color-scheme: light;
}

:root {
  --radius: 12px;
  --radius-sm: 8px;
  --max: 1200px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --font-main: 'Inter', sans-serif;
  --font-head: 'Space Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

/* 2. RESET & BASE */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:96px;-webkit-text-size-adjust:100%}
body{
  background:var(--bg);color:var(--txt);font-family:var(--font-main);
  line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased;
  transition:background .35s ease,color .35s ease;
}
body::before{
  content:"";position:fixed;inset:0;
  background:
    radial-gradient(900px 520px at 10% -10%,var(--hero-overlay-1),transparent 60%),
    radial-gradient(800px 500px at 90% 10%,var(--hero-overlay-2),transparent 60%),
    radial-gradient(1000px 700px at 50% 110%,var(--hero-overlay-1),transparent 60%);
  pointer-events:none;z-index:0;
}
img,svg,canvas{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
ul{list-style:none}
button,input,textarea,select{font:inherit;color:inherit;outline:none;border:none;background:none}
::selection{background:var(--accent);color:#fff}
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--card-2);border-radius:20px}
::-webkit-scrollbar-thumb:hover{background:var(--line-2)}

h1,h2,h3,h4{font-family:var(--font-head);line-height:1.15;letter-spacing:-.02em;font-weight:700;color:var(--txt)}
h1{font-size:clamp(2.5rem,7vw,4.5rem);line-height:1.1}
h2{font-size:clamp(1.8rem,5vw,3rem)}
h3{font-size:1.15rem}
.grad-gold{background:linear-gradient(90deg,var(--accent),var(--accent-2));-webkit-background-clip:text;background-clip:text;color:transparent}

/* 3. LAYOUT */
.container{width:100%;max-width:var(--max);margin-inline:auto;padding-inline:24px;position:relative;z-index:2}
.section{padding:100px 0;position:relative;z-index:2}
.section--tight{padding:70px 0}
.section-head{max-width:720px;margin-bottom:50px}
.section-head.center{margin-inline:auto;text-align:center}
.section-head p{color:var(--muted);font-size:1.05rem;margin-top:16px}

.eyebrow{
  display:inline-flex;align-items:center;gap:9px;font-family:var(--font-mono);
  font-size:0.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:var(--accent);background:rgba(var(--accent-rgb),.1);
  border:1px solid rgba(var(--accent-rgb),.3);
  padding:8px 16px;border-radius:4px;margin-bottom:24px;
}
.eyebrow::before{content:"";width:6px;height:6px;background:var(--accent);border-radius:50%;box-shadow:0 0 10px var(--accent);animation:pulse 1.5s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}

/* 4. BUTTONS */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:14px 28px;border-radius:6px;font-weight:700;font-size:.95rem;
  cursor:pointer;position:relative;overflow:hidden;white-space:nowrap;
  transition:all .3s var(--ease);border:1px solid transparent;
}
.btn:active{transform:scale(.97)}
.btn-gold{
  background:linear-gradient(135deg,var(--accent),#FBBF24);color:#0F172A;
  box-shadow:0 4px 15px rgba(var(--accent-rgb),.3);
}
.btn-gold:hover{box-shadow:0 8px 25px rgba(var(--accent-rgb),.5);transform:translateY(-2px)}
.btn-ghost{
  border-color:var(--line-2);color:var(--txt);background:var(--soft-bg);
}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent);background:rgba(var(--accent-rgb),.05)}
.btn-wa{background:#25d366;color:#fff;box-shadow:0 4px 15px rgba(37,211,102,.3)}
.btn-wa:hover{box-shadow:0 8px 25px rgba(37,211,102,.5);transform:translateY(-2px)}
.btn-tg{background:#229ED9;color:#fff;box-shadow:0 4px 15px rgba(34,158,217,.3)}
.btn-tg:hover{box-shadow:0 8px 25px rgba(34,158,217,.5);transform:translateY(-2px)}
.btn-block{width:100%}

/* 5. NAV */
.logo{display:flex;align-items:center;gap:12px;font-family:var(--font-head)}
.logo-icon{width:40px;height:40px;flex-shrink:0;display:grid;place-items:center;transition:transform .3s var(--ease)}
.logo:hover .logo-icon{transform:scale(1.1) rotate(5deg)}
.logo-text{display:flex;flex-direction:column;line-height:1}
.logo-text b{font-size:1.25rem;font-weight:800;letter-spacing:.02em}
.logo-text b .fx{color:var(--accent)}
.logo-text small{font-family:var(--font-main);font-size:.55rem;color:var(--muted);letter-spacing:.05em;margin-top:4px;text-transform:none;}

#progress{position:fixed;top:0;left:0;height:2px;width:0%;z-index:1200;background:var(--accent);box-shadow:0 0 10px var(--accent)}

.nav{position:fixed;top:0;left:0;right:0;z-index:1000;padding:16px 0;transition:all .3s var(--ease)}
.nav.scrolled{padding:12px 0;background:var(--nav-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;gap:16px}
.nav-links{display:flex;align-items:center;gap:8px}
.nav-links a{padding:8px 16px;border-radius:4px;font-size:.9rem;font-weight:500;color:var(--muted);transition:.2s}
.nav-links a:hover,.nav-links a.active{color:var(--accent);background:rgba(var(--accent-rgb),.08)}
.nav-cta{display:flex;align-items:center;gap:12px}

/* --- THEME TOGGLE FIXED --- */
.theme-toggle{
  width:40px;height:40px;border-radius:8px;display:grid;place-items:center;cursor:pointer;
  border:1px solid var(--line-2);background:var(--soft-bg);color:var(--txt);
  transition:all .3s var(--ease);flex-shrink:0;
}
.theme-toggle:hover{border-color:var(--accent);background:rgba(var(--accent-rgb),.1);transform:translateY(-2px);}
.theme-toggle svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s ease;}

.theme-toggle .icon-sun{display:none}
.theme-toggle .icon-moon{display:block}

/* LIGHT MODE THEME BUTTON STYLES */
[data-theme="light"] .theme-toggle {
  background: rgba(217, 119, 6, 0.1);
  border-color: rgba(217, 119, 6, 0.4);
  color: var(--accent);
}
[data-theme="light"] .theme-toggle:hover {
  background: rgba(217, 119, 6, 0.2);
  border-color: var(--accent);
  box-shadow: 0 0 15px rgba(217, 119, 6, 0.3);
}
[data-theme="light"] .theme-toggle .icon-sun{display:block}
[data-theme="light"] .theme-toggle .icon-moon{display:none}

.burger{display:none;width:40px;height:40px;border-radius:6px;border:1px solid var(--line-2);background:var(--soft-bg);cursor:pointer;position:relative}
.burger span{position:absolute;left:11px;width:18px;height:2px;background:var(--txt);transition:.3s var(--ease)}
.burger span:nth-child(1){top:14px}.burger span:nth-child(2){top:19px}.burger span:nth-child(3){top:24px}
.burger.open span:nth-child(1){top:19px;transform:rotate(45deg);background:var(--accent)}
.burger.open span:nth-child(2){opacity:0}
.burger.open span:nth-child(3){top:19px;transform:rotate(-45deg);background:var(--accent)}

.mobile-menu{position:fixed;inset:0 0 0 auto;width:min(320px,85vw);z-index:999;background:var(--bg-2);backdrop-filter:blur(20px);border-left:1px solid var(--line);padding:90px 24px 40px;transform:translateX(105%);transition:transform .4s var(--ease);display:flex;flex-direction:column;gap:8px;overflow-y:auto}
.mobile-menu.open{transform:translateX(0)}
.mobile-menu a{padding:14px 16px;border-radius:6px;font-size:1rem;font-weight:600;color:var(--muted);transition:.2s}
.mobile-menu a:hover{color:var(--accent);background:rgba(var(--accent-rgb),.1)}
.mobile-menu-footer{margin-top:20px;padding-top:20px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);opacity:0;visibility:hidden;transition:.3s;z-index:998}
.overlay.show{opacity:1;visibility:visible}

/* 6. PRELOADER */
#preloader{position:fixed;inset:0;background:#0B1120;z-index:9999;display:grid;place-items:center;transition:opacity .6s ease,visibility .6s ease}
#preloader.hide{opacity:0;visibility:hidden}
.preloader-inner{position:relative;display:flex;flex-direction:column;align-items:center;gap:30px}
.cyber-rings{position:relative;width:140px;height:140px;display:grid;place-items:center}
.ring{position:absolute;border-radius:50%;border:2px solid transparent}
.ring-1{inset:0;border-top-color:var(--accent);border-bottom-color:var(--accent);animation:spin 2s linear infinite}
.ring-2{inset:15px;border-left-color:var(--accent-2);border-right-color:var(--accent-2);animation:spin-reverse 1.5s linear infinite}
.preloader-logo-core{width:60px;height:60px;display:grid;place-items:center;animation:pulse-glow 1.5s ease-in-out infinite}
@keyframes spin{100%{transform:rotate(360deg)}}
@keyframes spin-reverse{100%{transform:rotate(-360deg)}}
@keyframes pulse-glow{0%,100%{filter:drop-shadow(0 0 5px var(--accent))}50%{filter:drop-shadow(0 0 20px var(--accent))}}

.cyber-text{text-align:center;font-family:var(--font-mono)}
.cyber-brand{font-family:var(--font-head);font-size:1.8rem;font-weight:800;letter-spacing:.1em;margin-bottom:8px;color:var(--txt);} /* FIX: Explicit color */
.cyber-brand span{color:var(--accent);}
.cyber-status{font-size:.8rem;color:var(--muted);letter-spacing:.1em;margin-bottom:12px;height:15px;overflow:hidden}
.cyber-counter{font-size:1.2rem;font-weight:700;color:var(--accent)}

/* 7. TICKER */
.ticker-wrap{position:relative;z-index:3;margin-top:73px;border-block:1px solid var(--line);background:var(--soft-bg);backdrop-filter:blur(10px);overflow:hidden}
.ticker-wrap .tradingview-widget-container__widget{height:48px}

/* 8. HERO */
.hero{position:relative;padding:120px 0 100px;overflow:hidden}
.hero-single{display:flex;flex-direction:column;align-items:center;text-align:center;max-width:850px;margin-inline:auto}
.hero-single p.lead{max-width:640px;margin-inline:auto;margin-bottom:40px;font-size:1.1rem;color:var(--muted)}
.hero-actions{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:50px}
.hero-stats{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;width:100%;max-width:640px}
.stat{flex:1 1 130px;padding:20px;border-radius:var(--radius-sm);background:var(--soft-bg);border:1px solid var(--line);transition:.3s;position:relative;overflow:hidden}
.stat::before{content:"";position:absolute;top:0;left:0;width:100%;height:2px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:0;transition:.3s}
.stat:hover{border-color:var(--line-2);transform:translateY(-4px);background:var(--soft-bg-2)}
.stat:hover::before{opacity:1}
.stat b{display:block;font-family:var(--font-head);font-size:1.8rem;font-weight:700;color:var(--accent);margin-bottom:4px}
.stat small{color:var(--muted);font-size:.75rem;letter-spacing:.05em;text-transform:uppercase;font-weight:600;font-family:var(--font-mono)}

/* 9. TRUST */
.trust{padding:30px 0;border-block:1px solid var(--line);background:var(--soft-bg)}
.trust-inner{display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap}
.trust p{font-family:var(--font-mono);font-size:.75rem;letter-spacing:.15em;color:var(--muted);font-weight:700}
.trust-logos{display:flex;gap:40px;flex-wrap:wrap;align-items:center;opacity:.6}
.trust-logos span{font-family:var(--font-head);font-weight:700;font-size:1.05rem;transition:.3s}
.trust-logos span:hover{opacity:1;color:var(--accent)}

/* 10. CARDS */
.grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px}
.card{position:relative;padding:32px 28px;border-radius:var(--radius);background:var(--card);border:1px solid var(--line);overflow:hidden;transition:all .4s var(--ease);display:flex;flex-direction:column;cursor:pointer;backdrop-filter:blur(10px)}
.card:hover{transform:translateY(-6px);border-color:var(--accent);box-shadow:0 10px 40px -10px rgba(var(--accent-rgb),.2)}
.card-icon{width:50px;height:50px;border-radius:10px;display:grid;place-items:center;margin-bottom:24px;background:var(--soft-bg-2);border:1px solid var(--line-2);color:var(--accent)}
.card h3{margin-bottom:12px}
.card p{color:var(--muted);font-size:.95rem;flex:1;margin-bottom:24px}

.card-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 20px;border-radius:6px;font-size:.9rem;font-weight:700;cursor:pointer;transition:.3s;border:1px solid var(--line-2);color:var(--txt);background:var(--soft-bg);width:100%;white-space:nowrap}
.card-cta svg{width:16px;height:16px;flex-shrink:0}
.card-cta:hover{border-color:var(--accent);color:var(--accent);background:rgba(var(--accent-rgb),.05)}
.card-cta.pay{background:var(--soft-bg-2);border-color:var(--accent);color:var(--accent)}
.card-cta.pay:hover{background:var(--accent);color:#fff}
.card-cta.submit{background:rgba(var(--accent-2-rgb),.1);border-color:var(--accent-2);color:var(--accent-2)}
.card-cta.submit:hover{background:var(--accent-2);color:#fff}

/* 11. ABOUT */
.about-single{max-width:820px;margin-inline:auto;text-align:center}
.about-single p{max-width:680px;margin:18px auto 0;color:var(--muted);font-size:1.05rem}
.about-list{display:grid;gap:16px;margin:32px auto 0;text-align:left;max-width:640px}
.about-list li{display:flex;gap:14px;align-items:flex-start;font-size:.95rem;color:var(--muted)}
.about-list .check{width:24px;height:24px;border-radius:4px;flex-shrink:0;display:grid;place-items:center;background:rgba(var(--accent-rgb),.1);border:1px solid rgba(var(--accent-rgb),.3);color:var(--accent);font-size:.7rem}
.about-list strong{color:var(--txt)}
.mini-stats{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:32px auto 0;max-width:520px}
.mini-stat{padding:20px;border-radius:var(--radius-sm);background:var(--soft-bg);border:1px solid var(--line)}
.mini-stat b{display:block;font-family:var(--font-head);font-size:1.8rem;color:var(--accent)}
.mini-stat small{color:var(--muted);font-size:.75rem;text-transform:uppercase;font-family:var(--font-mono)}

/* 12. PRICING SECTION */
.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; margin-bottom: 40px; }
.price-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 32px 24px; display: flex; flex-direction: column; transition: .3s; position: relative; cursor: pointer; }
.price-card:hover { border-color: var(--accent); transform: translateY(-4px); box-shadow: 0 10px 40px -10px rgba(var(--accent-rgb),.15); }
.price-header { text-align: center; margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--line); }
.price-header h3 { font-size: 1.2rem; color: var(--txt); margin-bottom: 6px; }
.price-header p { font-size: .85rem; color: var(--muted); }
.price-body { flex: 1; display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; }
.price-row { display: flex; justify-content: space-between; align-items: center; font-size: .95rem; color: var(--muted); }
.price-row b { color: var(--txt); font-family: var(--font-mono); font-size: 1.05rem; }

.addons-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 32px; }
.addon-card { display: flex; align-items: center; justify-content: space-between; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 20px 24px; transition: .3s; }
.addon-card:hover { border-color: var(--accent); }
.addon-info h4 { font-size: 1.1rem; color: var(--txt); margin-bottom: 4px; }
.addon-info p { font-size: .85rem; color: var(--muted); }
.addon-price { text-align: right; display: flex; align-items: center; gap: 16px; }
.addon-price b { font-family: var(--font-mono); font-size: 1.2rem; color: var(--accent); }
.addon-price .btn { padding: 8px 16px; font-size: .85rem; }

/* Plan Options in Overlay */
.plan-options { display: flex; flex-direction: column; gap: 12px; margin-top: 24px; }
.plan-option-label { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; background: var(--soft-bg); border: 1px solid var(--line); border-radius: var(--radius-sm); cursor: pointer; transition: .2s; }
.plan-option-label:hover { border-color: var(--accent); background: rgba(var(--accent-rgb), .05); }
.plan-option-label input[type="radio"] { display: none; }
.plan-option-label .radio-custom { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--muted); display: grid; place-items: center; flex-shrink: 0; margin-right: 16px; transition: .2s; }
.plan-option-label input[type="radio"]:checked + .radio-custom { border-color: var(--accent); }
.plan-option-label input[type="radio"]:checked + .radio-custom::after { content: ""; width: 10px; height: 10px; background: var(--accent); border-radius: 50%; }
.plan-option-label .opt-info { flex: 1; display: flex; flex-direction: column; }
.plan-option-label .opt-title { font-weight: 600; color: var(--txt); font-size: 1rem; }
.plan-option-label .opt-price { font-family: var(--font-mono); color: var(--accent); font-size: .9rem; margin-top: 4px; }
.plan-option-label input[type="radio"]:checked ~ .opt-info .opt-title { color: var(--accent); }
.plan-option-label.checked { border-color: var(--accent); background: rgba(var(--accent-rgb), .08); }

/* 13. MARKET TABLE */
.table-wrap{border-radius:var(--radius-sm);border:1px solid var(--line);background:var(--card);overflow-x:auto}
.market-table{width:100%;border-collapse:collapse;min-width:760px}
.market-table thead th{text-align:left;padding:16px 24px;font-family:var(--font-mono);font-size:.7rem;letter-spacing:.1em;color:var(--muted);font-weight:700;background:var(--soft-bg);border-bottom:1px solid var(--line)}
.market-table thead th:not(:first-child){text-align:right}
.market-table tbody tr{border-bottom:1px solid var(--line);transition:.2s;cursor:pointer}
.market-table tbody tr:hover{background:rgba(var(--accent-rgb),.03)}
.market-table tbody td{padding:18px 24px;font-size:.95rem;vertical-align:middle}
.market-table tbody td:not(:first-child){text-align:right}
.sym-cell{display:flex;align-items:center;gap:16px}
.sym-ico{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;font-size:.7rem;font-weight:800;background:var(--soft-bg-2);border:1px solid var(--line-2);color:var(--accent);font-family:var(--font-mono)}
.sym-name{font-weight:700;font-size:.95rem;display:flex;align-items:center;gap:8px}
.sym-desc{font-size:.75rem;color:var(--muted);margin-top:2px}
.price-cell{font-family:var(--font-mono);font-weight:600;font-variant-numeric:tabular-nums}
.price-cell.flash-up{animation:mktUp .8s}
.price-cell.flash-down{animation:mktDown .8s}
@keyframes mktUp{0%{color:var(--green)}100%{color:var(--txt)}}
@keyframes mktDown{0%{color:var(--red)}100%{color:var(--txt)}}
.change-cell{font-family:var(--font-mono);font-weight:700}
.change-cell.up{color:var(--green)}
.change-cell.down{color:var(--red)}
.change-cell.flat{color:var(--muted)}
.spread-cell{color:var(--muted);font-family:var(--font-mono);font-size:.85rem}
.spark-canvas{display:inline-block;width:100px;height:30px;vertical-align:middle}
.market-live{display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:4px;background:rgba(var(--accent-rgb),.1);border:1px solid rgba(var(--accent-rgb),.3);color:var(--accent);font-weight:700;font-family:var(--font-mono);font-size:.7rem}
.market-live i{width:6px;height:6px;background:var(--accent);border-radius:50%;box-shadow:0 0 8px var(--accent);animation:pulse 1.5s infinite}
.market-meta{display:flex;justify-content:space-between;margin-bottom:16px;font-family:var(--font-mono);font-size:.75rem;color:var(--muted)}

/* 14. TOOLS */
.tools-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.tool-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:28px}
.tool-head{display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid var(--line)}
.tool-icon{width:44px;height:44px;border-radius:8px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.1);color:var(--accent)}
.tool-head h3{font-size:1.1rem;margin-bottom:2px}
.tool-head p{font-size:.8rem;color:var(--muted)}
.tool-body{display:grid;gap:16px}
.tool-field label{display:block;font-family:var(--font-mono);font-size:.75rem;font-weight:700;color:var(--muted);margin-bottom:8px;text-transform:uppercase}
.tool-field input,.tool-field select{width:100%;padding:12px 16px;border-radius:6px;background:var(--input-bg);border:1px solid var(--line);color:var(--txt);font-family:var(--font-mono);font-size:.9rem;transition:.2s}
.tool-field input:focus,.tool-field select:focus{border-color:var(--accent);outline:none}
.risk-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
.risk-presets button{padding:8px;border-radius:4px;background:var(--soft-bg);border:1px solid var(--line);color:var(--muted);font-family:var(--font-mono);font-size:.8rem;cursor:pointer;transition:.2s}
.risk-presets button:hover,.risk-presets button.active{border-color:var(--accent);color:var(--accent);background:rgba(var(--accent-rgb),.1)}
.tool-submit{width:100%;padding:14px;border-radius:6px;background:var(--accent);color:#fff;font-weight:700;cursor:pointer;transition:.2s;margin-top:8px}
.tool-submit:hover{box-shadow:0 0 20px rgba(var(--accent-rgb),.4)}
.tool-result{margin-top:16px;padding:0 20px;border-radius:6px;background:rgba(var(--accent-rgb),.05);border:1px solid rgba(var(--accent-rgb),.2);opacity:0;max-height:0;overflow:hidden;transition:.4s}
.tool-result.show{opacity:1;max-height:400px;padding:20px}
.result-main{text-align:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid rgba(var(--accent-rgb),.2)}
.result-main span{font-family:var(--font-mono);font-size:.75rem;color:var(--muted)}
.result-main b{display:block;font-family:var(--font-head);font-size:2.5rem;color:var(--accent);line-height:1;margin:8px 0}
.result-row{display:flex;justify-content:space-between;font-size:.9rem;padding:8px 0;color:var(--muted)}
.result-row b{color:var(--txt);font-family:var(--font-mono)}

.strength-row{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:center;margin-bottom:12px}
.strength-flag{width:40px;height:40px;border-radius:6px;display:grid;place-items:center;background:var(--soft-bg-2);border:1px solid var(--line);font-family:var(--font-mono);font-weight:800;font-size:.8rem}
.strength-top{display:flex;justify-content:space-between;margin-bottom:6px;font-family:var(--font-mono);font-size:.85rem}
.strength-bar-track{height:6px;border-radius:100px;background:var(--soft-bg-2);overflow:hidden}
.strength-bar-fill{height:100%;border-radius:100px;transition:width .6s var(--ease)}
.strength-bar-fill.up{background:var(--green)}
.strength-bar-fill.down{background:var(--red)}
.strength-note{font-size:.8rem;color:var(--muted);margin-top:16px;font-style:italic}

/* 15. TESTIMONIALS */
.slider{position:relative;overflow:hidden;border-radius:var(--radius);border:1px solid var(--line);background:var(--card)}
.slides{display:flex;transition:transform .6s var(--ease)}
.slide{min-width:100%;padding:48px}
.quote-mark{font-family:var(--font-head);font-size:4rem;line-height:1;color:var(--accent);opacity:.2;margin-bottom:16px}
.slide p{font-size:1.1rem;margin-bottom:28px}
.who{display:flex;align-items:center;gap:16px}
.avatar{width:44px;height:44px;border-radius:8px;display:grid;place-items:center;font-weight:800;background:var(--soft-bg-2);border:1px solid var(--line);color:var(--accent);font-family:var(--font-mono)}
.who b{display:block;font-size:.95rem}
.who small{color:var(--muted);font-size:.8rem}
.stars{color:var(--accent);margin-bottom:16px;letter-spacing:2px}
.slider-nav{display:flex;gap:8px;justify-content:center;margin-top:24px}
.dot{width:8px;height:8px;border-radius:50%;background:var(--line-2);cursor:pointer;transition:.3s;border:none}
.dot.active{background:var(--accent);width:24px;border-radius:10px}

/* 16. FAQ */
.faq{max-width:800px;margin-inline:auto;display:grid;gap:12px}
.faq-item{border:1px solid var(--line);border-radius:6px;background:var(--soft-bg);overflow:hidden;transition:.3s}
.faq-item.open{border-color:var(--accent)}
.faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 24px;cursor:pointer;text-align:left;font-weight:600;font-size:1rem;color:var(--txt)}
.faq-q i{width:24px;height:24px;flex-shrink:0;border-radius:4px;display:grid;place-items:center;border:1px solid var(--line-2);font-style:normal;color:var(--accent);transition:.3s}
.faq-item.open .faq-q i{transform:rotate(45deg);background:var(--accent);color:#fff;border-color:var(--accent)}
.faq-a{max-height:0;overflow:hidden;transition:max-height .4s var(--ease)}
.faq-a p{padding:0 24px 24px;color:var(--muted);font-size:.95rem}

/* 17. CTA */
.cta-band{position:relative;border-radius:var(--radius);padding:60px 40px;overflow:hidden;background:linear-gradient(135deg,rgba(var(--accent-rgb),.1),rgba(var(--accent-2-rgb),.05));border:1px solid rgba(var(--accent-rgb),.2);text-align:center}
.cta-band h2{margin-bottom:16px}
.cta-band p{color:var(--muted);max-width:600px;margin:0 auto 32px}
.cta-band .hero-actions{justify-content:center;margin-bottom:0}

/* 18. FOOTER */
footer{border-top:1px solid var(--line);padding:60px 0 0;margin-top:100px;background:var(--bg-2)}
.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;padding-bottom:40px}
.foot-brand p{color:var(--muted);font-size:.9rem;margin:20px 0 24px;max-width:300px}
.socials{display:flex;gap:10px}
.socials a{width:36px;height:36px;border-radius:6px;display:grid;place-items:center;border:1px solid var(--line);background:var(--soft-bg);transition:.2s;color:var(--muted)}
.socials a:hover{border-color:var(--accent);color:var(--accent);background:rgba(var(--accent-rgb),.1)}
.socials svg{width:16px;height:16px;fill:currentColor}
.foot-col h4{font-family:var(--font-mono);font-size:.75rem;letter-spacing:.1em;color:var(--txt);margin-bottom:16px}
.foot-col ul{display:grid;gap:10px}
.foot-col a{color:var(--muted);font-size:.9rem;transition:.2s}
.foot-col a:hover{color:var(--accent)}
.risk{border-top:1px solid var(--line);padding:24px 0;font-size:.75rem;color:var(--muted);line-height:1.7}
.foot-bottom{border-top:1px solid var(--line);padding:20px 0;display:flex;justify-content:space-between;font-size:.8rem;color:var(--muted)}

/* 19. FLOATING ACTIONS */
.to-top{position:fixed;right:24px;bottom:96px;width:44px;height:44px;border-radius:6px;z-index:900;display:grid;place-items:center;cursor:pointer;background:var(--card);border:1px solid var(--line-2);color:var(--accent);opacity:0;visibility:hidden;transition:.3s}
.to-top.show{opacity:1;visibility:visible}
.to-top:hover{background:var(--accent);color:#fff;border-color:var(--accent)}
.wa{position:fixed;right:24px;bottom:24px;width:54px;height:54px;border-radius:50%;z-index:900;display:grid;place-items:center;background:#25d366;color:#fff;box-shadow:0 10px 20px -5px rgba(37,211,102,.5);transition:.3s}
.wa:hover{transform:scale(1.1)}
.wa svg{width:26px;height:26px;fill:#fff}

/* 20. PAGE OVERLAYS & FORMS */
.page-overlay{position:fixed;inset:0;z-index:1500;background:var(--bg);overflow-y:auto;opacity:0;visibility:hidden;transform:translateY(15px);transition:.3s;overscroll-behavior:contain}
.page-overlay.open{opacity:1;visibility:visible;transform:translateY(0)}
.page-inner{position:relative;z-index:2;max-width:820px;margin-inline:auto;padding:40px 24px 100px}
.page-back{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:6px;border:1px solid var(--line-2);background:var(--soft-bg);color:var(--muted);font-family:var(--font-mono);font-size:.8rem;cursor:pointer;transition:.2s;margin-bottom:32px}
.page-back:hover{color:var(--accent);border-color:var(--accent)}
.page-title{font-size:2.2rem;font-weight:700;color:var(--txt);margin-bottom:8px}
.page-subtitle{color:var(--muted);font-size:1rem;margin-bottom:32px}
.page-content{color:var(--muted);font-size:.95rem;line-height:1.8}
.page-content h2{color:var(--txt);font-size:1.1rem;margin:24px 0 10px;font-family:var(--font-head)}
.page-content ul{display:grid;gap:8px;margin:12px 0 20px}
.page-content ul li{display:flex;gap:10px}
.page-content ul li::before{content:"▸";color:var(--accent)}
.page-last-updated{margin-top:32px;padding-top:20px;border-top:1px solid var(--line);font-family:var(--font-mono);font-size:.75rem;color:var(--muted)}

.form-card{background:var(--form-card-bg);border:1px solid var(--line-2);border-radius:var(--radius);padding:40px;box-shadow:var(--shadow)}
.form-card h1{font-family:var(--font-head);font-size:1.8rem;color:var(--txt);margin-bottom:8px}
.form-card .form-sub{color:var(--muted);font-size:.95rem;margin-bottom:32px}
.form-card .form-sub a{color:var(--accent);text-decoration:underline}
.form-field{margin-bottom:20px}
.form-field label{display:block;font-family:var(--font-mono);font-size:.75rem;color:var(--muted);margin-bottom:8px;text-transform:uppercase}
.form-field label .optional{text-transform:none;font-style:italic;opacity:.7}
.form-field input,.form-field select,.form-field textarea{width:100%;padding:14px 16px;border-radius:6px;background:var(--input-bg);border:1px solid var(--line);font-size:.95rem;color:var(--txt);transition:.2s;font-family:var(--font-mono)}
.form-field textarea{resize:vertical;min-height:100px}
.form-field input:focus,.form-field select:focus,.form-field textarea:focus{border-color:var(--accent);outline:none}
.form-field select{appearance:none;background-image:url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e");background-repeat:no-repeat;background-position:right 16px center;background-size:16px;padding-right:44px;cursor:pointer}
.form-row-2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.form-submit{width:100%;margin-top:16px;padding:16px;border-radius:6px;background:var(--accent);color:#fff;font-weight:700;font-size:1rem;cursor:pointer;transition:.2s}
.form-submit:hover{box-shadow:0 0 20px rgba(var(--accent-rgb),.4)}
.form-success{display:none;margin-top:20px;padding:16px;border-radius:6px;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.3);color:var(--green);font-weight:600;text-align:center}
.form-success.show{display:block}
.form-divider{display:flex;align-items:center;gap:12px;margin:24px 0;font-family:var(--font-mono);font-size:.7rem;color:var(--muted);text-transform:uppercase}
.form-divider::before,.form-divider::after{content:"";flex:1;height:1px;background:var(--line)}
.form-checkbox{display:flex;align-items:flex-start;gap:12px;margin:16px 0;font-size:.85rem;color:var(--muted)}
.form-checkbox input{width:16px;height:16px;accent-color:var(--accent);margin-top:2px}
.form-checkbox a{color:var(--accent);text-decoration:underline}

/* Password Toggles */
.password-wrapper{position:relative;display:flex;align-items:center}
.password-wrapper input{width:100%;padding-right:48px !important}
.password-toggle{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:4px;display:grid;place-items:center;cursor:pointer;color:var(--muted)}
.password-toggle:hover{color:var(--accent);background:rgba(var(--accent-rgb),.1)}
.password-toggle svg{width:16px;height:16px}
.password-toggle .eye-closed{display:none}
.password-toggle.showing .eye-open{display:none}
.password-toggle.showing .eye-closed{display:block}

/* Animations */
[data-reveal]{opacity:0;transform:translateY(20px);transition:opacity .6s ease,transform .6s ease}
[data-reveal].in{opacity:1;transform:none}
[data-reveal="left"]{transform:translateX(-20px)}
[data-reveal="right"]{transform:translateX(20px)}
[data-reveal="scale"]{transform:scale(.95)}

/* ============================================================
   ADMIN PANEL
============================================================ */
.admin-overlay{position:fixed;inset:0;z-index:2000;background:rgba(11,17,32,.95);backdrop-filter:blur(10px);opacity:0;visibility:hidden;transition:.3s;overflow-y:auto}
.admin-overlay.open{opacity:1;visibility:visible}
.admin-inner{position:relative;max-width:1000px;margin-inline:auto;padding:32px 24px}
.admin-close{position:absolute;top:20px;right:20px;width:32px;height:32px;border-radius:4px;background:var(--soft-bg);border:1px solid var(--line);color:var(--txt);cursor:pointer;display:grid;place-items:center;transition:.2s}
.admin-close:hover{background:var(--red);color:#fff;border-color:var(--red)}
.admin-login{max-width:380px;margin:15vh auto 0;padding:40px 32px;border-radius:var(--radius);background:var(--card);border:1px solid var(--line-2);text-align:center}
.admin-login-icon{width:56px;height:56px;margin:0 auto 20px;border-radius:8px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.1);color:var(--accent)}
.admin-login h1{font-size:1.4rem;margin-bottom:8px}
.admin-login p{color:var(--muted);font-size:.9rem;margin-bottom:24px}
.admin-login form{display:grid;gap:16px}
.admin-login input{padding:14px;border-radius:6px;background:var(--input-bg);border:1px solid var(--line);color:var(--txt);text-align:center;font-family:var(--font-mono)}
.admin-login input:focus{border-color:var(--accent);outline:none}
.admin-login-error{display:none;padding:10px;border-radius:4px;background:rgba(239,68,68,.1);color:var(--red);font-size:.8rem}
.admin-login-error.show{display:block}
.admin-btn{padding:10px 16px;border-radius:4px;font-weight:600;font-size:.85rem;cursor:pointer;border:1px solid var(--line-2);background:var(--soft-bg);color:var(--txt);transition:.2s}
.admin-btn:hover{border-color:var(--accent);color:var(--accent)}
.admin-btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}
.admin-btn-primary:hover{background:var(--accent);color:#fff;box-shadow:0 0 15px rgba(var(--accent-rgb),.4)}
.admin-btn-ghost{background:transparent}
.admin-btn-danger{border-color:rgba(239,68,68,.3);color:var(--red);background:rgba(239,68,68,.05)}
.admin-btn-danger:hover{background:var(--red);color:#fff;border-color:var(--red)}

.admin-header{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-radius:var(--radius-sm);background:var(--card);border:1px solid var(--line);margin-bottom:20px}
.admin-brand{display:flex;align-items:center;gap:12px}
.admin-brand-mark{width:36px;height:36px;border-radius:4px;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:900}
.admin-brand strong{display:block;font-size:1rem}
.admin-brand small{display:block;font-size:.75rem;color:var(--muted);font-family:var(--font-mono)}
.admin-header-actions{display:flex;gap:10px}

.admin-tabs{display:flex;gap:8px;margin-bottom:20px}
.admin-tab{padding:10px 16px;border-radius:4px;background:transparent;color:var(--muted);border:1px solid transparent;font-weight:600;cursor:pointer;transition:.2s}
.admin-tab.active{background:var(--soft-bg-2);color:var(--accent);border-color:var(--line-2)}
.admin-badge{padding:2px 6px;border-radius:4px;background:var(--line-2);font-size:.7rem;margin-left:6px}

.admin-sub-toolbar{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-radius:6px;background:var(--card);border:1px solid var(--line);margin-bottom:16px;font-size:.85rem;color:var(--muted)}
.admin-sub-toolbar strong{color:var(--accent)}
.admin-subs-list{display:grid;gap:12px}
.admin-sub-card{padding:16px;border-radius:6px;background:var(--card);border:1px solid var(--line)}
.admin-sub-head{display:flex;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--line);font-family:var(--font-mono);font-size:.8rem}
.admin-sub-type{color:var(--accent)}
.admin-field{display:grid;grid-template-columns:120px 1fr;gap:12px;font-size:.85rem;margin-bottom:6px}
.admin-field-key{color:var(--muted)}
.admin-field-val{color:var(--txt)}
.admin-empty{text-align:center;padding:60px 20px;border-radius:6px;background:var(--soft-bg);border:1px dashed var(--line-2)}
.admin-empty-icon{font-size:2.5rem;margin-bottom:12px;opacity:.5}

.admin-info-banner{padding:12px 16px;border-radius:6px;background:rgba(var(--accent-rgb),.05);border:1px solid rgba(var(--accent-rgb),.2);color:var(--muted);font-size:.85rem;margin-bottom:20px}
.admin-info-banner em{color:var(--accent);font-style:normal;font-weight:700}
.admin-edit-row{padding:16px;border-radius:6px;background:var(--card);border:1px solid var(--line);margin-bottom:12px}
.admin-edit-head{margin-bottom:8px;font-family:var(--font-mono);font-size:.8rem;color:var(--accent)}
.admin-edit-row input,.admin-edit-row textarea{width:100%;padding:10px 12px;border-radius:4px;background:var(--input-bg);border:1px solid var(--line);color:var(--txt);font-size:.85rem}
.admin-edit-row input:focus,.admin-edit-row textarea:focus{border-color:var(--accent);outline:none}
.admin-edit-row textarea{min-height:60px}
.admin-danger-zone{margin-top:24px;padding:20px;border-radius:6px;background:rgba(239,68,68,.05);border:1px solid rgba(239,68,68,.2)}
.admin-danger-zone h3{color:var(--red);font-size:1rem;margin-bottom:8px}

/* Responsive */
@media (max-width:1024px){
  .foot-grid{grid-template-columns:1fr 1fr}
  .nav-links{display:none}
  .burger{display:block}
  .addons-wrap{grid-template-columns:1fr}
}
@media (max-width:900px){
  .tools-grid{grid-template-columns:1fr}
  .hero-single p.lead{font-size:1rem}
  .pricing-grid{grid-template-columns:1fr}
}
@media (max-width:640px){
  .section{padding:60px 0}
  .container{padding-inline:16px}
  .hero{padding:80px 0 60px}
  .hero-actions{flex-direction:column}
  .hero-actions .btn{width:100%}
  .stat{flex:1 1 100%}
  .foot-grid{grid-template-columns:1fr}
  .market-table{min-width:600px}
  .card{padding:24px}
  .form-card{padding:24px}
  .form-row-2{grid-template-columns:1fr}
  .admin-field{grid-template-columns:1fr}
}
