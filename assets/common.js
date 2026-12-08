/* Marvel Snap Forum — общие помощники для страниц-инструментов */
(function (global) {
  'use strict';

  // корень сайта относительно текущей страницы инструмента (все инструменты лежат на 1 уровень ниже)
  const ROOT = '../';

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function toast(msg, kind) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const t = document.createElement('div');
    t.className = 'toast' + (kind ? ' ' + kind : '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  // localStorage может бросать исключения (приватный режим и т.п.)
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }
  };

  let cardsPromise = null;
  function loadCards() {
    if (!cardsPromise) {
      cardsPromise = fetch(ROOT + 'data/cards.json', { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(d => {
          const base = d.base || '';
          const full = u => (/^https?:/i.test(u) ? u : base + u);
          d.cards.forEach(c => {
            c.artUrl = full(c.art);
            c.thumb = c.t ? ROOT + 'assets/cards/' + c.id + '.webp' : c.artUrl;
            c.variants = (c.v || []).map(full);
          });
          return d;
        });
    }
    return cardsPromise;
  }

  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }

  global.MSF = { ROOT, esc, toast, store, loadCards, shuffle };
})(window);
