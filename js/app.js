/* =========================================================
   Sistema de Control: Ingresos/Egresos, Clientes y Routers
   Todo funciona en el navegador. Los datos se guardan en
   localStorage. Para respaldar use Ajustes > Exportar respaldo.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- Íconos (trazo, sin fondo) ---------------- */
  const ICONS = {
    wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    in: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>',
    out: '<circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userx: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5"/><path d="m22 8-5 5"/>',
    usercheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    router: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    sheet: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    transfer: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    pdf: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>'
  };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;
  function paintIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach((el) => {
      if (!el.dataset.painted) { el.insertAdjacentHTML('afterbegin', ic(el.dataset.icon)); el.dataset.painted = '1'; }
    });
  }

  /* ---------------- Datos ---------------- */
  const KEY = 'spynet_valenzuela_v1';
  const DEFAULT = { config: { empresa: 'SPYNET Valenzuela', moneda: 'Gs.' }, clientes: [], movimientos: [] };
  let DB;
  function load() {
    try { DB = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { DB = null; }
    if (!DB) DB = JSON.parse(JSON.stringify(DEFAULT));
    DB.config = Object.assign({}, DEFAULT.config, DB.config || {});
    DB.clientes = DB.clientes || []; DB.movimientos = DB.movimientos || [];
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); }
    catch (e) { toast('No se pudo guardar: almacenamiento lleno', true); }
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* ---------------- Utilidades ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const money = (n) => DB.config.moneda + ' ' + Math.round(Number(n) || 0).toLocaleString('es-PY');
  // Agrupa el método de pago: Efectivo, Transferencia u otro
  function grupoMetodo(m) {
    const s = norm(m && m.metodo);
    if (!s) return 'Sin especificar';
    if (/transf|banc|deposit|giro|tigo|personal|billetera|qr|pix/.test(s)) return 'Transferencia';
    if (/efect|cash|contado|caja/.test(s)) return 'Efectivo';
    if (/tarj|pos|debito|credito/.test(s)) return 'Tarjeta';
    return String(m.metodo).trim();
  }
  function porMetodo(list) {
    const g = { Efectivo: { ing: 0, egr: 0, n: 0 }, Transferencia: { ing: 0, egr: 0, n: 0 } };
    list.forEach((m) => {
      const k = grupoMetodo(m); g[k] = g[k] || { ing: 0, egr: 0, n: 0 };
      if (m.tipo === 'Ingreso') g[k].ing += m.monto; else g[k].egr += m.monto; g[k].n++;
    });
    return Object.keys(g).map((k) => Object.assign({ metodo: k }, g[k]));
  }
  const iconMetodo = (k) => k === 'Efectivo' ? 'cash' : k === 'Transferencia' ? 'transfer' : 'card';
  function metodoCards(list) {
    return porMetodo(list).filter((g) => g.n || g.metodo === 'Efectivo' || g.metodo === 'Transferencia').map((g) => `
      <div class="mcard"><div class="mhead"><span class="${g.metodo === 'Transferencia' ? 'c-orange' : 'c-sky'}">${ic(iconMetodo(g.metodo))}</span><b>${esc(g.metodo)}</b><span class="muted small right">${g.n} mov.</span></div>
        <div class="mrow"><span>Ingresó</span><b class="c-sky">${money(g.ing)}</b></div>
        <div class="mrow"><span>Egresó</span><b class="c-orange">${money(g.egr)}</b></div>
        <div class="mrow tot"><span>Saldo</span><b class="${g.ing - g.egr >= 0 ? 'c-green' : 'c-red'}">${money(g.ing - g.egr)}</b></div></div>`).join('');
  }
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fdate = (iso) => { if (!iso) return '—'; const p = iso.split('-'); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso; };
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const MESES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function toDateISO(v) {
    if (v == null || v === '') return '';
    if (v instanceof Date && !isNaN(v)) {
      return v.getFullYear() + '-' + String(v.getMonth() + 1).padStart(2, '0') + '-' + String(v.getDate()).padStart(2, '0');
    }
    if (typeof v === 'number' && v > 20000 && v < 80000) { // número de serie Excel
      const d = new Date(Math.round((v - 25569) * 86400000));
      return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
    }
    const s = String(v).trim();
    let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
    if (m) { let y = m[3]; if (y.length === 2) y = '20' + y; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    return '';
  }
  function toNumber(v) {
    if (typeof v === 'number') return v;
    if (v == null) return 0;
    let s = String(v).replace(/[^\d.,-]/g, '');
    if (!s) return 0;
    if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    else if (/^-?\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, '');
    else s = s.replace(',', '.');
    const n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function normEstado(v, def) {
    const s = norm(v);
    if (!s) return def || 'Activo';
    if (/cancel|baja|anulad|rescind|inativ|inactiv|desativ|desactiv|encerrad|finaliz|^n$/.test(s)) return 'Cancelado';
    if (/bloq|suspen|cortad|corte|moros|inadimpl|deshabilit/.test(s)) return 'Bloqueado';
    if (/activ|ativ|habilit|al dia|liberad|normal|^s$|^sim$|^si$/.test(s)) return 'Activo';
    return def || 'Activo';
  }
  function normRouter(v, def) {
    const s = norm(v);
    if (!s) return def || 'Pendiente';
    if (/aplica|n a|^na$|sin equipo|propio/.test(s)) return 'No aplica';
    if (/retir|recuper|recolh|devuel|devolv|entreg|^si$|^sim$|^s$|^ok$|^x$|listo/.test(s)) return 'Retirado';
    if (/pend|falta|^no$|^nao$|^n$|por retirar|sin retirar/.test(s)) return 'Pendiente';
    return def || 'Pendiente';
  }

  /* ---------------- Toast / Modal ---------------- */
  function toast(msg, err) {
    const t = document.createElement('div');
    t.className = 'toast' + (err ? ' err' : '');
    t.innerHTML = ic(err ? 'alert' : 'check') + '<span>' + esc(msg) + '</span>';
    $('#toasts').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 2800);
  }
  function openModal(html, onMount) {
    $('#modal').innerHTML = html;
    $('#overlay').classList.add('show'); $('#modalWrap').classList.add('show');
    $$('[data-close]', $('#modal')).forEach((b) => b.addEventListener('click', closeModal));
    if (onMount) onMount($('#modal'));
    const f = $('#modal input, #modal select'); if (f) setTimeout(() => f.focus(), 60);
  }
  function closeModal() { $('#overlay').classList.remove('show'); $('#modalWrap').classList.remove('show'); }
  function confirmBox(title, text, okText, cb) {
    openModal(`
      <div class="modal-head">${ic('alert')}<h3>${esc(title)}</h3><button class="icon-btn" data-close>${ic('x')}</button></div>
      <div class="modal-body"><p class="muted">${text}</p></div>
      <div class="modal-foot"><button class="btn btn-ghost" data-close>Cancelar</button><button class="btn btn-orange" id="okBtn">${esc(okText || 'Confirmar')}</button></div>`,
      (m) => $('#okBtn', m).addEventListener('click', () => { closeModal(); cb(); }));
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  $('#overlay').addEventListener('click', closeModal);
  $('#modalWrap').addEventListener('click', (e) => { if (e.target.id === 'modalWrap') closeModal(); });

  /* ---------------- Badges ---------------- */
  const badgeEstado = (e) => e === 'Cancelado' ? `<span class="badge b-can">${ic('userx')}Cancelado</span>`
    : e === 'Bloqueado' ? `<span class="badge b-blo">${ic('lock')}Bloqueado</span>`
      : `<span class="badge b-act">${ic('usercheck')}Activo</span>`;
  const badgeRouter = (r) => r === 'Retirado' ? `<span class="badge b-ret">${ic('check')}Retirado</span>`
    : r === 'Pendiente' ? `<span class="badge b-pen">${ic('clock')}Pendiente</span>`
      : `<span class="badge b-na">No aplica</span>`;
  const badgeTipo = (t) => t === 'Ingreso' ? `<span class="badge b-in">${ic('in')}Ingreso</span>` : `<span class="badge b-out">${ic('out')}Egreso</span>`;

  /* ---------------- Estado de UI ---------------- */
  let PER_PAGE = 5;
  try { PER_PAGE = Number(localStorage.getItem('spynet_por_pagina')) || 5; } catch (e) {}
  const UI = {
    mov: { q: '', tipo: '', anio: '', mes: '', met: '', page: 1, per: PER_PAGE },
    cli: { q: '', tab: 'todos', page: 1, per: PER_PAGE },
    rou: { q: '', tab: 'Pendiente', page: 1, per: PER_PAGE, sel: new Set() },
    imp: { tipo: 'clientes', estadoDef: 'Cancelado', routerDef: 'Pendiente', modo: 'agregar', wb: null, sheet: '', rows: [], headers: [], headerRow: 0, map: {}, fileName: '' }
  };
  const PER = 25;
  // Un router está "por retirar" solo si el cliente NO está activo
  const esPend = (c) => c.router === 'Pendiente' && c.estado !== 'Activo';
  const esRet = (c) => c.router === 'Retirado';

  function pager(total, page, key) {
    const per = UI[key].per;
    const pages = Math.max(1, Math.ceil(total / per));
    const from = total ? (page - 1) * per + 1 : 0, to = Math.min(total, page * per);
    const nums = [];
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - page) <= 2) nums.push(p);
      else if (nums[nums.length - 1] !== '…') nums.push('…');
    }
    return `<div class="pager"><div class="pager-left"><span>Mostrar</span>
        <select class="input per" data-per="${key}">${[5, 10, 25, 50, 100].map((n) => `<option ${n === per ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <span>· ${from}–${to} de ${total}</span></div>
      <div class="pages">
        <button class="pg" data-page="${key}" data-p="${page - 1}" ${page <= 1 ? 'disabled' : ''}>‹</button>
        ${nums.map((n) => n === '…' ? '<span class="dots">…</span>' : `<button class="pg ${n === page ? 'on' : ''}" data-page="${key}" data-p="${n}">${n}</button>`).join('')}
        <button class="pg" data-page="${key}" data-p="${page + 1}" ${page >= pages ? 'disabled' : ''}>›</button>
      </div></div>`;
  }
  document.addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.per;
    if (k) { const n = Number(e.target.value); ['mov', 'cli', 'rou'].forEach((x) => { UI[x].per = n; }); UI[k].page = 1; try { localStorage.setItem('spynet_por_pagina', n); } catch (err) {} UI[k].refresh(); }
  });
  const emptyRow = (cols, icon, text) => `<tr><td colspan="${cols}"><div class="empty">${ic(icon)}<div>${text}</div></div></td></tr>`;

  /* =========================================================
     VISTAS
     ========================================================= */
  const VIEWS = {
    panel: { title: 'Panel general', sub: 'Resumen de finanzas, clientes y equipos', render: renderPanel },
    movimientos: { title: 'Ingresos y egresos', sub: 'Registro de entradas y salidas de dinero', render: renderMov },
    clientes: { title: 'Clientes', sub: 'Activos, cancelados y bloqueados', render: renderCli },
    routers: { title: 'Retiro de routers', sub: 'Control de equipos retirados y pendientes', render: renderRou },
    importar: { title: 'Importar desde Excel', sub: 'Cargue los datos exportados de su otro sistema', render: renderImp },
    ajustes: { title: 'Ajustes', sub: 'Configuración y respaldo de datos', render: renderAjustes }
  };
  let current = 'panel';
  function go() {
    const v = (location.hash || '#panel').slice(1);
    current = VIEWS[v] ? v : 'panel';
    $$('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.view === current));
    $('#pageTitle').textContent = VIEWS[current].title;
    $('#pageSub').textContent = VIEWS[current].sub;
    $('#topActions').innerHTML = '';
    $('#sidebar').classList.remove('open');
    render();
    window.scrollTo(0, 0);
  }
  function render() { VIEWS[current].render($('#view')); $('#brandName').textContent = DB.config.empresa; }
  window.addEventListener('hashchange', go);
  $('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

  /* ---------------- Panel ---------------- */
  function renderPanel(el) {
    const now = new Date(); const ym = today().slice(0, 7);
    const mesMov = DB.movimientos.filter((m) => (m.fecha || '').startsWith(ym));
    const ing = mesMov.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0);
    const egr = mesMov.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
    const totIng = DB.movimientos.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0);
    const totEgr = DB.movimientos.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
    const can = DB.clientes.filter((c) => c.estado === 'Cancelado').length;
    const blo = DB.clientes.filter((c) => c.estado === 'Bloqueado').length;
    const act = DB.clientes.filter((c) => c.estado === 'Activo').length;
    const pen = DB.clientes.filter(esPend);
    const ret = DB.clientes.filter(esRet).length;
    const pct = pen.length + ret ? Math.round(ret * 100 / (pen.length + ret)) : 0;

    // últimos 6 meses
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      const list = DB.movimientos.filter((m) => (m.fecha || '').startsWith(k));
      months.push({ l: MESES[d.getMonth()], i: list.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0), e: list.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0) });
    }
    const max = Math.max(1, ...months.map((m) => Math.max(m.i, m.e)));

    $('#topActions').innerHTML = `<button class="btn btn-ghost" data-act="pdf-panel">${ic('pdf')}Informe PDF</button><button class="btn btn-ghost" data-act="go-import">${ic('upload')}Importar Excel</button><button class="btn btn-primary" data-act="new-mov">${ic('plus')}Nuevo movimiento</button>`;

    const diasResp = DB.config.lastBackup ? Math.floor((new Date(today()) - new Date(DB.config.lastBackup)) / 86400000) : null;
    const aviso = (DB.clientes.length || DB.movimientos.length) && (diasResp === null || diasResp > 30)
      ? `<div class="info">${ic('alert')}<div><b>Recuerde descargar un respaldo.</b> ${diasResp === null ? 'Todavía no descargó ninguno.' : 'El último fue hace ' + diasResp + ' días.'} Sus datos están solo en este navegador. <a href="#ajustes" style="font-weight:700;text-decoration:underline">Ir a Ajustes</a></div></div>` : '';
    const delMes = (fn) => DB.clientes.filter((c) => fn(c)).length;
    el.innerHTML = `${aviso}
      <div class="grid kpis">
        ${kpi('Ingresos del mes', money(ing), MESES_L[now.getMonth()] + ' ' + now.getFullYear(), 'in', 'c-sky', 'var(--sky)')}
        ${kpi('Egresos del mes', money(egr), MESES_L[now.getMonth()] + ' ' + now.getFullYear(), 'out', 'c-orange', 'var(--orange)')}
        ${kpi('Saldo del mes', money(ing - egr), 'Saldo total: ' + money(totIng - totEgr), 'trend', ing - egr >= 0 ? 'c-green' : 'c-red', ing - egr >= 0 ? 'var(--green)' : 'var(--red)')}
        ${kpi('Clientes activos', act.toLocaleString('es-PY'), DB.clientes.length + ' clientes registrados', 'usercheck', 'c-sky', 'var(--sky)')}
      </div>
      <div class="grid kpis">
        ${kpi('Cancelados', can.toLocaleString('es-PY'), delMes((c) => c.estado === 'Cancelado' && (c.fechaEstado || '').startsWith(ym)) + ' cancelados este mes', 'userx', 'c-red', 'var(--red)', 'clientes', 'Cancelado')}
        ${kpi('Bloqueados', blo.toLocaleString('es-PY'), delMes((c) => c.estado === 'Bloqueado' && (c.fechaEstado || '').startsWith(ym)) + ' bloqueados este mes', 'lock', 'c-orange', 'var(--orange)', 'clientes', 'Bloqueado')}
        ${kpi('Routers por retirar', pen.length.toLocaleString('es-PY'), 'Falta retirar el equipo', 'clock', 'c-orange', 'var(--orange)', 'routers', 'Pendiente')}
        ${kpi('Routers retirados', ret.toLocaleString('es-PY'), delMes((c) => esRet(c) && (c.fechaRetiro || '').startsWith(ym)) + ' retirados este mes', 'router', 'c-green', 'var(--green)', 'routers', 'Retirado')}
      </div>
      ${resumenAnioHTML()}
      <div class="card">
        <div class="card-title">${ic('wallet')}Por método de pago · ${MESES_L[now.getMonth()]} ${now.getFullYear()}<a href="#movimientos" class="right small c-sky" style="font-weight:600">Ver movimientos</a></div>
        <div class="mgrid flat">${metodoCards(mesMov)}</div>
      </div>
      <div class="grid two-col">
        <div class="card chart-card">
          <div class="card-title">${ic('chart')}Ingresos vs egresos · últimos 6 meses
            <div class="right legend"><span><i style="background:var(--sky)"></i>Ingresos</span><span><i style="background:var(--orange)"></i>Egresos</span></div></div>
          <div class="chart">
            ${months.map((m) => `<div class="chart-col"><div class="chart-bars">
              <div class="bar in" style="height:${(m.i / max) * 100}%" title="Ingresos: ${money(m.i)}"></div>
              <div class="bar out" style="height:${(m.e / max) * 100}%" title="Egresos: ${money(m.e)}"></div>
            </div><div class="chart-label">${m.l}</div></div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-title">${ic('router')}Avance de retiro de routers</div>
          <div class="stat-big">${pct}%</div>
          <div class="muted small" style="margin-bottom:12px">de los equipos ya fueron retirados</div>
          <div class="progress"><div style="width:${pct}%"></div></div>
          <div class="donut-row"><span class="c-green"><b>${ret}</b> retirados</span><span class="c-orange"><b>${pen.length}</b> pendientes</span></div>
          <div class="card-title" style="margin:22px 0 8px">${ic('clock')}Próximos a retirar
            <a href="#routers" class="right small c-sky" style="font-weight:600">Ver todos</a></div>
          <div class="list-mini">
            ${pen.slice(0, 5).map((c) => `<div class="row">${ic('pin')}<div class="grow"><div class="strong">${esc(c.nombre)}</div><div class="muted small">${esc(c.direccion || c.zona || 'Sin dirección')}</div></div>
              <button class="icon-btn ok" title="Marcar retirado" data-act="ret" data-id="${c.id}">${ic('check')}</button></div>`).join('') || '<div class="muted small" style="padding:8px">No hay routers pendientes.</div>'}
          </div>
        </div>
      </div>`;
  }
  function resumenAnioHTML() {
    const yy = today().slice(0, 4), l = DB.movimientos.filter((m) => (m.fecha || '').startsWith(yy));
    const i = l.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0), e = l.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
    const pm = porMetodo(l), ef = pm.find((x) => x.metodo === 'Efectivo'), tr = pm.find((x) => x.metodo === 'Transferencia');
    return `<div class="card"><div class="card-title">${ic('chart')}Acumulado del año ${yy}<a href="#movimientos" data-act="ver-anio" class="right small c-sky" style="font-weight:600">Ver el año</a></div>
      <div class="ygrid">
        <div><div class="l">Ingresos</div><div class="v c-sky">${money(i)}</div><div class="s">Efectivo ${money(ef.ing)} · Transf. ${money(tr.ing)}</div></div>
        <div><div class="l">Egresos</div><div class="v c-orange">${money(e)}</div><div class="s">Efectivo ${money(ef.egr)} · Transf. ${money(tr.egr)}</div></div>
        <div><div class="l">Saldo del año</div><div class="v ${i - e >= 0 ? 'c-green' : 'c-red'}">${money(i - e)}</div><div class="s">${l.length} movimientos</div></div>
      </div></div>`;
  }
  function kpi(label, value, foot, icon, cls, accent, link, tab) {
    const attrs = link ? ` style="--accent:${accent};cursor:pointer" data-act="kpi-go" data-link="${link}" data-tab="${tab}"` : ` style="--accent:${accent}"`;
    return `<div class="kpi"${attrs}><div class="kpi-head"><span class="kpi-label">${label}</span><span class="kpi-icon ${cls}">${ic(icon)}</span></div>
      <div class="kpi-value">${value}</div><div class="kpi-foot">${foot}</div></div>`;
  }

  /* ---------------- Movimientos ---------------- */
  function aniosMov() {
    const ys = new Set(DB.movimientos.map((m) => (m.fecha || '').slice(0, 4)).filter((y) => /^\d{4}$/.test(y)));
    ys.add(today().slice(0, 4));
    return Array.from(ys).sort().reverse();
  }
  // Tabla mes a mes de un año, separando efectivo y transferencia
  function filasAnio(list, anio) {
    const rows = []; let tot = { ie: 0, it: 0, ee: 0, et: 0, i: 0, e: 0 };
    for (let k = 1; k <= 12; k++) {
      const key = anio + '-' + String(k).padStart(2, '0');
      const l = list.filter((m) => (m.fecha || '').startsWith(key));
      const pm = porMetodo(l), ef = pm.find((x) => x.metodo === 'Efectivo'), tr = pm.find((x) => x.metodo === 'Transferencia');
      const i = l.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0), e = l.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
      tot = { ie: tot.ie + ef.ing, it: tot.it + tr.ing, ee: tot.ee + ef.egr, et: tot.et + tr.egr, i: tot.i + i, e: tot.e + e };
      rows.push([MESES_L[k - 1].charAt(0).toUpperCase() + MESES_L[k - 1].slice(1), money(ef.ing), money(tr.ing), money(ef.egr), money(tr.egr), money(i), money(e), money(i - e)]);
    }
    return { rows, foot: ['Total ' + anio, money(tot.ie), money(tot.it), money(tot.ee), money(tot.et), money(tot.i), money(tot.e), money(tot.i - tot.e)] };
  }
  const anioCols = { 0: { fontStyle: 'bold' }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' }, 4: { halign: 'right' }, 5: { halign: 'right', textColor: [3, 105, 161] }, 6: { halign: 'right', textColor: [234, 88, 12] }, 7: { halign: 'right', fontStyle: 'bold' } };
  const anioHead = ['Mes', 'Ingreso efectivo', 'Ingreso transf.', 'Egreso efectivo', 'Egreso transf.', 'Total ingresos', 'Total egresos', 'Saldo'];
  function filteredMov() {
    const f = UI.mov, q = norm(f.q);
    return DB.movimientos.filter((m) => (!f.tipo || m.tipo === f.tipo) && (!f.met || grupoMetodo(m) === f.met) && (!f.anio || (m.fecha || '').startsWith(f.anio)) && (!f.mes || (m.fecha || '').slice(5, 7) === f.mes) &&
      (!q || norm([m.concepto, m.categoria, m.metodo, m.cliente].join(' ')).includes(q)))
      .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  }
  function renderMov(el) {
    $('#topActions').innerHTML = `<button class="btn btn-ghost" data-act="pdf-mov">${ic('pdf')}Descargar PDF</button><button class="btn btn-ghost" data-act="exp-mov">${ic('download')}Exportar Excel</button><button class="btn btn-primary" data-act="new-mov">${ic('plus')}Nuevo movimiento</button>`;
    const f = UI.mov;
    el.innerHTML = `
      <div class="toolbar">
        <div class="search">${ic('search')}<input id="mq" placeholder="Buscar por concepto, categoría, cliente…" value="${esc(f.q)}"></div>
        <select class="input" id="mtipo"><option value="">Todos los tipos</option><option ${f.tipo === 'Ingreso' ? 'selected' : ''}>Ingreso</option><option ${f.tipo === 'Egreso' ? 'selected' : ''}>Egreso</option></select>
        <select class="input" id="mmet"><option value="">Todos los métodos</option>${Array.from(new Set(['Efectivo', 'Transferencia'].concat(DB.movimientos.map(grupoMetodo)))).map((x) => `<option ${f.met === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
        <select class="input" id="manio"><option value="">Todos los años</option>${aniosMov().map((y) => `<option ${f.anio === y ? 'selected' : ''}>${y}</option>`).join('')}</select>
        <select class="input" id="mmes"><option value="">Todos los meses</option>${MESES_L.map((n, i) => { const v = String(i + 1).padStart(2, '0'); return `<option value="${v}" ${f.mes === v ? 'selected' : ''}>${n.charAt(0).toUpperCase() + n.slice(1)}</option>`; }).join('')}</select>
        ${f.q || f.tipo || f.anio || f.mes || f.met ? `<button class="btn btn-ghost btn-sm" data-act="mov-clear">${ic('x')}Limpiar</button>` : ''}
      </div>
      <div class="summary" id="msum"></div>
      <div class="mgrid" id="mmet-cards"></div>
      <div class="card table-card"><div class="table-wrap"><table>
        <thead><tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Cliente</th><th>Método</th><th class="num">Monto</th><th></th></tr></thead>
        <tbody id="mbody"></tbody></table></div><div id="mpager"></div></div>`;
    const upd = () => {
      const list = filteredMov();
      const i = list.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0);
      const e = list.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
      $('#msum').innerHTML = `
        <div class="sum"><span class="c-sky">${ic('in')}</span><div><div class="l">Total ingresos</div><div class="v c-sky">${money(i)}</div></div></div>
        <div class="sum"><span class="c-orange">${ic('out')}</span><div><div class="l">Total egresos</div><div class="v c-orange">${money(e)}</div></div></div>
        <div class="sum"><span class="${i - e >= 0 ? 'c-green' : 'c-red'}">${ic('wallet')}</span><div><div class="l">Saldo</div><div class="v ${i - e >= 0 ? 'c-green' : 'c-red'}">${money(i - e)}</div></div></div>`;
      $('#mmet-cards').innerHTML = metodoCards(list);
      const pages = Math.max(1, Math.ceil(list.length / f.per)); if (f.page > pages) f.page = pages;
      const slice = list.slice((f.page - 1) * f.per, f.page * f.per);
      $('#mbody').innerHTML = slice.map((m) => `<tr>
        <td>${fdate(m.fecha)}</td><td>${badgeTipo(m.tipo)}</td><td class="strong">${esc(m.concepto)}</td>
        <td>${esc(m.categoria || '—')}</td><td>${esc(m.cliente || '—')}</td><td>${m.metodo ? `<span class="met">${ic(iconMetodo(grupoMetodo(m)))}${esc(m.metodo)}</span>` : '—'}</td>
        <td class="num ${m.tipo === 'Ingreso' ? 'amount-in' : 'amount-out'}">${m.tipo === 'Ingreso' ? '+' : '−'} ${money(m.monto)}</td>
        <td class="actions"><button class="icon-btn" title="Editar" data-act="edit-mov" data-id="${m.id}">${ic('edit')}</button><button class="icon-btn danger" title="Eliminar" data-act="del-mov" data-id="${m.id}">${ic('trash')}</button></td></tr>`).join('')
        || emptyRow(8, 'wallet', 'No hay movimientos. Agregue uno nuevo o importe desde Excel.');
      $('#mpager').innerHTML = list.length ? pager(list.length, f.page, 'mov') : '';
    };
    UI.mov.refresh = upd; upd();
    $('#mq').addEventListener('input', (e) => { f.q = e.target.value; f.page = 1; upd(); });
    $('#mtipo').addEventListener('change', (e) => { f.tipo = e.target.value; f.page = 1; renderMov(el); });
    $('#mmes').addEventListener('change', (e) => { f.mes = e.target.value; f.page = 1; renderMov(el); });
    $('#manio').addEventListener('change', (e) => { f.anio = e.target.value; f.page = 1; renderMov(el); });
    $('#mmet').addEventListener('change', (e) => { f.met = e.target.value; f.page = 1; renderMov(el); });
  }
  function movForm(m) {
    const isNew = !m; m = m || { tipo: 'Ingreso', fecha: today(), concepto: '', categoria: '', metodo: 'Efectivo', monto: '', cliente: '' };
    const cats = Array.from(new Set(DB.movimientos.map((x) => x.categoria).filter(Boolean))).sort();
    openModal(`
      <div class="modal-head">${ic('wallet')}<h3>${isNew ? 'Nuevo movimiento' : 'Editar movimiento'}</h3><button class="icon-btn" data-close>${ic('x')}</button></div>
      <div class="modal-body"><div class="form-grid">
        <div class="field full"><label>Tipo</label><div class="seg" id="segTipo">
          <button type="button" data-t="Ingreso" class="${m.tipo === 'Ingreso' ? 'on-in' : ''}">${ic('in')}Ingreso</button>
          <button type="button" data-t="Egreso" class="${m.tipo === 'Egreso' ? 'on-out' : ''}">${ic('out')}Egreso</button></div></div>
        <div class="field"><label>Fecha</label><input type="date" class="input" id="f_fecha" value="${m.fecha}"></div>
        <div class="field"><label>Monto (${esc(DB.config.moneda)})</label><input class="input" id="f_monto" inputmode="numeric" value="${m.monto ? Math.round(m.monto).toLocaleString('es-PY') : ''}" placeholder="0"></div>
        <div class="field full"><label>Concepto</label><input class="input" id="f_concepto" value="${esc(m.concepto)}" placeholder="Ej.: Cobro de mensualidad"></div>
        <div class="field"><label>Categoría</label><input class="input" id="f_cat" list="catlist" value="${esc(m.categoria)}" placeholder="Ej.: Mensualidad, Sueldos…"><datalist id="catlist">${cats.map((c) => `<option value="${esc(c)}">`).join('')}</datalist></div>
        <div class="field"><label>Método</label><select class="input" id="f_metodo">${['Efectivo', 'Transferencia', 'Tarjeta', 'Giro', 'Cheque', 'Otro'].map((x) => `<option ${m.metodo === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="field full"><label>Cliente (opcional)</label><input class="input" id="f_cli" list="clilist" value="${esc(m.cliente || '')}"><datalist id="clilist">${DB.clientes.slice(0, 500).map((c) => `<option value="${esc(c.nombre)}">`).join('')}</datalist></div>
      </div></div>
      <div class="modal-foot"><button class="btn btn-ghost" data-close>Cancelar</button><button class="btn btn-primary" id="saveMov">${ic('check')}Guardar</button></div>`,
      (md) => {
        let tipo = m.tipo;
        $$('#segTipo button', md).forEach((b) => b.addEventListener('click', () => {
          tipo = b.dataset.t; $$('#segTipo button', md).forEach((x) => x.className = '');
          b.className = tipo === 'Ingreso' ? 'on-in' : 'on-out';
        }));
        const mi = $('#f_monto', md);
        mi.addEventListener('input', () => { const n = toNumber(mi.value.replace(/\./g, '')); mi.value = n ? Math.round(n).toLocaleString('es-PY') : ''; });
        $('#saveMov', md).addEventListener('click', () => {
          const monto = toNumber(mi.value.replace(/\./g, ''));
          const concepto = $('#f_concepto', md).value.trim();
          if (!concepto) return toast('Ingrese un concepto', true);
          if (!monto) return toast('Ingrese un monto válido', true);
          const data = { tipo, fecha: $('#f_fecha', md).value || today(), monto, concepto, categoria: $('#f_cat', md).value.trim(), metodo: $('#f_metodo', md).value, cliente: $('#f_cli', md).value.trim() };
          if (isNew) DB.movimientos.push(Object.assign({ id: uid() }, data)); else Object.assign(m, data);
          save(); closeModal(); render(); toast(isNew ? 'Movimiento registrado' : 'Movimiento actualizado');
        });
      });
  }

  /* ---------------- Clientes ---------------- */
  function filteredCli() {
    const f = UI.cli, q = norm(f.q);
    return DB.clientes.filter((c) => (f.tab === 'todos' || c.estado === f.tab) &&
      (!q || norm([c.codigo, c.nombre, c.documento, c.telefono, c.direccion, c.zona, c.plan].join(' ')).includes(q)))
      .sort((a, b) => (b.fechaEstado || '').localeCompare(a.fechaEstado || '') || a.nombre.localeCompare(b.nombre));
  }
  function renderCli(el) {
    $('#topActions').innerHTML = `<button class="btn btn-ghost" data-act="pdf-cli">${ic('pdf')}Descargar PDF</button><button class="btn btn-ghost" data-act="exp-cli">${ic('download')}Exportar Excel</button><button class="btn btn-primary" data-act="new-cli">${ic('plus')}Nuevo cliente</button>`;
    const f = UI.cli;
    const cnt = (e) => DB.clientes.filter((c) => c.estado === e).length;
    const tabs = [['todos', 'Todos', 'users', DB.clientes.length], ['Activo', 'Activos', 'usercheck', cnt('Activo')], ['Cancelado', 'Cancelados', 'userx', cnt('Cancelado')], ['Bloqueado', 'Bloqueados', 'lock', cnt('Bloqueado')]];
    el.innerHTML = `
      <div class="toolbar">
        <div class="tabs">${tabs.map((t) => `<button class="tab ${f.tab === t[0] ? 'active' : ''}" data-act="cli-tab" data-tab="${t[0]}">${ic(t[2])}${t[1]}<span class="count">${t[3]}</span></button>`).join('')}</div>
        <div class="search">${ic('search')}<input id="cq" placeholder="Buscar nombre, código, CI, teléfono, zona…" value="${esc(f.q)}"></div>
      </div>
      <div class="card table-card"><div class="table-wrap"><table>
        <thead id="chead"></thead>
        <tbody id="cbody"></tbody></table></div><div id="cpager"></div></div>`;
    // Columnas opcionales: solo se muestran si al menos un cliente tiene ese dato
    const OPT = [
      ['codigo', 'Código', (c) => `<td class="muted">${esc(c.codigo || '—')}</td>`],
      ['nombre', 'Cliente', (c) => `<td class="cli-cell"><div class="strong">${esc(c.nombre)}</div>${c.direccion ? `<div class="muted small">${esc(c.direccion)}</div>` : ''}</td>`, true],
      ['documento', 'Documento', (c) => `<td>${esc(c.documento || '—')}</td>`],
      ['telefono', 'Teléfono', (c) => `<td>${esc(c.telefono || '—')}</td>`],
      ['zona', 'Barrio', (c) => `<td>${esc(c.zona || '—')}</td>`],
      ['plan', 'Plan', (c) => `<td>${esc(c.plan || '—')}</td>`],
      ['cuota', 'Cuota', (c) => `<td class="num">${c.cuota ? money(c.cuota) : '—'}</td>`],
      ['vencimiento', 'Vence', (c) => `<td>${esc(c.vencimiento || '—')}</td>`],
      ['estado', 'Estado', (c) => `<td>${badgeEstado(c.estado)}</td>`, true],
      ['fechaEstado', 'Fecha', (c) => `<td>${fdate(c.fechaEstado)}</td>`],
      ['router', 'Router', (c) => `<td>${badgeRouter(c.estado === 'Activo' && c.router === 'Pendiente' ? 'No aplica' : c.router)}</td>`, true]
    ];
    const cols = OPT.filter((o) => o[3] || DB.clientes.some((c) => c[o[0]] !== '' && c[o[0]] != null));
    $('#chead').innerHTML = `<tr>${cols.map((o) => `<th${o[0] === 'cuota' ? ' class="num"' : ''}>${o[1]}</th>`).join('')}<th></th></tr>`;
    const upd = () => {
      const list = filteredCli();
      const pages = Math.max(1, Math.ceil(list.length / f.per)); if (f.page > pages) f.page = pages;
      $('#cbody').innerHTML = list.slice((f.page - 1) * f.per, f.page * f.per).map((c) => `<tr>${cols.map((o) => o[2](c)).join('')}
        <td class="actions"><button class="icon-btn" title="Editar" data-act="edit-cli" data-id="${c.id}">${ic('edit')}</button><button class="icon-btn danger" title="Eliminar" data-act="del-cli" data-id="${c.id}">${ic('trash')}</button></td></tr>`).join('')
        || emptyRow(cols.length + 1, 'users', 'No hay clientes en esta lista. Importe su Excel o agregue uno nuevo.');
      $('#cpager').innerHTML = list.length ? pager(list.length, f.page, 'cli') : '';
    };
    UI.cli.refresh = upd; upd();
    $('#cq').addEventListener('input', (e) => { f.q = e.target.value; f.page = 1; upd(); });
  }
  function cliForm(c) {
    const isNew = !c;
    c = c || { codigo: '', nombre: '', documento: '', telefono: '', direccion: '', zona: '', plan: '', estado: UI.cli.tab !== 'todos' ? UI.cli.tab : 'Activo', fechaEstado: today(), router: 'No aplica', fechaRetiro: '', observacion: '' };
    const opt = (arr, v) => arr.map((x) => `<option ${v === x ? 'selected' : ''}>${x}</option>`).join('');
    openModal(`
      <div class="modal-head">${ic('users')}<h3>${isNew ? 'Nuevo cliente' : 'Editar cliente'}</h3><button class="icon-btn" data-close>${ic('x')}</button></div>
      <div class="modal-body"><div class="form-grid">
        <div class="field"><label>Código</label><input class="input" id="c_codigo" value="${esc(c.codigo)}"></div>
        <div class="field"><label>Documento / CI</label><input class="input" id="c_doc" value="${esc(c.documento)}"></div>
        <div class="field full"><label>Nombre y apellido</label><input class="input" id="c_nombre" value="${esc(c.nombre)}"></div>
        <div class="field"><label>Teléfono</label><input class="input" id="c_tel" value="${esc(c.telefono)}"></div>
        <div class="field"><label>Zona / Barrio</label><input class="input" id="c_zona" value="${esc(c.zona)}"></div>
        <div class="field full"><label>Dirección</label><input class="input" id="c_dir" value="${esc(c.direccion)}"></div>
        <div class="field"><label>Plan</label><input class="input" id="c_plan" value="${esc(c.plan)}"></div>
        <div class="field"><label>Cuota mensual (${esc(DB.config.moneda)})</label><input class="input" id="c_cuota" inputmode="numeric" value="${c.cuota ? Math.round(c.cuota).toLocaleString('es-PY') : ''}"></div>
        <div class="field"><label>Día de vencimiento</label><input class="input" id="c_venc" value="${esc(c.vencimiento || '')}"></div>
        <div class="field"><label>Estado</label><select class="input" id="c_estado">${opt(['Activo', 'Cancelado', 'Bloqueado'], c.estado)}</select></div>
        <div class="field"><label>Fecha de estado</label><input type="date" class="input" id="c_fe" value="${c.fechaEstado || ''}"></div>
        <div class="field"><label>Router</label><select class="input" id="c_router">${opt(['Pendiente', 'Retirado', 'No aplica'], c.router)}</select></div>
        <div class="field"><label>Fecha de retiro</label><input type="date" class="input" id="c_fr" value="${c.fechaRetiro || ''}"></div>
        <div class="field full"><label>Observación</label><textarea class="input" id="c_obs" rows="2">${esc(c.observacion)}</textarea></div>
      </div></div>
      <div class="modal-foot"><button class="btn btn-ghost" data-close>Cancelar</button><button class="btn btn-primary" id="saveCli">${ic('check')}Guardar</button></div>`,
      (md) => {
        $('#c_estado', md).addEventListener('change', (e) => { const r = $('#c_router', md); if (e.target.value !== 'Activo' && r.value === 'No aplica') r.value = 'Pendiente'; if (e.target.value === 'Activo' && r.value === 'Pendiente') r.value = 'No aplica'; });
        $('#c_router', md).addEventListener('change', (e) => { if (e.target.value === 'Retirado' && !$('#c_fr', md).value) $('#c_fr', md).value = today(); });
        $('#saveCli', md).addEventListener('click', () => {
          const nombre = $('#c_nombre', md).value.trim();
          if (!nombre) return toast('Ingrese el nombre del cliente', true);
          const router = $('#c_router', md).value;
          const data = { codigo: $('#c_codigo', md).value.trim(), documento: $('#c_doc', md).value.trim(), nombre, telefono: $('#c_tel', md).value.trim(), zona: $('#c_zona', md).value.trim(), direccion: $('#c_dir', md).value.trim(), plan: $('#c_plan', md).value.trim(), cuota: toNumber($('#c_cuota', md).value.replace(/\./g, '')) || '', vencimiento: $('#c_venc', md).value.trim(), estado: $('#c_estado', md).value, fechaEstado: $('#c_fe', md).value, router, fechaRetiro: router === 'Retirado' ? ($('#c_fr', md).value || today()) : '', observacion: $('#c_obs', md).value.trim() };
          if (isNew) DB.clientes.push(Object.assign({ id: uid() }, data)); else Object.assign(c, data);
          save(); closeModal(); render(); toast(isNew ? 'Cliente agregado' : 'Cliente actualizado');
        });
      });
  }

  /* ---------------- Routers ---------------- */
  function filteredRou() {
    const f = UI.rou, q = norm(f.q);
    return DB.clientes.filter((c) => (f.tab === 'Pendiente' ? esPend(c) : esRet(c)) && (!q || norm([c.codigo, c.nombre, c.documento, c.telefono, c.direccion, c.zona].join(' ')).includes(q)))
      .sort((a, b) => f.tab === 'Retirado' ? (b.fechaRetiro || '').localeCompare(a.fechaRetiro || '') : (a.zona || '').localeCompare(b.zona || '') || a.nombre.localeCompare(b.nombre));
  }
  function renderRou(el) {
    $('#topActions').innerHTML = `<button class="btn btn-ghost" data-act="pdf-rou">${ic('pdf')}Descargar PDF</button><button class="btn btn-ghost" data-act="exp-rou">${ic('download')}Exportar Excel</button>`;
    const f = UI.rou;
    const pen = DB.clientes.filter(esPend).length, ret = DB.clientes.filter(esRet).length;
    const pct = pen + ret ? Math.round(ret * 100 / (pen + ret)) : 0;
    const showF = f.tab === 'Retirado' || DB.clientes.some((c) => esPend(c) && c.fechaEstado);
    el.innerHTML = `
      <div class="grid kpis">
        ${kpi('Falta retirar', pen.toLocaleString('es-PY'), 'Equipos en casa del cliente', 'clock', 'c-orange', 'var(--orange)')}
        ${kpi('Ya retirados', ret.toLocaleString('es-PY'), 'Equipos recuperados', 'check', 'c-green', 'var(--green)')}
        <div class="kpi" style="--accent:var(--sky)"><div class="kpi-head"><span class="kpi-label">Avance de retiro</span><span class="kpi-icon c-sky">${ic('router')}</span></div>
          <div class="kpi-value">${pct}%</div><div class="progress" style="margin-top:6px"><div style="width:${pct}%"></div></div></div>
      </div>
      <div class="toolbar">
        <div class="tabs">
          <button class="tab ${f.tab === 'Pendiente' ? 'active' : ''}" data-act="rou-tab" data-tab="Pendiente">${ic('clock')}Falta retirar<span class="count">${pen}</span></button>
          <button class="tab ${f.tab === 'Retirado' ? 'active' : ''}" data-act="rou-tab" data-tab="Retirado">${ic('check')}Ya retirados<span class="count">${ret}</span></button>
        </div>
        <div class="search">${ic('search')}<input id="rq" placeholder="Buscar cliente, dirección, zona…" value="${esc(f.q)}"></div>
        <span id="bulk"></span>
      </div>
      <div class="card table-card"><div class="table-wrap"><table>
        <thead><tr><th style="width:36px"><input type="checkbox" class="chk" id="rall"></th><th>Cliente</th><th>Dirección</th><th>Barrio</th><th>Teléfono</th><th>Estado</th>${showF ? `<th>${f.tab === 'Retirado' ? 'Fecha retiro' : 'Fecha'}</th>` : ''}<th></th></tr></thead>
        <tbody id="rbody"></tbody></table></div><div id="rpager"></div></div>`;
    const bulk = () => {
      const n = f.sel.size;
      $('#bulk').innerHTML = n ? (f.tab === 'Pendiente'
        ? `<button class="btn btn-orange" data-act="bulk-ret">${ic('check')}Marcar ${n} como retirados</button>`
        : `<button class="btn btn-ghost" data-act="bulk-unret">${ic('undo')}Volver ${n} a pendiente</button>`) : '';
    };
    const upd = () => {
      const list = filteredRou();
      const pages = Math.max(1, Math.ceil(list.length / f.per)); if (f.page > pages) f.page = pages;
      const slice = list.slice((f.page - 1) * f.per, f.page * f.per);
      $('#rbody').innerHTML = slice.map((c) => `<tr>
        <td><input type="checkbox" class="chk rchk" data-id="${c.id}" ${f.sel.has(c.id) ? 'checked' : ''}></td>
        <td><div class="strong">${esc(c.nombre)}</div><div class="muted small">${esc([c.codigo, c.documento].filter(Boolean).join(' · '))}</div></td>
        <td>${esc(c.direccion || '—')}</td><td>${esc(c.zona || '—')}</td><td>${esc(c.telefono || '—')}</td><td>${badgeEstado(c.estado)}</td>
        ${showF ? `<td>${fdate(f.tab === 'Retirado' ? c.fechaRetiro : c.fechaEstado)}</td>` : ''}
        <td class="actions">${f.tab === 'Pendiente'
          ? `<button class="btn btn-primary btn-sm" data-act="ret" data-id="${c.id}">${ic('check')}Retirado</button>`
          : `<button class="btn btn-ghost btn-sm" data-act="unret" data-id="${c.id}">${ic('undo')}Deshacer</button>`}</td></tr>`).join('')
        || emptyRow(8, 'router', f.tab === 'Pendiente' ? 'No hay routers pendientes de retiro.' : 'Todavía no hay routers retirados.');
      $('#rpager').innerHTML = list.length ? pager(list.length, f.page, 'rou') : '';
      $('#rall').checked = slice.length > 0 && slice.every((c) => f.sel.has(c.id));
      $$('.rchk').forEach((ch) => ch.addEventListener('change', () => { ch.checked ? f.sel.add(ch.dataset.id) : f.sel.delete(ch.dataset.id); bulk(); }));
      $('#rall').onchange = (e) => { slice.forEach((c) => e.target.checked ? f.sel.add(c.id) : f.sel.delete(c.id)); upd(); bulk(); };
    };
    UI.rou.refresh = upd; upd(); bulk();
    $('#rq').addEventListener('input', (e) => { f.q = e.target.value; f.page = 1; upd(); });
  }

  /* ---------------- Importar Excel ---------------- */
  const FIELDS = {
    clientes: [
      ['fechaRetiro', 'Fecha de retiro', ['fecha retiro', 'fecha de retiro', 'f retiro', 'retirado el', 'fecha recuperacion']],
      ['router', 'Estado del router', ['router', 'estado router', 'retiro', 'equipo', 'onu', 'modem', 'retirado', 'estado equipo']],
      ['codigo', 'Código', ['codigo', 'cod', 'id', 'nro cliente', 'n cliente', 'numero cliente', 'id cliente', 'cliente id', 'nro', 'nro abonado', 'cod abonado', 'codigo abonado', 'login', 'contrato', 'n contrato']],
      ['nombre', 'Nombre', ['nombre', 'cliente', 'nombre y apellido', 'nombres', 'razon social', 'titular', 'apellido y nombre', 'nombre completo', 'abonado', 'suscriptor', 'usuario', 'nombre cliente', 'razon', 'nome', 'nome completo', 'nome cliente', 'razao social']],
      ['documento', 'Documento / CI', ['ci', 'cedula', 'documento', 'ruc', 'doc', 'c i', 'nro documento', 'ci ruc', 'cpf', 'cnpj', 'cpf cnpj', 'rg', 'documento cpf']],
      ['telefono', 'Teléfono', ['telefono', 'celular', 'tel', 'movil', 'contacto', 'whatsapp', 'cel', 'linea', 'n linea', 'nro linea', 'telefonos', 'telefone', 'telefone 1', 'fone', 'celular 1', 'telefono 1']],
      ['direccion', 'Dirección', ['direccion', 'domicilio', 'ubicacion', 'calle', 'endereco', 'referencia', 'rua', 'logradouro', 'referencia direccion']],
      ['zona', 'Zona / Barrio', ['zona', 'barrio', 'ciudad', 'sector', 'nodo', 'localidad', 'bairro', 'bairo', 'cidade', 'compania', 'companhia']],
      ['plan', 'Plan', ['plan', 'servicio', 'paquete', 'velocidad', 'plano']],
      ['cuota', 'Cuota mensual', ['valor', 'cuota', 'mensualidad', 'mensalidade', 'precio', 'monto', 'importe', 'tarifa']],
      ['vencimiento', 'Día de vencimiento', ['vencimiento', 'vencimento', 'dia vencimiento', 'dia vencimento', 'vence', 'dia pago']],
      ['estado', 'Estado del cliente', ['estado', 'situacion', 'status', 'estado cliente', 'condicion', 'situacao', 'situacao cliente']],
      ['fechaEstado', 'Fecha (baja/bloqueo)', ['fecha', 'fecha baja', 'fecha cancelacion', 'fecha bloqueo', 'fecha estado', 'fecha de baja', 'fecha corte', 'fecha suspension', 'data', 'data cancelamento', 'data bloqueio', 'data situacao', 'fecha de cancelacion']],
      ['observacion', 'Observación', ['observacion', 'obs', 'nota', 'notas', 'comentario', 'detalle', 'motivo', 'observacao', 'observacoes']]
    ],
    movimientos: [
      ['fecha', 'Fecha', ['fecha', 'fecha pago', 'fecha de pago', 'dia', 'fecha movimiento']],
      ['tipo', 'Tipo (Ingreso/Egreso)', ['tipo', 'movimiento', 'tipo movimiento', 'clase']],
      ['ingreso', 'Columna Ingreso', ['ingreso', 'ingresos', 'entrada', 'haber', 'cobro', 'credito']],
      ['egreso', 'Columna Egreso', ['egreso', 'egresos', 'salida', 'debe', 'gasto', 'gastos', 'debito']],
      ['monto', 'Monto', ['monto', 'importe', 'total', 'valor', 'cantidad', 'pago', 'precio']],
      ['concepto', 'Concepto', ['concepto', 'descripcion', 'detalle', 'glosa', 'motivo']],
      ['categoria', 'Categoría', ['categoria', 'rubro', 'cuenta', 'clasificacion']],
      ['metodo', 'Método de pago', ['metodo', 'forma de pago', 'medio', 'medio de pago', 'forma pago', 'caja']],
      ['cliente', 'Cliente', ['cliente', 'nombre', 'razon social', 'proveedor']]
    ]
  };
  function autoMap(headers, tipo) {
    const nh = headers.map(norm), used = new Set(), map = {};
    FIELDS[tipo].forEach(([key, , syn]) => {
      let best = -1, score = 0;
      nh.forEach((h, i) => {
        if (used.has(i) || !h) return;
        let s = 0;
        syn.forEach((w) => { if (h === w) s = Math.max(s, 3); else if ((' ' + h + ' ').includes(' ' + w + ' ')) s = Math.max(s, 1 + w.length / 100); });
        if (s > score) { score = s; best = i; }
      });
      if (best >= 0) { map[key] = best; used.add(best); }
    });
    return map;
  }
  const isEmpty = (x) => x === '' || x == null;
  const isDateLike = (x) => x instanceof Date || (typeof x === 'string' && /^\d{1,4}[-/.]\d{1,2}[-/.]\d{2,4}/.test(x.trim()));
  const isNumLike = (x) => typeof x === 'number' || (typeof x === 'string' && /^[\s\d.,-]+$/.test(x) && /\d/.test(x));
  function headerScore(rows, i, tipo) {
    const r = rows[i] || [];
    const below = rows.slice(i + 1, i + 61);
    const cells = r.filter((x) => !isEmpty(x));
    if (cells.length < 2) return -1;
    // Un encabezado tiene texto corto, sin fechas ni números
    let s = 0;
    cells.forEach((x) => { if (isDateLike(x) || isNumLike(x)) s -= 4; else if (String(x).length > 40) s -= 3; else s += 1; });
    // Coincidencias con nombres conocidos, solo si el valor NO se repite abajo (si se repite, es un dato)
    const map = autoMap(r.map((x) => String(x == null ? '' : x)), tipo);
    Object.values(map).forEach((col) => {
      const v = norm(r[col]);
      const rep = below.filter((b) => norm(b[col]) === v).length;
      if (below.length === 0 || rep / below.length < 0.2) s += 10;
    });
    return s;
  }
  function detectHeaderRow(rows, tipo) {
    let best = -1, bestScore = 0;
    for (let i = 0; i < Math.min(20, rows.length); i++) {
      const sc = headerScore(rows, i, tipo);
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    // Si la mejor fila no tiene ninguna coincidencia de nombre, se considera "sin encabezados"
    return bestScore >= 10 ? best : -1;
  }
  const colLetter = (i) => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  // Adivina columnas por su contenido (para Excel sin encabezados o con nombres raros)
  function sniffMap(rows, ncols, tipo, map) {
    const used = new Set(Object.values(map));
    const sample = rows.slice(0, 80);
    const stats = [];
    for (let c = 0; c < ncols; c++) {
      const vals = sample.map((r) => r[c]).filter((x) => !isEmpty(x));
      if (!vals.length) { stats.push(null); continue; }
      const str = vals.map((v) => String(v).trim());
      const ratio = (fn) => vals.filter(fn).length / vals.length;
      const uniq = new Set(str.map(norm)).size / vals.length;
      stats.push({
        c, n: vals.length, uniq,
        date: ratio(isDateLike),
        phone: ratio((v) => { const d = String(v).replace(/\D/g, ''); return /^(0?9\d{8}|5959\d{8}|0?2\d{6,7})$/.test(d); }),
        ci: ratio((v) => /^\d{5,8}(-\d)?$/.test(String(v).replace(/[.\s]/g, ''))),
        num: ratio(isNumLike),
        estado: ratio((v) => /cancel|baja|bloq|suspen|cortad|activ|ativ|moros/.test(norm(v))),
        router: ratio((v) => /retir|pendien|recuper|falta/.test(norm(v))),
        name: ratio((v) => { const t = String(v).trim(); const letters = (t.match(/[a-zA-ZÀ-ÿñÑ]/g) || []).length; return t.split(/\s+/).length >= 2 && t.length <= 60 && letters / t.replace(/\s/g, '').length > 0.8; }),
        addr: ratio((v) => /calle|ruta|avda|av |km|c\/|esq|casa|barrio|n[°º]|\d/.test(norm(v) + ' ') && /[a-z]/i.test(String(v)) && String(v).length >= 6),
        len: str.reduce((a, x) => a + x.length, 0) / vals.length
      });
    }
    const pick = (key, test, rank) => {
      if (map[key] != null) return;
      const cands = stats.filter((st) => st && !used.has(st.c) && test(st)).sort((a, b) => rank(b) - rank(a));
      if (cands.length) { map[key] = cands[0].c; used.add(cands[0].c); }
    };
    if (tipo === 'clientes') {
      pick('estado', (s) => s.estado > 0.5, (s) => s.estado);
      pick('router', (s) => s.router > 0.5, (s) => s.router);
      pick('telefono', (s) => s.phone > 0.5, (s) => s.phone);
      pick('fechaEstado', (s) => s.date > 0.6, (s) => s.date);
      pick('documento', (s) => s.ci > 0.6 && s.uniq > 0.5, (s) => s.ci);
      pick('nombre', (s) => s.name > 0.5 && s.uniq > 0.4, (s) => s.name * s.uniq);
      pick('direccion', (s) => s.addr > 0.5 && s.uniq > 0.3 && s.len > 8, (s) => s.len);
      pick('codigo', (s) => s.num > 0.8 && s.uniq > 0.8, (s) => s.uniq);
    } else {
      pick('fecha', (s) => s.date > 0.6, (s) => s.date);
      pick('monto', (s) => s.num > 0.8 && s.uniq < 0.99 || s.num > 0.8, (s) => s.num);
      pick('concepto', (s) => s.num < 0.3 && s.len > 3, (s) => s.uniq * s.len);
    }
    return map;
  }
  function applyHeaderRow() {
    const I = UI.imp, all = I.all;
    const ncols = all.slice(0, 200).reduce((m, r) => Math.max(m, r.length), 0);
    const hdr = I.headerRow >= 0 ? (all[I.headerRow] || []) : [];
    const first = all.slice(I.headerRow + 1).find((r) => r.some((x) => !isEmpty(x))) || [];
    I.headers = [];
    for (let i = 0; i < ncols; i++) {
      const h = String(hdr[i] == null ? '' : hdr[i]).trim();
      I.headers.push(h || ('Columna ' + colLetter(i)));
    }
    I.examples = Array.from({ length: ncols }, (_, i) => { const v = first[i]; return isEmpty(v) ? '' : (v instanceof Date ? fdate(toDateISO(v)) : String(v)).slice(0, 28); });
    I.rows = all.slice(I.headerRow + 1).filter((r) => r.some((x) => !isEmpty(x)));
    I.map = I.headerRow >= 0 ? autoMap(I.headers, I.tipo) : {};
    sniffMap(I.rows, ncols, I.tipo, I.map);
  }
  function loadSheet() {
    const I = UI.imp; const ws = I.wb.Sheets[I.sheet];
    I.all = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true });
    I.headerRow = detectHeaderRow(I.all, I.tipo);
    applyHeaderRow();
  }
  function buildRecords() {
    const I = UI.imp, M = I.map, get = (r, k) => (M[k] != null ? r[M[k]] : '');
    if (I.tipo === 'clientes') {
      return I.rows.map((r) => {
        const estado = normEstado(get(r, 'estado'), I.estadoDef);
        const routerDef = estado === 'Activo' && I.estadoDef !== 'Activo' ? 'No aplica' : I.routerDef;
        let router = M.router != null ? normRouter(get(r, 'router'), routerDef) : routerDef;
        const fr = toDateISO(get(r, 'fechaRetiro'));
        if (fr && router === 'Pendiente' && M.router == null) router = 'Retirado';
        return {
          codigo: String(get(r, 'codigo') || '').trim(), nombre: String(get(r, 'nombre') || '').trim(), documento: String(get(r, 'documento') || '').trim(),
          telefono: String(get(r, 'telefono') || '').trim(), direccion: String(get(r, 'direccion') || '').trim(), zona: String(get(r, 'zona') || '').trim(),
          plan: String(get(r, 'plan') || '').trim(), cuota: M.cuota != null ? toNumber(get(r, 'cuota')) || '' : '', vencimiento: String(get(r, 'vencimiento') || '').trim(), estado, fechaEstado: toDateISO(get(r, 'fechaEstado')), router,
          fechaRetiro: router === 'Retirado' ? (fr || today()) : '', observacion: String(get(r, 'observacion') || '').trim()
        };
      }).filter((c) => c.nombre || c.codigo).map((c) => { if (!c.nombre) c.nombre = 'Cliente ' + c.codigo; return c; });
    }
    return I.rows.map((r) => {
      const base = { fecha: toDateISO(get(r, 'fecha')) || today(), concepto: String(get(r, 'concepto') || '').trim(), categoria: String(get(r, 'categoria') || '').trim(), metodo: String(get(r, 'metodo') || '').trim(), cliente: String(get(r, 'cliente') || '').trim() };
      const out = [];
      const vi = toNumber(get(r, 'ingreso')), ve = toNumber(get(r, 'egreso'));
      if (M.ingreso != null || M.egreso != null) {
        if (vi) out.push(Object.assign({}, base, { tipo: 'Ingreso', monto: Math.abs(vi) }));
        if (ve) out.push(Object.assign({}, base, { tipo: 'Egreso', monto: Math.abs(ve) }));
      }
      if (!out.length && M.monto != null) {
        const v = toNumber(get(r, 'monto')); const t = norm(get(r, 'tipo'));
        const tipo = /egre|gast|salid|pago a|debit|compra/.test(t) ? 'Egreso' : /ingr|entra|cobr|credit|venta/.test(t) ? 'Ingreso' : (v < 0 ? 'Egreso' : 'Ingreso');
        if (v) out.push(Object.assign({}, base, { tipo, monto: Math.abs(v) }));
      }
      out.forEach((o) => { if (!o.concepto) o.concepto = o.categoria || o.cliente || o.tipo; });
      return out;
    }).flat();
  }
  function renderImp(el) {
    const I = UI.imp;
    $('#topActions').innerHTML = `<button class="btn btn-ghost" data-act="tpl-cli">${ic('sheet')}Plantilla clientes</button><button class="btn btn-ghost" data-act="tpl-mov">${ic('sheet')}Plantilla movimientos</button>`;
    const optC = (arr, v, id) => `<select class="input" id="${id}">${arr.map((x) => `<option ${v === x ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
    el.innerHTML = `
      <div class="card">
        <div class="card-title"><span class="step-n">1</span>¿Qué va a importar?</div>
        <div class="option-cards">
          <div class="opt ${I.tipo === 'clientes' ? 'active' : ''}" data-act="imp-tipo" data-tipo="clientes">${ic('users')}<div><b>Clientes</b><span>Cancelados, bloqueados y estado de retiro de routers</span></div></div>
          <div class="opt ${I.tipo === 'movimientos' ? 'active' : ''}" data-act="imp-tipo" data-tipo="movimientos">${ic('wallet')}<div><b>Ingresos y egresos</b><span>Cobros, pagos y gastos con fecha y monto</span></div></div>
        </div>
        <div class="form-grid" style="margin-top:18px">
          ${I.tipo === 'clientes' ? `
          <div class="field"><label>Si el Excel no indica el estado, marcar como</label>${optC(['Cancelado', 'Bloqueado', 'Activo'], I.estadoDef, 'iEstado')}</div>
          <div class="field"><label>Si el Excel no indica el router, marcar como</label>${optC(['Pendiente', 'Retirado', 'No aplica'], I.routerDef, 'iRouter')}</div>` : ''}
          <div class="field"><label>Modo de importación</label><select class="input" id="iModo">
            <option value="agregar" ${I.modo === 'agregar' ? 'selected' : ''}>Agregar y actualizar existentes</option>
            <option value="reemplazar" ${I.modo === 'reemplazar' ? 'selected' : ''}>Reemplazar todos los ${I.tipo === 'clientes' ? 'clientes' : 'movimientos'}</option></select></div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><span class="step-n">2</span>Seleccione el archivo Excel</div>
        <label class="drop" id="drop"><input type="file" id="file" accept=".xlsx,.xls,.csv,.ods" hidden>
          ${ic('upload')}<h3>${I.fileName ? esc(I.fileName) : 'Arrastre su archivo aquí o haga clic para buscarlo'}</h3>
          <p class="muted">Formatos: .xlsx, .xls, .csv · Las columnas se reconocen automáticamente</p></label>
      </div>
      <div id="impStep3"></div>`;
    $('#iModo').addEventListener('change', (e) => { I.modo = e.target.value; });
    if ($('#iEstado')) $('#iEstado').addEventListener('change', (e) => { I.estadoDef = e.target.value; renderStep3(); });
    if ($('#iRouter')) $('#iRouter').addEventListener('change', (e) => { I.routerDef = e.target.value; renderStep3(); });
    const drop = $('#drop'), file = $('#file');
    file.addEventListener('change', () => file.files[0] && readFile(file.files[0]));
    ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('drag'); }));
    ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('drag'); }));
    drop.addEventListener('drop', (e) => { const f = e.dataTransfer.files[0]; if (f) readFile(f); });
    renderStep3();
  }
  function readFile(f) {
    const I = UI.imp;
    const rd = new FileReader();
    rd.onload = (e) => {
      try {
        I.wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array', cellDates: true });
        I.sheet = I.wb.SheetNames[0]; I.fileName = f.name; loadSheet(); renderImp($('#view'));
        toast(`Archivo leído: ${I.rows.length} filas`);
      } catch (err) { console.error(err); toast('No se pudo leer el archivo', true); }
    };
    rd.readAsArrayBuffer(f);
  }
  function renderStep3() {
    const I = UI.imp, box = $('#impStep3'); if (!box) return;
    if (!I.wb) { box.innerHTML = `<div class="info">${ic('alert')}<div>Consejo: exporte desde su otro sistema la lista de <b>clientes cancelados</b>, otra de <b>bloqueados</b> y otra de <b>retiros</b>. Puede importarlas una por una eligiendo el estado por defecto en el paso 1. Si un cliente ya existe (mismo código o CI) se actualiza, no se duplica.</div></div>`; return; }
    const recs = buildRecords();
    const fields = FIELDS[I.tipo];
    const cols = I.tipo === 'clientes' ? [['codigo', 'Código'], ['nombre', 'Nombre'], ['telefono', 'Teléfono'], ['zona', 'Barrio'], ['cuota', 'Cuota'], ['estado', 'Estado'], ['router', 'Router']]
      : [['fecha', 'Fecha'], ['tipo', 'Tipo'], ['concepto', 'Concepto'], ['categoria', 'Categoría'], ['metodo', 'Método'], ['monto', 'Monto']];
    const cell = (r, k) => k === 'estado' ? badgeEstado(r[k]) : k === 'router' ? badgeRouter(r[k]) : k === 'tipo' ? badgeTipo(r[k]) : (k === 'monto' || k === 'cuota') ? (r[k] ? money(r[k]) : '—') : /fecha/i.test(k) ? fdate(r[k]) : esc(r[k] || '—');
    box.innerHTML = `
      <div class="card">
        <div class="card-title"><span class="step-n">3</span>Revise las columnas detectadas</div>
        <div class="form-grid" style="margin-bottom:18px">
          ${I.wb.SheetNames.length > 1 ? `<div class="field"><label>Hoja del Excel</label><select class="input" id="iSheet">${I.wb.SheetNames.map((s) => `<option ${s === I.sheet ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div>` : ''}
          <div class="field"><label>¿En qué fila están los títulos de las columnas?</label><select class="input" id="iHdr">
            <option value="-1" ${I.headerRow === -1 ? 'selected' : ''}>Mi Excel no tiene títulos (empieza con datos)</option>
            ${I.all.slice(0, 20).map((r, i) => r.some((x) => !isEmpty(x)) ? `<option value="${i}" ${I.headerRow === i ? 'selected' : ''}>Fila ${i + 1}: ${esc(r.filter((x) => !isEmpty(x)).slice(0, 4).map((x) => String(x).slice(0, 18)).join(' | '))}</option>` : '').join('')}
          </select></div>
        </div>
        <div class="muted small" style="margin-bottom:8px">Así empieza su Excel:</div>
        <div class="table-wrap" style="margin-bottom:20px;background:var(--sky-50);border-radius:12px"><table class="preview"><thead><tr>${I.headers.map((h, i) => `<th>${colLetter(i)} · ${esc(h).slice(0, 24)}</th>`).join('')}</tr></thead>
          <tbody>${I.rows.slice(0, 3).map((r) => `<tr>${I.headers.map((_, i) => `<td>${esc(isEmpty(r[i]) ? '' : (r[i] instanceof Date ? fdate(toDateISO(r[i])) : String(r[i])).slice(0, 30))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div class="muted small" style="margin-bottom:12px">Indique qué columna corresponde a cada dato:</div>
        <div class="map-grid">${fields.map(([k, label]) => `<div class="field ${I.map[k] != null ? 'on' : ''}"><label>${label}</label>
          <select class="input" data-map="${k}"><option value="">— No usar —</option>${I.headers.map((h, i) => `<option value="${i}" ${I.map[k] === i ? 'selected' : ''}>${colLetter(i)} · ${esc(h)}${I.examples[i] && I.examples[i] !== h ? ' (ej.: ' + esc(I.examples[i]) + ')' : ''}</option>`).join('')}</select></div>`).join('')}</div>
      </div>
      <div class="card table-card">
        <div class="card-title" style="padding:14px 14px 0">${ic('sheet')}Vista previa · ${recs.length} registros listos
          <div class="right"><button class="btn btn-orange" id="doImport" ${recs.length ? '' : 'disabled'}>${ic('upload')}Importar ${recs.length} registros</button></div></div>
        <div class="table-wrap"><table class="preview"><thead><tr>${cols.map((c) => `<th>${c[1]}</th>`).join('')}</tr></thead>
        <tbody>${recs.slice(0, 10).map((r) => `<tr>${cols.map((c) => `<td>${cell(r, c[0])}</td>`).join('')}</tr>`).join('') || emptyRow(cols.length, 'alert', I.tipo === 'clientes' ? 'Asigne al menos la columna Nombre o Código.' : 'Asigne la columna Monto o las columnas Ingreso/Egreso.')}</tbody></table></div>
        ${recs.length > 10 ? `<div class="pager"><span>… y ${recs.length - 10} registros más</span></div>` : ''}
      </div>`;
    $$('[data-map]', box).forEach((s) => s.addEventListener('change', () => { const v = s.value; if (v === '') delete I.map[s.dataset.map]; else I.map[s.dataset.map] = Number(v); renderStep3(); }));
    if ($('#iSheet')) $('#iSheet').addEventListener('change', (e) => { I.sheet = e.target.value; loadSheet(); renderStep3(); });
    $('#iHdr').addEventListener('change', (e) => { I.headerRow = Number(e.target.value); applyHeaderRow(); renderStep3(); });
    $('#doImport').addEventListener('click', () => {
      const go = () => doImport(recs);
      if (I.modo === 'reemplazar') confirmBox('Reemplazar datos', `Se eliminarán todos los ${I.tipo} actuales y se cargarán ${recs.length} registros nuevos. ¿Continuar?`, 'Reemplazar', go);
      else go();
    });
  }
  function doImport(recs) {
    const I = UI.imp;
    let added = 0, updated = 0;
    if (I.tipo === 'clientes') {
      const habia = DB.clientes.length > 0, hoy = today();
      const byCod = new Map(), byDoc = new Map(), byName = new Map(), vistos = new Set();
      const idx = (c) => { if (c.codigo) byCod.set(norm(c.codigo), c); if (c.documento) byDoc.set(norm(c.documento), c); byName.set(norm(c.nombre), c); };
      DB.clientes.forEach(idx);
      recs.forEach((r) => {
        const ex = (r.codigo && byCod.get(norm(r.codigo))) || (r.documento && byDoc.get(norm(r.documento))) || (!r.codigo && !r.documento && byName.get(norm(r.nombre)));
        if (ex) {
          const antes = { estado: ex.estado, router: ex.router, fechaRetiro: ex.fechaRetiro };
          Object.keys(r).forEach((k) => { if (r[k] !== '' && r[k] != null) ex[k] = r[k]; });
          // No perder los routers ya marcados como retirados en el sistema
          if (I.map.router == null && antes.router === 'Retirado') { ex.router = 'Retirado'; ex.fechaRetiro = antes.fechaRetiro || ex.fechaRetiro; }
          // Si el Excel no trae fecha, se registra el día en que cambió el estado
          if (I.map.fechaEstado == null && antes.estado !== ex.estado) ex.fechaEstado = hoy;
          vistos.add(ex.id); updated++;
        } else {
          const c = Object.assign({ id: uid() }, r);
          if (I.map.fechaEstado == null && habia && c.estado !== 'Activo' && !c.fechaEstado) c.fechaEstado = hoy;
          DB.clientes.push(c); idx(c); vistos.add(c.id); added++;
        }
      });
      // Reemplazar: quedan solo los clientes del Excel nuevo, pero conservando sus retiros
      if (I.modo === 'reemplazar') DB.clientes = DB.clientes.filter((c) => vistos.has(c.id));
    } else {
      if (I.modo === 'reemplazar') DB.movimientos = [];
      const sig = (m) => [m.fecha, m.tipo, Math.round(m.monto), norm(m.concepto), norm(m.cliente)].join('|');
      const seen = new Set(DB.movimientos.map(sig));
      recs.forEach((r) => { const s = sig(r); if (seen.has(s)) { updated++; return; } seen.add(s); DB.movimientos.push(Object.assign({ id: uid() }, r)); added++; });
    }
    save();
    toast(I.tipo === 'clientes' ? `${added} agregados · ${updated} actualizados` : `${added} movimientos importados${updated ? ' · ' + updated + ' duplicados omitidos' : ''}`);
    I.wb = null; I.fileName = ''; I.rows = [];
    location.hash = I.tipo === 'clientes' ? '#clientes' : '#movimientos';
  }

  /* ---------------- Ajustes ---------------- */
  function renderAjustes(el) {
    el.innerHTML = `
      <div class="grid two-col">
        <div class="card">
          <div class="card-title">${ic('sliders')}Datos de la empresa</div>
          <div class="form-grid">
            <div class="field"><label>Nombre de la empresa</label><input class="input" id="aEmp" value="${esc(DB.config.empresa)}"></div>
            <div class="field"><label>Símbolo de moneda</label><input class="input" id="aMon" value="${esc(DB.config.moneda)}"></div>
          </div>
          <div style="margin-top:16px"><button class="btn btn-primary" data-act="save-cfg">${ic('check')}Guardar cambios</button></div>
        </div>
        <div class="card">
          <div class="card-title">${ic('db')}Resumen de datos</div>
          <div class="list-mini">
            <div class="row">${ic('users')}<div class="grow"><div class="strong">${DB.clientes.length} clientes</div></div></div>
            <div class="row">${ic('wallet')}<div class="grow"><div class="strong">${DB.movimientos.length} movimientos</div></div></div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-title">${ic('db')}Respaldo</div>
        <p class="muted" style="margin-bottom:14px">Los datos se guardan en este navegador. Descargue un respaldo con frecuencia para no perder información o para pasarla a otra computadora.</p>
        <div class="toolbar">
          <button class="btn btn-primary" data-act="backup">${ic('download')}Descargar respaldo</button>
          <label class="btn btn-ghost">${ic('upload')}Restaurar respaldo<input type="file" id="restore" accept=".json" hidden></label>
          <button class="btn btn-ghost" data-act="exp-all">${ic('sheet')}Exportar todo a Excel</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">${ic('db')}Espacio y archivo por año</div>
        ${(() => { const used = new Blob([localStorage.getItem(KEY) || '']).size, max = 5 * 1024 * 1024, pct = Math.min(100, Math.round(used * 100 / max));
          return `<p class="muted" style="margin-bottom:10px">Espacio usado en este navegador: <b class="${pct > 75 ? 'c-red' : 'c-dark'}">${(used / 1024).toFixed(0)} KB</b> de aprox. 5.000 KB (${pct}%).</p><div class="progress" style="margin-bottom:16px"><div style="width:${Math.max(pct, 1)}%"></div></div>`; })()}
        <p class="muted" style="margin-bottom:14px">Cuando cierre un año, descargue su informe PDF anual y un respaldo. Luego puede archivar ese año para liberar espacio: se descarga un respaldo solo de ese año y se borran sus movimientos de aquí. Los clientes no se tocan.</p>
        <div class="toolbar">
          <select class="input" id="aAnio">${aniosMov().filter((y) => y < today().slice(0, 4)).map((y) => `<option>${y}</option>`).join('') || '<option value="">No hay años anteriores</option>'}</select>
          <button class="btn btn-ghost" data-act="archivar">${ic('db')}Archivar año</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title c-red">${ic('trash')}Zona de borrado</div>
        <div class="toolbar">
          <button class="btn btn-danger" data-act="wipe" data-what="clientes">${ic('trash')}Borrar clientes</button>
          <button class="btn btn-danger" data-act="wipe" data-what="movimientos">${ic('trash')}Borrar movimientos</button>
          <button class="btn btn-danger" data-act="wipe" data-what="todo">${ic('trash')}Borrar todo</button>
        </div>
      </div>`;
    $('#restore').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!d || !Array.isArray(d.clientes) || !Array.isArray(d.movimientos)) throw new Error('formato');
          if (d.archivo) {
            const ids = new Set(DB.movimientos.map((m) => m.id)); const add = d.movimientos.filter((m) => !ids.has(m.id));
            confirmBox('Recuperar año ' + d.archivo, `Se agregarán ${add.length} movimientos de ${d.archivo}. Sus datos actuales no se borran.`, 'Recuperar', () => { DB.movimientos = DB.movimientos.concat(add); save(); render(); toast('Año ' + d.archivo + ' recuperado'); });
            return;
          }
          confirmBox('Restaurar respaldo', `Se reemplazarán los datos actuales por ${d.clientes.length} clientes y ${d.movimientos.length} movimientos.`, 'Restaurar', () => { DB = { config: Object.assign({}, DEFAULT.config, d.config || {}), clientes: d.clientes, movimientos: d.movimientos }; save(); render(); toast('Respaldo restaurado'); });
        } catch (err) { toast('Archivo de respaldo no válido', true); }
      };
      rd.readAsText(f);
    });
  }

  /* ---------------- Informes PDF ---------------- */
  const C = { sky: [14, 165, 233], skyD: [3, 105, 161], navy: [12, 74, 110], orange: [249, 115, 22], green: [22, 163, 74], red: [220, 38, 38], yellow: [250, 204, 21], gray: [148, 163, 184], text: [15, 42, 61], muted: [107, 130, 149], soft: [240, 249, 255] };
  const pdfTxt = (v) => String(v == null ? '' : v).replace(/[\u2212\u2013]/g, '-').replace(/[^\x00-\xFF\u2014\u2026\u2022]/g, '');
  function pdfNew(title, sub, landscape) {
    if (!window.jspdf) { toast('No se encontró la librería PDF (js/jspdf.umd.min.js)', true); return null; }
    const doc = new window.jspdf.jsPDF({ orientation: landscape ? 'landscape' : 'portrait', unit: 'pt', format: 'a4' });
    doc.__title = title; doc.__sub = sub || '';
    doc.__y = 100;
    return doc;
  }
  function pdfHeader(doc) {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(...C.skyD); doc.rect(0, 0, W, 70, 'F');
    doc.setFillColor(...C.orange); doc.rect(0, 70, W, 3, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(17);
    doc.text(pdfTxt(DB.config.empresa), 36, 32);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5);
    doc.text(pdfTxt(doc.__title + (doc.__sub ? '  ·  ' + doc.__sub : '')), 36, 52);
    const d = new Date();
    doc.setFontSize(9); doc.text(pdfTxt('Generado: ' + fdate(today()) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')), W - 36, 32, { align: 'right' });
  }
  function pdfFinish(doc, file) {
    const n = doc.internal.getNumberOfPages(), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i); pdfHeader(doc);
      doc.setFontSize(8.5); doc.setTextColor(...C.muted); doc.setFont('helvetica', 'normal');
      doc.text(pdfTxt(DB.config.empresa + ' · ' + doc.__title), 36, H - 20);
      doc.text('Página ' + i + ' de ' + n, W - 36, H - 20, { align: 'right' });
    }
    doc.save(file + '_' + today() + '.pdf');
    toast('PDF descargado');
  }
  function pdfSection(doc, title) {
    const H = doc.internal.pageSize.getHeight();
    if (doc.__y > H - 120) { doc.addPage(); doc.__y = 100; }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...C.navy);
    doc.text(pdfTxt(title), 36, doc.__y);
    doc.__y += 14;
  }
  function pdfCards(doc, items) {
    const W = doc.internal.pageSize.getWidth(), gap = 10, per = Math.min(4, items.length);
    const w = (W - 72 - gap * (per - 1)) / per, h = 52;
    items.forEach((it, i) => {
      const col = i % per, row = Math.floor(i / per);
      const x = 36 + col * (w + gap), y = doc.__y + row * (h + gap);
      doc.setFillColor(...C.soft); doc.roundedRect(x, y, w, h, 8, 8, 'F');
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...C.muted);
      doc.text(pdfTxt(it.label), x + 12, y + 19);
      doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(...(it.color || C.navy));
      doc.text(pdfTxt(it.value), x + 12, y + 39);
    });
    doc.__y += Math.ceil(items.length / per) * (h + gap) + 14;
  }
  const BADGE = { Cancelado: [C.red, [255, 255, 255]], Bloqueado: [C.orange, [255, 255, 255]], Activo: [C.green, [255, 255, 255]], Pendiente: [C.yellow, [66, 32, 6]], Retirado: [C.skyD, [255, 255, 255]], 'No aplica': [C.gray, [255, 255, 255]], Ingreso: [C.sky, [255, 255, 255]], Egreso: [C.orange, [255, 255, 255]] };
  function pdfTable(doc, head, body, opts) {
    opts = opts || {};
    doc.autoTable({
      head: [head.map(pdfTxt)], body: body.map((r) => r.map(pdfTxt)), startY: doc.__y, theme: 'plain',
      margin: { left: 36, right: 36, top: 92, bottom: 40 },
      styles: { font: 'helvetica', fontSize: opts.fontSize || 8.5, cellPadding: { top: 5, bottom: 5, left: 6, right: 6 }, textColor: C.text, valign: 'middle', overflow: 'linebreak' },
      headStyles: { fillColor: C.sky, textColor: 255, fontStyle: 'bold', fontSize: 8.5 },
      footStyles: { fillColor: C.soft, textColor: C.navy, fontStyle: 'bold' },
      foot: opts.foot ? [opts.foot.map(pdfTxt)] : undefined,
      columnStyles: opts.columnStyles || {},
      showFoot: 'lastPage',
      didParseCell: (d) => {
        const cs = (opts.columnStyles || {})[d.column.index];
        if (d.section !== 'body') { if (cs && cs.halign) d.cell.styles.halign = cs.halign; return; }
        const v = d.cell.raw;
        if ((opts.badgeCols || []).includes(d.column.index) && BADGE[v]) {
          d.cell.styles.fillColor = BADGE[v][0]; d.cell.styles.textColor = BADGE[v][1]; d.cell.styles.fontStyle = 'bold'; d.cell.styles.halign = 'center';
        }
        if (opts.onCell) opts.onCell(d);
      }
    });
    doc.__y = doc.lastAutoTable.finalY + 24;
  }
  const descFiltro = () => {
    const f = UI.mov, p = [];
    p.push((f.mes ? MESES_L[Number(f.mes) - 1] + ' ' : (f.anio ? 'Año ' : 'Todos los meses')) + (f.anio || (f.mes ? '(todos los años)' : '')));
    if (f.tipo) p.push(f.tipo + 's'); if (f.met) p.push(f.met); if (f.q) p.push('Búsqueda: ' + f.q);
    return p.join(' · ');
  };
  function metodoTable(doc, list) {
    const g = porMetodo(list).filter((x) => x.n || x.metodo === 'Efectivo' || x.metodo === 'Transferencia');
    const ti = g.reduce((a, x) => a + x.ing, 0), te = g.reduce((a, x) => a + x.egr, 0), tn = g.reduce((a, x) => a + x.n, 0);
    pdfTable(doc, ['Método de pago', 'Cant.', 'Ingresó', 'Egresó', 'Saldo'],
      g.map((x) => [x.metodo, x.n, money(x.ing), money(x.egr), money(x.ing - x.egr)]),
      { foot: ['Total', tn, money(ti), money(te), money(ti - te)], columnStyles: { 0: { fontStyle: 'bold' }, 1: { halign: 'center' }, 2: { halign: 'right', textColor: C.skyD }, 3: { halign: 'right', textColor: C.orange }, 4: { halign: 'right', fontStyle: 'bold' } } });
  }
  function pdfMov() {
    const list = filteredMov().slice().sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
    const doc = pdfNew('Informe de ingresos y egresos', descFiltro(), true); if (!doc) return;
    const i = list.filter((m) => m.tipo === 'Ingreso').reduce((a, m) => a + m.monto, 0), e = list.filter((m) => m.tipo === 'Egreso').reduce((a, m) => a + m.monto, 0);
    pdfSection(doc, 'Resumen');
    pdfCards(doc, [{ label: 'Total ingresos', value: money(i), color: C.sky }, { label: 'Total egresos', value: money(e), color: C.orange }, { label: 'Saldo', value: money(i - e), color: i - e >= 0 ? C.green : C.red }, { label: 'Movimientos', value: String(list.length), color: C.navy }]);
    pdfSection(doc, 'Por método de pago'); metodoTable(doc, list);
    if (UI.mov.anio && !UI.mov.mes) {
      const fa = filasAnio(list, UI.mov.anio);
      pdfSection(doc, 'Resumen mes a mes · ' + UI.mov.anio);
      pdfTable(doc, anioHead, fa.rows, { foot: fa.foot, columnStyles: anioCols });
    }
    pdfSection(doc, 'Detalle de movimientos');
    pdfTable(doc, ['Fecha', 'Tipo', 'Concepto', 'Categoría', 'Cliente', 'Método', 'Monto'],
      list.map((m) => [fdate(m.fecha), m.tipo, m.concepto, m.categoria || '—', m.cliente || '—', m.metodo || '—', (m.tipo === 'Ingreso' ? '+ ' : '- ') + money(m.monto)]),
      { badgeCols: [1], foot: ['', '', '', '', '', 'Saldo', money(i - e)], columnStyles: { 0: { cellWidth: 62 }, 1: { cellWidth: 60 }, 6: { halign: 'right', fontStyle: 'bold', cellWidth: 95 } },
        onCell: (d) => { if (d.column.index === 6) d.cell.styles.textColor = String(d.cell.raw).startsWith('+') ? C.skyD : C.orange; } });
    pdfFinish(doc, 'informe_movimientos');
  }
  function cliPdfCols(list, extra) {
    const has = (k) => list.some((c) => c[k] !== '' && c[k] != null);
    const cols = [['Código', (c) => c.codigo || '—', 'codigo'], ['Cliente', (c) => c.nombre], ['Dirección', (c) => c.direccion || '—', 'direccion'], ['Teléfono', (c) => c.telefono || '—', 'telefono'], ['Barrio', (c) => c.zona || '—', 'zona'], ['Documento', (c) => c.documento || '—', 'documento'], ['Plan', (c) => c.plan || '—', 'plan'], ['Cuota', (c) => c.cuota ? money(c.cuota) : '—', 'cuota'], ['Vence', (c) => c.vencimiento || '—', 'vencimiento'], ['Estado', (c) => c.estado], ['Fecha', (c) => fdate(c.fechaEstado), 'fechaEstado']].concat(extra || []);
    return cols.filter((x) => !x[2] || has(x[2]));
  }
  function pdfCli() {
    const list = filteredCli(), f = UI.cli;
    const t = f.tab === 'todos' ? 'Todos los clientes' : f.tab === 'Activo' ? 'Clientes activos' : f.tab === 'Cancelado' ? 'Clientes cancelados' : 'Clientes bloqueados';
    const doc = pdfNew('Informe de clientes', t + (f.q ? ' · Búsqueda: ' + f.q : ''), true); if (!doc) return;
    const cnt = (e) => list.filter((c) => c.estado === e).length;
    pdfSection(doc, 'Resumen');
    pdfCards(doc, [{ label: 'Clientes en el informe', value: String(list.length), color: C.navy }, { label: 'Activos', value: String(cnt('Activo')), color: C.green }, { label: 'Cancelados', value: String(cnt('Cancelado')), color: C.red }, { label: 'Bloqueados', value: String(cnt('Bloqueado')), color: C.orange }]);
    const cols = cliPdfCols(list, [['Router', (c) => c.estado === 'Activo' && c.router === 'Pendiente' ? 'No aplica' : c.router]]);
    pdfSection(doc, 'Detalle · ' + t);
    pdfTable(doc, ['#'].concat(cols.map((x) => x[0])), list.map((c, i) => [i + 1].concat(cols.map((x) => x[1](c)))),
      { fontSize: 8, badgeCols: cols.map((x, i) => (x[0] === 'Estado' || x[0] === 'Router') ? i + 1 : -1), columnStyles: { 0: { cellWidth: 26, textColor: C.muted } } });
    pdfFinish(doc, 'informe_' + (f.tab === 'todos' ? 'clientes' : f.tab.toLowerCase() + 's'));
  }
  function pdfRou() {
    const f = UI.rou, list = filteredRou();
    const pen = DB.clientes.filter(esPend).length, ret = DB.clientes.filter(esRet).length;
    const t = f.tab === 'Pendiente' ? 'Routers que falta retirar' : 'Routers ya retirados';
    const doc = pdfNew('Informe de retiro de routers', t, true); if (!doc) return;
    pdfSection(doc, 'Resumen');
    pdfCards(doc, [{ label: 'Falta retirar', value: String(pen), color: C.orange }, { label: 'Ya retirados', value: String(ret), color: C.green }, { label: 'Avance de retiro', value: (pen + ret ? Math.round(ret * 100 / (pen + ret)) : 0) + '%', color: C.sky }, { label: 'En este informe', value: String(list.length), color: C.navy }]);
    const cols = [['Cliente', (c) => c.nombre], ['Código', (c) => c.codigo || '—'], ['Dirección', (c) => c.direccion || '—'], ['Barrio', (c) => c.zona || '—'], ['Teléfono', (c) => c.telefono || '—'], ['Estado', (c) => c.estado], ['Router', (c) => c.router]];
    if (f.tab === 'Retirado') cols.push(['Fecha retiro', (c) => fdate(c.fechaRetiro)]);
    else cols.push(['Firma / Obs.', () => '']);
    // Agrupado por barrio para facilitar la ruta de retiro
    const barrios = {}; list.forEach((c) => { const b = c.zona || 'Sin barrio'; (barrios[b] = barrios[b] || []).push(c); });
    Object.keys(barrios).sort().forEach((b) => {
      pdfSection(doc, b + ' (' + barrios[b].length + ')');
      pdfTable(doc, ['#'].concat(cols.map((x) => x[0])), barrios[b].map((c, i) => [i + 1].concat(cols.map((x) => x[1](c)))),
        { fontSize: 8, badgeCols: [6, 7], columnStyles: { 0: { cellWidth: 24, textColor: C.muted }, 1: { fontStyle: 'bold' }, 8: { cellWidth: f.tab === 'Retirado' ? 70 : 110 } } });
    });
    if (!list.length) { doc.setFontSize(10); doc.setTextColor(...C.muted); doc.text('No hay registros en esta lista.', 36, doc.__y); }
    pdfFinish(doc, f.tab === 'Pendiente' ? 'routers_falta_retirar' : 'routers_retirados');
  }
  function pdfPanel() {
    const now = new Date(), ym = today().slice(0, 7), mesTxt = MESES_L[now.getMonth()] + ' ' + now.getFullYear();
    const mes = DB.movimientos.filter((m) => (m.fecha || '').startsWith(ym));
    const sum = (l, t) => l.filter((m) => m.tipo === t).reduce((a, m) => a + m.monto, 0);
    const doc = pdfNew('Informe general', mesTxt); if (!doc) return;
    pdfSection(doc, 'Finanzas del mes · ' + mesTxt);
    pdfCards(doc, [{ label: 'Ingresos del mes', value: money(sum(mes, 'Ingreso')), color: C.sky }, { label: 'Egresos del mes', value: money(sum(mes, 'Egreso')), color: C.orange }, { label: 'Saldo del mes', value: money(sum(mes, 'Ingreso') - sum(mes, 'Egreso')), color: sum(mes, 'Ingreso') - sum(mes, 'Egreso') >= 0 ? C.green : C.red }, { label: 'Saldo total', value: money(sum(DB.movimientos, 'Ingreso') - sum(DB.movimientos, 'Egreso')), color: sum(DB.movimientos, 'Ingreso') - sum(DB.movimientos, 'Egreso') >= 0 ? C.navy : C.red }]);
    pdfSection(doc, 'Por método de pago · ' + mesTxt); metodoTable(doc, mes);
    const yy = today().slice(0, 4), fa = filasAnio(DB.movimientos, yy);
    pdfSection(doc, 'Año ' + yy + ' mes a mes');
    pdfTable(doc, anioHead, fa.rows, { foot: fa.foot, columnStyles: anioCols, fontSize: 8 });
    const cnt = (e) => DB.clientes.filter((c) => c.estado === e).length;
    const pen = DB.clientes.filter(esPend), ret = DB.clientes.filter(esRet).length;
    pdfSection(doc, 'Clientes y routers');
    pdfCards(doc, [{ label: 'Activos', value: String(cnt('Activo')), color: C.green }, { label: 'Cancelados', value: String(cnt('Cancelado')), color: C.red }, { label: 'Bloqueados', value: String(cnt('Bloqueado')), color: C.orange }, { label: 'Total clientes', value: String(DB.clientes.length), color: C.navy },
      { label: 'Routers por retirar', value: String(pen.length), color: C.orange }, { label: 'Routers retirados', value: String(ret), color: C.green }, { label: 'Avance de retiro', value: (pen.length + ret ? Math.round(ret * 100 / (pen.length + ret)) : 0) + '%', color: C.sky }]);
    if (pen.length) {
      pdfSection(doc, 'Routers que falta retirar (' + pen.length + ')');
      pdfTable(doc, ['#', 'Cliente', 'Dirección', 'Barrio', 'Teléfono', 'Estado'], pen.slice().sort((a, b) => (a.zona || '').localeCompare(b.zona || '') || a.nombre.localeCompare(b.nombre)).map((c, i) => [i + 1, c.nombre, c.direccion || '—', c.zona || '—', c.telefono || '—', c.estado]),
        { fontSize: 8, badgeCols: [5], columnStyles: { 0: { cellWidth: 24, textColor: C.muted }, 1: { fontStyle: 'bold' } } });
    }
    pdfFinish(doc, 'informe_general');
  }

  /* ---------------- Exportar ---------------- */
  const cliRow = (c) => ({ 'Código': c.codigo, 'Nombre': c.nombre, 'Documento': c.documento, 'Teléfono': c.telefono, 'Dirección': c.direccion, 'Zona': c.zona, 'Plan': c.plan, 'Cuota': c.cuota || '', 'Vencimiento': c.vencimiento || '', 'Estado': c.estado, 'Fecha estado': fdate(c.fechaEstado).replace('—', ''), 'Router': c.router, 'Fecha retiro': fdate(c.fechaRetiro).replace('—', ''), 'Observación': c.observacion });
  const movRow = (m) => ({ 'Fecha': fdate(m.fecha), 'Tipo': m.tipo, 'Concepto': m.concepto, 'Categoría': m.categoria, 'Cliente': m.cliente, 'Método': m.metodo, 'Grupo': grupoMetodo(m), 'Monto': m.monto });
  function exportXLSX(sheets, name) {
    const wb = XLSX.utils.book_new();
    sheets.forEach(([title, rows]) => {
      const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{}]);
      const keys = rows.length ? Object.keys(rows[0]) : [];
      ws['!cols'] = keys.map((k) => ({ wch: Math.min(40, Math.max(k.length, ...rows.slice(0, 200).map((r) => String(r[k] == null ? '' : r[k]).length)) + 2) }));
      XLSX.utils.book_append_sheet(wb, ws, title.slice(0, 31));
    });
    XLSX.writeFile(wb, name + '_' + today() + '.xlsx');
  }
  function download(name, text, type) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------------- Acciones (delegación) ---------------- */
  function setRouter(ids, val) {
    ids.forEach((id) => { const c = DB.clientes.find((x) => x.id === id); if (c) { c.router = val; c.fechaRetiro = val === 'Retirado' ? today() : ''; } });
    save();
  }
  document.addEventListener('click', (e) => {
    const pg = e.target.closest('[data-page]');
    if (pg && !pg.disabled) { const k = pg.dataset.page; UI[k].page = Number(pg.dataset.p); UI[k].refresh(); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.dataset.id, act = b.dataset.act;
    switch (act) {
      case 'go-import': location.hash = '#importar'; break;
      case 'ver-anio': UI.mov = Object.assign(UI.mov, { anio: today().slice(0, 4), mes: '', page: 1 }); break;
      case 'kpi-go': if (b.dataset.link === 'clientes') { UI.cli.tab = b.dataset.tab; UI.cli.page = 1; } else { UI.rou.tab = b.dataset.tab; UI.rou.page = 1; UI.rou.sel.clear(); } location.hash = '#' + b.dataset.link; break;
      case 'new-mov': movForm(); break;
      case 'edit-mov': movForm(DB.movimientos.find((m) => m.id === id)); break;
      case 'del-mov': confirmBox('Eliminar movimiento', 'Esta acción no se puede deshacer.', 'Eliminar', () => { DB.movimientos = DB.movimientos.filter((m) => m.id !== id); save(); render(); toast('Movimiento eliminado'); }); break;
      case 'mov-clear': UI.mov = Object.assign(UI.mov, { q: '', tipo: '', anio: '', mes: '', met: '', page: 1 }); render(); break;
      case 'new-cli': cliForm(); break;
      case 'edit-cli': cliForm(DB.clientes.find((c) => c.id === id)); break;
      case 'del-cli': confirmBox('Eliminar cliente', 'Esta acción no se puede deshacer.', 'Eliminar', () => { DB.clientes = DB.clientes.filter((c) => c.id !== id); save(); render(); toast('Cliente eliminado'); }); break;
      case 'cli-tab': UI.cli.tab = b.dataset.tab; UI.cli.page = 1; render(); break;
      case 'rou-tab': UI.rou.tab = b.dataset.tab; UI.rou.page = 1; UI.rou.sel.clear(); render(); break;
      case 'ret': setRouter([id], 'Retirado'); UI.rou.sel.delete(id); render(); toast('Router marcado como retirado'); break;
      case 'unret': setRouter([id], 'Pendiente'); UI.rou.sel.delete(id); render(); toast('Router vuelto a pendiente'); break;
      case 'bulk-ret': { const n = UI.rou.sel.size; setRouter([...UI.rou.sel], 'Retirado'); UI.rou.sel.clear(); render(); toast(n + ' routers marcados como retirados'); break; }
      case 'bulk-unret': { const n = UI.rou.sel.size; setRouter([...UI.rou.sel], 'Pendiente'); UI.rou.sel.clear(); render(); toast(n + ' routers vueltos a pendiente'); break; }
      case 'imp-tipo': UI.imp.tipo = b.dataset.tipo; if (UI.imp.wb) loadSheet(); renderImp($('#view')); break;
      case 'tpl-cli': exportXLSX([['Clientes', [{ 'Código': '1001', 'Nombre': 'Juan Pérez', 'CI': '1234567', 'Teléfono': '0981 123456', 'Dirección': 'Calle 1 c/ Calle 2', 'Barrio': 'Centro', 'Plan': '50 Mbps', 'Estado': 'Cancelado', 'Fecha': '15/11/2026', 'Router': 'Pendiente', 'Fecha retiro': '', 'Observación': '' }, { 'Código': '1002', 'Nombre': 'María Gómez', 'CI': '2345678', 'Teléfono': '0982 654321', 'Dirección': 'Av. Principal 123', 'Barrio': 'San José', 'Plan': '30 Mbps', 'Estado': 'Bloqueado', 'Fecha': '20/11/2026', 'Router': 'Retirado', 'Fecha retiro': '22/11/2026', 'Observación': 'Falta de pago' }]]], 'plantilla_clientes'); break;
      case 'tpl-mov': exportXLSX([['Movimientos', [{ 'Fecha': '01/11/2026', 'Tipo': 'Ingreso', 'Concepto': 'Cobro mensualidad', 'Categoría': 'Mensualidad', 'Cliente': 'Juan Pérez', 'Método': 'Efectivo', 'Monto': 150000 }, { 'Fecha': '05/11/2026', 'Tipo': 'Egreso', 'Concepto': 'Compra de cable', 'Categoría': 'Materiales', 'Cliente': '', 'Método': 'Transferencia', 'Monto': 450000 }]]], 'plantilla_movimientos'); break;
      case 'pdf-mov': pdfMov(); break;
      case 'pdf-cli': pdfCli(); break;
      case 'pdf-rou': pdfRou(); break;
      case 'pdf-panel': pdfPanel(); break;
      case 'exp-mov': exportXLSX([['Movimientos', filteredMov().map(movRow)]], 'movimientos'); break;
      case 'exp-cli': exportXLSX([[UI.cli.tab === 'todos' ? 'Clientes' : UI.cli.tab + 's', filteredCli().map(cliRow)]], 'clientes_' + (UI.cli.tab === 'todos' ? 'todos' : UI.cli.tab.toLowerCase() + 's')); break;
      case 'exp-rou': exportXLSX([['Falta retirar', DB.clientes.filter(esPend).map(cliRow)], ['Ya retirados', DB.clientes.filter(esRet).map(cliRow)]], 'routers'); break;
      case 'exp-all': exportXLSX([['Movimientos', DB.movimientos.map(movRow)], ['Cancelados', DB.clientes.filter((c) => c.estado === 'Cancelado').map(cliRow)], ['Bloqueados', DB.clientes.filter((c) => c.estado === 'Bloqueado').map(cliRow)], ['Routers pendientes', DB.clientes.filter(esPend).map(cliRow)], ['Routers retirados', DB.clientes.filter(esRet).map(cliRow)], ['Todos los clientes', DB.clientes.map(cliRow)]], 'reporte_completo'); break;
      case 'save-cfg': DB.config.empresa = $('#aEmp').value.trim() || 'SPYNET Valenzuela'; DB.config.moneda = $('#aMon').value.trim() || 'Gs.'; save(); render(); toast('Ajustes guardados'); break;
      case 'archivar': {
        const y = $('#aAnio') && $('#aAnio').value; if (!y) { toast('No hay años anteriores para archivar', true); break; }
        const del = DB.movimientos.filter((m) => (m.fecha || '').startsWith(y));
        if (!del.length) { toast('No hay movimientos de ' + y, true); break; }
        confirmBox('Archivar año ' + y, `Se descargará un respaldo con los <b>${del.length}</b> movimientos de ${y} y luego se borrarán de este navegador. Si algún día los necesita de nuevo, use <b>Restaurar respaldo</b> con ese archivo: se vuelven a agregar sin borrar lo actual.`, 'Archivar', () => {
          download('archivo_movimientos_' + y + '.json', JSON.stringify({ archivo: y, config: DB.config, clientes: [], movimientos: del }, null, 1), 'application/json');
          DB.movimientos = DB.movimientos.filter((m) => !(m.fecha || '').startsWith(y)); save(); render(); toast('Año ' + y + ' archivado');
        }); break;
      }
      case 'backup': DB.config.lastBackup = today(); save(); download('respaldo_' + today() + '.json', JSON.stringify(DB, null, 1), 'application/json'); toast('Respaldo descargado'); break;
      case 'wipe': {
        const w = b.dataset.what;
        confirmBox('Borrar datos', w === 'todo' ? 'Se borrarán <b>todos</b> los clientes y movimientos.' : `Se borrarán todos los <b>${w}</b>.`, 'Borrar', () => {
          if (w !== 'movimientos') DB.clientes = []; if (w !== 'clientes') DB.movimientos = []; save(); render(); toast('Datos borrados');
        }); break;
      }
    }
  });

  /* ---------------- Inicio ---------------- */
  load();
  paintIcons();
  go();
})();