/* عَرض سعر · BOQ to quote — hash router, four views, one pricing engine. */
(function () {
  const D = window.BOQ, I = window.BOQI18N;
  const T = I.t, L = I.L, N = I.num, M = I.money, P = I.pct;
  const el = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const S = {
    rates: Object.assign({}, D.defaults),
    q: '', trade: 'all',
    flash: null
  };

  const lineOf = id => D.lines.find(l => l.id === id);
  const tradeOf = id => D.trades.find(t => t.id === id);

  function lineCost(l) {
    const mat = l.qty * l.material * (1 + S.rates.waste / 100);
    const lab = l.qty * l.hours * S.rates.labourRate;
    return { mat, lab, cost: mat + lab };
  }
  function linePrice(l) {
    const c = lineCost(l).cost;
    return c * (1 + S.rates.overhead / 100) * (1 + S.rates.margin / 100);
  }
  function totals() {
    const direct = D.lines.reduce((n, l) => n + lineCost(l).cost, 0);
    const overhead = direct * S.rates.overhead / 100;
    const margin = (direct + overhead) * S.rates.margin / 100;
    const net = direct + overhead + margin;
    const vat = net * S.rates.vat / 100;
    return { direct, overhead, margin, net, vat, total: net + vat };
  }
  function fmtParams(o) {
    const out = {};
    Object.keys(o || {}).forEach(k => { const v = o[k]; out[k] = (typeof v === 'number') ? N(v, 0) : v; });
    return out;
  }

  function flashHTML() {
    if (!S.flash) return '';
    return `<p class="flash" role="status">${esc(T(S.flash.key, fmtParams(S.flash.params)))}</p>`;
  }

  function shell(inner) {
    const r = location.hash.replace(/^#\/?/, '') || 'boq';
    const view = r.split('/')[0];
    const nav = [['boq', 'nav.boq'], ['quote', 'nav.quote'], ['rates', 'nav.rates']]
      .map(([k, key]) => `<a href="#/${k}" class="rail-link${view === k ? ' on' : ''}"><span>${esc(T(key))}</span><i class="dot"></i></a>`).join('');
    return `
      <header class="top">
        <div class="brand">
          <button class="menu-btn" data-menu aria-expanded="false" aria-controls="drawer" aria-label="${esc(T('menu'))}">
            <span class="mark" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <span class="bt"><b>${esc(T('app.name'))}</b><em>${esc(T('app.sub'))}</em></span>
        </div>
        <div class="top-right">
          <span class="pill demo">${esc(T('demo'))}</span>
          <button class="lang" data-lang>${esc(T('lang'))}</button>
        </div>
      </header>
      <div class="scrim" data-menu-close hidden></div>
      <aside class="drawer" id="drawer" aria-hidden="true" aria-label="${esc(T('nav.sections'))}">
        <div class="dr-h">
          <span class="dr-t"><b>${esc(T('app.name'))}</b><em>${esc(T('app.sub'))}</em></span>
          <button class="dr-x" data-menu-close aria-label="${esc(T('menu.close'))}">✕</button>
        </div>
        <nav class="dr-nav" aria-label="${esc(T('nav.sections'))}">${nav}</nav>
        <div class="dr-f"><span class="pill demo">${esc(T('demo'))}</span><button class="lang" data-lang>${esc(T('lang'))}</button></div>
      </aside>
      <div class="body">
        <nav class="rail" aria-label="${esc(T('nav.sections'))}">${nav}</nav>
        <main id="main">${flashHTML()}${inner}</main>
      </div>
      <footer class="foot">
        <p>${esc(T('foot.note'))}</p>
        <p class="foot-meta"><span>${esc(L(D.project.name))}</span><span>${esc(L(D.project.place))}</span><button class="ghost" data-reset>${esc(T('foot.reset'))}</button></p>
      </footer>`;
  }

  function kpis() {
    const t = totals();
    const marginPct = t.net ? (t.margin / t.net) * 100 : 0;
    return `<div class="kpis">
      <div class="kpi"><span class="k">${esc(T('kpi.lines'))}</span><b class="v">${N(D.lines.length, 0)}</b><em>${esc(L(D.project.name))}</em></div>
      <div class="kpi"><span class="k">${esc(T('kpi.cost'))}</span><b class="v">${esc(M(t.direct))}</b><em>${esc(T('line.waste', { p: P(S.rates.waste) }))}</em></div>
      <div class="kpi"><span class="k">${esc(T('kpi.price'))}</span><b class="v">${esc(M(t.total))}</b><em>${esc(T('quote.vat', { p: P(S.rates.vat) }))}</em></div>
      <div class="kpi"><span class="k">${esc(T('kpi.margin'))}</span><b class="v">${esc(M(t.margin))}</b><em>${esc(T('kpi.margin.sub', { v: P(marginPct) }))}</em></div>
    </div>`;
  }

  function boqView() {
    const q = S.q.trim().toLowerCase();
    const shown = D.lines.filter(l => {
      if (S.trade !== 'all' && l.trade !== S.trade) return false;
      if (!q) return true;
      return (L(l.desc) + ' ' + l.id + ' ' + L(tradeOf(l.trade).name) + ' ' + L(l.unit)).toLowerCase().indexOf(q) >= 0;
    });
    const chips = [['all', T('boq.all')]].concat(D.trades.map(t => [t.id, L(t.name)]))
      .map(([id, label]) => `<button class="chip${S.trade === id ? ' on' : ''}" data-trade="${id}">${esc(label)}</button>`).join('');
    const rows = shown.map(l => {
      const c = lineCost(l);
      return `<tr class="row" data-line="${l.id}">
        <td class="c-item"><b>${esc(L(l.desc))}</b><em>${esc(l.id)} · ${esc(L(tradeOf(l.trade).name))}</em></td>
        <td class="num" data-l="${esc(T('boq.col.qty'))}">${N(l.qty, 0)} <em>${esc(L(l.unit))}</em></td>
        <td class="num" data-l="${esc(T('boq.col.cost'))}">${esc(M(c.cost))}</td>
        <td class="num" data-l="${esc(T('boq.col.price'))}">${esc(M(linePrice(l)))}</td>
        <td class="go-cell" aria-hidden="true">→</td>
      </tr>`;
    }).join('');
    return shell(`
      <section class="hero">
        <p class="eyebrow">${esc(T('boq.eyebrow'))}</p>
        <h1>${esc(T('boq.title'))}</h1>
        <p class="lede">${esc(T('boq.sub'))}</p>
        <p class="ref mono">${esc(D.project.ref)} · ${esc(L(D.project.client))} · ${esc(L(D.project.place))}</p>
      </section>
      ${kpis()}
      <div class="tools">
        <input class="search" type="search" data-q value="${esc(S.q)}" placeholder="${esc(T('boq.search'))}" aria-label="${esc(T('boq.search'))}">
        <div class="chips" role="group">${chips}</div>
        <span class="tools-n">${esc(T('boq.count', { n: N(shown.length, 0) }))}</span>
      </div>
      <section class="panel">
        <table class="ledger">
          <thead><tr><th>${esc(T('boq.col.line'))}</th><th class="num">${esc(T('boq.col.qty'))}</th><th class="num">${esc(T('boq.col.cost'))}</th><th class="num">${esc(T('boq.col.price'))}</th><th></th></tr></thead>
          <tbody>${rows || `<tr><td colspan="5"><p class="empty">${esc(T('boq.nomatch'))}</p></td></tr>`}</tbody>
        </table>
      </section>`);
  }

  function lineView(id) {
    const l = lineOf(id);
    if (!l) return boqView();
    const c = lineCost(l);
    const over = c.cost * S.rates.overhead / 100;
    const marg = (c.cost + over) * S.rates.margin / 100;
    return shell(`
      <section class="hero sm">
        <a class="back" href="#/boq">← ${esc(T('line.back'))}</a>
        <h1>${esc(L(l.desc))}</h1>
        <p class="lede">${esc(l.id)} · ${esc(L(tradeOf(l.trade).name))} · ${esc(L(D.project.name))}</p>
      </section>
      <div class="duo">
        <section class="panel">
          <div class="panel-h"><h2>${esc(T('line.qty'))}</h2></div>
          <label class="qty-edit"><span>${esc(T('line.qty'))} (${esc(L(l.unit))})</span>
            <input type="number" min="0" step="1" value="${l.qty}" data-qty="${l.id}" aria-label="${esc(T('line.qty'))}"></label>
          <div class="facts">
            <div><span>${esc(T('line.unit'))}</span><b>${esc(L(l.unit))}</b></div>
            <div><span>${esc(T('line.mat'))}</span><b>${esc(M(l.material))}</b></div>
            <div><span>${esc(T('line.rates'))}</span><b>${N(l.hours, 2)} h</b></div>
          </div>
        </section>
        <section class="panel why">
          <h2>${esc(T('line.build'))}</h2>
          <ol class="steps">
            <li><span>${esc(T('line.mat'))}</span><b>${esc(T('line.mat.rate', { q: N(l.qty, 0), u: L(l.unit), rate: M(l.material) }))} = ${esc(M(l.qty * l.material))}</b></li>
            <li><span>${esc(T('line.waste', { p: P(S.rates.waste) }))}</span><b>+ ${esc(M(c.mat - l.qty * l.material))}</b></li>
            <li><span>${esc(T('line.lab', { h: N(l.qty * l.hours, 1), rate: M(S.rates.labourRate) }))}</span><b>${esc(M(c.lab))}</b></li>
            <li><span>${esc(T('line.cost'))}</span><b>${esc(M(c.cost))}</b></li>
            <li><span>${esc(T('line.over', { p: P(S.rates.overhead) }))}</span><b>+ ${esc(M(over))}</b></li>
            <li><span>${esc(T('line.marg', { p: P(S.rates.margin) }))}</span><b>+ ${esc(M(marg))}</b></li>
            <li class="sum"><span>${esc(T('line.price'))}</span><b>${esc(M(linePrice(l)))}</b></li>
          </ol>
          <p class="unit-price">${esc(T('line.unitprice', { u: L(l.unit) }))}: <b>${esc(M(linePrice(l) / (l.qty || 1)))}</b></p>
        </section>
      </div>`);
  }

  function quoteView() {
    const t = totals();
    const byTrade = D.trades.map(tr => {
      const ls = D.lines.filter(l => l.trade === tr.id);
      if (!ls.length) return '';
      const cost = ls.reduce((n, l) => n + lineCost(l).cost, 0);
      const price = ls.reduce((n, l) => n + linePrice(l), 0);
      return `<div class="qgroup">
        <div class="qg-h"><b>${esc(L(tr.name))}</b><em>${esc(T('quote.lines', { n: N(ls.length, 0) }))}</em></div>
        <ul class="qg-list">${ls.map(l => `<li><span>${esc(L(l.desc))}</span><b>${esc(M(linePrice(l)))}</b></li>`).join('')}</ul>
        <div class="qg-f"><span>${esc(T('kpi.cost'))} ${esc(M(cost))}</span><span>${esc(T('boq.col.price'))} ${esc(M(price))}</span></div>
      </div>`;
    }).join('');
    return shell(`
      <section class="hero sm">
        <p class="eyebrow">${esc(T('quote.eyebrow'))}</p>
        <h1>${esc(T('quote.title'))}</h1>
        <p class="lede">${esc(T('quote.sub'))}</p>
        <p class="ref mono">${esc(D.project.ref)} · ${esc(L(D.project.client))}</p>
      </section>
      <div class="duo">
        <section class="panel">
          <div class="panel-h"><h2>${esc(T('quote.trade'))}</h2></div>
          ${byTrade || `<p class="empty">${esc(T('quote.empty'))}</p>`}
        </section>
        <section class="panel">
          <div class="panel-h"><h2>${esc(T('quote.ladder'))}</h2></div>
          <ol class="steps ladder">
            <li><span>${esc(T('quote.cost'))}</span><b>${esc(M(t.direct))}</b></li>
            <li><span>${esc(T('quote.over', { p: P(S.rates.overhead) }))}</span><b>+ ${esc(M(t.overhead))}</b></li>
            <li><span>${esc(T('quote.marg', { p: P(S.rates.margin) }))}</span><b>+ ${esc(M(t.margin))}</b></li>
            <li><span>${esc(T('quote.net'))}</span><b>${esc(M(t.net))}</b></li>
            <li><span>${esc(T('quote.vat', { p: P(S.rates.vat) }))}</span><b>+ ${esc(M(t.vat))}</b></li>
            <li class="sum"><span>${esc(T('quote.total'))}</span><b>${esc(M(t.total))}</b></li>
          </ol>
          <div class="terms">
            <p><b>${esc(T('quote.validity', { n: N(D.project.validity, 0), d: D.project.date }))}</b></p>
            <p><span>${esc(T('quote.payment'))}:</span> ${esc(L(D.project.payment))}</p>
          </div>
          <button class="btn wide" data-print>${esc(T('quote.print'))}</button>
        </section>
      </div>`);
  }

  function ratesView() {
    const f = (k, label) => `<label class="rate"><span>${esc(label)}</span>
      <input type="number" min="0" step="1" value="${S.rates[k]}" data-rate="${k}" aria-label="${esc(label)}"></label>`;
    return shell(`
      <section class="hero sm">
        <p class="eyebrow">${esc(T('rates.eyebrow'))}</p>
        <h1>${esc(T('rates.title'))}</h1>
        <p class="lede">${esc(T('rates.sub'))}</p>
      </section>
      <section class="panel">
        <div class="rates">
          ${f('labourRate', T('rates.labour'))}
          ${f('waste', T('rates.waste'))}
          ${f('overhead', T('rates.over'))}
          ${f('margin', T('rates.margin'))}
          ${f('vat', T('rates.vat'))}
        </div>
        <button class="ghost" data-resetrates>${esc(T('rates.reset'))}</button>
      </section>`);
  }

  function setMenu(open) {
    const d = el('#drawer'), sc = el('.scrim'), b = el('[data-menu]');
    if (!d) return;
    d.classList.toggle('open', open);
    d.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (sc) { sc.hidden = !open; sc.classList.toggle('open', open); }
    document.body.classList.toggle('menu-open', open);
  }

  function render() {
    const r = location.hash.replace(/^#\/?/, '') || 'boq';
    const [view, arg] = r.split('/');
    let html;
    if (view === 'line') html = lineView(arg);
    else if (view === 'quote') html = quoteView();
    else if (view === 'rates') html = ratesView();
    else html = boqView();
    el('#app').innerHTML = html;
    document.documentElement.dir = I.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = I.lang;
    document.body.classList.remove('menu-open');
    const f = el('.flash'); if (f) setTimeout(() => { S.flash = null; const n = el('.flash'); if (n) n.remove(); }, 6000);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-menu]')) { setMenu(!el('#drawer').classList.contains('open')); return; }
    if (e.target.closest('[data-menu-close]')) { setMenu(false); return; }
    const t = e.target.closest('[data-lang],[data-reset],[data-resetrates],[data-print],[data-trade],[data-line]');
    if (!t) return;
    if (t.hasAttribute('data-lang')) { I.set(I.lang === 'ar' ? 'en' : 'ar'); render(); return; }
    if (t.hasAttribute('data-trade')) { S.trade = t.getAttribute('data-trade'); render(); return; }
    if (t.hasAttribute('data-line')) { location.hash = '#/line/' + t.getAttribute('data-line'); return; }
    if (t.hasAttribute('data-print')) { window.print(); return; }
    if (t.hasAttribute('data-resetrates')) { S.rates = Object.assign({}, D.defaults); S.flash = { key: 'rates.saved', params: {} }; render(); return; }
    if (t.hasAttribute('data-reset')) { location.reload(); return; }
  });

  document.addEventListener('input', e => {
    const s = e.target.closest('[data-q]');
    if (!s) return;
    S.q = s.value;
    const q = S.q.trim().toLowerCase();
    let shown = 0;
    D.lines.forEach(l => {
      const tr = el('tr[data-line="' + l.id + '"]');
      if (!tr) return;
      const inTrade = S.trade === 'all' || l.trade === S.trade;
      const hit = !q || (L(l.desc) + ' ' + l.id + ' ' + L(tradeOf(l.trade).name) + ' ' + L(l.unit)).toLowerCase().indexOf(q) >= 0;
      const show = inTrade && hit;
      tr.hidden = !show;
      if (show) shown++;
    });
    const n = el('.tools-n');
    if (n) n.textContent = T('boq.count', { n: N(shown, 0) });
  });

  document.addEventListener('change', e => {
    const q = e.target.closest('[data-qty]');
    if (q) {
      const l = lineOf(q.getAttribute('data-qty'));
      const v = Math.max(0, parseFloat(q.value || '0'));
      if (l && isFinite(v)) { l.qty = v; S.flash = { key: 'flash.qty', params: { item: L(l.desc), q: v } }; render(); }
      return;
    }
    const r = e.target.closest('[data-rate]');
    if (r) {
      const before = totals().total;
      const k = r.getAttribute('data-rate');
      const v = Math.max(0, parseFloat(r.value || '0'));
      if (!isFinite(v)) return;
      S.rates[k] = v;
      const after = totals().total;
      S.flash = { key: 'flash.rates', params: { from: M(before), to: M(after) } };
      render();
    }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('hashchange', render);
  I.set('en');
  render();
})();
