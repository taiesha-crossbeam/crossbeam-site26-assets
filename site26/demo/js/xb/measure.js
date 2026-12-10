/* ============================================================
   APP AREA: MEASURE (js/xb/measure.js)
   Performance Dashboard (route /measure/ecosystem): Open, Closed, Team and
   Partners tabs, the simple filter buttons with the Account Owner checklist
   popover, metric cards, donut rings, the closed-won stacked bar, the Team
   charts and the AG Grid tables (missed opportunities, user engagement,
   engagement impact, partner leaderboard).
   Recreated from the live app (reference snapshots measure-open, measure-closed,
   measure-team, measure-partners, measure-owner-dropdown, Oct 2026); every value
   measured with tools/measure.py. Canvas charts and grid cell renderers are not
   in the snapshots: those are built from the Navattic captures
   (reference/navattic/r2/shots/marketing-demo/11, 13, 16 and performance-dashboard/05),
   which were taken at 75% zoom (all pixel values divided by 0.75).
   Styles: css/xb/measure.css. Pure functions: options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;

  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  function lg(f){ return ROOT + 'assets/app/logos/' + f; }
  var ORG = { holver: lg('holver.svg'), bozala: lg('bozala.svg'), yaarde: lg('yaarde.svg'), surfzer: lg('surfzer.svg'),
    aws: lg('frostmere.svg'), salesforce: lg('tidewell.svg'), microsoft: lg('northgale.svg'), acmeco: lg('acmeco.offline.com.jpg') };

  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function logoSrc(x){ return !x ? '' : (ORG[x] || (/[\/:]/.test(x) ? x : lg(x))); }
  function pick(o, k, d){ return o && o[k] != null ? o[k] : d; }

  /* ---------- atoms ---------- */
  /* dotted-underline tooltip trigger (bitts-tooltip inline). cls: extra text classes (e.g. 'xb-me-tt--n' for neutral-text colour) */
  function tt(text, cls){ return '<span class="xb-me-tt' + (cls ? ' ' + cls : '') + '">' + esc(text) + '</span>'; }
  function link(){ return '<a class="xb-me-link">How we track it' + I('open-link') + '</a>'; }
  /* BittsFilterButton, simple medium. o = { icon, label, value, count, active, open, kind: 'simple' | 'default', t } */
  function fbtn(o){
    var cls = 'xb-me-fbtn' + (o.active ? ' is-active' : '') + (o.open ? ' is-open' : '');
    return '<button class="' + cls + '"' + t(o.t) + '>' + I(o.icon || 'person') +
      '<span><span class="xb-me-fbtn__l">' + esc(o.label || '') + '</span><span class="xb-me-fbtn__v">' + esc(o.value || '') + '</span></span>' +
      (o.count ? '<span class="xb-me-count">' + o.count + '</span>' : '') + '</button>';
  }
  /* time period button (upsell outline, small) */
  function timeBtn(label, id){ return '<button class="xb-me-time"' + t(id) + '>' + I('calendar') + '<span>' + esc(label || 'This quarter') + '</span></button>'; }
  /* person avatar with initial (BittsAvatar x-small, circle, beta colours as in the Navattic captures) */
  function pav(name){ return '<span class="xb-me-pav">' + esc(String(name || '?').charAt(0)) + '</span>'; }
  /* org logo avatar (BittsAvatar small, 24px) */
  function oav(src){ return '<span class="xb-me-oav"><img src="' + logoSrc(src) + '" alt=""></span>'; }
  /* partner score tag (c-partner-score-tag). level: 'high' | 'medium' | 'low' | 'none' */
  function scoreTag(level){
    var lbl = { high: 'High', medium: 'Medium', low: 'Low', none: 'None' }[level] || 'None';
    return '<span class="xb-me-score xb-me-score--' + (level || 'none') + '">' + (level && level !== 'none' ? I('partner-score') : '<span class="xb-me-score__sp"></span>') + '<b>' + lbl + '</b></span>';
  }

  /* section title. h: heading html; lead: text in the <p> (the app nests a tooltip <div> in the <p>, so the
     browser closes the <p> there and the rest flows on a new line in the black section-title colour);
     rest: html after the break (or null when the whole line stays in the <p>) */
  function sectionTitle(h, lead, rest, o){
    o = o || {};
    var body = rest == null
      ? '<p class="xb-me-sec__p">' + lead + ' ' + link() + '</p>'
      : '<p class="xb-me-sec__p">' + lead + '</p>' + rest;
    return '<div class="xb-me-sec' + (o.grow ? ' xb-me-sec--grow' : '') + '"' + t(o.t) + '><h2>' + h + '</h2>' + body + '</div>';
  }

  /* ---------- metric cards ---------- */
  /* c-performance-dashboard-card. c = { title, desc (html), brs: number of trailing <br>, icon, value, suffix, chevron, callout: {bold, text}, t, valueT } */
  function card(c){
    var desc = c.desc != null ? '<span class="xb-me-card__d' + (c.descMb ? ' xb-me-card__d--mb' : '') + '">' + c.desc + (c.brs ? new Array(c.brs + 1).join('<br>') : '') + '</span>' : '';
    return '<div class="xb-me-card"' + t(c.t) + '>' +
      '<div class="xb-me-card__h"><span class="xb-me-card__t">' + c.title + '</span>' + (c.chevron ? '<span class="xb-me-chev"' + t(c.chevronT) + '>' + I('chevron-right') + '</span>' : '') + '</div>' +
      desc +
      '<div class="xb-me-card__v">' + (c.icon ? I(c.icon) : '') + '<div class="xb-me-card__n"><span' + t(c.valueT) + '>' + esc(c.value) + '</span>' +
        (c.suffix ? '<em>\u00b7 ' + esc(c.suffix) + '</em>' : '') + '</div></div>' +
      (c.callout ? '<div class="xb-me-callout"><span><b>' + esc(c.callout.bold) + '</b> without ecosystem coverage</span></div>' : '') +
    '</div>';
  }
  /* donut ring (74px svg, r34, stroke 6) */
  function ring(pct){
    var C = 2 * Math.PI * 34, off = C * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return '<div class="xb-me-ring"><svg width="74" height="74"><circle cx="37" cy="37" r="34" fill="none" stroke="currentColor" stroke-width="6" class="xb-me-ring__bg"></circle>' +
      '<circle cx="37" cy="37" r="34" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + off + '" transform="rotate(-90 37 37)" class="xb-me-ring__fg"></circle></svg>' +
      '<span>' + pct + '%</span></div>';
  }
  /* c-performance-dashboard-donut-card. c = { title, pct, text (html), of, chevron, t } */
  function donutCard(c){
    return '<div class="xb-me-card xb-me-card--donut"' + t(c.t) + '>' +
      '<div class="xb-me-card__h"><span class="xb-me-card__t">' + c.title + '</span>' + (c.chevron ? '<span class="xb-me-chev">' + I('chevron-right') + '</span>' : '') + '</div>' +
      '<div class="xb-me-donut">' + ring(c.pct) + '<div class="xb-me-donut__t"><span>' + c.text + '</span><span class="xb-me-donut__of">' + esc(c.of) + '</span></div></div>' +
    '</div>';
  }
  /* c-performance-dashboard-card-with-stats. c = { title (html), desc, stats: [{label (html), value, icon, bold}], t } */
  function statsCard(c){
    var cols = c.stats.map(function(s, i){
      return '<div class="xb-me-stats__c"><div class="xb-me-stats__s"><span class="xb-me-stats__l' + (s.bold ? ' is-bold' : '') + '">' + (s.label || '') + '</span>' +
        '<div class="xb-me-stats__v">' + (s.icon ? I(s.icon) : '') + '<span' + t(s.t) + '>' + esc(s.value) + '</span></div></div>' +
        (i < c.stats.length - 1 ? '<i class="xb-me-stats__div"></i>' : '') + '</div>';
    }).join('');
    return '<div class="xb-me-card xb-me-card--stats"' + t(c.t) + '><div class="xb-me-stats__h"><span class="xb-me-card__t">' + c.title + '</span>' +
      (c.desc ? '<div class="xb-me-stats__d">' + c.desc + '</div>' : '') + '</div><div class="xb-me-stats">' + cols + '</div></div>';
  }

  /* ---------- tables (BittsTablePro, AG Grid Balham inside a rounded box) ---------- */
  /* o.cols [{label, w, tt: dotted header}] ; o.rows [[cell html]] ; o.rowH 56 | 34 ; o.total ; o.t ; o.rowT [ids] */
  function pager(n, total){
    total = total == null ? n : total;
    return '<div class="xb-me-pager"><span>' + (total ? 1 : 0) + ' to ' + n + ' of ' + total + '</span>' +
      '<span class="xb-me-pager__nav"><i class="xb-me-ag">&#xf116;</i><i class="xb-me-ag">&#xf126;</i><em><span>Page</span><span>1</span><span>of</span><span>1</span></em><i class="xb-me-ag">&#xf120;</i><i class="xb-me-ag">&#xf119;</i></span></div>';
  }
  function table(o){
    var w = function(c){ return ' style="width:' + c.w + 'px"'; }; /* AG Grid fixed column widths (the grid clips when narrower) */
    var head = '<div class="xb-me-tr xb-me-tr--h">' + o.cols.map(function(c){
      return '<div class="xb-me-th"' + w(c) + '>' + (c.tt ? tt(c.label, 'xb-me-tt--h') : '<span>' + esc(c.label) + '</span>') + '</div>';
    }).join('') + '</div>';
    var body = o.rows.map(function(r, i){
      return '<div class="xb-me-tr' + (i % 2 ? '' : ' is-even') + (o.hl === i ? ' is-hl' : '') + '" style="height:' + (o.rowH || 34) + 'px"' + t(o.rowT && o.rowT[i]) + '>' +
        r.map(function(cell, j){ return '<div class="xb-me-td"' + w(o.cols[j]) + '>' + cell + '</div>'; }).join('') + '</div>';
    }).join('');
    return '<div class="xb-me-table"' + t(o.t) + '>' + head + body + pager(o.rows.length, o.total) + '</div>';
  }
  function person(name){ return '<span class="xb-me-person">' + pav(name) + '<b>' + esc(name) + '</b></span>'; }
  function personPlain(name){ return '<span class="xb-me-person">' + pav(name) + '<span>' + esc(name) + '</span></span>'; }
  function opp(name, sub){ return '<span class="xb-me-opp"><b>' + esc(name) + '</b><span>' + esc(sub) + '</span></span>'; }
  function custTags(list){ return '<span class="xb-me-cust">' + (list || []).map(function(p){ return '<span>' + esc(p) + '</span>'; }).join('') + '</span>'; }

  /* ---------- charts ---------- */
  /* Total Closed-Won Opportunities stacked bar (Chart.js canvas in the app; colours sampled from shots/marketing-demo/11).
     o = { count, value, segments: [with engagement %, with coverage no engagement %, without coverage %], t } */
  var BAR_COLORS = ['#97e7fb', '#26849d', 'var(--bg-neutral-background-disabled)'];
  function closedWonChart(o){
    var segs = o.segments || [65, 14, 21];
    var labels = ['With engagement', 'With coverage, but no engagement', 'Without coverage'];
    var bar = segs.map(function(p, i){
      return '<span class="xb-me-cwbar__s xb-me-cwbar__s--' + i + '" style="flex:' + p + ' 1 0;background:' + BAR_COLORS[i] + '">' + (p >= 4 ? p + '%' : '') + '</span>';
    }).join('');
    return '<div class="xb-me-cw"' + t(o.t || 'closed-won-chart') + '>' +
      '<div class="xb-me-cw__title"><b>Total Closed-Won Opportunities&nbsp;\u00b7&nbsp;</b><span>' + esc(o.count) + '&nbsp;opportunities</span><em>&nbsp;\u00b7&nbsp;' + esc(o.value) + ' value</em></div>' +
      '<div class="xb-me-cw__chart"><div class="xb-me-cwbar">' + bar + '</div>' +
        '<div class="xb-me-cwleg">' + labels.map(function(l, i){ return '<span><i style="background:' + BAR_COLORS[i] + '"></i>' + l + '</span>'; }).join('') + '</div></div>' +
    '</div>';
  }
  /* Engagement Event Types doughnut (Chart.js in the app). 160px, ring 27px (shots/marketing-demo/13), white 2px gaps.
     segs [{label, value, color}] clockwise from 12 o'clock */
  var EVT_COLORS = { Copilot: '#42b6d2', Collaboration: '#477bba', Gong: '#57bb9a', PartnerStack: '#ff974b', Reports: 'transparent' };
  function doughnut(segs){
    var total = segs.reduce(function(s, x){ return s + x.value; }, 0) || 1, R = 66.5, C = 2 * Math.PI * R, acc = 0;
    var arcs = segs.filter(function(s){ return s.value > 0; }).map(function(s){
      var len = C * s.value / total, d = '<circle cx="80" cy="80" r="' + R + '" fill="none" stroke="' + (s.color || EVT_COLORS[s.label]) + '" stroke-width="27" stroke-dasharray="' + len + ' ' + (C - len) + '" stroke-dashoffset="' + (-acc) + '" transform="rotate(-90 80 80)"></circle>';
      var a = (acc / C) * 2 * Math.PI - Math.PI / 2;
      acc += len;
      return { arc: d, sep: '<line x1="' + (80 + 53 * Math.cos(a)) + '" y1="' + (80 + 53 * Math.sin(a)) + '" x2="' + (80 + 80 * Math.cos(a)) + '" y2="' + (80 + 80 * Math.sin(a)) + '" stroke="#fff" stroke-width="2"></line>' };
    });
    return '<svg class="xb-me-dn" width="160" height="160" viewBox="0 0 160 160">' + arcs.map(function(x){ return x.arc; }).join('') + (arcs.length > 1 ? arcs.map(function(x){ return x.sep; }).join('') : '') + '</svg>';
  }
  /* Copilot & Collaboration Events MoM grouped bars (Chart.js in the app). months [{label, copilot, collab}], max y axis */
  function momChart(months, max){
    max = max || 300;
    var TOP = 8, H = 156; /* plot area inside the 197px canvas; x labels below the baseline */
    var ticks = []; for(var v = max; v >= 0; v -= 50) ticks.push(v);
    var y = ticks.map(function(v){ return '<span style="top:' + (TOP + H * (1 - v / max) - 7.5) + 'px">' + v + '</span>'; }).join('');
    var groups = months.map(function(m){
      var bar = function(val, cls){ return '<i class="xb-me-mom__b ' + cls + '" style="height:' + Math.round(H * Math.min(val, max) / max) + 'px"></i>'; };
      return '<div class="xb-me-mom__g"><div class="xb-me-mom__bars">' + bar(m.copilot || 0, 'is-copilot') + bar(m.collab || 0, 'is-collab') + '</div><span>' + esc(m.label) + '</span></div>';
    }).join('');
    return '<div class="xb-me-mom"><div class="xb-me-mom__y">' + y + '</div><div class="xb-me-mom__plot">' + groups + '</div></div>';
  }

  /* ---------- Account Owner (simple object filter) popover ---------- */
  var OWNERS = ['Bianca Lavine', 'Sara Johnson', 'Sawyer Porter', 'Tracy Miller'];
  /* o = { people [names], checked [names], search, left, t } */
  function ownerDropdown(o){
    o = o || {};
    var checked = o.checked || [];
    var items = (o.people || OWNERS).map(function(n, i, arr){
      return '<div class="xb-me-dd__i' + (i === arr.length - 1 ? ' is-last' : '') + '"' + t('owner-' + slug(n)) + '><span class="xb-me-cb' + (checked.indexOf(n) > -1 ? ' is-on' : '') + '"></span><span class="xb-me-dd__n">' + esc(n) + '</span></div>';
    }).join('');
    return '<div class="xb-me-dd xb-anim-fade" style="left:' + (o.left || 0) + 'px"' + t(o.t || 'owner-dropdown') + '>' +
      '<div class="xb-me-dd__body"><div class="xb-me-dd__search"' + t('owner-search') + '>' + I('search') + (o.search ? '<span class="is-val">' + esc(o.search) + '</span>' : '<span>Search for a value</span>') + '</div>' +
        '<div class="xb-me-dd__list">' + items + '</div></div>' +
      '<div class="xb-me-dd__foot"><button class="xb-me-xs xb-me-xs--neutral"' + t('owner-clear') + '>Clear</button><button class="xb-me-xs xb-me-xs--primary"' + t('owner-apply') + '>Apply</button></div>' +
    '</div>';
  }

  /* ---------- tab panels ---------- */
  /* filter bar. list of filter keys; fo: options with per-filter state */
  var FILTERS = {
    accountOwner: { icon: 'person', label: 'Account Owner' },
    partner: { icon: 'partner', label: 'Partner' },
    oppOwner: { icon: 'person', label: 'Opportunity Owner' },
    oppType: { icon: 'partner', label: 'Opportunity Type: All' },
    product: { icon: 'product-type', label: 'Product' },
    partnerTags: { icon: 'tag', label: 'Partner Tags' }
  };
  function filters(keys, o, sec, time){
    var f = o.filters || {};
    return '<div class="xb-me-filters">' + keys.map(function(k){
      var d = FILTERS[k], s = f[k] || {};
      var isOpen = o.open === k && o.openSec === sec;
      var btnHtml = fbtn({ icon: d.icon, label: s.label || d.label, value: s.value, count: s.count, active: !!(s.count || s.value), open: isOpen, t: sec + '-filter-' + slug(d.label.replace(/:.*/, '')) });
      return '<div class="xb-me-fw">' + btnHtml + (isOpen && k === 'accountOwner' ? ownerDropdown(o.dropdown) : '') + '</div>';
    }).join('') + (time === false ? '' : timeBtn(o.period, sec + '-filter-time')) + '</div>';
  }

  /* Open tab. o.open = { eqls, eqlsEngaged, opened, openedCount, coverage, coverageOf, coverageTotal, coverageValue, engagement, engagementOf } */
  function openPanel(o){
    var d = o.data || {};
    var gen = '<div class="xb-me-block"' + t('section-generated-pipeline') + '>' +
      '<div class="xb-me-sechead">' + sectionTitle('Generated Pipeline', 'See your potential with ', tt('Ecosystem Qualified Leads', 'xb-me-tt--n') + ' and how they convert into opportunities and revenue. ' + link(), { grow: true }) + '</div>' +
      filters(['accountOwner', 'partner', 'oppOwner', 'oppType'], o, 'gp') +
      '<div class="xb-me-grid3 xb-me-mt16">' +
        card({ title: 'EQLs', chevron: true, chevronT: 'eqls-details', desc: ' Total number of prospects with partner ' + tt('coverage', 'xb-me-tt--n') + ' that can convert into opportunities. ', brs: 2, icon: 'company', value: pick(d, 'eqls', 267), t: 'card-eqls', valueT: 'eqls-value' }) +
        card({ title: 'EQLs with Engagement', desc: ' The number of accounts with at least one ' + tt('engagement activity', 'xb-me-tt--n'), brs: 2, icon: 'company', value: pick(d, 'eqlsEngaged', 162), t: 'card-eqls-engagement' }) +
        card({ title: 'Opened Opportunities', desc: ' EQLs converted into opportunities ', brs: 3, icon: 'opportunity', value: pick(d, 'opened', '$9.6M'), suffix: pick(d, 'openedCount', 120) + ' opportunities', t: 'card-opened-opportunities' }) +
      '</div></div>';
    var cov = pick(d, 'coverage', 78), eng = pick(d, 'engagement', 34), tot = pick(d, 'oppTotal', 100);
    var open = '<div class="xb-me-block"' + t('section-open-opportunities') + '>' +
      '<div class="xb-me-sechead">' + sectionTitle('Open Opportunities', ' An overview of your open pipeline ', tt('coverage', 'xb-me-tt--n') + ' and ' + tt('engagement', 'xb-me-tt--n') + '. ' + link(), { grow: true }) + '</div>' +
      filters(['product', 'oppType', 'oppOwner'], o, 'oo', false) +
      '<div class="xb-me-grid3 xb-me-mt16">' +
        donutCard({ title: 'Current Coverage', chevron: true, pct: cov, text: 'Open opportunities that overlap with partner customers', of: pick(d, 'coverageOf', cov) + ' of ' + tot, t: 'card-current-coverage' }) +
        card({ title: 'Coverage Value', desc: 'Total value of open opportunities that overlap with partner customers', value: pick(d, 'coverageValue', '$35M'), t: 'card-coverage-value', valueT: 'coverage-value' }) +
        donutCard({ title: 'Current Engagement', pct: eng, text: ' Open opportunities with team ' + tt('engagement', 'xb-me-tt--k'), of: pick(d, 'engagementOf', eng) + ' of ' + tot, t: 'card-current-engagement' }) +
      '</div></div>';
    return gen + open;
  }

  /* Closed tab. o.data = { avgSize, avgSizeWithout, ttc, ttcWithout, winRate, winRateWithout, closedCount, closedValue, segments,
     ecoValue, ecoCount, lostCount, lostPct, missedValue, unengaged, unengagedPct, missed: [rows] } ; o.segment 'coverage' | 'engagement' */
  var MISSED = [
    { name: 'Halbeck Co.', sub: 'Halbeck - Renewal Q3', owner: 'Dana Jones', amount: '\u20ac130,000', date: 'Aug 16, 2026', customerOf: ['Holver', 'Bozala'] },
    { name: 'Chatterbox', sub: 'Chatterbox - Renewal Q4', owner: 'James Cook', amount: '$82,000', date: 'Oct 24, 2026', customerOf: ['Yaarde', 'Bozala'] },
    { name: 'Larchmont', sub: 'Larchmont - New Business', owner: 'Bianca Lavine', amount: '$103,000', date: 'Aug 10, 2026', customerOf: ['Holver'] }
  ];
  function closedPanel(o){
    var d = o.data || {}, eng = o.segment === 'engagement';
    var seg = '<div class="xb-me-seg"' + t('closed-segment') + '><button class="' + (eng ? '' : 'is-on') + '"' + t('segment-coverage') + '>Coverage</button><button class="' + (eng ? 'is-on' : '') + '"' + t('segment-engagement') + '>Engagement</button></div>';
    var withTxt = eng ? 'with engagement' : 'with partner customers', without = eng ? ' without engagement' : ' without ecosystem coverage';
    var won = '<div class="xb-me-block"' + t('section-closed-won') + '>' +
      sectionTitle('Closed-Won Opportunities', 'A topline summary of all closed-won opportunities.') +
      '<div class="xb-me-col16"><div class="xb-me-segrow">' + seg + filters(['product', 'oppType', 'oppOwner'], o, 'cw') + '</div>' +
        '<div class="xb-me-grid3">' +
          card({ title: 'Average opportunity size', desc: 'Amount ' + tt(withTxt), icon: 'opportunity', value: pick(d, 'avgSize', '$80K'), callout: { bold: pick(d, 'avgSizeWithout', '$65K') }, t: 'card-avg-opportunity-size' }) +
          card({ title: 'Average time-to-close', desc: 'Time ' + tt(withTxt), icon: 'time', value: pick(d, 'ttc', '45 days'), callout: { bold: pick(d, 'ttcWithout', '60 days') }, t: 'card-avg-time-to-close' }) +
          card({ title: 'Average win rate', desc: 'Rate ' + tt(withTxt), icon: 'trophy', value: pick(d, 'winRate', '55%'), callout: { bold: pick(d, 'winRateWithout', '20%') }, t: 'card-avg-win-rate' }) +
        '</div>' +
        '<div class="xb-me-cwrow">' + closedWonChart({ count: pick(d, 'closedCount', 660), value: pick(d, 'closedValue', '$52.8M'), segments: d.segments }) +
          '<div class="xb-me-cwside">' + card({ title: 'Ecosystem Generated', desc: ' The total number and value of opportunities from partner-backed accounts that were closed-won during the selected timeframe. ', descMb: true, icon: 'trophy', value: pick(d, 'ecoValue', '$1.2M'), suffix: pick(d, 'ecoCount', 15) + ' opportunities', t: 'card-ecosystem-generated' }) + '</div>' +
        '</div></div></div>';
    won = won.replace(/ without ecosystem coverage/g, without);
    var rows = (d.missed || MISSED).map(function(r){ return [opp(r.name, r.sub), personPlain(r.owner), esc(r.amount), esc(r.date), custTags(r.customerOf)]; });
    var missed = '<div class="xb-me-block"' + t('section-missed-opportunities') + '>' +
      '<div class="xb-me-sechead xb-me-sechead--row">' + sectionTitle('Missed Opportunities', ' Visibility into all closed-lost opportunities with ecosystem ', tt('coverage', 'xb-me-tt--n') + '. ' + link(), { grow: true }) +
        filters(['product', 'partner', 'oppType', 'oppOwner'], o, 'mo') + '</div>' +
      '<div class="xb-me-grid3 xb-me-mb16">' +
        statsCard({ title: 'Closed-lost opportunities', stats: [{ label: 'Opportunities ' + tt('with coverage'), value: pick(d, 'lostCount', 3) }, { label: 'Percent of total closed-lost', value: pick(d, 'lostPct', '37.5%') }], t: 'card-closed-lost' }) +
        statsCard({ title: tt('Value', 'xb-me-tt--title') + ' of missed opportunities', stats: [{ label: '', value: pick(d, 'missedValue', '$315K') }], t: 'card-missed-value' }) +
        statsCard({ title: 'Unengaged reps', stats: [{ label: 'Reps who didn\u2019t engage', icon: 'team', value: pick(d, 'unengaged', 3) }, { label: 'Percent of total reps', value: pick(d, 'unengagedPct', '50%') }], t: 'card-unengaged-reps' }) +
      '</div>' +
      table({ t: 'table-missed', rowH: 56, rowT: (d.missed || MISSED).map(function(r){ return 'missed-' + slug(r.name); }),
        cols: [{ label: 'Opportunity', w: 200 }, { label: 'Opportunity owner', w: 200 }, { label: 'Amount', w: 200 }, { label: 'Close-lost date', w: 200 }, { label: 'Was a customer of', w: 240 }], rows: rows }) +
    '</div>';
    return won + missed;
  }

  /* Team tab. o.data = { events, users, usersPct, eventTypes: [{label,value}], eventTypesTotal, mom: [{label,copilot,collab}], momTotal,
     team: [{name,total,accounts,copilot,collab}], closedEngaged, closedEngagedPct, impactBars: [{label,value,pct,kind}], impact: [{name,opps,pct,copilot,collab}] } */
  var TEAM = [
    { name: 'Jordan Mickey', total: 150, accounts: 75, copilot: 45, collab: 30 },
    { name: 'Bianca Lavine', total: 100, accounts: 50, copilot: 30, collab: 20 },
    { name: 'Sara Johnson', total: 70, accounts: 35, copilot: 21, collab: 14 },
    { name: 'Sawyer Porter', total: 40, accounts: 20, copilot: 12, collab: 8 },
    { name: 'Tracy Miller', total: 20, accounts: 10, copilot: 6, collab: 4 }
  ];
  var IMPACT = [
    { name: 'Jordan Mickey', opps: 39, pct: '89.5%', copilot: 14, collab: 13 },
    { name: 'Maria Ferreira', opps: 30, pct: '70%', copilot: 25, collab: 23 },
    { name: 'Bianca Lavine', opps: 24, pct: '76%', copilot: 9, collab: 18 }
  ];
  var EVENT_TYPES = [{ label: 'Copilot', value: 481 }, { label: 'Collaboration', value: 192 }, { label: 'Gong', value: 375 }, { label: 'PartnerStack', value: 21 }, { label: 'Reports', value: 0 }];
  var MOM = [{ label: 'August', copilot: 160, collab: 80 }, { label: 'September', copilot: 300, collab: 118 }, { label: 'October', copilot: 0, collab: 0 }];
  var IMPACT_BARS = [{ label: 'Copilot events', value: '2,000', pct: 100, kind: 'copilot' }, { label: 'Collaboration events', value: '1,300', pct: 65, kind: 'collab' }, { label: 'Gong mentions', value: '1,250', pct: 62.5, kind: 'gong' }];
  function teamPanel(o){
    var d = o.data || {}, types = d.eventTypes || EVENT_TYPES;
    var team = d.team || TEAM, impact = d.impact || IMPACT;
    var eng = '<div class="xb-me-mb28"' + t('section-team-engagement') + '>' +
      sectionTitle('Team Engagement', ' Visibility into your team\'s ', tt('engagement', 'xb-me-tt--n') + ' on Crossbeam data and insights. ' + link()) +
      '<div class="xb-me-filters xb-me-mb16">' + timeBtn(o.period, 'te-filter-time') + '</div>' +
      '<div class="xb-me-col16">' +
        '<div class="xb-me-grid3">' +
          card({ title: 'Number of Engagement Events', desc: 'Total number of all engagement events completed by all users across all accounts and opportunities', icon: 'company', value: pick(d, 'events', '1,050'), t: 'card-engagement-events' }) +
          card({ title: 'Number of Users with Engagement', desc: 'Number of users that completed at least one engagement event', icon: 'team', value: pick(d, 'users', 5), t: 'card-users-engagement' }) +
          card({ title: '% of Users with Engagement', desc: 'Percentage of users that completed at least one engagement event', icon: 'team', value: pick(d, 'usersPct', '0.5%'), t: 'card-users-engagement-pct' }) +
        '</div>' +
        '<div class="xb-me-grid2">' +
          '<div class="xb-me-chart"' + t('chart-event-types') + '><div class="xb-me-chart__h"><h3> Engagement Event Types </h3><div class="xb-me-chart__d"> Breakdown of types of engagement activities completed by all users </div><div class="xb-me-chart__n">' + esc(pick(d, 'eventTypesTotal', '1,069')) + ' Events </div></div>' +
            '<div class="xb-me-dnwrap">' + doughnut(types) + '<div class="xb-me-leg">' + types.map(function(s){ return '<span><i style="background:' + (s.color || EVT_COLORS[s.label]) + '"></i>' + tt(s.label, 'xb-me-tt--leg') + '</span>'; }).join('') + '</div></div></div>' +
          '<div class="xb-me-chart"' + t('chart-mom') + '><div class="xb-me-chart__h"><h3>' + tt('Copilot', 'xb-me-tt--title') + ' &amp; ' + tt('Collaboration', 'xb-me-tt--title') + ' Events MoM </h3><div class="xb-me-chart__d"> Breakdown of number of Copilot and collaboration events on a monthly basis </div><div class="xb-me-chart__n">' + esc(pick(d, 'momTotal', 658)) + ' Events </div></div>' +
            momChart(d.mom || MOM, d.momMax) + '</div>' +
        '</div>' +
        table({ t: 'table-team', rowH: 34, hl: o.highlightTeam, rowT: team.map(function(r){ return 'team-' + slug(r.name); }),
          cols: [{ label: 'User', w: 200, tt: 1 }, { label: 'Total Events', w: 200, tt: 1 }, { label: 'Accounts', w: 200, tt: 1 }, { label: 'Copilot Events', w: 200, tt: 1 }, { label: 'Collaboration Events', w: 200, tt: 1 }],
          rows: team.map(function(r){ return [person(r.name), r.total, r.accounts, r.copilot, r.collab]; }) }) +
      '</div></div>';
    var bars = (d.impactBars || IMPACT_BARS).map(function(b){
      return '<div class="xb-me-pb"><div class="xb-me-pb__l">' + esc(b.label) + '</div><div class="xb-me-pb__bg"><i class="is-' + b.kind + '" style="width:' + b.pct + '%"></i></div><div class="xb-me-pb__v">' + esc(b.value) + '</div></div>';
    }).join('');
    var imp = '<div' + t('section-engagement-impact') + '>' +
      '<div class="xb-me-sec"><h2>' + tt('Engagement', 'xb-me-tt--title') + ' Impact </h2><p class="xb-me-sec__p">Visibility into engagement events on closed-won opportunities. ' + link() + '</p></div>' +
      filters(['oppOwner'], o, 'ei').replace('class="xb-me-filters"', 'class="xb-me-filters xb-me-mb16"') +
      '<div class="xb-me-grid2 xb-me-mb16">' +
        statsCard({ title: 'Closed with Engagement', desc: 'Engagement events completed on closed-won opportunities', stats: [
          { label: 'Number of Closed-Won Opportunities with Engagement', bold: true, icon: 'opportunity', value: pick(d, 'closedEngaged', 93) },
          { label: '% of Closed-Won Opportunities with Engagement', bold: true, value: pick(d, 'closedEngagedPct', '20%') }], t: 'card-closed-with-engagement' }) +
        '<div class="xb-me-card xb-me-card--pb"' + t('card-impact-event-types') + '><h3> Engagement Event Types </h3><div class="xb-me-chart__d"> Most common engagement events completed on closed-won opportunities </div><div class="xb-me-pbs">' + bars + '</div></div>' +
      '</div>' +
      table({ t: 'table-engagement-impact', rowH: 34, hl: o.highlightImpact, rowT: impact.map(function(r){ return 'impact-' + slug(r.name); }),
        cols: [{ label: 'Opportunity Owner', w: 240, tt: 1 }, { label: 'Number of Opportunities', w: 200, tt: 1 }, { label: '% of Total Opportunities', w: 200, tt: 1 }, { label: 'Copilot Events', w: 200, tt: 1 }, { label: 'Collaboration Events', w: 200, tt: 1 }],
        rows: impact.map(function(r){ return [person(r.name), r.opps, r.pct, r.copilot, r.collab]; }) }) +
    '</div>';
    return '<div class="xb-me-block">' + eng + imp + '</div>';
  }

  /* Partners tab. o.data.partners [{name, logo, score, lastActive, activeTone: 'success'|'warning', lastSync, activities, opps, overlaps, pctTotal, value}] ; o.sort label ; o.scrollX */
  var PARTNERS = [
    { name: 'Holver', logo: 'holver', score: 'high', lastActive: 'Today', activeTone: 'success', lastSync: 'Today', activities: 30, opps: 60, overlaps: 90, pctTotal: '53.3%', value: '$120,000' },
    { name: 'Bozala', logo: 'bozala', score: 'high', lastActive: 'This week', activeTone: 'success', lastSync: 'This week', activities: 20, opps: 40, overlaps: 80, pctTotal: '26.7%', value: '$80,000' },
    { name: 'Yaarde', logo: 'yaarde', score: 'medium', lastActive: 'This month', activeTone: 'warning', lastSync: 'This month', activities: 10, opps: 20, overlaps: 30, pctTotal: '0%', value: '$40,000' }
  ];
  /* column widths from the snapshot: Partner 260 | Score 120 | Last active 120 | Last sync 120 | Activities 120 | Opps 120 | Overlaps 200 | % of total 200 | Value 200 */
  var LB_COLS = [['Partner', 260, 1], ['Score', 120, 1], ['Last active', 120, 0], ['Last sync', 120, 1], ['Activities', 120, 0], ['Opps', 120, 1], ['Overlaps', 200, 0], ['% of total', 200, 1], ['Value', 200, 0]];
  var LB_GROUPS = [['', 260], ['Partner score', 120], ['Status', 240], ['Engagement', 240], ['Coverage', 400], ['Attribution', 200]];
  function leaderboard(o){
    var rows = (o.data && o.data.partners) || PARTNERS;
    var sx = o.scrollX ? ' style="transform:translateX(-' + o.scrollX + 'px)"' : '';
    var cell = function(i, html){ return '<div class="xb-me-lb__c' + (LB_COLS[i][2] ? ' is-end' : '') + '" style="width:' + LB_COLS[i][1] + 'px">' + html + '</div>'; };
    var head = '<div class="xb-me-lb__gr">' + LB_GROUPS.map(function(g, i){ return '<div class="xb-me-lb__g' + (i === LB_GROUPS.length - 1 ? ' is-last' : '') + '" style="width:' + g[1] + 'px">' + (g[0] ? '<span>' + g[0] + '</span>' : '') + '</div>'; }).join('') + '</div>' +
      '<div class="xb-me-lb__hr">' + LB_COLS.map(function(c, i){ return cell(i, '<span>' + c[0] + '</span>'); }).join('') + '</div>';
    var body = rows.map(function(r, i){
      return '<div class="xb-me-lb__r' + (i % 2 ? '' : ' is-even') + (o.highlightPartner === i ? ' is-hl' : '') + '"' + t('partner-' + slug(r.name)) + '>' +
        cell(0, '<span class="xb-me-lb__p">' + oav(r.logo || slug(r.name)) + '<b>' + esc(r.name) + '</b></span>') + cell(1, scoreTag(r.score)) +
        cell(2, '<span class="xb-me-lb__st"><i class="is-' + (r.activeTone || 'success') + '"></i>' + esc(r.lastActive) + '</span>') + cell(3, esc(r.lastSync)) +
        cell(4, r.activities) + cell(5, r.opps) + cell(6, r.overlaps) + cell(7, esc(r.pctTotal)) + cell(8, esc(r.value)) + '</div>';
    }).join('');
    return '<div class="xb-me-lb"' + t('table-partner-leaderboard') + '><div class="xb-me-lb__in"' + sx + '>' + head + body + '</div>' + pager(rows.length) + '</div>';
  }
  function partnersPanel(o){
    return '<div class="xb-me-block"' + t('section-partner-leaderboard') + '>' +
      sectionTitle('Partner Leaderboard', 'Visibility into your partner engagement, coverage, attribution, and impact.') +
      '<div class="xb-me-lbbar">' + fbtn({ icon: 'sort-switch', label: '', value: o.sort || 'Highest Partner Score', t: 'leaderboard-sort' }).replace('xb-me-fbtn', 'xb-me-fbtn xb-me-fbtn--default') +
        '<div class="xb-me-filters xb-me-ml-auto">' + fbtn({ icon: 'tag', label: 'Partner Tags', t: 'pl-filter-partner-tags' }) + timeBtn(o.period, 'pl-filter-time') + '</div></div>' +
      leaderboard(o) + '</div>';
  }

  /* ---------- page ---------- */
  var TABS = [['open', 'Open', 'generate-new-pipeline'], ['closed', 'Closed', 'opportunity'], ['team', 'Team', 'team'], ['partners', 'Partners', 'partner']];
  /* Performance Dashboard main area (to the right of A.sidebar).
     o.tab        'open' | 'closed' | 'team' | 'partners'
     o.scroll     px the main area is scrolled down (to bring lower sections into view)
     o.data       numbers for the tab (see each panel; defaults are the live snapshot values)
     o.filters    { accountOwner: { count: 1 } | { value: 'Bianca Lavine' }, partner, oppOwner, oppType, product } applied state
     o.open       'accountOwner' with o.openSec 'gp' (default): the Account Owner checklist is open; o.dropdown = ownerDropdown options
     o.period     time period label (default 'This quarter') ; o.updated  "Last updated at" value
     o.segment    Closed tab segment 'coverage' | 'engagement'
     o.highlightTeam / o.highlightImpact / o.highlightPartner: row index shown hovered
     o.sort       Partners sort label ; o.scrollX  px the leaderboard is scrolled sideways
     o.bare       true: no sidebar offset (for embedding the dashboard in another product frame) */
  function page(o){
    o = o || {};
    if(o.open && !o.openSec) o.openSec = 'gp';
    var tab = o.tab || 'open';
    var panel = tab === 'closed' ? closedPanel(o) : tab === 'team' ? teamPanel(o) : tab === 'partners' ? partnersPanel(o) : openPanel(o);
    var tabs = '<div class="xb-me-tabs">' + TABS.map(function(x){
      return '<button class="xb-me-tab' + (x[0] === tab ? ' is-on' : '') + '"' + t('tab-' + x[0]) + '>' + I(x[2]) + '<span>' + x[1] + '</span></button>';
    }).join('') + '</div>';
    return '<main class="xb-me' + (o.bare ? ' xb-me--bare' : '') + '"' + t('performance-dashboard') + '><div class="xb-me-scroll"' + (o.scroll ? ' style="transform:translateY(-' + o.scroll + 'px)"' : '') + '>' +
      '<section class="xb-me-head"><h1>Performance Dashboard</h1><span>Last updated at <b>' + esc(o.updated || '10/14/2026 12:42PM GMT+2') + '</b></span></section>' +
      '<div class="xb-me-body">' + tabs + '<div class="xb-me-panel">' + panel + '</div></div>' +
    '</div></main>';
  }
  /* full screen: sidebar with Performance active + page */
  function screen(o){ return A.sidebar({ active: 'Performance', t: { Performance: 'nav-performance' } }) + page(o); }

  A.measure = {
    page: page, screen: screen, ownerDropdown: ownerDropdown, filterButton: fbtn, card: card, donutCard: donutCard, statsCard: statsCard,
    table: table, leaderboard: leaderboard, closedWonChart: closedWonChart, doughnut: doughnut, momChart: momChart, scoreTag: scoreTag,
    OWNERS: OWNERS, MISSED: MISSED, TEAM: TEAM, IMPACT: IMPACT, PARTNERS: PARTNERS, EVENT_TYPES: EVENT_TYPES, MOM: MOM
  };

  /* ---------- gallery ---------- */
  var G = function(name, fn){ A.gallery('Performance', name, fn, { w: 1280, h: 800 }); };
  /* demo numbers from the Navattic scripts (marketing-demo, performance-dashboard) */
  var DEMO_OPEN = { eqls: 187 };
  G('Open tab (live snapshot numbers)', function(){ return screen({ tab: 'open' }); });
  G('Open tab, demo numbers: 187 EQLs, $35M, 34%', function(){ return screen({ tab: 'open', data: DEMO_OPEN }); });
  G('Open tab: Account Owner dropdown open', function(){ return screen({ tab: 'open', data: DEMO_OPEN, open: 'accountOwner' }); });
  G('Open tab: Account Owner dropdown, Bianca Lavine checked', function(){ return screen({ tab: 'open', data: DEMO_OPEN, open: 'accountOwner', dropdown: { checked: ['Bianca Lavine'] } }); });
  G('Open tab: Account Owner applied (1), 44 EQLs', function(){ return screen({ tab: 'open', data: { eqls: 44 }, filters: { accountOwner: { count: 1 } } }); });
  G('Closed tab (live snapshot numbers)', function(){ return screen({ tab: 'closed' }); });
  G('Closed tab scrolled to Missed Opportunities (scroll 440)', function(){ return screen({ tab: 'closed', scroll: 440 }); });
  G('Closed tab, Engagement segment', function(){ return screen({ tab: 'closed', segment: 'engagement' }); });
  G('Team tab (Jordan leads)', function(){ return screen({ tab: 'team' }); });
  G('Team tab scrolled to user table (scroll 380)', function(){ return screen({ tab: 'team', scroll: 380, highlightTeam: 0 }); });
  G('Team tab scrolled to Engagement Impact, Maria first (scroll 700)', function(){ return screen({ tab: 'team', scroll: 700, data: { impact: [IMPACT[1], IMPACT[0], IMPACT[2]] }, highlightImpact: 0 }); });
  G('Partners tab (Holver top partner)', function(){ return screen({ tab: 'partners' }); });
  G('Partners tab, leaderboard scrolled right (Attribution)', function(){ return screen({ tab: 'partners', scrollX: 446, highlightPartner: 0 }); });
})();
