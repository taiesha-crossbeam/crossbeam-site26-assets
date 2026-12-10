/* ============================================================
   APP AREA: ATTRIBUTION (js/xb/attribution.js)
   Attribute page (/attribution): Recommendations carousel, All
   Opportunities toolbar (search + Sales Stage / Partners / Date Range /
   Amount Range), metric tiles, the opportunities table, and the
   attribution drawer (Opportunity tab with the Select Partner
   multiselect, Sourced / Influenced segments and Save; Activity tab with
   the Activity Timeline).
   Recreated from the live app (reference snapshots attribution,
   attr-drawer-empty, attr-partner-dd, attr-drawer-filled,
   attr-drawer-activity, Oct 2026); every value measured with
   tools/measure.py and the app's own CSS (reference/app-css:
   AttributionPage, AttributionDrawer*, AttributionDrawerTimelineTab,
   BittsCarousel, BittsTable). The Activity Timeline partner menu and the
   Gong call event are not in the live snapshots: they follow the Navattic
   captures (r3/shots/attribution-hub/07, gong-activity-timeline/19) in the
   current timeline style.
   Sample data: the live CrowdBlossom snapshot (opportunities, partners).
   The Navattic story's "Bozer Enterprises" / "Audiowolf" are mapped to the
   CrowdBlossom opportunity Halcyon Grove Media and partner Surfzer (DEMO below).
   Styles: css/xb/attribution.css (prefix xb-at-). Options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ICONS = window.XB_ICONS = window.XB_ICONS || {};
  /* fad party-horn, fad buildings, far circle-xmark: path data copied from the app's own svgs
     (attr-drawer-activity, attribution, attr-drawer-filled snapshots); duotone: [40% layer, primary] */
  ICONS['xb-at-party-horn'] = [512, 512, ['M32 32a32 32 0 1 0 64 0A32 32 0 1 0 32 32zm3.9 346.5c32.5 32.5 65.1 65.1 97.6 97.6c11-4.1 21.9-8.2 32.9-12.3C127 424.4 87.6 385 48.2 345.6c-4.1 11-8.2 21.9-12.3 32.9zm34.9-93.1c51.9 51.9 103.9 103.9 155.8 155.8l32.9-12.3L83.1 252.5c-4.1 11-8.2 21.9-12.3 32.9zM167 119c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l8.3-8.3C233.6 120.3 249 88.3 252.8 54l3-27.4c1.5-13.2-8-25-21.2-26.5c-.9-.1-1.8-.1-2.7-.1c-12.1 0-22.5 9.1-23.8 21.4l-3 27.4c-2.6 23.5-13.1 45.4-29.8 62.1L167 119zm94.6 96.5c8.6 10.1 23.7 11.4 33.8 2.8l10-8.5c5.8-4.9 13.2-7.5 20.7-7.3c42.5 1.1 78.3-31.7 80.8-74.2l1.8-30c1-16.6 15-29.4 31.6-29c19.4 .5 38.2-6.1 53-18.6l10-8.5c10.1-8.6 11.4-23.7 2.8-33.8s-23.7-11.4-33.8-2.8l-10 8.5c-5.8 4.9-13.2 7.5-20.7 7.3c-42.5-1.1-78.3 31.7-80.8 74.2l-1.8 30c-1 16.6-15 29.4-31.6 29c-19.4-.5-38.2 6.1-53 18.6l-10 8.5c-10.1 8.6-11.4 23.7-2.8 33.8zM359 311c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l8.3-8.3c16.7-16.7 38.6-27.2 62.1-29.8l27.4-3c12.3-1.4 21.4-11.8 21.4-23.8c0-.9 0-1.8-.1-2.7c-1.5-13.2-13.3-22.7-26.5-21.2l-27.4 3c-34.3 3.8-66.3 19.2-90.7 43.6L359 311zm89-151a32 32 0 1 0 64 0 32 32 0 1 0 -64 0zm0 288a32 32 0 1 0 64 0 32 32 0 1 0 -64 0z', 'M121.2 192.7c10.6-2.3 21.7 1 29.4 8.6l160 160c7.7 7.7 10.9 18.8 8.6 29.4s-9.9 19.4-20 23.2l-39.7 14.9L83.1 252.5 98 212.8c3.8-10.2 12.6-17.7 23.2-20zM70.8 285.4L226.6 441.2l-60.2 22.6L48.2 345.6l22.6-60.2zm62.7 190.7L43.2 510c-11.7 4.4-25 1.5-33.9-7.3S-2.4 480.5 2 468.8l33.8-90.3 97.6 97.6z']];
  ICONS['xb-at-buildings'] = [512, 512, ['M0 192L0 448c0 35.3 28.7 64 64 64l192 0 192 0c35.3 0 64-28.7 64-64l0-256 0-128c0-35.3-28.7-64-64-64L256 0c-35.3 0-64 28.7-64 64l0 64L64 128c-35.3 0-64 28.7-64 64zm64 16c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM384 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32z', 'M256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM80 192l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM272 320c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0zM80 288l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm304 16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zM400 64l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM256 208l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zm144 16c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0z']];
  ICONS['xb-at-circle-xmark'] = [512, 512, 'M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z'];

  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  function lg(f){ return ROOT + 'assets/app/logos/' + f; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function money(n){ return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function num(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- partners (attr-partner-dd snapshot: option order and tags) ---------- */
  var PARTNERS = [
    { name: 'Frostmere', logo: 'frostmere.svg', tag: ['Open Data Partner', 'info'] },
    { name: 'AcmeCo', logo: 'acmeco.offline.com.jpg', tag: ['Offline Partner', 'neutral'] },
    { name: 'Bozala', logo: 'bozala.svg' },
    { name: 'Holver', logo: 'holver.svg' },
    { name: 'Northgale', logo: 'northgale.svg', tag: ['Open Data Partner', 'info'] },
    { name: 'Tidewell', logo: 'tidewell.svg', tag: ['Open Data Partner', 'info'] },
    { name: 'Surfzer', logo: 'surfzer.svg' },
    { name: 'Yaarde', logo: 'yaarde.svg' }
  ];
  function partner(name){ for(var i = 0; i < PARTNERS.length; i++){ if(PARTNERS[i].name === name) return PARTNERS[i]; } return { name: name }; }
  function src(x){ return !x ? '' : (/[\/:]/.test(x) ? x : lg(x)); }

  /* ---------- atoms ---------- */
  /* Bitts avatar (square, white inset ring): size 'sm' 24 | 'md' 32 | 'xs' 16. o.logo file, o.initials (info colours), else buildings icon */
  function avatar(o, size){
    size = size || 'md';
    if(o && o.logo) return '<span class="xb-at-av xb-at-av--' + size + '"><img src="' + src(o.logo) + '" alt=""></span>';
    if(o && o.initials) return '<span class="xb-at-av xb-at-av--' + size + ' xb-at-av--ini">' + esc(o.initials) + '</span>';
    return '<span class="xb-at-av xb-at-av--' + size + ' xb-at-av--org' + (o && o.unavailable ? ' is-unavail' : '') + '">' + I('xb-at-buildings') + '</span>';
  }
  /* Bitts tag x-small: kind 'upsell' (Sourced, amount pill) | 'info' (Influenced) | 'neutral' (Review Attribution) */
  function tag(label, kind, o){
    o = o || {};
    return '<span class="xb-at-tag xb-at-tag--' + kind + '"' + t(o.t) + '>' + (o.icon ? I(o.icon) : '') + '<span>' + esc(label) + '</span></span>';
  }
  /* avatar stack (BittsAvatarStack small 24 / medium 32): names or {logo} objects, o.max visible before "+n" */
  function stack(list, size, max){
    max = max || 5;
    var shown = list.slice(0, max), more = list.length - shown.length;
    return '<span class="xb-at-stack xb-at-stack--' + (size || 'sm') + '">' + shown.map(function(p){
      var d = typeof p === 'string' ? (p === '?' ? {} : partner(p)) : p;
      return avatar(d, size || 'sm');
    }).join('') + (more > 0 ? '<span class="xb-at-stack__more">+' + more + '</span>' : '') + '</span>';
  }
  function cb(on){ return '<span class="xb-at-cb' + (on ? ' is-on' : '') + '"></span>'; }

  /* ---------- sample data ---------- */
  /* Recommendations (attribution snapshot, 11 cards in 3 pages of 4) [account, opportunity, logo | {initials}, amount, due] */
  var RECS = [
    ['Ravelstone', 'Ravelstone Integrations', null, 50000, 'Today'],
    ['Acme', 'Acme - 600 Widgets', { initials: 'A-' }, 7000, 'Tomorrow'],
    ['Staffwell', 'Staffwell Implementation', null, 25000, 'in 6 days'],
    ['Marlowe Metrics', 'Marlowe Metrics Value Added Services', null, 45000, 'in 13 days'],
    ['Quickwren', 'Quickwren Implementation', null, 50000, 'in 20 days'],
    ['Foliant', 'Foliant Implementation', null, 50000, 'in 20 days'],
    ['Linguera', 'Linguera Renewal', null, 35000, 'in 20 days'],
    ['Leadmere', 'Leadmere Implementation', null, 25000, 'in 21 days'],
    ['Grand Hotels & Resorts Ltd', 'Grand Hotels Guest Portable Generators', null, 25000, 'in 27 days'],
    ['Acme', 'Acme - 200 Widgets', { initials: 'A-' }, 20000, 'in 27 days'],
    ['Tallmere Energy', 'Tallmere Refinery Generators', null, 27000, 'in 27 days']
  ].map(function(r, i){
    var id = slug(r[0]) + (r[0] === 'Acme' ? '-' + slug(r[1]).replace(/^acme-/, '') : '');
    return { id: id, name: r[0], opp: r[1], logo: typeof r[2] === 'string' ? r[2] : null, initials: r[2] && r[2].initials, amount: r[3], due: r[4] };
  });

  /* All Opportunities (attribution snapshot, first 20 rows, Closed Date sort)
     [account, opportunity, logo | {initials}, partners ('?' = partner shown as the buildings fallback), attribution, amount, stage, closed] */
  var RAW = [
    ['Tamworth Growth', 'Tamworth Growth Implementation', null, ['Surfzer', 'Bozala', 'Holver', '?', '?'], ['Sourced', 'Influenced'], 25000, 'Qualification', '31 Dec 2026'],
    ['Mockingdale Media', 'Mockingdale Media Implementation', null, ['Yaarde'], ['Influenced'], 50000, 'Value Proposition', '31 Dec 2026'],
    ['Everholt', 'Everholt Integrations', null, ['AcmeCo'], ['Sourced'], 100000, 'Negotiation', '31 Dec 2026'],
    ['Amberley Financial', 'Amberley Financial Integrations', null, ['?', 'AcmeCo', 'Bozala', '?', '?', '?', '?'], ['Influenced'], 25000, 'Proposal', '31 Dec 2026'],
    ['Cobaltine', 'Cobaltine Custom Project', 'cobaltine.svg', ['Surfzer'], ['Sourced'], 50000, 'Value Proposition', '31 Dec 2026'],
    ['Halcyon Grove Media', 'Halcyon Grove Media Implementation', 'halcyon.svg', [], [], 25000, 'Qualification', '16 Dec 2026'],
    ['Brindlewood', 'Premium Tier', 'brindlewood.svg', ['Bozala'], ['Sourced'], 150000, 'Value Proposition', '16 Dec 2026'],
    ['Cloudmere', 'Cloudmere - 2,000 Widgets', 'tidewell.svg', [], [], 20000, 'Value Proposition', '16 Dec 2026'],
    ['Stockwell', 'Stockwell Value Added Services', null, ['Bozala'], ['Influenced'], 60000, 'Value Proposition', '16 Dec 2026'],
    ['Halvorn', 'Halvorn Lab Generators', 'halvorn.svg', ['Bozala'], ['Influenced'], 60000, 'Prospecting', '16 Dec 2026'],
    ['Vice President', 'Vice President Services Retainer', { initials: 'VP' }, [], [], 50000, 'Qualification', '15 Dec 2026'],
    ['Penmark Pay', 'Penmark Pay Integrations', null, [], [], 25000, 'Value Proposition', '15 Dec 2026'],
    ['Wrenfield Digital', 'Wrenfield Digital Integrations', null, ['Bozala'], ['Sourced'], 25000, 'Qualification', '15 Dec 2026'],
    ['Quintel Chat', 'Quintel Chat Implementation', null, ['Surfzer', 'Holver'], ['Influenced'], 25000, 'Proposal', '15 Dec 2026'],
    ['Bramblefield Digital', 'Bramblefield Digital Custom Project', null, ['Holver', 'Bozala'], ['Sourced', 'Influenced'], 25000, 'Value Proposition', '15 Dec 2026'],
    ['Velloro', 'Velloro Services Retainer', null, ['Holver', 'Bozala', '?'], ['Influenced'], 50000, 'Proposal', '15 Dec 2026'],
    ['Express Logistics and Transport', 'Express Logistics Portable Truck Generators', { initials: 'EL' }, ['Bozala'], ['Influenced'], 8000, 'Value Proposition', '9 Dec 2026'],
    ['Galavant Events', 'Galavant Events Custom Project', null, [], [], 25000, 'Value Proposition', '9 Dec 2026'],
    ['Sellbright', 'Sellbright Implementation', null, [], [], 50000, 'Value Proposition', '9 Dec 2026'],
    ['Yarrowby', 'Yarrowby Implementation', null, [], [], 25000, 'Prospecting', '9 Dec 2026']
  ];
  var ROWS = RAW.map(function(r){
    return { id: slug(r[0]), name: r[0], opp: r[1], logo: typeof r[2] === 'string' ? r[2] : null, initials: r[2] && r[2].initials,
      partners: r[3], attr: r[4], amount: r[5], stage: r[6], close: r[7] };
  });

  /* metric tiles (attribution snapshot) */
  var METRICS = { sourced: 1893200, influenced: 2657500, unattributed: 5504100, ttc: '1,372 days', ttcTrend: 'down', ttcWithout: '1,013.6 days' };

  /* rows and metrics after a Save: attribution = { id, partners: [names], sourced: name | null, influenced: [names] } */
  function rowsWith(a, rows){
    return (rows || ROWS).map(function(r){
      if(r.id !== a.id) return r;
      var attr = [];
      if(a.sourced) attr.push('Sourced');
      if(a.influenced && a.influenced.length) attr.push('Influenced');
      return Object.assign({}, r, { partners: a.partners, attr: attr });
    });
  }
  function metricsWith(a, base){
    var m = Object.assign({}, base || METRICS), row = null;
    ROWS.forEach(function(r){ if(r.id === a.id) row = r; });
    var amt = a.amount != null ? a.amount : (row ? row.amount : 0);
    if(a.sourced) m.sourced += amt;
    if(a.influenced && a.influenced.length) m.influenced += amt;
    if(a.sourced || (a.influenced && a.influenced.length)) m.unattributed -= amt;
    return m;
  }

  /* ---------- page pieces ---------- */
  function recCard(r, tt){
    var id = 'at-rec-' + r.id;
    return '<div class="xb-at-card"' + t(tt[id] || id) + '>' +
      '<span class="xb-at-dismiss"' + t(id + '-dismiss') + '>' + I('x') + '</span>' +
      '<div class="xb-at-card__head">' + avatar(r, 'md') + '<span class="xb-at-card__amt">' + tag(num(r.amount), 'upsell', { icon: 'usd' }) + '</span></div>' +
      '<div class="xb-at-card__body"><h2>' + esc(r.name) + '</h2><p>' + esc(r.opp) + '</p>' +
        '<div class="xb-at-card__due">' + I('calendar') + '<span>' + esc(r.due) + '</span></div>' +
        '<button class="xb-at-btn-neutral"' + t(id + '-add') + '><span>Add Attribution</span></button></div>' +
    '</div>';
  }
  function carousel(o, tt){
    var recs = o.recs || RECS, per = 4, pages = o.recPages || Math.ceil(recs.length / per);
    var pg = Math.min(Math.max(o.recPage || 1, 1), pages);
    var shown = recs.slice((pg - 1) * per, pg * per);
    return '<div class="xb-at-carousel"' + t(tt.recommendations || 'at-recommendations') + '>' +
      '<div class="xb-at-carousel__head"><div><h2>Recommendations</h2><h3>These opportunities close in the next 30 days</h3></div>' +
        '<div class="xb-at-pager"><span class="xb-at-pgbtn' + (pg === 1 ? ' is-off' : '') + '"' + t('at-rec-prev') + '>' + I('chevron-left') + '</span>' +
          '<p' + t('at-rec-page') + '>' + pg + ' / ' + pages + '</p>' +
          '<span class="xb-at-pgbtn' + (pg === pages ? ' is-off' : '') + '"' + t('at-rec-next') + '>' + I('chevron-right') + '</span></div></div>' +
      '<div class="xb-at-cards">' + shown.map(function(r){ return recCard(r, tt); }).join('') + '</div>' +
    '</div>';
  }
  function filterBtn(label, icon, id){
    return '<button class="xb-at-fbtn"' + t(id) + '>' + I(icon) + '<span>' + esc(label) + '</span></button>';
  }
  function toolbar(o, tt){
    return '<div class="xb-at-bar">' +
      '<div class="xb-at-bar__l"><h2>All Opportunities</h2><span class="xb-at-gear"' + t(tt.metricsSettings || 'at-metrics-settings') + '>' + I('settings') + '</span></div>' +
      '<div class="xb-at-filters">' +
        '<div class="xb-at-search' + (o.search ? ' is-filled' : '') + '"' + t(tt.search || 'at-filter-search') + '>' + I('search') + '<span>' + esc(o.search || 'Search for an account') + '</span></div>' +
        filterBtn('Sales Stage', 'status', tt.salesStage || 'at-filter-sales-stage') +
        filterBtn('Partners', 'partner', tt.partners || 'at-filter-partners') +
        filterBtn('Date Range', 'calendar', tt.dateRange || 'at-filter-date-range') +
        filterBtn('Amount Range', 'usd', tt.amountRange || 'at-filter-amount-range') +
      '</div></div>';
  }
  function tile(key, value, label, icon, extra, o){
    var id = 'at-metric-' + key;
    return '<div class="xb-at-tile"' + t(id) + '>' +
      '<div class="xb-at-tile__top"><h2' + t(id + '-value') + '>' + value + '</h2>' + (extra && extra.trend ? '<span class="xb-at-trend">' + I('trend-' + extra.trend) + '</span>' : '') +
        '<span class="xb-at-tile__ic xb-at-tile__ic--' + key + '">' + I(icon) + '</span></div>' +
      '<div class="xb-at-tile__lbl"><p' + (extra && extra.without ? ' class="has-sub"' : '') + '>' + label + '</p></div>' +
      (extra && extra.without ? '<div class="xb-at-tile__sub"><span><strong>' + esc(extra.without) + '</strong> without partners</span></div>' : '') +
    '</div>';
  }
  function metrics(o){
    var m = o.metrics || METRICS;
    return '<div class="xb-at-metrics"' + t('at-metrics') + '>' +
      tile('sourced', money(m.sourced), 'Total Sourced', 'check-circle', null, o) +
      tile('influenced', money(m.influenced), 'Total Influenced', 'partner', null, o) +
      tile('unattributed', money(m.unattributed), 'Total Unattributed', 'exclamation-circle', null, o) +
      tile('ttc', esc(m.ttc), 'Time to Close with Partners', 'calendar', { trend: m.ttcTrend, without: m.ttcWithout }, o) +
    '</div>';
  }
  var COLS = [['Account', 'acc', 'sort'], ['Partner', 'ptn'], ['Attribution', 'att'], ['Amount', 'amt', 'sort'], ['Stage', 'stg'], ['Closed Date', 'cls', 'active']];
  function attrTags(a){
    if(!a || !a.length) return tag('Review Attribution', 'neutral');
    return a.map(function(x){ return tag(x, x === 'Sourced' ? 'upsell' : 'info'); }).join('');
  }
  function table(o, tt){
    var rows = o.rows || ROWS;
    var head = '<div class="xb-at-thead">' + COLS.map(function(c){
      return '<div class="xb-at-th xb-at-c--' + c[1] + (c[2] === 'active' ? ' is-sorted' : '') + '"' + t('at-col-' + slug(c[0])) + '><span>' + c[0] + '</span>' + (c[2] ? I('arrow-down') : '') + '</div>';
    }).join('') + '</div>';
    var body = rows.map(function(r, i){
      return '<div class="xb-at-tr' + (i % 2 ? '' : ' is-even') + '"' + t((tt.rows && tt.rows[r.id]) || ('at-row-' + r.id)) + '>' +
        '<div class="xb-at-td xb-at-c--acc"><div class="xb-at-acct">' + avatar(r, 'md') + '<div class="xb-at-acct__t"><b>' + esc(r.name) + '</b><span>' + esc(r.opp) + '</span></div></div></div>' +
        '<div class="xb-at-td xb-at-c--ptn"' + t('at-row-' + r.id + '-partners') + '>' + (r.partners && r.partners.length ? stack(r.partners, 'sm', 5) : '') + '</div>' +
        '<div class="xb-at-td xb-at-c--att"' + t('at-row-' + r.id + '-attribution') + '>' + attrTags(r.attr) + '</div>' +
        '<div class="xb-at-td xb-at-c--amt">' + money(r.amount) + '</div>' +
        '<div class="xb-at-td xb-at-c--stg">' + esc(r.stage) + '</div>' +
        '<div class="xb-at-td xb-at-c--cls">' + esc(r.close) + '</div>' +
      '</div>';
    }).join('');
    return '<div class="xb-at-table"' + t(tt.table || 'at-table') + '>' + head + '<div class="xb-at-tbody">' + body + '</div></div>';
  }

  /* Attribute page: the main area to the right of A.sidebar({ active: 'Attribution' }).
     o.recs / o.recPage / o.recPages   Recommendations cards (default RECS, page 1 of 3)
     o.search      text typed in "Search for an account"
     o.metrics     { sourced, influenced, unattributed (numbers), ttc, ttcTrend 'down'|'up', ttcWithout } (default METRICS;
                   after a save use A.attribution.metricsWith({ id, sourced, influenced }))
     o.rows        table rows (default ROWS; after a save use A.attribution.rowsWith({ id, partners, sourced, influenced }))
     o.scroll      px the page is scrolled down (430: metric tiles at the top; 600: Halcyon Grove Media, the demo row, mid-screen)
     o.drawer      html of A.attribution.drawer(...) (rendered over the whole canvas with the mask)
     o.t           data-t overrides: recommendations, search, salesStage, partners, dateRange, amountRange, metricsSettings, table, rows {id: dataT} */
  function page(o){
    o = o || {};
    var tt = o.t || {};
    return '<main class="xb-at"' + t(tt.page || 'at-page') + '><div class="xb-at-scroll"' + (o.scroll ? ' style="transform:translateY(-' + o.scroll + 'px)"' : '') + '>' +
      '<div class="xb-at-title"><h1>Attribute</h1><h2>Attribute revenue to your partners and identify high-performing partnerships</h2></div>' +
      '<div class="xb-at-bottom">' + carousel(o, tt) + toolbar(o, tt) + metrics(o) + table(o, tt) + '</div>' +
    '</div></main>' + (o.drawer || '');
  }

  /* ---------- drawer ---------- */
  /* Demo opportunity for the Navattic stories (Bozer Enterprises / Audiowolf mapped to Halcyon Grove Media / Surfzer) */
  var DEMO = {
    id: 'halcyon-grove-media', name: 'Halcyon Grove Media', logo: 'halcyon.svg', opp: 'Halcyon Grove Media Implementation', amount: '$25,000.00', close: 'Dec 16, 2026',
    recommended: ['Surfzer', 'Holver', 'AcmeCo'],
    events: [
      { when: '2 days ago', items: ['<b>Surfzer</b> was mentioned on a call with Halcyon Grove Media'] },
      { when: '6 days ago', items: ['<b>Surfzer</b> helped you with Halcyon Grove Media', '<b>Matt Brewer</b> added Halcyon Grove Media to static list <i>Unavailable</i>'] },
      { when: '19 days ago', items: ['<b>Holver</b> helped you with Halcyon Grove Media'] },
      { when: '63 days ago', items: ['Halcyon Grove Media became <b>Open Opportunities</b>'] },
      { when: '210 days ago', items: ['Halcyon Grove Media became <b>Prospects</b>'] }
    ]
  };
  /* Tamworth Growth: the live snapshot drawer (attr-drawer-filled / attr-drawer-activity); the list editor is a sample person */
  var TITAN = {
    id: 'tamworth-growth', name: 'Tamworth Growth', logo: null, opp: 'Tamworth Growth Implementation', amount: '$25,000.00', close: 'Dec 31, 2026',
    partners: [
      { name: 'Holver', role: 'influenced', off: true },
      { name: 'Bozala', role: 'influenced', off: true },
      { name: 'Surfzer', pops: 'Customers', popsMore: 1, role: 'sourced' },
      { unavailable: true, role: 'influenced', off: true },
      { unavailable: true, role: 'influenced', off: true }
    ],
    events: (function(){
      var rm = [], ad = [];
      for(var i = 0; i < 9; i++) rm.push('<b>Matt Brewer</b> removed Tamworth Growth from static list <i>Unavailable</i>');
      for(var j = 0; j < 10; j++) ad.push('<b>Matt Brewer</b> added Tamworth Growth to static list <i>Unavailable</i>');
      return [
        { when: '39 days ago', items: ['Tamworth Growth became <b>name</b>'] },
        { when: '104 days ago', items: ['<b>Holver</b> helped you with Tamworth Growth', '<b>Bozala</b> helped you with Tamworth Growth'] },
        { when: '370 days ago', items: ['Tamworth Growth is no longer <b>APAC Customers</b>', 'Tamworth Growth became <b>APAC Customers</b>'] },
        { when: '449 days ago', items: rm.concat(ad) },
        { when: '463 days ago', items: ['Tamworth Growth became <b>ABM List</b>'] }
      ];
    })()
  };
  /* Acme: the live empty drawer (attr-drawer-empty / attr-partner-dd) */
  var ACME = { id: 'acme-600-widgets', name: 'Acme', opp: 'Acme - 600 Widgets', amount: '$7,000.00', close: 'Oct 15, 2026', recommended: ['Tidewell', 'AcmeCo', 'Surfzer'], events: [] };

  function segment(p, pid){
    var role = p.role;
    return '<span class="xb-at-seg' + (p.off ? ' is-off' : '') + '">' +
      '<span class="xb-at-seg__b' + (role === 'sourced' ? ' is-on' : '') + '"' + t('at-' + pid + '-sourced') + '><span>Sourced</span></span>' +
      '<span class="xb-at-seg__b' + (role === 'influenced' ? ' is-on' : '') + '"' + t('at-' + pid + '-influenced') + '><span>Influenced</span></span></span>';
  }
  function partnerRow(p, i){
    var d = p.unavailable ? { unavailable: true } : partner(p.name);
    var pid = p.unavailable ? 'unavailable-' + i : slug(p.name);
    return '<div class="xb-at-prow"' + t('at-partner-' + pid) + '>' + avatar(d, 'md') +
      '<div class="xb-at-prow__id"><p class="' + (p.unavailable ? 'is-unavail' : '') + '">' + esc(p.unavailable ? 'Unavailable' : p.name) + '</p>' +
        (p.pops ? '<div class="xb-at-prow__pop"><span>' + esc(p.pops) + '</span>' + (p.popsMore ? '<span>+' + p.popsMore + '</span>' : '') + '</div>' : '') + '</div>' +
      segment(p, pid) +
      '<span class="xb-at-del' + (p.unavailable ? ' is-off' : '') + '"' + t('at-' + pid + '-remove') + '>' + I('delete') + '</span></div>';
  }
  function chip(p){
    var d = partner(p.name);
    return '<span class="xb-at-chip"' + t('at-chip-' + slug(p.name)) + '>' + avatar(d, 'xs') + '<span>' + esc(p.name) + '</span>' + I('x') + '</span>';
  }
  function partnerMenu(o, chosen){
    var opts = o.options || PARTNERS;
    if(o.query) opts = opts.filter(function(p){ return p.name.toLowerCase().indexOf(o.query.toLowerCase()) === 0; });
    return '<div class="xb-at-dd xb-anim-fade"' + t('at-partner-menu') + '><div class="xb-at-dd__list">' + opts.map(function(p){
      var on = chosen.indexOf(p.name) > -1;
      return '<div class="xb-at-opt' + (o.menuActive === p.name ? ' is-active' : '') + '"' + t('at-opt-' + slug(p.name)) + '>' + cb(on) + avatar(p, 'xs') +
        '<span class="xb-at-opt__n">' + esc(p.name) + '</span>' + (p.tag ? tag(p.tag[0], p.tag[1]) : '') + '</div>';
    }).join('') + '</div></div>';
  }
  function opportunityTab(d, o){
    var ps = o.partners || d.partners || [];
    var chosen = ps.filter(function(p){ return !p.unavailable; }).map(function(p){ return p.name; });
    var sel = '<div class="xb-at-msel' + (o.partnerMenu ? ' is-open' : '') + (ps.length ? ' has-chips' : '') + '"' + t('at-partner-select') + '>' +
      (ps.length ? '<span class="xb-at-msel__chips">' + ps.filter(function(p){ return !p.unavailable; }).map(chip).join('') + (o.query ? '<span class="xb-at-msel__q">' + esc(o.query) + '</span>' : '') + '</span><span class="xb-at-msel__clr">' + I('xb-at-circle-xmark') + '</span>'
        : (o.query ? '<span class="xb-at-msel__q">' + esc(o.query) + '</span>' : '<span class="xb-at-msel__ph">Select Partner</span>')) +
    '</div>';
    var list = ps.length ? '<div class="xb-at-prows">' + ps.map(partnerRow).join('') + '</div>'
      : '<div class="xb-at-none"' + t('at-empty') + '>' + stack(o.emptyLogos || d.recommended || ['Salesforce', 'AcmeCo', 'Surfzer'], 'md') + '<p>Find the right partner(s) to attribute to</p></div>';
    var dirty = o.saveOn != null ? o.saveOn : ps.some(function(p){ return !p.off && p.role; });
    return '<div class="xb-at-otab">' +
      '<div class="xb-at-info">' +
        '<div class="xb-at-deal"' + t('at-opp-amount') + '><span class="xb-at-deal__ic">' + I('opportunity') + '</span><div><p class="xb-at-deal__amt">' + esc(d.amount) + '</p><p class="xb-at-deal__lbl">Opportunity Amount</p></div></div>' +
        '<label class="xb-at-info__lbl">Opportunity Name</label>' +
        '<div class="xb-at-info__crm"><p' + t('at-opp-name') + '>' + esc(d.opp) + '</p><a class="xb-at-link"' + t('at-salesforce-link') + '>Salesforce' + I('open-link') + '</a></div>' +
        '<p class="xb-at-info__date">Close Date - ' + esc(d.close) + '</p>' +
      '</div>' +
      '<div class="xb-at-divider"></div>' +
      '<div class="xb-at-pick"><div class="xb-at-msel-w">' + sel + (o.partnerMenu ? partnerMenu(o, chosen) : '') + '</div>' + list + '</div>' +
      '<footer class="xb-at-foot"><button class="xb-at-save' + (dirty ? '' : ' is-off') + '"' + t('at-save') + '><span>Save</span></button></footer>' +
    '</div>';
  }
  function timelineMenu(o, d){
    var names = ['All Partners'].concat(o.timelinePartners || ['Holver', 'Bozala', 'Surfzer']);
    var val = o.timelineFilter || 'All Partners';
    return '<div class="xb-at-dd xb-at-dd--tl xb-anim-fade"' + t('at-timeline-menu') + '><div class="xb-at-dd__list">' + names.map(function(n){
      var p = partner(n);
      return '<div class="xb-at-opt xb-at-opt--s' + (n === val ? ' is-active' : '') + '"' + t('at-tl-opt-' + slug(n)) + '>' + (n === 'All Partners' ? '' : avatar(p, 'xs')) +
        '<span class="xb-at-opt__n">' + esc(n) + '</span>' + (n === val ? I('check') : '') + '</div>';
    }).join('') + '</div></div>';
  }
  function activityTab(d, o){
    var groups = o.events || d.events || [];
    if(o.timelineFilter && o.timelineFilter !== 'All Partners'){
      var f = o.timelineFilter;
      groups = groups.map(function(g){ return { when: g.when, items: g.items.filter(function(x){ return x.indexOf('<b>' + f + '</b>') > -1; }) }; }).filter(function(g){ return g.items.length; });
    }
    var n = 0;
    var body = groups.length ? '<div class="xb-at-tl">' + groups.map(function(g){
      return '<div class="xb-at-tl__g"><div class="xb-at-tl__d"><h2>' + esc(g.when) + '</h2></div>' + g.items.map(function(x){
        var id = 'at-event-' + (n++);
        return '<div class="xb-at-ev"' + t(id) + '><i class="xb-at-ev__dot"></i><p>' + x + '</p></div>';
      }).join('') + '</div>';
    }).join('') + '<div class="xb-at-tl__end">' + I('xb-at-party-horn') + '<p>You&#39;ve reached the end of this timeline</p></div></div>'
      : '';
    return '<div class="xb-at-atab"' + t('at-timeline') + '>' +
      '<header><h2>Activity Timeline</h2><div class="xb-at-tlsel-w"><div class="xb-at-tlsel' + (o.timelineMenu ? ' is-open' : '') + '"' + t('at-timeline-filter') + '><span>' + esc(o.timelineFilter || 'All Partners') + '</span>' + I('chevron-down') + '</div>' +
        (o.timelineMenu ? timelineMenu(o, d) : '') + '</div></header>' + body + '</div>';
  }
  /* Attribution drawer (600px, right side, mask over the whole canvas).
     o.data         opportunity { name, logo | initials, opp, amount '$25,000.00', close 'Dec 9, 2026', recommended [names], partners, events }
                    (default DEMO: Halcyon Grove Media; also A.attribution.TITAN and ACME from the live snapshots)
     o.tab          'opportunity' | 'activity'
     o.partners     selected partners [{ name, role 'sourced'|'influenced'|null, pops 'Customers', popsMore n, off (Sourced / Influenced locked), unavailable (partner no longer visible; remove disabled) }]
                    (one Sourced max, any number Influenced). Empty shows the "Find the right partner(s)" state with o.emptyLogos (default data.recommended)
     o.partnerMenu  Select Partner dropdown open; o.menuActive highlighted option; o.query typed text (filters options); o.options [{name, logo, tag}]
     o.saveOn       Save enabled (default: any unlocked partner has a role)
     o.events       timeline groups [{ when: '2 days ago', items: [html phrases, <b> bold names, <i> hidden list names] }]
     o.timelineFilter  'All Partners' | partner name;  o.timelineMenu  partner filter open; o.timelinePartners [names]
     o.anim         slide in (first render) */
  function drawer(o){
    o = o || {};
    var d = o.data || DEMO, tab = o.tab || 'opportunity';
    return '<div class="xb-at-mask' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<aside class="xb-at-drawer' + (o.anim ? ' xb-at-anim' : '') + '"' + t(o.t || 'at-drawer') + '>' +
        '<header class="xb-at-dhead">' + avatar(d, 'md') + '<div class="xb-at-dhead__n"><a>' + esc(d.name) + '</a></div>' +
          '<span class="xb-at-dclose"' + t('at-drawer-close') + '>' + I('x') + '</span></header>' +
        '<div class="xb-at-tabs">' + [['opportunity', 'Opportunity', 'opportunity'], ['activity', 'Activity', 'time']].map(function(x){
          return '<span class="xb-at-tab' + (x[0] === tab ? ' is-on' : '') + '"' + t('at-tab-' + x[0]) + '>' + I(x[2]) + '<span>' + x[1] + '</span></span>';
        }).join('') + '</div>' +
        '<div class="xb-at-dbody">' + (tab === 'activity' ? activityTab(d, o) : opportunityTab(d, o)) + '</div>' +
      '</aside>';
  }

  A.attribution = {
    page: page, drawer: drawer, table: table, carousel: carousel, metrics: metrics, rowsWith: rowsWith, metricsWith: metricsWith,
    avatar: avatar, stack: stack, money: money,
    RECS: RECS, ROWS: ROWS, METRICS: METRICS, PARTNERS: PARTNERS, DEMO: DEMO, TITAN: TITAN, ACME: ACME
  };

  /* ---------- gallery ---------- */
  var G = function(name, fn){ A.gallery('Attribution', name, fn, { w: 1280, h: 800 }); };
  var P = function(o){ return A.sidebar({ active: 'Attribution' }) + page(o); };
  var DONE = { id: 'halcyon-grove-media', partners: ['Surfzer'], sourced: 'Surfzer', influenced: [] };
  var CHOSEN = [{ name: 'Surfzer', pops: 'Customers', popsMore: 1, role: 'sourced' }];
  G('Page: Recommendations, toolbar, metric tiles, table (live snapshot)', function(){ return P({}); });
  G('Page: Recommendations page 2 of 3', function(){ return P({ recPage: 2 }); });
  G('Page scrolled to the metric tiles and table (scroll 430)', function(){ return P({ scroll: 430 }); });
  G('Page scrolled to Halcyon Grove Media (scroll 600)', function(){ return P({ scroll: 600 }); });
  G('Drawer: Acme, empty (live attr-drawer-empty)', function(){ return P({ drawer: drawer({ data: ACME }) }); });
  G('Drawer: Acme, Select Partner menu open (live attr-partner-dd)', function(){ return P({ drawer: drawer({ data: ACME, partnerMenu: true, menuActive: 'AWS' }) }); });
  G('Drawer: Tamworth Growth, partners attributed (live attr-drawer-filled)', function(){ return P({ drawer: drawer({ data: TITAN }) }); });
  G('Drawer: Tamworth Growth, Activity tab (live attr-drawer-activity)', function(){ return P({ drawer: drawer({ data: TITAN, tab: 'activity' }) }); });
  G('Demo drawer: Halcyon Grove Media empty, recommended partners', function(){ return P({ scroll: 600, drawer: drawer({}) }); });
  G('Demo drawer: Halcyon Grove Media Activity tab with the Gong call mention', function(){ return P({ scroll: 600, drawer: drawer({ tab: 'activity' }) }); });
  G('Demo drawer: Activity partner filter open', function(){ return P({ scroll: 600, drawer: drawer({ tab: 'activity', timelineMenu: true }) }); });
  G('Demo drawer: Activity filtered to Surfzer', function(){ return P({ scroll: 600, drawer: drawer({ tab: 'activity', timelineFilter: 'Surfzer' }) }); });
  G('Demo drawer: typing "Sur" in Select Partner', function(){ return P({ scroll: 600, drawer: drawer({ partnerMenu: true, query: 'Sur', menuActive: 'Surfzer' }) }); });
  G('Demo drawer: Surfzer checked in the menu', function(){ return P({ scroll: 600, drawer: drawer({ partners: [{ name: 'Surfzer', pops: 'Customers', popsMore: 1 }], partnerMenu: true, menuActive: 'Surfzer' }) }); });
  G('Demo drawer: Surfzer added, no role yet (Save disabled)', function(){ return P({ scroll: 600, drawer: drawer({ partners: [{ name: 'Surfzer', pops: 'Customers', popsMore: 1 }] }) }); });
  G('Demo drawer: Surfzer Sourced (Save enabled)', function(){ return P({ scroll: 600, drawer: drawer({ partners: CHOSEN }) }); });
  G('Demo drawer: Surfzer Sourced, Holver Influenced', function(){ return P({ scroll: 600, drawer: drawer({ partners: CHOSEN.concat([{ name: 'Holver', pops: 'Customers', role: 'influenced' }]) }) }); });
  G('After Save: metrics up, Halcyon Grove Media attributed (scroll 430)', function(){ return P({ scroll: 430, metrics: metricsWith(DONE), rows: rowsWith(DONE) }); });
  G('After Save: Halcyon Grove Media row Sourced (scroll 600)', function(){ return P({ scroll: 600, rows: rowsWith(DONE) }); });
})();
