/* ============================================================
   APP AREA: THIRD-PARTY CRMs AND PARTNERSTACK (js/xb/crm.js)
   Full recreations of screens that only exist as Navattic captures
   (reference/navattic/r2/shots/*): the HubSpot custom report builder
   and company record, the Salesforce Lightning account record and
   Crossbeam tab, and PartnerStack Referrals.
   These are not Crossbeam surfaces: colours are literal values
   measured from the full-res captures (css/xb/crm.css), fonts are
   close substitutes. Small third-party glyphs and illustrations with
   no public asset are cut from the capture (assets/app/crm/*.png);
   Salesforce icons are the official SLDS icons; brand marks are the
   official files (assets/app/salesforce-cloud.svg, Simple Icons
   HubSpot sprocket).
   Slots: every CRM page takes o.panel (HTML rendered on top at the
   right, e.g. XBApp.copilot.panel(...)) and the Crossbeam tab takes
   o.embed (the Crossbeam page shown inside Salesforce).
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var R = (document.body.getAttribute('data-root') || '');

  /* literal paths so tools/build_demo_artifact.py can inline them */
  var IMG = {
    hsLogo: R + 'assets/app/crm/hubspot-sprocket.svg',
    dockAi: R + 'assets/app/crm/hs-dock-ai.png',
    brindlewood: R + 'assets/app/logos/brindlewood.svg',
    collapse: R + 'assets/app/crm/hs-collapse.png',
    act: [R + 'assets/app/crm/hs-act-note.png', R + 'assets/app/crm/hs-act-email.png', R + 'assets/app/crm/hs-act-call.png', R + 'assets/app/crm/hs-act-task.png', R + 'assets/app/crm/hs-act-meeting.png', R + 'assets/app/crm/hs-act-more.png'],
    sf: { astro: R + 'assets/app/crm/sf-avatar-astro.png', bear: R + 'assets/app/crm/sf-avatar-bear.png', trailhead: R + 'assets/app/crm/sf-trailhead.png', rl: R + 'assets/app/crm/sf-rl-custom.png', mini: R + 'assets/app/crm/sf-user-mini.png' },
    ps: {
      home: R + 'assets/app/crm/ps-ic-home.png', partners: R + 'assets/app/crm/ps-ic-partners.png', star: R + 'assets/app/crm/ps-ic-star.png', distribution: R + 'assets/app/crm/ps-ic-distribution.png',
      enablement: R + 'assets/app/crm/ps-ic-enablement.png', extlink: R + 'assets/app/crm/ps-ic-extlink.png', user: R + 'assets/app/crm/ps-ic-user.png', cloud: R + 'assets/app/crm/ps-ic-cloud.png',
      info: R + 'assets/app/crm/ps-ic-info.png', applications: R + 'assets/app/crm/ps-ic-applications.png', upload: R + 'assets/app/crm/ps-ic-upload.png', search: R + 'assets/app/crm/ps-ic-search.png', chevron: R + 'assets/app/crm/ps-ic-chevron.png'
    },
    sfCloud: R + 'assets/app/salesforce-cloud.svg',
    railA: [R + 'assets/app/crm/hs-rail-a1.png', R + 'assets/app/crm/hs-rail-a2.png', R + 'assets/app/crm/hs-rail-a3.png', R + 'assets/app/crm/hs-rail-a4.png', R + 'assets/app/crm/hs-rail-a5.png', R + 'assets/app/crm/hs-rail-a6.png', R + 'assets/app/crm/hs-rail-a7.png', R + 'assets/app/crm/hs-rail-a8.png', R + 'assets/app/crm/hs-rail-a9.png', R + 'assets/app/crm/hs-rail-a10.png', R + 'assets/app/crm/hs-rail-a11.png'],
    railB: [R + 'assets/app/crm/hs-rail-b1.png', R + 'assets/app/crm/hs-rail-b2.png', R + 'assets/app/crm/hs-rail-b3.png', R + 'assets/app/crm/hs-rail-b4.png', R + 'assets/app/crm/hs-rail-b5.png', R + 'assets/app/crm/hs-rail-b6.png', R + 'assets/app/crm/hs-rail-b7.png', R + 'assets/app/crm/hs-rail-b8.png', R + 'assets/app/crm/hs-rail-b9.png', R + 'assets/app/crm/hs-rail-b10.png', R + 'assets/app/crm/hs-rail-b11.png'],
    top: {
      phone: R + 'assets/app/crm/hs-top-phone.png', market: R + 'assets/app/crm/hs-top-market.png', help: R + 'assets/app/crm/hs-top-help.png',
      gear: R + 'assets/app/crm/hs-top-gear.png', bell: R + 'assets/app/crm/hs-top-bell.png', copilot: R + 'assets/app/crm/hs-top-copilot.png',
      upgrade: R + 'assets/app/crm/hs-top-upgrade.png', avatar: R + 'assets/app/crm/hs-top-avatar.png'
    },
    ill: {
      single: R + 'assets/app/crm/hs-ill-single-object.png', builder: R + 'assets/app/crm/hs-ill-custom-builder.png',
      journey: R + 'assets/app/crm/hs-ill-journey.png', attribution: R + 'assets/app/crm/hs-ill-attribution.png',
      funnels: R + 'assets/app/crm/hs-ill-funnels.png', ai: R + 'assets/app/crm/hs-ill-ai-generator.png',
      own: R + 'assets/app/crm/hs-ill-create-own.png', empty: R + 'assets/app/crm/hs-ill-empty.png'
    },
    chart: [R + 'assets/app/crm/hs-chart-1.png', R + 'assets/app/crm/hs-chart-2.png', R + 'assets/app/crm/hs-chart-3.png', R + 'assets/app/crm/hs-chart-4.png', R + 'assets/app/crm/hs-chart-5.png', R + 'assets/app/crm/hs-chart-6.png', R + 'assets/app/crm/hs-chart-7.png', R + 'assets/app/crm/hs-chart-8.png', R + 'assets/app/crm/hs-chart-9.png'],
    g: {
      star: R + 'assets/app/crm/hs-g-star.png', sliders: R + 'assets/app/crm/hs-g-sliders.png', pencil: R + 'assets/app/crm/hs-g-pencil.png', searchTeal: R + 'assets/app/crm/hs-g-search-teal.png', sort: R + 'assets/app/crm/hs-g-sort.png',
      plus: R + 'assets/app/crm/hs-g-plus.png', filter: R + 'assets/app/crm/hs-g-filter.png', drag: R + 'assets/app/crm/hs-g-drag.png',
      x: R + 'assets/app/crm/hs-g-x.png', copy: R + 'assets/app/crm/hs-g-copy.png', copyOff: R + 'assets/app/crm/hs-g-copy-off.png',
      trash: R + 'assets/app/crm/hs-g-trash.png', check: R + 'assets/app/crm/hs-g-check.png', swap: R + 'assets/app/crm/hs-g-swap.png',
      close: R + 'assets/app/crm/hs-g-close.png', extlink: R + 'assets/app/crm/hs-g-extlink.png', copy2: R + 'assets/app/crm/hs-g-copy2.png', propMulti: R + 'assets/app/crm/hs-prop-multi.png', propDate: R + 'assets/app/crm/hs-prop-date.png'
    }
  };
  /* Crossbeam mark (same file as the app sidebar, js/demo-app.js) */
  var XB_MARK = 'data:image/svg+xml,%3csvg%20width=%2732%27%20height=%2732%27%20viewBox=%270%200%2032%2032%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3e%3cpath%20d=%27M12.4209%2022.0655H0V32H32V22.0655H19.5791L15.9875%2016L12.4209%2022.0655Z%27%20fill=%27%23F53251%27/%3e%3cpath%20d=%27M0%200V9.93448H12.4209L15.9875%2016L19.5791%209.93448H32V0H0Z%27%20fill=%27%2377D9E2%27/%3e%3c/svg%3e';

  function img(src, cls, st){ return '<img class="'+cls+'" src="'+src+'" alt=""'+(st ? ' style="'+st+'"' : '')+'>'; }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* Copilot for Chrome launcher: the extension's floating button on CRM pages (navy tile, Crossbeam mark) */
  function launcher(o){
    o = o || {};
    return '<span class="xb-crm-launch'+(o.dot ? ' has-dot' : '')+(o.cls ? ' '+o.cls : '')+'"'+(o.st ? ' style="'+o.st+'"' : '')+t(o.t || 'copilot-launcher')+'><img src="'+XB_MARK+'" alt=""></span>';
  }
  function panelSlot(p){ return p ? '<div class="xb-crm-panel">'+p+'</div>' : ''; }

  /* =========================================================
     HUBSPOT
     Measured from reference/navattic/r2/shots/acquisition-fit (1174px
     wide captures) and copilot-demo/41-51 (1440px).
     ========================================================= */

  /* top navigation bar; o.spotlight shows "Explore Spotlight" (company page capture) */
  function hsTop(o){
    o = o || {};
    var ic = function(k, extra){ return '<span class="xb-crm-hs-top__ic">'+img(IMG.top[k], 'xb-crm-hs-top__img')+(extra || '')+'</span>'; };
    return '<header class="xb-crm-hs-top">' +
      '<span class="xb-crm-hs-top__logo"><img src="'+IMG.hsLogo+'" alt=""></span>' +
      '<div class="xb-crm-hs-search">'+I('search')+'<span>Search HubSpot</span><span class="xb-crm-hs-kbd"><i>&#8984;</i><i>K</i></span></div>' +
      '<span class="xb-crm-hs-plus">'+I('add')+'</span>' +
      '<span class="xb-crm-hs-top__txt">'+img(IMG.top.upgrade, 'xb-crm-hs-top__img')+'<span>Upgrade</span></span>' +
      '<span class="xb-crm-hs-top__sep"></span>' +
      (o.spotlight ? '<span class="xb-crm-hs-top__txt">Explore Spotlight: 200+ updates '+I('external-link')+'</span><span class="xb-crm-hs-top__sep"></span>' : '') +
      ic('phone') + ic('market') + ic('help') + ic('gear') + ic('bell') +
      '<span class="xb-crm-hs-top__sep"></span>' +
      '<span class="xb-crm-hs-top__txt xb-crm-hs-top__copilot">'+img(IMG.top.copilot, 'xb-crm-hs-top__img')+'<span>Copilot</span></span>' +
      '<span class="xb-crm-hs-top__sep"></span>' +
      '<span class="xb-crm-hs-top__txt xb-crm-hs-top__acct">'+img(IMG.top.avatar, 'xb-crm-hs-top__img')+'<span>CrowdBlossom 2.0</span><i class="xb-crm-caret"></i></span>' +
    '</header>';
  }
  /* left icon rail. set 'a' = reporting capture (acquisition-fit/01), 'b' = company record capture (copilot-demo/41) */
  var RAIL = {
    a: { ys: [70, 147, 199, 251, 303, 355, 407.5, 459, 511, 588], seps: [108.5, 549.5], on: 8, bottom: 10 },
    b: { ys: [70, 147, 199, 251, 303, 355, 407, 459, 511, 563, 639], seps: [108.5, 601.5], on: 2 }
  };
  function hsRail(set){
    var r = RAIL[set], src = set === 'a' ? IMG.railA : IMG.railB;
    var h = r.ys.map(function(y, i){
      return '<span class="xb-crm-hs-rail__i'+(i === r.on ? ' is-on' : '')+'" style="top:'+(y - 20)+'px"><img src="'+src[i]+'" alt=""></span>';
    }).join('') + r.seps.map(function(y){ return '<span class="xb-crm-hs-rail__sep" style="top:'+y+'px"></span>'; }).join('');
    if(r.bottom) h += '<span class="xb-crm-hs-rail__i xb-crm-hs-rail__i--bottom"><img src="'+src[r.bottom]+'" alt=""></span>';
    return '<nav class="xb-crm-hs-rail">'+h+'</nav>';
  }
  /* right-edge helper dock (HubSpot's assistant tabs) */
  function hsDock(top){ return '<div class="xb-crm-hs-dock" style="top:'+top+'px"><span class="xb-crm-hs-dock__grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="xb-crm-hs-dock__ai"><i>'+img(IMG.dockAi, '')+'</i></span></div>'; }
  function hsRoot(cls, inner, o){
    o = o || {};
    return '<div class="xb-crm xb-crm-hs '+cls+'">' + inner +
      (o.launcher === false ? '' : launcher({ st: o.launcherTop ? 'top:'+o.launcherTop+'px' : '', t: o.launcherT || 'hs-copilot-launcher', dot: o.launcherDot })) +
      panelSlot(o.panel) + '</div>';
  }
  function caret(cls){ return '<i class="xb-crm-caret'+(cls ? ' '+cls : '')+'"></i>'; }
  function hsBtn(label, o){
    o = o || {};
    return '<button class="xb-crm-hs-btn xb-crm-hs-btn--'+(o.kind || 'secondary')+(o.size ? ' xb-crm-hs-btn--'+o.size : '')+(o.off ? ' is-off' : '')+(o.cls ? ' '+o.cls : '')+'"'+t(o.t)+'>'+(o.pre || '')+'<span>'+label+'</span>'+(o.post || '')+'</button>';
  }

  /* --- Reports list (acquisition-fit 01) --- */
  var HS_REPORTS = [
    { name: 'Accounts that are also customers of \u2026', dash: '1', owner: 'CS Team', asset: '--' },
    { name: 'Companies - Partners with Customer\u2026', dash: '0', owner: 'Sales Team', asset: 'Eve' },
    { name: 'Pipeline - Potential Partner Influence', dash: '0', owner: 'Sales Team', asset: 'Eve' },
    { name: 'Deals with Crossbeam Overlaps', dash: '0', owner: 'CS Team', asset: 'Eve' }
  ];
  function hsReportsList(o){
    o = o || {};
    var rows = (o.reports || HS_REPORTS).map(function(r, i){
      return '<div class="xb-crm-hs-rl__tr">' +
        '<span class="xb-crm-hs-check'+(i === 0 ? ' is-off' : '')+'"></span>' +
        '<span class="xb-crm-hs-star">'+img(IMG.g.star, '')+'</span>' +
        '<span class="xb-crm-hs-rl__name"><i class="xb-crm-hs-info">i</i>'+r.name+'</span>' +
        '<span class="'+(r.dash !== '0' ? 'xb-crm-hs-link' : '')+'">'+r.dash+'</span><span>'+r.owner+'</span><span>'+r.asset+'</span></div>';
    }).join('');
    return hsRoot('xb-crm-hs--app', hsTop() + hsRail('a') +
      '<div class="xb-crm-hs-body">' +
        '<div class="xb-crm-hs-rl__head"><h1>Reports</h1>'+hsBtn('Create report', { kind: 'primary', size: 'sm', t: 'hs-create-report' })+'</div>' +
        '<div class="xb-crm-hs-rl">' +
          '<aside class="xb-crm-hs-rl__side">' +
            '<div class="xb-crm-hs-input xb-crm-hs-input--search"><span>Search reports</span>'+I('search')+'</div>' +
            '<div class="xb-crm-hs-rl__nav is-on">My reports</div>' +
            '<h3>Analytics suites</h3>' +
            ['Marketing', 'Sales', 'Service', 'Commerce'].map(function(s){ return '<div class="xb-crm-hs-rl__suite">'+I('chevron-right')+'<span>'+s+'</span>'+(s === 'Commerce' ? '<b class="xb-crm-hs-new">NEW</b>' : '')+'</div>'; }).join('') +
          '</aside>' +
          '<section class="xb-crm-hs-rl__main">' +
            '<div class="xb-crm-hs-rl__title"><h2>My reports</h2>'+hsBtn('Restore deleted reports', { size: 'sm' })+'</div>' +
            '<div class="xb-crm-hs-tabs"><span>All reports <em>44</em></span><span>Custom reports <em>35</em></span><span class="is-on">Favorites <em>4</em></span></div>' +
            '<div class="xb-crm-hs-rl__filters"><span>Dashboard'+caret()+'</span><span>Owner'+caret()+'</span><span>Last updated'+caret()+'</span></div>' +
            '<div class="xb-crm-hs-rl__table"><div class="xb-crm-hs-rl__tr xb-crm-hs-rl__th"><span class="xb-crm-hs-check"></span><span></span><span>NAME'+img(IMG.g.sort, 'xb-crm-hs-sort')+'</span><span>DASHBOARDS</span><span>OWNED BY'+img(IMG.g.sort, 'xb-crm-hs-sort')+'</span><span>ASSIGNED</span></div>'+rows+'</div>' +
            '<div class="xb-crm-hs-pager">'+I('chevron-left')+'<span>Prev</span><b>1</b><span>Next</span>'+I('chevron-right')+'<em>15 per page'+caret()+'</em></div>' +
          '</section>' +
        '</div>' +
        hsDock(312) +
      '</div>', { launcher: o.launcher, launcherTop: 204, panel: o.panel });
  }

  /* --- Create report: template gallery (acquisition-fit 03) --- */
  function hsCreateReport(o){
    o = o || {};
    var card = function(ill, title, body, id, beta, illW){
      return '<div class="xb-crm-hs-cr__card"'+t(id)+'>'+(beta ? '<b class="xb-crm-hs-beta">BETA</b>' : '')+'<span class="xb-crm-hs-cr__ill">'+img(IMG.ill[ill], '', 'width:'+illW+'px')+'</span><div><h4>'+title+'</h4><p>'+body+'</p></div></div>';
    };
    return hsRoot('xb-crm-hs--flow', '<header class="xb-crm-hs-fhead xb-crm-hs-fhead--dark">'+hsBtn('Exit', { kind: 'ghost-inv' })+'<h1>Create report</h1><span></span></header>' +
      '<div class="xb-crm-hs-cr">' +
        '<aside class="xb-crm-hs-cr__side">' +
          '<p>1-15 of 216 results</p>' +
          '<div class="xb-crm-hs-input xb-crm-hs-input--search xb-crm-hs-input--white"><span>Search all templates</span>'+I('search')+'</div>' +
          '<hr>' +
          '<div class="xb-crm-hs-cr__ft">'+img(IMG.g.sliders, '')+'<b>Filter templates</b></div>' +
          '<a class="xb-crm-hs-cr__clear">Clear filters</a>' +
          '<label>Data sources</label><div class="xb-crm-hs-select"><span>Select</span>'+caret('is-teal')+'</div>' +
          '<label>Visualization</label><div class="xb-crm-hs-select"><span>Select</span>'+caret('is-teal')+'</div>' +
        '</aside>' +
        '<section class="xb-crm-hs-cr__main">' +
          '<h2>Create reports from scratch</h2>' +
          '<div class="xb-crm-hs-cr__grid">' +
            card('single', 'Single object', 'Report on a single object such as your contacts.', 'hs-single-object', false, 84) +
            card('builder', 'Custom Report Builder', 'Report on all of your HubSpot data within a streamlined build flow.', 'hs-custom-builder', false, 70) +
            card('journey', 'Customer Journey Reports', 'Analyze all the touchpoints in your customer experience in one report.', null, false, 76) +
            card('attribution', 'Attribution', 'See what interactions or activities drove conversions and revenue.', null, false, 72) +
            card('funnels', 'Funnels', 'Show progress through contact or deal stages that you define.', null, false, 60) +
            card('ai', 'AI Report Generator', 'Generate a single object report fast with Breeze AI.', null, true, 78) +
          '</div>' +
          '<h2>Create reports from templates</h2>' +
          '<div class="xb-crm-hs-cr__tpl"><h3>Activity of recently created contacts</h3><p>What\u2019s the activity of contacts who recently submitted a form?</p><div><span>Contacts</span><span>Forms</span><span>All websites</span></div></div>' +
        '</section>' +
        hsDock(286) +
      '</div>', { launcher: o.launcher, launcherTop: 204, panel: o.panel });
  }

  /* --- Single object: choose data source (acquisition-fit 04, 05) --- */
  var HS_SOURCES = [['Calls', 'HubSpot-defined object'], ['Carts', 'HubSpot-defined object'], ['Companies', 'HubSpot-defined object'], ['Contacts', 'HubSpot-defined object'], ['Conversations', 'HubSpot-defined object'], ['Crossbeam Overlaps', 'Custom object'], ['Deals', 'HubSpot-defined object'], ['Engagements', 'HubSpot-defined object'], ['Goals', 'HubSpot-defined object'], ['Invoices', 'HubSpot-defined object']];
  /* o.selected: data source name or null */
  function hsDataSource(o){
    o = o || {};
    var rows = HS_SOURCES.map(function(s){
      var id = s[0] === 'Crossbeam Overlaps' ? 'hs-source-crossbeam-overlaps' : null;
      return '<div class="xb-crm-hs-ds__tr'+(o.selected === s[0] ? ' is-on' : '')+'"'+t(id)+'><span class="xb-crm-hs-radio"></span><span>'+s[0]+'</span><em>'+s[1]+'</em></div>';
    }).join('');
    return hsRoot('xb-crm-hs--flow', '<header class="xb-crm-hs-fhead">'+hsBtn('Exit', { kind: 'ghost-inv' })+hsBtn('Back', { cls: 'xb-crm-hs-back' })+'<h1></h1>'+hsBtn('Next', { kind: o.selected ? 'primary' : 'disabled', t: 'hs-next' })+'</header>' +
      '<div class="xb-crm-hs-ds">' +
        '<aside class="xb-crm-hs-ds__side">' +
          '<h2>Start from scratch</h2>' +
          '<div class="xb-crm-hs-ds__card is-on"><span class="xb-crm-hs-ds__ill">'+img(IMG.ill.own, '', 'width:88px')+'</span><div><h4>Create report on your own</h4><p>Choose your data source and configure your report</p></div></div>' +
          '<h2>Start with AI</h2>' +
          '<div class="xb-crm-hs-ds__card"><b class="xb-crm-hs-beta">BETA</b><span class="xb-crm-hs-ds__ill xb-crm-hs-ds__ill--ai">'+img(IMG.ill.ai, '', 'width:78px')+'</span><div><h4>AI Report Generator</h4><p>Generate a single object report fast with Breeze</p></div></div>' +
        '</aside>' +
        '<section class="xb-crm-hs-ds__main"><div class="xb-crm-hs-ds__box">' +
          '<h2>What data do you want to report on?</h2><p>Choose one data source</p>' +
          '<div class="xb-crm-hs-input xb-crm-hs-input--search xb-crm-hs-ds__search"><span>Search</span>'+I('search')+'</div>' +
          '<div class="xb-crm-hs-ds__table"><div class="xb-crm-hs-ds__tr xb-crm-hs-ds__th"><span>DATA SOURCE'+img(IMG.g.sort, 'xb-crm-hs-sort xb-crm-hs-sort--on')+'</span><span>OBJECT TYPE'+img(IMG.g.sort, 'xb-crm-hs-sort')+'</span></div>'+rows+'</div>' +
        '</div></section>' +
        hsDock(312) +
      '</div>', { launcher: o.launcher, launcherTop: 204, panel: o.panel });
  }

  /* --- Report builder (acquisition-fit 06-20) ---
     o.tab        'data' | 'visualization'
     o.name       report name in the header (default 'Custom Crossbeam Overlaps Report')
     o.props      selected properties (default Partner Name, Population)
     o.rows       table rows: objects keyed by property name
     o.date       'quarter' | 'all'      o.dateMenu  date range menu open
     o.advApplied Advanced filters button shows as applied
     o.filters    null | { empty: true }  (no-filters panel)
                  | { items: [{ prop, op, value }], selected: index | 'new', side: 'add' | 'edit',
                      edit: { prop, op, values: [], applied } }
     o.save       Save report panel open (o.description, o.dashboard)
     o.chart      [{ label, value }] bars (visualization) */
  var HS_ROWS = [
    ['Beef Jerky Outlet', 'Customers'], ['ContentSquare', 'Prospects'], ['Mabbly', 'Customers'], ['Technical.ly', 'Prospects'], ['GetFiveStars', 'Prospects'], ['Report Garden Inc', 'Customers'],
    ['CloudCannon', 'Customers'], ['SkuVault', 'Prospects'], ['Paper.li', 'Prospects'], ['Reflect', 'Customers'], ['Lee Company', 'Prospects'], ['Zettlemoyer', 'Customers']
  ].map(function(r){ return { 'Name': r[0], 'Partner Name': 'Yaarde', 'Population': 'Source: Hubspot - ' + r[1], 'Partner Population': 'Subscribers' }; });
  var HS_PROPS = ['Account ID', 'Created by user ID', 'Crossbeam EID', 'Lead ID', 'Merged record IDs', 'Name', 'Object create date/time', 'Object last modified date/time', 'Owner', 'Owner assigned date', 'Owner\u2019s main team', 'Partner AE Email', 'Partner AE Name', 'Partner Name', 'Partner Population'];
  var HS_PROP_ICON = { 'Created by user ID': 'multi', 'Merged record IDs': 'multi', 'Owner': 'multi', 'Owner\u2019s main team': 'multi', 'Object create date/time': 'date', 'Object last modified date/time': 'date', 'Owner assigned date': 'date' };
  var HS_DATES = ['All data', 'Today', 'Yesterday', 'Tomorrow', 'This week', 'Last week', 'Next week', 'This month'];

  function hsChip(label, x){ return '<div class="xb-crm-hs-chip">'+img(IMG.g.drag, 'xb-crm-hs-chip__drag')+'<span>'+label+'</span>'+(x === false ? '' : img(IMG.g.x, 'xb-crm-hs-chip__x'))+'</div>'; }

  function hsFilterBar(o){
    var all = o.date === 'all';
    return '<div class="xb-crm-hs-fbar">' +
      '<span class="xb-crm-hs-fbar__search">'+img(IMG.g.searchTeal, '')+caret('is-grey')+'</span>' +
      '<span class="xb-crm-hs-pillbtn">Object create date/time'+caret('is-teal')+'</span>' +
      '<span class="xb-crm-hs-pillbtn'+(o.dateMenu ? ' is-open' : '')+'"'+t('hs-date-filter')+'>'+(all ? 'All time' : 'This quarter so far')+caret('is-grey')+'</span>' +
      '<span class="xb-crm-hs-fbar__sep"></span>' +
      '<span class="xb-crm-hs-fbar__link">'+img(IMG.g.plus, '')+'More</span>' +
      '<span class="xb-crm-hs-fbar__sep"></span>' +
      '<span class="xb-crm-hs-fbar__link'+(o.advApplied ? ' is-applied' : '')+'"'+t('hs-advanced-filters')+'>'+img(IMG.g.filter, '')+'Advanced filters</span>' +
      (o.dateMenu ? '<div class="xb-crm-hs-pop"><div class="xb-crm-hs-select xb-crm-hs-select--focus"><span>This quarter</span>'+caret('is-teal')+'</div>' +
        '<div class="xb-crm-hs-pop__list">'+HS_DATES.map(function(d){ return '<div'+t(d === 'All data' ? 'hs-all-data' : null)+'>'+d+'</div>'; }).join('')+'</div></div>' : '') +
    '</div>';
  }

  function hsDataTab(o){
    var props = o.props || ['Partner Name', 'Population'];
    var rows = o.rows || HS_ROWS;
    var cls = 'xb-crm-hs-dt--' + props.length;
    return '<aside class="xb-crm-hs-b__side">' +
        '<h2>Properties</h2><p>Add properties to build this report with the data you want. Data you select here can be visualized in the next step.</p>' +
        '<h3>Selected properties</h3>' + props.map(function(p){ return hsChip(p); }).join('') +
        hsBtn('Add Crossbeam Overlaps Property', { size: 'xs', cls: 'xb-crm-hs-b__add' }) +
      '</aside>' +
      '<section class="xb-crm-hs-b__main">' + hsFilterBar(o) +
        '<span class="xb-crm-hs-tag">'+(o.date === 'all' ? 'ALL TIME' : 'THIS QUARTER SO FAR')+'</span>' +
        '<div class="xb-crm-hs-dt '+cls+'"><div class="xb-crm-hs-dt__tr xb-crm-hs-dt__th">' + props.map(function(p){ return '<span><b>'+p.toUpperCase()+'</b>'+img(IMG.g.sort, 'xb-crm-hs-sort')+'</span>'; }).join('') + '</div>' +
          rows.map(function(r){ return '<div class="xb-crm-hs-dt__tr">' + props.map(function(p){ return '<span>'+(r[p] || '')+'</span>'; }).join('') + '</div>'; }).join('') +
        '</div>' +
      '</section>';
  }

  function hsVizTab(o){
    var bars = o.chart || [{ label: 'source: hubspot - customers', value: 52 }, { label: 'source: hubspot - prospects', value: 48 }];
    var ticks = [0, 10, 20, 30, 40, 50, 60], max = 60;
    var chart = '<div class="xb-crm-hs-chart">' +
      '<span class="xb-crm-hs-tag">ALL TIME</span>' +
      '<div class="xb-crm-hs-chart__legend"><i></i>Count of Crossbeam Overlaps</div>' +
      '<div class="xb-crm-hs-chart__plot">' +
        '<span class="xb-crm-hs-chart__ytitle">Population</span>' +
        '<div class="xb-crm-hs-chart__area">' +
          ticks.map(function(v){ return '<i class="xb-crm-hs-chart__grid" style="left:'+(v / max * 100)+'%"></i><em class="xb-crm-hs-chart__tick" style="left:'+(v / max * 100)+'%">'+v+'</em>'; }).join('') +
          bars.map(function(b, i){ return '<div class="xb-crm-hs-chart__row"><span class="xb-crm-hs-chart__lbl">'+b.label+'</span><div class="xb-crm-hs-chart__bar" style="width:'+(b.value / max * 100)+'%"><b>'+b.value+'</b></div></div>'; }).join('') +
        '</div>' +
        '<span class="xb-crm-hs-chart__xtitle">Count of Crossbeam Overlaps</span>' +
      '</div>' +
    '</div>';
    return '<aside class="xb-crm-hs-b__side xb-crm-hs-b__side--viz">' +
        '<h3 class="xb-crm-hs-b__h">Chart</h3>' +
        '<div class="xb-crm-hs-charts">' + IMG.chart.map(function(src, i){ return '<span class="'+(i === 0 ? 'is-on' : '')+'"'+t(i === 0 ? 'hs-chart-bar' : null)+'>'+img(src, '')+'</span>'; }).join('') + '</div>' +
        '<hr>' +
        '<h2>Configure bar chart</h2>' +
        '<h3>Displaying:</h3>' + hsChip('Population') +
        '<p class="xb-crm-hs-b__mb">measured by</p>' + hsChip('Count of Crossbeam Overlaps') +
        '<h3>Available properties to display:</h3>' + hsChip('Partner Population', false) + hsChip('Partner Name', false) + hsChip('Name', false) +
        '<p class="xb-crm-hs-b__more">Get more properties to display in the <b>Data step</b>.</p>' +
      '</aside>' +
      '<section class="xb-crm-hs-b__main xb-crm-hs-b__main--viz">' +
        '<div class="xb-crm-hs-vtools"><span class="xb-crm-hs-vtools__fy"><i class="xb-crm-hs-check"></i>Use Fiscal Year<i class="xb-crm-hs-info">i</i></span><b>Color: <i class="xb-crm-hs-swatch"></i>'+caret('is-teal')+'</b><b>Display options'+caret('is-teal')+'</b></div>' +
        hsFilterBar({ date: 'all', advApplied: true }) +
        chart +
        '<div class="xb-crm-hs-chart xb-crm-hs-chart--next"><span class="xb-crm-hs-tag">ALL TIME</span></div>' +
      '</section>';
  }

  function hsFiltersPanel(f){
    var head = function(title){ return '<div class="xb-crm-hs-sp__head"><h2>'+title+'</h2><span class="xb-crm-hs-sp__x"'+t('hs-filters-close')+'>'+img(IMG.g.close, '')+'</span></div>'; };
    if(f.empty){
      return '<div class="xb-crm-hs-sp xb-crm-hs-sp--filters1">' + head('Filters') +
        '<div class="xb-crm-hs-fp__col"><div class="xb-crm-hs-fp__h"><h3>Filters</h3>'+hsBtn('Edit filters', { size: 'xs', kind: 'disabled' })+'</div>' +
          '<p class="xb-crm-hs-fp__none">This report doesn\u2019t have any filters</p>' +
          '<div class="xb-crm-hs-fp__addwrap">'+hsBtn('Add filter', { kind: 'dark', size: 'sm', pre: I('add'), t: 'hs-add-filter' })+'</div></div>' +
      '</div>';
    }
    var items = f.items || [];
    var groupInner = items.map(function(it, i){
      return (i ? '<p class="xb-crm-hs-fp__and">and</p>' : '') +
        '<div class="xb-crm-hs-fitem'+(f.selected === i ? ' is-on' : '')+'"><p><b>'+it.prop+'</b> '+it.op+(it.value ? ' <b>'+it.value+'</b>' : '')+'</p>'+img(IMG.g.trash, 'xb-crm-hs-fitem__trash')+'</div>';
    }).join('');
    if(f.selected === 'new') groupInner += (items.length ? '<p class="xb-crm-hs-fp__and">and</p>' : '') + '<div class="xb-crm-hs-fitem xb-crm-hs-fitem--ph">Your filter will appear here</div>';
    else groupInner += '<p class="xb-crm-hs-fp__and">and</p><div class="xb-crm-hs-fp__addbox">'+hsBtn('Add filter', { size: 'xs', pre: img(IMG.g.plus, ''), t: 'hs-add-filter' })+'</div>';
    var hasFilter = items.length > 0;
    var left = '<div class="xb-crm-hs-fp__col">' +
      '<div class="xb-crm-hs-fp__h"><h3>Filters</h3>'+hsBtn('Discard', { size: 'xs' })+'</div>' +
      '<div class="xb-crm-hs-group"><div class="xb-crm-hs-group__h"><h4>Group 1</h4>'+img(hasFilter ? IMG.g.copy : IMG.g.copyOff, '')+img(IMG.g.trash, '')+'</div>'+groupInner+'</div>' +
      '<div class="xb-crm-hs-or"><span>OR</span></div>' +
      '<div class="xb-crm-hs-fp__addwrap">'+hsBtn('Add filter group', { size: 'sm', kind: hasFilter && f.selected !== 'new' ? 'secondary' : 'disabled', pre: img(IMG.g.plus, '') })+'</div>' +
    '</div>';
    var right;
    if(f.side === 'edit'){
      var e = f.edit || {};
      right = '<div class="xb-crm-hs-fp__col xb-crm-hs-fp__col--edit">' +
        '<div class="xb-crm-hs-fp__h">'+(e.applied ? '<span class="xb-crm-hs-fp__ok">'+img(IMG.g.check, '')+'Changes applied</span>' : '<h3>Edit filter</h3>')+'<a class="xb-crm-hs-link xb-crm-hs-fp__a">Close editor</a></div>' +
        '<div class="xb-crm-hs-fedit"><div class="xb-crm-hs-fedit__h"><b>'+e.prop+'</b>'+img(IMG.g.swap, '')+img(IMG.g.trash, '')+'</div>' +
          '<div class="xb-crm-hs-select xb-crm-hs-select--grey"><span>'+e.op+'</span>'+caret('is-teal')+'</div>' +
          '<div class="xb-crm-hs-fedit__vals"><div class="xb-crm-hs-select xb-crm-hs-select--grey xb-crm-hs-select--lg"'+t('hs-filter-values')+'>' +
            ((e.values && e.values.length) ? '<span class="xb-crm-hs-fedit__tags">'+e.values.map(function(v){ return '<b class="xb-crm-hs-vtag">'+v+'<i>'+img(IMG.g.x, '')+'</i></b>'; }).join('')+'</span>' : '<span>Add values</span>') +
            caret('is-teal')+'</div></div>' +
        '</div></div>';
    } else {
      right = '<div class="xb-crm-hs-fp__col xb-crm-hs-fp__col--add">' +
        '<div class="xb-crm-hs-fp__h"><h3>Add filter</h3><a class="xb-crm-hs-link xb-crm-hs-fp__a">Cancel</a></div>' +
        '<div class="xb-crm-hs-input xb-crm-hs-input--search'+(f.focus !== false && !items.length ? ' is-focus' : '')+'"><span>'+(f.focus !== false && !items.length ? '<i class="xb-crm-hs-cursor"></i>' : '')+'Search in crossbeam overlap properties</span>'+I('search')+'</div>' +
        '<h4 class="xb-crm-hs-fp__grp">Crossbeam Overlap v2 Information</h4>' +
        '<div class="xb-crm-hs-props">' + HS_PROPS.map(function(p){
          var k = HS_PROP_ICON[p];
          var ic = k ? img(k === 'date' ? IMG.g.propDate : IMG.g.propMulti, 'xb-crm-hs-props__ic') : '<i class="xb-crm-hs-props__abc">Abc</i>';
          return '<div'+t(p === 'Partner Name' ? 'hs-prop-partner-name' : p === 'Partner Population' ? 'hs-prop-partner-population' : null)+'>'+ic+'<span>'+p+'</span></div>';
        }).join('') + '</div>' +
      '</div>';
    }
    return '<div class="xb-crm-hs-sp xb-crm-hs-sp--filters2">' + head('Filters') + '<div class="xb-crm-hs-fp">' + left + right + '</div></div>';
  }

  function hsSavePanel(o){
    var desc = o.description || 'This report provides a summary of the total number of "Subscribers" associated with the partner "Yaarde." It helps you understand the size of the subscriber base linked to this specific partner, which can be useful for evaluating partnership performance and strategizing future marketing efforts. By analyzing this data, you can make informed decisions about resource allocation and partnership development.';
    return '<div class="xb-crm-hs-scrim"></div><div class="xb-crm-hs-sp xb-crm-hs-sp--save">' +
      '<div class="xb-crm-hs-sp__head"><h2>Save report</h2><span class="xb-crm-hs-sp__x">'+img(IMG.g.close, '')+'</span></div>' +
      '<div class="xb-crm-hs-save">' +
        '<p>This report will be saved to your reports. You can also add it to a dashboard.</p>' +
        '<label>Report name <i>*</i></label><div class="xb-crm-hs-input xb-crm-hs-input--grey"'+t('hs-save-name')+'><span>'+esc(o.name || 'Yaarde Subscribers Overlaps')+'</span></div>' +
        '<label>Description</label><div class="xb-crm-hs-textarea">'+esc(desc)+'</div>' +
        '<span class="xb-crm-hs-save__count">'+(1000 - desc.length)+'</span>' +
        '<div class="xb-crm-hs-save__ai"><span class="xb-crm-hs-pillo">'+I('refresh')+'Generate again</span><b>How did we do?</b><i class="xb-crm-hs-face">&#9786;</i><i class="xb-crm-hs-face">&#9785;</i></div>' +
        '<label>Add this report to a dashboard?</label>' +
        ['Don\u2019t add to a dashboard', 'Add to existing dashboard', 'Add to new dashboard'].map(function(l, i){ return '<div class="xb-crm-hs-radiorow'+(i === (o.dashboard || 0) ? ' is-on' : '')+'"><span class="xb-crm-hs-radio"></span>'+l+'</div>'; }).join('') +
      '</div>' +
      '<div class="xb-crm-hs-save__foot">'+hsBtn('Next', { kind: 'primary', post: I('chevron-right'), t: 'hs-save-next' })+'</div>' +
    '</div>';
  }

  function hsBuilder(o){
    o = o || {};
    var viz = o.tab === 'visualization';
    var name = o.name || 'Custom Crossbeam Overlaps Report';
    var head = '<header class="xb-crm-hs-fhead">'+hsBtn('Exit', { kind: 'ghost-inv' })+'<h1><span'+t('hs-report-name')+'>'+esc(name)+'</span>'+img(IMG.g.pencil, 'xb-crm-hs-fhead__pen')+'</h1>' +
      hsBtn(viz ? 'Save' : 'Next', { kind: 'primary', t: viz ? 'hs-save' : 'hs-builder-next' }) + '</header>' +
      '<div class="xb-crm-hs-btabs"><span class="'+(viz ? '' : 'is-on')+'"'+t('hs-tab-data')+'>Data</span><span class="'+(viz ? 'is-on' : '')+'"'+t('hs-tab-visualization')+'>Visualization</span>' +
        '<div class="xb-crm-hs-btabs__r">'+hsBtn('Undo', { size: 'xs', kind: o.props && o.props.length > 2 || viz ? 'secondary' : 'disabled' })+hsBtn('Export', { size: 'xs', kind: 'disabled' })+'</div></div>';
    var body = '<div class="xb-crm-hs-b">' + (viz ? hsVizTab(o) : hsDataTab(o)) + hsDock(312) + '</div>';
    var over = '';
    if(o.filters) over = hsFiltersPanel(o.filters);
    if(o.save) over = hsSavePanel(o);
    return hsRoot('xb-crm-hs--flow' + (o.save ? ' is-dim' : ''), '<div class="xb-crm-hs-page">' + head + body + '</div>' + over,
      { launcher: o.launcher, launcherTop: 204, panel: o.panel });
  }

  /* Salesforce Lightning Design System icons (official, @salesforce-ux/design-system@2.24.5 assets/icons) */
  var SLDS = {"std-account":["0 0 100 100","<path d=\"M79 51.1c.1-2.1-1.4-2.7-2-2.7H55.2c-1.9 0-2.2 2-2.2 2.2V74h26zM64 67.9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm10 10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zM59 40.3V28.7c.1-2.1-1.4-2.7-2-2.7H23.2c-1.9 0-2.2 2-2.2 2.2V74h26V44.7s0-2.4 2.2-2.4h7.9c1.1 0 1.9-1.2 1.9-2zM32 66.9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm11 30.7a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm0-10.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2zm11 0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2z\"/>"],"add":["0 0 520 520","<path d=\"M300 290h165c8 0 15-7 15-15v-30c0-8-7-15-15-15H300c-6 0-10-4-10-10V55c0-8-7-15-15-15h-30c-8 0-15 7-15 15v165c0 6-4 10-10 10H55c-8 0-15 7-15 15v30c0 8 7 15 15 15h165c6 0 10 4 10 10v165c0 8 7 15 15 15h30c8 0 15-7 15-15V300c0-6 4-10 10-10z\"/>"],"apps":["0 0 52 52","<path d=\"M13 4H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm0 32H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3zm0-16H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3zM29 4h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm0 32h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3zm0-16h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3zM45 4h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm0 32h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3zm0-16h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3z\"/>"],"chevrondown":["0 0 520 520","<path d=\"M476 178 271 385c-6 6-16 6-22 0L44 178c-6-6-6-16 0-22l22-22c6-6 16-6 22 0l161 163c6 6 16 6 22 0l161-162c6-6 16-6 22 0l22 22c5 6 5 15 0 21z\"/>"],"down":["0 0 520 520","<path d=\"M83 140h354c10 0 17 13 9 22L273 374c-6 8-19 8-25 0L73 162c-7-9-1-22 10-22z\"/>"],"edit":["0 0 520 520","<path d=\"m95 334 89 89c4 4 10 4 14 0l222-223c4-4 4-10 0-14l-88-88a10 10 0 0 0-14 0L95 321c-4 4-4 10 0 13zM361 57a10 10 0 0 0 0 14l88 88c4 4 10 4 14 0l25-25a38 38 0 0 0 0-55l-47-47a40 40 0 0 0-57 0zM21 482c-2 10 7 19 17 17l109-26c4-1 7-3 9-5l2-2c2-2 3-9-1-13l-90-90c-4-4-11-3-13-1l-2 2a20 20 0 0 0-5 9z\"/>"],"edit_form":["0 0 520 520","<path d=\"M314 153h82c6 0 11-5 11-11 0-3-1-5-3-8L302 33c-3-2-5-3-8-3-6 0-11 5-11 11v81c0 17 14 31 31 31zm181 104-9-9c-6-6-15-6-22 0L345 367v28c0 2 0 4 2 4h26l3-1 119-118c7-8 7-17 0-23zm-96 187h-71a29 29 0 0 1-29-29v-54c0-8 2-16 9-21l95-95c3-3 5-7 5-11v-20c0-8-7-15-15-15H283a46 46 0 0 1-46-46V45c0-8-7-15-16-15H66a47 47 0 0 0-46 46v368c0 25 21 46 46 46h294c22 0 42-16 46-37 1-4-3-9-7-9zM82 168c0-8 7-15 15-15h62c9 0 15 7 15 15v15c0 8-7 15-15 15H97c-9 0-15-7-15-15v-15zm155 199c0 8-7 15-15 15H97c-9 0-15-7-15-15v-15c0-8 7-15 15-15h124c9 0 15 7 15 15v15zm31-92c0 8-7 15-15 15H97c-9 0-15-7-15-15v-15c0-8 7-15 15-15h155c9 0 15 7 15 15v15z\"/>"],"favorite":["0 0 520 520","<path d=\"m274 31 46 150c2 6 8 9 14 9h150c15 0 21 20 9 29l-122 90c-5 4-7 11-5 17l58 154c4 14-11 26-23 17l-131-98c-5-4-12-4-18 0l-132 98c-12 9-28-3-23-17l56-154c2-6 0-13-5-17L26 219c-12-9-5-29 9-29h150c7 0 12-2 14-9l47-151c4-14 24-13 28 1z\"/>"],"graph":["0 0 520 520","<path d=\"M20 455a40 40 0 0 0 40 40h424c9 0 16-7 16-16v-28c0-9-7-16-16-16H95c-8 0-15-7-15-15V41c0-9-7-16-16-16H36c-9 0-16 7-16 16v414zm477-314a30 30 0 0 0-30-30c-9 0-16 4-22 9l-86 86-59-56-1-1-2-2-2-1-3-2-2-1-4-1-2-1-6-1-6 1-2 1-4 1-2 1-3 2-2 2-3 2-114 115a30 30 0 0 0-10 22 30 30 0 0 0 30 30c7 0 14-3 19-7l98-97 57 56 3 2 2 2 3 2 2 1 4 1 2 1 6 1 6-1h2l4-1 2-1 3-2 2-1 1-1 1-1 1-1 108-107c5-6 9-13 9-22z\"/>"],"help":["0 0 520 520","<path d=\"M284 380h-50c-8 0-14-6-14-14v-15c0-42 27-80 67-94a80 80 0 0 0-24-155c-22-1-43 7-59 22a70.4 70.4 0 0 0-23 44c-1 6-7 11-15 11h-50c-9 0-16-7-15-16 4-38 21-72 48-99 32-30 73-46 117-45 83 3 151 71 154 154 3 70-40 133-105 157-9 4-15 11-15 20v15c0 9-8 15-16 15zm16 105c0 8-7 15-15 15h-50c-8 0-15-7-15-15v-50c0-8 7-15 15-15h50c8 0 15 7 15 15z\"/>"],"hierarchy":["0 0 520 520","<path d=\"M231 230H108c-7 0-14 6-14 13v105H53c-7 0-14 7-14 14v100c0 7 7 14 14 14h137c7 0 14-7 14-14V362c0-7-7-14-14-14h-41v-64h219v64h-41c-7 0-14 7-14 14v100c0 7 7 14 14 14h137c7 0 13-7 13-14V362c0-7-6-14-13-14h-42V243c0-7-7-13-14-13H286v-64h41c7 0 13-7 13-14V52c0-7-6-14-13-14H190c-7 0-14 7-14 14v100c0 7 7 14 14 14h42v64z\"/>"],"list":["0 0 520 520","<path d=\"M80 105c0-8-7-15-15-15H35c-8 0-15 7-15 15v30c0 8 7 15 15 15h30c8 0 15-7 15-15zm420 0c0-8-7-15-15-15H135c-8 0-15 7-15 15v30c0 8 7 15 15 15h350c8 0 15-7 15-15zM80 245c0-8-7-15-15-15H35c-8 0-15 7-15 15v30c0 8 7 15 15 15h30c8 0 15-7 15-15zm380 0c0-8-7-15-15-15H135c-8 0-15 7-15 15v30c0 8 7 15 15 15h310c8 0 15-7 15-15zM80 385c0-8-7-15-15-15H35c-8 0-15 7-15 15v30c0 8 7 15 15 15h30c8 0 15-7 15-15zm420 0c0-8-7-15-15-15H135c-8 0-15 7-15 15v30c0 8 7 15 15 15h350c8 0 15-7 15-15z\"/>"],"notification":["0 0 520 520","<path d=\"M460 330h-5a35 35 0 0 1-35-35V180A160 160 0 0 0 252 20c-86 4-152 78-152 165v111c0 19-16 34-35 34h-5c-22 0-40 19-40 41v15c0 7 7 14 15 14h450c8 0 15-7 15-15v-15a40 40 0 0 0-40-40zM309 440h-98a10 10 0 0 0-10 12c5 28 30 48 59 48s54-21 59-48a10 10 0 0 0-10-12z\"/>"],"question":["0 0 520 520","<path d=\"M284 380h-50c-8 0-14-6-14-14v-15c0-42 27-80 67-94a80 80 0 0 0-24-155c-22-1-43 7-59 22a70.4 70.4 0 0 0-23 44c-1 6-7 11-15 11h-50c-9 0-16-7-15-16 4-38 21-72 48-99 32-30 73-46 117-45 83 3 151 71 154 154 3 70-40 133-105 157-9 4-15 11-15 20v15c0 9-8 15-16 15zm16 105c0 8-7 15-15 15h-50c-8 0-15-7-15-15v-50c0-8 7-15 15-15h50c8 0 15 7 15 15z\"/>"],"refresh":["0 0 520 520","<path d=\"M465 40h-30c-8 0-15 7-15 15v70c0 9-5 13-12 7l-10-10a210 210 0 1 0-12 309c7-6 7-16 1-22l-21-21c-5-5-14-6-20-1a152 152 0 0 1-172 14 152 152 0 0 1 77-281 150 150 0 0 1 118 58c3 8-4 12-13 12h-70c-8 0-15 7-15 15v31c0 8 6 14 14 14h183c7 0 13-6 13-13V55c-1-8-8-15-16-15z\"/>"],"search":["0 0 520 520","<path d=\"M496 453 362 320a189 189 0 1 0-340-92 190 190 0 0 0 298 135l133 133a14 14 0 0 0 21 0l21-21a17 17 0 0 0 1-22ZM210 338a129 129 0 1 1 130-130 129 129 0 0 1-130 130Z\"/>"],"settings":["0 0 520 520","<path d=\"M261 191c-39 0-70 31-70 70s31 70 70 70 70-31 70-70-31-70-70-70zm210 133-37-31a195 195 0 0 0 0-68l37-31c12-10 16-28 8-42l-16-28a34 34 0 0 0-40-14l-46 17a168 168 0 0 0-59-34l-8-47c-3-16-17-25-33-25h-32c-16 0-30 9-33 25l-8 46a180 180 0 0 0-60 34l-46-17-11-2c-12 0-23 6-29 16l-16 28c-8 14-5 32 8 42l37 31a195 195 0 0 0 0 68l-37 31a34 34 0 0 0-8 42l16 28a34 34 0 0 0 40 14l46-17c18 16 38 27 59 34l8 48a33 33 0 0 0 33 27h32c16 0 30-12 33-28l8-48a170 170 0 0 0 62-37l43 17 12 2c12 0 23-6 29-16l15-26c9-11 5-29-7-39zm-210 47c-61 0-110-49-110-110s49-110 110-110 110 49 110 110-49 110-110 110z\"/>"],"setup":["0 0 520 520","<path d=\"m468 324-37-31a195 195 0 0 0 0-68l37-31c12-10 16-28 8-42l-16-29a34 34 0 0 0-40-14l-45 17a173 173 0 0 0-58-34l-8-47c-3-16-17-25-33-25h-32c-16 0-30 9-33 25l-8 46c-22 7-41 19-59 34l-44-17-11-2c-12 0-23 6-29 16l-16 28c-8 14-5 32 8 42l37 31a195 195 0 0 0 0 68l-37 31a34 34 0 0 0-8 42l16 30a34 34 0 0 0 40 14l45-17c18 16 38 27 58 34l8 48a33 33 0 0 0 33 27h32c16 0 30-12 33-28l8-48c23-8 43-20 61-37l42 17 12 2c12 0 23-6 29-16l15-26c8-12 4-30-8-40zm-207 47a110 110 0 0 1-109-110 109 109 0 1 1 218 0 110 110 0 0 1-109 110zm29-191h-46c-7 0-13 4-15 10l-28 72c-2 5 2 11 8 11h47l-17 60c-2 6 5 9 9 5l71-83c5-5 1-13-6-13h-35l31-49c3-5-1-12-7-12h-12z\"/>"],"trailhead":["0 0 520 520","<path d=\"m123 370-26 30h51zm24 61h51l-26-29zm205-21 25-29 26 29zM268 22c-4-2-9-2-14 0A380 380 0 0 0 22 380v34c0 5 2 10 7 14a430 430 0 0 0 233 72h9c79-3 157-27 223-72 4-3 7-8 7-14v-34A380 380 0 0 0 268 22zM139 148c58-69 123-92 123-92 14 6 169 67 202 264h-41l-78-113c-5-7-16-9-24-4l-4 4-20 28-55-79c-5-7-16-9-24-4l-4 4-112 163-41 1c12-75 43-130 78-172zm242 172H280l26-38 24-36zM237 209l40 57-38 53h-96l41-61 43-64zm38 231-15 26a400 400 0 0 1-204-60v-25l1-26h176a44 44 0 0 0 15 62l5 3 16 7c6 2 8 8 6 13zm193-35a430 430 0 0 1-81 39l-7 2a700 700 0 0 1-49 13l-28 4 3-5c13-22 5-49-17-62l-4-2-16-7a10 10 0 0 1-5-14l1-2 15-17h187l1 26z\"/>"],"trailhead_alt":["0 0 520 520","<path d=\"M222 362a27 27 0 0 1-1 3 69 69 0 0 0 24 78c16 13 20 18 18 30a76 76 0 0 1-11 27 449 449 0 0 1-232-74v-36l1-27h201Zm277 0 1 28v37a450 450 0 0 1-203 72 100 100 0 0 0 5-20c6-37-18-55-32-66a28 28 0 0 1-11-33 82 82 0 0 1 9-17h231ZM225 196l44 65-42 60h-87Zm35-176a393 393 0 0 1 235 302h-59l-88-130a20 20 0 0 0-33 0l-22 33-51-76a20 20 0 0 0-34 0L91 322H25A393 393 0 0 1 260 20Zm72 220 55 82H277Z\"/>"]};

  /* --- Company record (copilot-demo 41-51) ---
     o.company   { name, domain, owner, type }      o.tabs  ['Overview', 'Activities'] (+ 'Intelligence')
     o.panel     HTML slot on top at the right (Copilot side panel); o.launcher false hides the launcher */
  var HS_ASSOC = [['Crossbeam (3)'], ['Crossbeam Overlaps (3)', '+ Add'], ['Deals (1)', '+ Add'], ['Contacts (5)', '+ Add'], ['Tickets (0)', '+ Add'], ['Payments (0)'], ['Attachments', 'Add', true], ['Playbooks', 'Manage'], ['Account overview'], ['Companies (0)', '+ Add'], ['Carts (0)', '+ Add']];
  function hsCompany(o){
    o = o || {};
    var c = o.company || { name: 'Brindlewood', domain: 'brindlewood.com', owner: 'Alvin Tran', type: 'Prospect' };
    var tabs = o.tabs || ['Overview', 'Activities'];
    var acts = ['note', 'email', 'call', 'task', 'meeting', 'more'].map(function(k, i){ return '<span class="xb-crm-hs-co__act">'+img(IMG.act[i], '')+'<em>'+['Note', 'Email', 'Call', 'Task', 'Meeting', 'More'][i]+'</em></span>'; }).join('');
    var field = function(l, v, dd){ return '<div class="xb-crm-hs-co__f"><span>'+l+'</span>'+(v ? '<b>'+v+(dd ? caret('is-teal') : '')+'</b>' : '')+'</div>'; };
    return hsRoot('xb-crm-hs--app', hsTop({ spotlight: true }) + hsRail('b') +
      '<div class="xb-crm-hs-body xb-crm-hs-co">' +
        '<aside class="xb-crm-hs-co__side">' +
          '<div class="xb-crm-hs-co__nav"><span class="xb-crm-hs-link">'+I('chevron-left')+'Companies</span><span class="xb-crm-hs-link">Actions'+caret()+'</span></div>' +
          '<div class="xb-crm-hs-co__id">'+img(IMG.brindlewood, 'xb-crm-hs-co__logo')+'<div><h1>'+c.name+'</h1><span class="xb-crm-hs-link">'+c.domain+img(IMG.g.extlink, '')+'</span>'+img(IMG.g.copy2, 'xb-crm-hs-co__copy')+'</div></div>' +
          '<div class="xb-crm-hs-co__acts">'+acts+'</div>' +
          '<div class="xb-crm-hs-co__about"><span class="xb-crm-hs-co__chev">'+I('chevron-down')+'</span><b>About this company</b>'+hsBtn('Actions', { size: 'xs', post: caret() })+'</div>' +
          field('Company domain name', c.domain) + field('Industry') + field('Company owner', c.owner, true) + field('Type', c.type, true) + field('City') + field('State/Region', 'UAE') +
        '</aside>' +
        '<section class="xb-crm-hs-co__mid">' +
          '<div class="xb-crm-hs-co__tabs">' + tabs.map(function(tb, i){ return '<span class="'+(i === 0 ? 'is-on' : '')+'">'+tb+'</span>'; }).join('') + '</div>' +
          '<div class="xb-crm-hs-co__card"><h3>Data highlights</h3><div class="xb-crm-hs-co__hl"><div><b>CREATE DATE</b><span>12/15/2021 5:20 PM GMT+1</span></div><div><b>LIFECYCLE STAGE</b><span>Opportunity</span></div><div><b>LAST ACTIVITY DATE</b><span>--</span></div></div></div>' +
          '<div class="xb-crm-hs-co__card xb-crm-hs-co__card--act"><h3>Recent activities</h3>' +
            '<div class="xb-crm-hs-co__filter"><span>Filter by: <b class="xb-crm-hs-link">7 activities'+caret('is-teal')+'</b></span><b class="xb-crm-hs-link">Collapse all'+caret('is-teal')+'</b></div>' +
            '<div class="xb-crm-hs-co__empty">'+img(IMG.ill.empty, '')+'<b>No activities match the current filters.</b><span>Change filters to broaden your search.</span></div></div>' +
          '<div class="xb-crm-hs-co__card xb-crm-hs-co__card--contacts"><h3>Contacts</h3>'+hsBtn('Add', { size: 'xs', pre: '+ ' })+'</div>' +
        '</section>' +
        '<aside class="xb-crm-hs-co__right">' + img(IMG.collapse, 'xb-crm-hs-co__collapse') +
          HS_ASSOC.map(function(a){ return '<div class="xb-crm-hs-co__assoc"><span class="xb-crm-hs-co__ach">'+I('chevron-right')+'</span><b>'+a[0]+'</b>'+(a[1] ? '<em>'+a[1]+(a[2] ? caret('is-teal') : '')+'</em>' : '')+'</div>'; }).join('') +
        '</aside>' +
      '</div>', { launcher: o.launcher, launcherTop: 172, launcherDot: true, launcherT: 'hs-copilot-launcher', panel: o.panel });
  }

  /* =========================================================
     SALESFORCE LIGHTNING
     Chrome measured at 100% zoom from deal-navigator-tour/14 (1470px wide);
     the account record from copilot-demo/28-39 (80% zoom capture, values
     divided by .8). Each page is laid out at its capture width (o.dw) and
     scaled to the 1280px canvas.
     ========================================================= */
  function sl(name, cls){
    var d = SLDS[name]; if(!d) return '';
    return '<svg class="xb-crm-sf-i'+(cls ? ' '+cls : '')+'" viewBox="'+d[0]+'" aria-hidden="true">'+d[1]+'</svg>';
  }
  var SF_NAV_RECORD = [['Home'], ['Opportunities', 1], ['Leads', 1], ['Tasks', 1], ['Files', 1], ['Accounts', 1], ['Reports', 1], ['Partnerships Influence', 1], ['Dashboards', 1], ['Contacts', 1], ['Campaigns', 1], ['Chatter'], ['Groups', 1], ['Calendar', 1], ['People', 1]];
  var SF_NAV_XB = [['Home'], ['Opportunities', 1], ['Leads', 1], ['Tasks', 1], ['Files', 1], ['Accounts', 1], ['Reports', 1], ['Dashboards', 1], ['Crossbeam'], ['Crossbeam Ecosystem Overl\u2026', 1]];
  /* o.nav: items [[label, hasMenu]], o.active: label, o.avatar: 'astro' | 'bear', o.t: { label: data-t } */
  function sfChrome(o){
    var tid = o.t || {};
    var nav = o.nav.map(function(n){
      return '<span class="xb-crm-sf-nav__i'+(n[0] === o.active ? ' is-on' : '')+'"'+t(tid[n[0]])+'><span>'+n[0]+'</span>'+(n[1] ? sl('chevrondown', 'xb-crm-sf-nav__dd') : '')+'</span>';
    }).join('');
    return '<header class="xb-crm-sf-gh">' +
        '<img class="xb-crm-sf-gh__logo" src="'+IMG.sfCloud+'" alt="">' +
        '<div class="xb-crm-sf-search">'+sl('search')+'<span>Search...</span></div>' +
        '<div class="xb-crm-sf-gh__r">' +
          '<span class="xb-crm-sf-fav'+(o.favOn ? ' is-on' : '')+'"><i>'+sl('favorite')+'</i><i>'+sl('down')+'</i></span>' +
          '<span class="xb-crm-sf-gh__add">'+sl('add')+'</span>' +
          img(IMG.sf.trailhead, 'xb-crm-sf-gh__th') +
          '<span class="xb-crm-sf-gh__ic">'+sl('question')+'</span><span class="xb-crm-sf-gh__ic">'+sl('setup')+'</span><span class="xb-crm-sf-gh__ic">'+sl('notification')+'</span>' +
          img(o.avatar === 'bear' ? IMG.sf.bear : IMG.sf.astro, 'xb-crm-sf-gh__av') +
        '</div>' +
      '</header>' +
      '<nav class="xb-crm-sf-nav"><span class="xb-crm-sf-nav__app">'+sl('apps')+'</span><span class="xb-crm-sf-nav__name">Sales</span>' + nav +
        '<span class="xb-crm-sf-nav__i xb-crm-sf-nav__more"><span>More</span>'+sl('down')+'</span><span class="xb-crm-sf-nav__edit">'+sl('edit')+'</span></nav>';
  }
  function sfUtility(){ return '<footer class="xb-crm-sf-util">'+sl('list')+'<span>To Do List</span></footer>'; }
  function sfFrame(dw, cls, inner, o){
    var s = 1280 / dw;
    return '<div class="xb-crm xb-crm-sf '+cls+'">' +
      '<div class="xb-crm-sf__page" style="width:'+dw+'px;height:'+(800 / s)+'px;transform:scale('+s+')">' + inner +
        (o.launcher === false ? '' : launcher({ t: o.launcherT || 'sf-copilot-launcher', dot: o.launcherDot, cls: 'xb-crm-launch--sf', st: o.launcherSt })) +
      '</div>' + panelSlot(o.panel) + '</div>';
  }

  /* --- Account record page (copilot-demo 28-39) ---
     o.account  name (default 'Brindlewood')     o.scroll  'top' (Description row first, default) | 'address' (step 28 capture)
     o.attributions  [[name, partner, type, recordedAt]]   o.overlapsCount  number in the Ecosystem Overlaps title
     o.panel  HTML slot on top at the right (Copilot side panel)   o.launcher false hides the Copilot launcher */
  /* the account record capture is at 80% browser zoom: a Copilot panel over it matches the capture at scale 1280/1800 */
  var SF_PANEL_SCALE = 1280 / 1800;
  function sfAccount(o){
    o = o || {};
    var name = o.account || 'Brindlewood';
    var attr = o.attributions || [['a048a00000qBjGu', 'Bozala', 'Influenced', '7/30/2024, 7:02 AM'], ['a048a00000qBjGB', '', 'Sourced', '7/12/2023, 4:15 PM']];
    var sec = function(title, body){ return '<div class="xb-crm-sf-sec"><h3>'+sl('chevrondown')+'<span>'+title+'</span></h3>'+body+'</div>'; };
    var fld = function(l, v, edit){ return '<div class="xb-crm-sf-fld"><span>'+l+'</span><div>'+(v || '')+(edit ? sl('edit', 'xb-crm-sf-fld__pen') : '')+'</div></div>'; };
    var user = function(n, d){ return '<img class="xb-crm-sf-mini" src="'+IMG.sf.mini+'" alt=""><a class="xb-crm-sf-ulink">'+n+'</a>, '+d; };
    var rl = function(title, count, sub, tableHTML, id){
      return '<article class="xb-crm-sf-card xb-crm-sf-rl"'+t(id)+'>' +
        '<div class="xb-crm-sf-rl__head">'+img(IMG.sf.rl, 'xb-crm-sf-rl__ic')+'<h2>'+title+' ('+count+')</h2>' +
          '<span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('settings')+sl('down', 'xb-crm-sf-btn__dd')+'</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('refresh')+'</span><span class="xb-crm-sf-btn">New</span></div>' +
        '<p class="xb-crm-sf-rl__sub">'+sub+'</p>' + (tableHTML || '') + '</article>';
    };
    var cols = ['Crossbeam Attribution Name', 'Partner Name', 'Attribution Type', 'Attribution Recorded At'];
    var table = '<div class="xb-crm-sf-tbl"><div class="xb-crm-sf-tbl__tr xb-crm-sf-tbl__th"><span></span><span><i class="xb-crm-sf-cb"></i></span>' + cols.map(function(c){ return '<span>'+c+sl('chevrondown')+'</span>'; }).join('') + '<span></span></div>' +
      attr.map(function(r, i){ return '<div class="xb-crm-sf-tbl__tr"><span>'+(i + 1)+'</span><span><i class="xb-crm-sf-cb"></i></span><span><a class="xb-crm-sf-ulink">'+r[0]+'</a></span><span>'+r[1]+'</span><span>'+r[2]+'</span><span>'+r[3]+'</span><span><i class="xb-crm-sf-rowdd">'+sl('down')+'</i></span></div>'; }).join('') +
      '</div><a class="xb-crm-sf-rl__all">View All</a>';
    var details = '<article class="xb-crm-sf-card xb-crm-sf-details">' +
        (o.scroll === 'address' ? '' : '<div class="xb-crm-sf-row1">'+fld('Description', '', true)+'</div>') +
        sec('Address Information', '<div class="xb-crm-sf-grid">'+fld('Billing Address', '', true)+fld('Shipping Address', '', true)+'</div>') +
        sec('System Information', '<div class="xb-crm-sf-grid">'+fld('Created By', user('Dana Stone', '6/13/2022, 12:46 PM'))+fld('Last Modified By', user('Sales Demo', '6/29/2023, 5:51 PM'))+'</div>') +
        sec('Custom Links', '<div class="xb-crm-sf-links"><a>Google Search</a><a>Google Maps</a><a>Google News</a><a>Hoovers Profile</a></div>') +
      '</article>';
    var inner = sfChrome({ nav: SF_NAV_RECORD, active: 'Accounts', avatar: 'astro', favOn: true }) +
      '<div class="xb-crm-sf-hl"><span class="xb-crm-sf-hl__ic">'+sl('std-account')+'</span><div class="xb-crm-sf-hl__id"><span>Account</span><h1>'+name+'</h1></div>' +
        '<div class="xb-crm-sf-hl__btns"><span class="xb-crm-sf-btn xb-crm-sf-btn--icon xb-crm-sf-btn--xs">'+sl('hierarchy')+'</span><span class="xb-crm-sf-btn">'+sl('add')+'Follow</span>' +
          '<span class="xb-crm-sf-group"><span class="xb-crm-sf-btn">Send to Slack</span><span class="xb-crm-sf-btn">Slack Alerts</span><span class="xb-crm-sf-btn">New Case</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('down')+'</span></span></div></div>' +
      '<div class="xb-crm-sf-body'+(o.scroll === 'address' ? ' is-address' : '')+'">' + details +
        rl('Crossbeam Attributions', attr.length, attr.length + ' items \u2022 Updated a minute ago', table, 'sf-rl-attributions') +
        rl('Crossbeam Ecosystem Overlaps', o.overlapsCount || 4, (o.overlapsCount || 4) + ' items \u2022 Updated a minute ago', null, 'sf-rl-overlaps') +
      '</div>' + sfUtility();
    return sfFrame(1800, 'xb-crm-sf--record', inner, { launcher: o.launcher, launcherDot: o.launcherDot, launcherSt: 'top:165px;right:19px', panel: o.panel });
  }

  /* --- Crossbeam tab inside Salesforce (deal-navigator-tour 14, marketing-demo 17, performance-dashboard 8) ---
     o.view   'dealnav' | 'measure' (which rail item is on)       o.embed  HTML of the Crossbeam page shown inside
     o.launcher false hides the Copilot launcher; o.launcherTop its top in design px (default 144 dealnav, 545 measure, as captured)
     The embed area is 1414 x 668 design px (1231 x 582 canvas px). When o.embed is not given and
     XBApp.dealnav / XBApp.measure exist at render time, their page() is used. */
  function sfCrossbeam(o){
    o = o || {};
    var view = o.view || 'dealnav';
    var embed = o.embed;
    if(embed == null){
      var mod = view === 'measure' ? A.measure : A.dealnav;
      if(mod && typeof mod.page === 'function'){ try{ embed = mod.page({ bare: true }); }catch(e){ embed = ''; } }
    }
    var inner = sfChrome({ nav: SF_NAV_XB, active: 'Crossbeam', avatar: 'bear', t: { 'Crossbeam': 'sf-tab-crossbeam' } }) +
      '<div class="xb-crm-sf-xb">' +
        '<nav class="xb-crm-sf-xb__rail"><img class="xb-crm-sf-xb__mark" src="'+XB_MARK+'" alt=""><i class="xb-crm-sf-xb__sep"></i>' +
          '<span class="'+(view === 'dealnav' ? 'is-on' : '')+'"'+t('sf-xb-dealnav')+'>'+I('opportunity')+'</span><span class="'+(view === 'measure' ? 'is-on' : '')+'"'+t('sf-xb-measure')+'>'+I('value-potential')+'</span>' +
          '<div class="xb-crm-sf-xb__bottom"><i class="xb-crm-sf-xb__sep"></i><span>'+I('question-circle')+'</span><span class="xb-crm-sf-xb__org"><img src="'+R+'assets/app/logos/crowdblossom.svg" alt=""></span></div></nav>' +
        '<div class="xb-crm-sf-xb__embed"'+t('sf-xb-embed')+'>' + (embed || '') + '</div>' +
      '</div>' + sfUtility();
    return sfFrame(1470, 'xb-crm-sf--xb', inner, { launcher: o.launcher, launcherSt: 'top:'+(o.launcherTop || (view === 'measure' ? 545 : 144))+'px;right:12px', panel: o.panel });
  }

  /* =========================================================
     PARTNERSTACK (partnerstack-integration 09, 10; 1414px wide captures)
     o.page   'home' | 'referrals'        o.leads  [{ name, email, company, partner, by, byEmail, date, stage }]
     o.program  program name in the top-left (default CrowdBlossom)
     ========================================================= */
  var PS_NAV = [
    ['WELCOME', 'home', [['Program home'], ['Customer hub', 'ext']]],
    ['PARTNER MANAGEMENT', 'partners', [['All partners'], ['Applications'], ['Groups'], ['Messages']]],
    ['PERFORMANCE & REWARDS', 'star', [['Analytics'], ['Referrals', null, 'ps-referrals'], ['Rewards & invoices'], ['Fraud management']]],
    ['DISTRIBUTION PARTNERS', 'distribution', [['Distribution']]],
    ['ENABLEMENT', 'enablement', [['Email campaigns'], ['Announcements'], ['Resources']]]
  ];
  /* sample leads (the capture held test rows and staff addresses, so these are CrowdBlossom sample data) */
  var PS_LEADS = [
    { name: 'Lena Ortiz', email: 'lortiz@walkme.com', company: 'Walkme', partner: 'Alice Davis', by: 'Alice Davis', byEmail: 'alice@surfzer.net', date: 'Oct 30, 2023' },
    { name: 'Ravi Mehta', email: 'rmehta@callprocrm.com', company: 'CallPro CRM', partner: 'Alice Davis', by: 'Alice Davis', byEmail: 'alice@surfzer.net', date: 'Oct 25, 2023' },
    { name: 'Grace Kim', email: 'gkim@bossecurity.com', company: 'BOS Security', partner: 'Alice Davis', by: 'Alice Davis', byEmail: 'alice@surfzer.net', date: 'Oct 16, 2023' }
  ];
  function psPage(o){
    o = o || {};
    var page = o.page || 'home';
    var active = page === 'referrals' ? 'Referrals' : 'Program home';
    var nav = PS_NAV.map(function(s){
      return '<div class="xb-crm-ps-sec"><h4>'+img(IMG.ps[s[1]], '')+s[0]+'</h4>' + s[2].map(function(it){
        return '<a class="'+(it[0] === active ? 'is-on' : '')+'"'+t(it[2] || null)+'>'+it[0]+(it[1] === 'ext' ? img(IMG.ps.extlink, '') : '')+'</a>';
      }).join('') + '</div>';
    }).join('');
    var main;
    if(page === 'referrals'){
      var leads = o.leads || PS_LEADS;
      main = '<div class="xb-crm-ps-tabs"><span>Customers</span><span class="is-on"'+t('ps-tab-leads')+'>Leads</span></div>' +
        '<div class="xb-crm-ps-card">' +
          '<div class="xb-crm-ps-card__head"><span class="is-on">Active</span><span>Archived</span><em>'+img(IMG.ps.upload, '')+'Bulk import leads</em><b class="xb-crm-ps-btn">Create a lead</b></div>' +
          '<div class="xb-crm-ps-filters"><label><b>Search</b><span class="xb-crm-ps-input">'+img(IMG.ps.search, '')+'<i>Search leads</i></span></label>' +
            '<label><b>Filter by stage</b><span class="xb-crm-ps-input xb-crm-ps-input--sel"><span>All</span>'+img(IMG.ps.chevron, '')+'</span></label><a>Select leads to archive</a></div>' +
          '<div class="xb-crm-ps-tbl"'+t('ps-leads-table')+'><div class="xb-crm-ps-tbl__tr xb-crm-ps-tbl__th"><b class="is-sort">Lead</b><b class="is-sort">Lead company</b><b>Partner</b><b>Submitted by</b><b class="is-sort">Submitted on</b><b>Stage</b></div>' +
            leads.map(function(l, i){ return '<div class="xb-crm-ps-tbl__tr"'+t(i === 0 ? 'ps-lead-0' : null)+'><span><a>'+l.name+'</a><em>'+l.email+'</em></span><span>'+l.company+'</span><span><a>'+l.partner+'</a></span><span><b>'+l.by+'</b><em>'+l.byEmail+'</em></span><span>'+l.date+'</span><span><i class="xb-crm-ps-stage">'+(l.stage || 'New')+'</i></span></div>'; }).join('') +
          '</div>' +
        '</div>';
    } else {
      var stat = function(l, v){ return '<div class="xb-crm-ps-stat"><span>'+l+img(IMG.ps.info, '')+'</span><b>'+v+'</b></div>'; };
      main = '<h1 class="xb-crm-ps-hello">'+img(IMG.ps.cloud, '')+'Good evening, '+(o.user || 'Harper')+'.</h1>' +
        '<div class="xb-crm-ps-glance"><div class="xb-crm-ps-glance__h"><h2>Your program, at a glance...</h2><span class="xb-crm-ps-seg"><b>THIS MONTH</b><span>ALL TIME</span></span></div>' +
          '<div class="xb-crm-ps-stats">' + stat('PARTNERS', '258') + stat('CLICKS', '0') + stat('SIGNUPS', '0') + stat('PAID CUSTOMERS', '0') + stat('REVENUE', '$0') + '</div></div>' +
        '<div class="xb-crm-ps-row"><div class="xb-crm-ps-box xb-crm-ps-box--tasks"><h2>Tasks &amp; quick links</h2><div class="xb-crm-ps-task">'+img(IMG.ps.applications, '')+'<div><b>Applications</b><span>No pending applications</span></div></div></div>' +
          '<div class="xb-crm-ps-box"><h2>Your most active groups and segments (all-time)</h2><div class="xb-crm-ps-gt"><b>Name</b><b>Partners'+img(IMG.ps.info, '')+'</b><b>Revenue'+img(IMG.ps.info, '')+'</b></div><div class="xb-crm-ps-gt xb-crm-ps-gt--r"><span>Default</span><span>257</span><span>$0.00</span></div></div></div>';
    }
    return '<div class="xb-crm xb-crm-ps">' +
      '<header class="xb-crm-ps-top"><span class="xb-crm-ps-top__logo">'+(o.program || 'CrowdBlossom').charAt(0)+'</span><span class="xb-crm-ps-top__name">'+(o.program || 'CrowdBlossom')+'</span>' +
        '<span class="xb-crm-ps-top__user">'+img(IMG.ps.user, '')+(o.userName || 'Harper Ames')+I('chevron-down')+'</span></header>' +
      '<aside class="xb-crm-ps-side">'+nav+'</aside>' +
      '<main class="xb-crm-ps-main xb-crm-ps-main--'+page+'">'+main+'</main>' + panelSlot(o.panel) + '</div>';
  }


  /* =========================================================
     SALESFORCE REPORT (attribution-hub 10: "Crossbeam Attribution Sample",
     3022px capture at pixel ratio 2, laid out at 1511 css px and scaled)
     o.title    report name (default 'Crossbeam Attribution Sample')
     o.type     report type line (default 'Crossbeam Attributions with Account')
     o.rows     [[attributionName, account, type, partner]] (default: the capture's 6 rows)
     o.t        { report, table, row: prefix } data-t ids (defaults 'sf-report', 'sf-report-table', 'sf-report-row-<i>')
     ========================================================= */
  /* official SLDS icons (@salesforce-ux/design-system@2.24.3 assets/icons) used by the report page */
  SLDS['std-report'] = ['0 0 1000 1000', '<path d="M390 320h220c11 0 20-9 20-20v-40c0-33-27-60-60-60H430c-33 0-60 27-60 60v40c0 11 9 20 20 20zm330-70h-20c-6 0-10 4-10 10v40c0 44-36 80-80 80H390c-44 0-80-36-80-80v-40c0-6-4-10-10-10h-20c-33 0-60 27-60 60v430c0 33 27 60 60 60h440c33 0 60-27 60-60V310c0-33-27-60-60-60zM430 660c0 11-9 20-20 20h-20c-11 0-20-9-20-20V560c0-11 9-20 20-20h20c11 0 20 9 20 20zm100 0c0 11-9 20-20 20h-20c-11 0-20-9-20-20V470c0-11 9-20 20-20h20c11 0 20 9 20 20zm100 0c0 11-9 20-20 20h-20c-11 0-20-9-20-20V510c0-11 9-20 20-20h20c11 0 20 9 20 20z"/>'];
  SLDS.filterList = ['0 0 520 520', '<path d="M483 40H39c-15 0-22 17-13 28l194 227c6 7 9 17 9 26v144c0 8 8 15 16 15h30c8 0 14-7 14-15V321c0-10 4-19 11-26L496 68c9-11 2-28-13-28z"/>'];
  SLDS.chart = ['0 0 520 520', '<path d="M455 234 250 347a20 20 0 0 1-30-18V84c0-10-10-18-19-15a220 220 0 1 0 276 175c-2-10-13-15-22-10zm-178 46 197-105c12-6 16-22 8-33A302 302 0 0 0 287 22c-14-3-27 8-27 22v226c0 9 9 14 17 10z"/>'];
  SLDS.close = ['0 0 520 520', '<path d="m310 254 130-131c6-6 6-15 0-21l-20-21c-6-6-15-6-21 0L268 212a10 10 0 0 1-14 0L123 80c-6-6-15-6-21 0l-21 21c-6 6-6 15 0 21l131 131c4 4 4 10 0 14L80 399c-6 6-6 15 0 21l21 21c6 6 15 6 21 0l131-131a10 10 0 0 1 14 0l131 131c6 6 15 6 21 0l21-21c6-6 6-15 0-21L310 268a10 10 0 0 1 0-14z"/>'];
  SLDS.info = ['0 0 520 520', '<path d="M260 20a240 240 0 1 0 0 480 240 240 0 1 0 0-480zm0 121c17 0 30 13 30 30s-13 30-30 30-30-13-30-30 13-30 30-30zm50 210c0 5-4 9-10 9h-80c-5 0-10-3-10-9v-20c0-5 4-11 10-11 5 0 10-3 10-9v-40c0-5-4-11-10-11-5 0-10-3-10-9v-20c0-5 4-11 10-11h60c5 0 10 5 10 11v80c0 5 4 9 10 9 5 0 10 5 10 11z"/>'];
  SLDS.arrowup = ['0 0 520 520', '<path d="M414 210c8-8 8-19 0-27L264 36a20 20 0 0 0-28 0L86 183c-8 8-8 19 0 27l28 27c8 8 20 8 28 0l47-46c8-8 22-2 22 9v270c0 10 9 20 20 20h40c11 0 20-11 20-20V200c0-12 14-17 22-9l47 46c8 8 20 8 28 0z"/>'];
  /* the capture's rows (record ids and Salesforce sample accounts, partners from the CrowdBlossom demo org) */
  var SF_REPORT_ROWS = [
    ['a02Dn000003i5f4', 'United Oil & Gas Corp.', 'Sourced', 'Holver'],
    ['a02Dn000003i5JD', 'Burlington Textiles Corp of America', 'Sourced', 'Bozala'],
    ['a02Dn000003i5JN', 'University of Arizona', 'Sourced', 'Bozala'],
    ['a02Dn000003i5JS', 'Dickenson plc', 'Sourced', 'Bozala'],
    ['a02Dn000003ioVb', 'Bozer Enterprises', 'Sourced', 'Audiowolf'],
    ['a02Dn000003iqjx', 'Bozer Enterprises', 'Influenced', 'Sanguine']
  ];
  function sfReport(o){
    o = o || {};
    var tid = o.t || {};
    var rows = o.rows || SF_REPORT_ROWS;
    var head = sfChrome({ nav: [], avatar: 'astro', favOn: false }).split('<nav class="xb-crm-sf-nav">')[0];
    var dd = '<i class="xb-crm-sf-rp__dd">'+sl('down')+'</i>';
    var cols = [['Crossbeam Attribution: Crossbeam Attribution Name', true], ['Account: Account Name'], ['Attribution Type'], ['Partner Name']];
    var inner = head +
      '<nav class="xb-crm-sf-nav xb-crm-sf-nav--console"><span class="xb-crm-sf-nav__app">'+sl('apps')+'</span><span class="xb-crm-sf-nav__name">Sales</span>' +
        '<span class="xb-crm-sf-wtab"'+t(tid.tab || 'sf-report-tab')+'><em>* Crossbeam Attribution S...</em>'+sl('chevrondown')+sl('close')+'</span>' +
        '<span class="xb-crm-sf-nav__info">'+sl('info')+'</span></nav>' +
      '<div class="xb-crm-sf-rp"'+t(tid.report || 'sf-report')+'>' +
        '<div class="xb-crm-sf-rp__head"><span class="xb-crm-sf-rp__ic">'+sl('std-report')+'</span>' +
          '<div class="xb-crm-sf-rp__id"><span>Report: '+esc(o.type || 'Crossbeam Attributions with Account')+'</span><h1>'+esc(o.title || 'Crossbeam Attribution Sample')+'</h1></div>' +
          '<div class="xb-crm-sf-rp__btns"><span class="xb-crm-sf-btn">'+sl('edit')+'Enable Field Editing</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('search')+'</span>' +
            '<span class="xb-crm-sf-btn is-off">'+sl('chart')+'Add Chart</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('filterList')+'</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('refresh')+'</span>' +
            '<span class="xb-crm-sf-group"><span class="xb-crm-sf-btn">Edit</span><span class="xb-crm-sf-btn xb-crm-sf-btn--icon">'+sl('down')+'</span></span></div></div>' +
        '<div class="xb-crm-sf-rp__total"><span>Total Records</span><b>'+rows.length+'</b></div>' +
        '<div class="xb-crm-sf-rp__tbl"'+t(tid.table || 'sf-report-table')+'><div class="xb-crm-sf-rp__tr xb-crm-sf-rp__th"><span></span>' +
          cols.map(function(c){ return '<span><b>'+c[0]+(c[1] ? sl('arrowup', 'xb-crm-sf-rp__sort') : '')+'</b>'+dd+'</span>'; }).join('') + '</div>' +
          rows.map(function(r, i){ return '<div class="xb-crm-sf-rp__tr"'+t((tid.row || 'sf-report-row-') + i)+'><span>'+(i + 1)+'</span><span><a>'+esc(r[0])+'</a></span><span><a>'+esc(r[1])+'</a></span><span>'+esc(r[2])+'</span><span>'+esc(r[3])+'</span></div>'; }).join('') +
        '</div>' +
      '</div>';
    return sfFrame(1511, 'xb-crm-sf--report', inner, { launcher: o.launcher === true ? true : false, panel: o.panel });
  }

  /* =========================================================
     ADOBE MARKETO ENGAGE (marketo-integration 07, 08, 09)
     The captures are 1723px wide (browser at ~123% scale); every page is
     laid out in capture px and scaled to the 1280px canvas (x 0.74289).
     Marketo's own sprite icons have no public asset: they are cut from the
     captures (assets/app/crm/mk-*.png). Font: Open Sans (Google Fonts) for
     Marketo's UI font, Arial for the email body.
     ========================================================= */
  var MK = {
    adobe: R + 'assets/app/crm/mk-adobe.png', search: R + 'assets/app/crm/mk-h-search.png', tasks: R + 'assets/app/crm/mk-h-tasks.png', clock: R + 'assets/app/crm/mk-h-clock.png',
    bell: R + 'assets/app/crm/mk-h-bell.png', help: R + 'assets/app/crm/mk-h-help.png', avatar: R + 'assets/app/crm/mk-h-avatar.png', help2: R + 'assets/app/crm/mk-help.png',
    globe: R + 'assets/app/crm/mk-globe.png', caretD: R + 'assets/app/crm/mk-caret-d.png', caretR: R + 'assets/app/crm/mk-caret-r.png', folder: R + 'assets/app/crm/mk-folder.png',
    program: R + 'assets/app/crm/mk-program.png', campaign: R + 'assets/app/crm/mk-campaign.png', campaignW: R + 'assets/app/crm/mk-campaign-w.png', smartlist: R + 'assets/app/crm/mk-smartlist.png',
    email: R + 'assets/app/crm/mk-email.png', event: R + 'assets/app/crm/mk-event.png', archive: R + 'assets/app/crm/mk-archive.png',
    treeSearch: R + 'assets/app/crm/mk-tree-search.png', treeFilter: R + 'assets/app/crm/mk-tree-filter.png',
    tbCaret: R + 'assets/app/crm/mk-tb-caret.png', person: R + 'assets/app/crm/mk-tb-person.png', delPerson: R + 'assets/app/crm/mk-tb-delperson.png', selectAll: R + 'assets/app/crm/mk-tb-selectall.png',
    panelIc: R + 'assets/app/crm/mk-tb-panel.png', grid: R + 'assets/app/crm/mk-vb-grid.png', vbCaret: R + 'assets/app/crm/mk-vb-caret.png', wrench: R + 'assets/app/crm/mk-vb-wrench.png',
    newIc: R + 'assets/app/crm/mk-new.png', bulb: R + 'assets/app/crm/mk-bulb-tb.png', members: R + 'assets/app/crm/mk-members.png', collapse: R + 'assets/app/crm/mk-collapse.png',
    expand: R + 'assets/app/crm/mk-expand.png', disk: R + 'assets/app/crm/mk-disk.png', stepEmail: R + 'assets/app/crm/mk-step-email.png', stepWait: R + 'assets/app/crm/mk-step-wait.png',
    stepPmd: R + 'assets/app/crm/mk-step-pmd.png', stepUp: R + 'assets/app/crm/mk-step-up.png', stepX: R + 'assets/app/crm/mk-step-x.png', addChoice: R + 'assets/app/crm/mk-addchoice.png',
    lookup: R + 'assets/app/crm/mk-lookup.png', gear: R + 'assets/app/crm/mk-gear.png', plus: R + 'assets/app/crm/mk-plus-green.png', xbox: R + 'assets/app/crm/mk-xbox.png',
    choiceCaret: R + 'assets/app/crm/mk-choice-caret.png', palMinus: R + 'assets/app/crm/mk-pal-minus.png',
    palG: [R + 'assets/app/crm/mk-pal-g0.png', R + 'assets/app/crm/mk-pal-g1.png', R + 'assets/app/crm/mk-pal-g2.png', R + 'assets/app/crm/mk-pal-g3.png'],
    palC: [R + 'assets/app/crm/mk-pal-c0.png', R + 'assets/app/crm/mk-pal-c1.png', R + 'assets/app/crm/mk-pal-c2.png', R + 'assets/app/crm/mk-pal-c3.png', R + 'assets/app/crm/mk-pal-c4.png',
      R + 'assets/app/crm/mk-pal-c5.png', R + 'assets/app/crm/mk-pal-c6.png', R + 'assets/app/crm/mk-pal-c7.png', R + 'assets/app/crm/mk-pal-c8.png', R + 'assets/app/crm/mk-pal-c9.png',
      R + 'assets/app/crm/mk-pal-c10.png', R + 'assets/app/crm/mk-pal-c11.png', R + 'assets/app/crm/mk-pal-c12.png', R + 'assets/app/crm/mk-pal-c13.png', R + 'assets/app/crm/mk-pal-c14.png',
      R + 'assets/app/crm/mk-pal-c15.png', R + 'assets/app/crm/mk-pal-c16.png', R + 'assets/app/crm/mk-pal-c17.png', R + 'assets/app/crm/mk-pal-c18.png'],
    pvEnv: R + 'assets/app/crm/mk-pv-env.png', pvCaret: R + 'assets/app/crm/mk-pv-caret.png', pvSample: R + 'assets/app/crm/mk-pv-sample.png', pvRefresh: R + 'assets/app/crm/mk-pv-refresh.png',
    pvWrench: R + 'assets/app/crm/mk-pv-wrench.png', devDesktop: R + 'assets/app/crm/mk-dev-desktop.png', devPhone: R + 'assets/app/crm/mk-dev-phone.png', devText: R + 'assets/app/crm/mk-dev-text.png'
  };
  var MK_W = 1723, MK_S = 1280 / MK_W;
  function mkFrame(cls, inner, o){
    return '<div class="xb-crm xb-crm-mk '+cls+'"><div class="xb-crm-mk__page" style="width:'+MK_W+'px;height:'+Math.ceil(800 / MK_S)+'px;transform:scale('+MK_S.toFixed(6)+')">' + inner + '</div>' + panelSlot(o && o.panel) + '</div>';
  }
  /* black top bar; o.active nav label, o.instance (the Marketo subscription name shown at the right) */
  var MK_NAV = [['My Marketo', 207], ['Marketing Activities', 300], ['Design Studio', 436], ['Database', 539], ['Analytics', 615]];
  function mkTop(o){
    o = o || {};
    var active = o.active || 'Marketing Activities';
    return '<header class="xb-crm-mk-top">'+img(MK.adobe, 'xb-crm-mk-top__logo')+'<span class="xb-crm-mk-top__brand">Adobe Marketo Engage</span>' +
      MK_NAV.map(function(n){ return '<span class="xb-crm-mk-top__nav'+(n[0] === active ? ' is-on' : '')+'" style="left:'+n[1]+'px"'+t('mk-nav-' + n[0].toLowerCase().replace(/\s+/g, '-'))+'>'+n[0]+'</span>'; }).join('') +
      '<span class="xb-crm-mk-top__fb">Give Feedback</span><span class="xb-crm-mk-top__inst">'+esc(o.instance || 'crossbeamaedev')+'</span>' +
      img(MK.search, 'xb-crm-mk-top__ic', 'left:1469px') + img(MK.tasks, 'xb-crm-mk-top__ic', 'left:1512px') + img(MK.clock, 'xb-crm-mk-top__ic', 'left:1554px') +
      img(MK.bell, 'xb-crm-mk-top__ic', 'left:1596px') + img(MK.help, 'xb-crm-mk-top__ic', 'left:1638px') + img(MK.avatar, 'xb-crm-mk-top__ic', 'left:1680px;top:14px') +
      '</header>';
  }
  /* Marketing Activities tree. Row = [level, icon, label, caret ('d' | 'r' | ''), id]; o.selected = row id; o.group = ids on the grey program band */
  var MK_TREE = [
    [0, 'globe', 'Default', 'd'],
    [1, 'folder', 'Active Marketing Programs', 'd'],
    [2, 'folder', 'A/B Testing', 'r'],
    [2, 'program', 'Co-sell to win JJ (copy) (marketo)', ''],
    [2, 'program', 'Co-Sell to Win Program', 'd', 'program'],
    [3, 'campaign', 'Co-Sell to Win Campaign', '', 'campaign'],
    [3, 'smartlist', 'Co-Sell to Win Smart List', '', 'smartlist'],
    [3, 'email', 'Email 1', '', 'email1'],
    [3, 'email', 'Email 2', '', 'email2'],
    [3, 'event', 'Event 1', '', 'event1'],
    [2, 'campaignW', 'Common Customer Overlaps', ''],
    [2, 'program', 'Drive EQLs Program', ''],
    [2, 'campaignW', 'ProductBoard Overlap Campaign', ''],
    [1, 'folder', 'Marketing Programs', 'r'],
    [1, 'folder', 'Operational', 'r'],
    [1, 'archive', '_Archive', ''],
    [1, 'folder', '_Test', 'r']
  ];
  var MK_GROUP = ['program', 'campaign', 'smartlist', 'email1', 'email2', 'event1'];
  /* measured from shots/marketo-integration/07 (capture px): caret, icon box and text x per level */
  var MK_CARET_X = [7, 31, 47, 63], MK_ICON_X = [24, 49, 65, 81], MK_TEXT_X = [57, 80, 96, 112];
  var MK_ICON_DX = { campaign: 4, campaignW: 4, smartlist: 1 };
  function mkTree(o){
    o = o || {};
    var sel = o.selected || 'smartlist';
    var group = o.group || MK_GROUP;
    var rows = (o.tree || MK_TREE).map(function(r){
      var L = r[0], id = r[4];
      var caret = r[3] === 'd' ? img(MK.caretD, 'xb-crm-mk-tree__caret', 'left:'+MK_CARET_X[L]+'px') : r[3] === 'r' ? img(MK.caretR, 'xb-crm-mk-tree__caret', 'left:'+(MK_CARET_X[L] + 2)+'px') : '';
      return '<div class="xb-crm-mk-tree__row'+(id && group.indexOf(id) > -1 ? ' is-group' : '')+(id && id === sel ? ' is-sel' : '')+'"'+t(id ? 'mk-tree-' + id : null)+'>' + caret +
        img(MK[r[1]], 'xb-crm-mk-tree__ic', 'left:'+(MK_ICON_X[L] + (MK_ICON_DX[r[1]] || 0))+'px') + '<span style="left:'+MK_TEXT_X[L]+'px">'+esc(r[2])+'</span></div>';
    }).join('');
    return '<aside class="xb-crm-mk-tree"><h2>Marketing Activities</h2>' +
      '<div class="xb-crm-mk-tree__search">'+img(MK.treeSearch, '')+'<i>Search within tree</i></div>'+img(MK.treeFilter, 'xb-crm-mk-tree__filter') +
      '<div class="xb-crm-mk-tree__rows">' + rows + '</div></aside>';
  }
  function mkTabs(tabs, on){
    return '<div class="xb-crm-mk-tabs">' + tabs.map(function(tb){ return '<span class="'+(tb[0] === on ? 'is-on' : '')+'"'+t(tb[1])+'>'+esc(tb[0])+'</span>'; }).join('') + '</div>';
  }
  function mkTb(items){
    return '<div class="xb-crm-mk-tb">' + items.map(function(it){
      if(it === '|') return '<i class="xb-crm-mk-tb__sep"></i>';
      return '<span class="xb-crm-mk-tb__i'+(it.off ? ' is-off' : '')+'"'+t(it.t)+'>'+(it.ic ? img(it.ic, '') : '')+'<b>'+it.label+'</b>'+(it.dd ? img(MK.tbCaret, 'xb-crm-mk-tb__dd') : '')+'</span>';
    }).join('') + img(MK.panelIc, 'xb-crm-mk-tb__panel') + '</div>';
  }

  /* sample people (Marketo test-data style names, as in the capture) */
  var MK_PEOPLE = [
    [84, 'Crebo', 'Mick', 'Conversio', 'mcrebo2f@conversio.com'], [110, 'Giacobo', 'Britney', 'GetFiveStars', 'bgiacobo7j@getfivestars.com'],
    [126, 'Finnemore', 'Forrester', 'Spire Digital', 'ffinnemore5o@spiredigital.com'], [156, 'Bullen', 'Lemmy', 'Walkme', 'lbullen6f@walkme.com'],
    [171, 'Laden', 'Phillip', 'Shogun', 'pladen6t@getshogun.com'], [193, 'Cluitt', 'Lorelei', 'Ascendo Resources', 'lcluitt7d@ascendoresources.com'],
    [204, 'Heinsh', 'Gaile', 'SkuVault', 'gheinsh5e@skuvault.com'], [215, 'Mowsdell', 'Fred', 'Lee Company', 'fmowsdell8n@leecompany.com'],
    [227, 'Rennenbach', 'Leigha', 'SkuVault', 'lrennenbach8y@skuvault.com'], [247, 'Bahls', 'Hyatt', 'Ascendo Resources', 'hbahls9g@ascendoresources.com'],
    [250, 'Goater', 'Forest', 'SkuVault', 'fgoater9j@skuvault.com'], [261, 'McInally', 'Holly-anne', 'Paper.li', 'hmcinally9t@paper.li'],
    [286, 'Rizzolo', 'Annora', 'Spire Digital', 'arizzolo80@spiredigital.com'], [300, 'Mariolle', 'Hanna', 'SkuVault', 'hmariolle8b@skuvault.com'],
    [308, 'Oram', 'Dorthea', 'Viraltag', 'dorames@viraltag.com'], [309, 'Guarnier', 'Claresta', 'Scrumdesk', 'cguarnieret@scrumdesk.com'],
    [310, 'Rutland', 'Weston', 'Akero', 'wrutlandeu@akero.com'], [311, 'McGettigan', 'Perren', 'ClassDojo', 'pmcgettiganev@classdojo.com'],
    [312, 'Benitti', 'Rafaelia', 'Dashcord', 'rbenittiew@dashcord.com'], [313, 'Fould', 'Bobette', 'Elastic Grid', 'bfouldex@elasticgrid.com'],
    [385, 'Wilcot', 'Abie', 'Slack', 'awilcote6@slack.com'], [387, 'Harmar', 'Henrie', 'PeakFeed', 'hharmare9@peakfeed.com'],
    [388, 'Piperley', 'Janos', 'Allied Mission Group', 'jpiperleyea@alliedmission.com'], [389, 'Adamini', 'Parsifal', 'ProcessMaker', 'padaminieb@processmaker.com'],
    [391, 'Sadler', 'Joana', 'Assembla', 'jsadlered@assembla.com'], [402, 'Tolland', 'Mabel', 'Ameyo Engage', 'mtollandf2@ameyo.com'],
    [415, 'Brisco', 'Desmond', 'Agillic', 'dbriscofh@agillic.com'], [433, 'Pennick', 'Ruthie', 'Cambridge Network', 'rpennickg1@cambridgenetwork.com'],
    [448, 'Oakes', 'Lorne', 'BorgWarner', 'loakesgg@borgwarner.com'], [459, 'Tremble', 'Isadora', 'Avara Construction', 'itremblegr@avara.com'],
    [471, 'Vaughten', 'Cyrus', 'CallPro CRM', 'cvaughteh3@callprocrm.com'], [486, 'Ellacombe', 'Nora', 'Augment', 'nellacombehi@augment.com']
  ];
  /* column widths incl. the 1px white divider, from shots/marketo-integration/07 */
  var MK_COLS = [['Id', 51], ['Last', 88], ['First', 85], ['Job Title', 110], ['Company', 110], ['Email', 140], ['Phone', 90], ['Person Status', 100], ['Person Source', 50, 'Per...'], ['Person Score', 80, 'Person S...'], ['Updated', 130], ['SFDC Type', 72, 'SFDC T...']];

  /* --- Smart List > People tab (step 7): people matched to the overlapping accounts ---
     o.people  [[id, last, first, company, email]] (default MK_PEOPLE)   o.list  smart list name
     o.updated  Updated column text   o.selected  tree row id (default 'smartlist')   o.instance
     o.tree  Marketing Activities rows (default MK_TREE; same row shape, see mkTree) */
  function mkSmartList(o){
    o = o || {};
    var list = o.list || 'Co-Sell to Win Smart List';
    var people = o.people || MK_PEOPLE;
    var upd = o.updated || 'Apr 13, 2022 12:04 PM';
    var head = '<div class="xb-crm-mk-grid__tr xb-crm-mk-grid__th">' + MK_COLS.map(function(c){ return '<span style="width:'+c[1]+'px">'+(c[2] || c[0])+'</span>'; }).join('') + '</div>';
    var rows = people.map(function(p, i){
      var v = [ '<a>'+p[0]+'</a>', esc(p[1]), esc(p[2]), '', esc(p[3]), '<a>'+esc(p[4])+'</a>', '', '', '', '', upd, '' ];
      return '<div class="xb-crm-mk-grid__tr"'+t(i === 0 ? 'mk-person-0' : null)+'>' + MK_COLS.map(function(c, k){ return '<span style="width:'+c[1]+'px">'+v[k]+'</span>'; }).join('') + '</div>';
    }).join('');
    var main = mkTabs([[list, 'mk-tab-list'], ['People', 'mk-tab-people'], ['Smart List', 'mk-tab-smartlist']], 'People') +
      mkTb([{ label: 'List Actions', dd: true }, { label: 'Person Actions', ic: MK.person, dd: true }, '|', { label: 'Delete Person', ic: MK.delPerson, off: true }, { label: 'Select All', ic: MK.selectAll }]) +
      '<div class="xb-crm-mk-vb">'+img(MK.grid, '')+'<b>View: Default</b>'+img(MK.vbCaret, 'xb-crm-mk-vb__dd')+'<span class="xb-crm-mk-vb__r">'+img(MK.wrench, '')+'<b>Smart List:</b>&nbsp;Member of Program</span></div>' +
      '<div class="xb-crm-mk-grid"'+t('mk-people-grid')+'>' + head + rows + '</div>';
    return mkFrame('xb-crm-mk--list', mkTop(o) + mkTree({ selected: o.selected || 'smartlist', tree: o.tree }) + '<main class="xb-crm-mk-main">' + main + '</main>', o);
  }

  /* --- Smart campaign > Flow tab (step 8) ---
     o.campaign name   o.program name   o.steps  [{ n, icon: 'email'|'wait'|'pmd', title, html }] (default: the capture's 4 steps)
     o.tree  Marketing Activities rows (default MK_TREE) */
  var MK_PALETTE = [
    ['Marketing', ['Send Email', 'Wait', 'Add to List', 'Remove from List', 'Send Alert', 'Change Score', 'Change Data Value']],
    ['Programs', ['Change Program Status', 'Change Program Success', 'Change Program Member Data', 'Add to Engagement Program', 'Change Engagement Program Cadence', 'Change Engagement Program Stream']],
    ['Special', ['Change Person Partition', 'Change Revenue Stage', 'Delete Person', 'Request Campaign', 'Remove from Flow', 'Execute Campaign']],
    ['Salesforce', []]
  ];
  function mkField(v, o){
    o = o || {};
    return '<span class="xb-crm-mk-f'+(o.ph ? ' is-ph' : '')+(o.off ? ' is-off' : '')+'" style="left:'+o.x+'px;top:'+o.y+'px;width:'+o.w+'px">'+v+
      (o.dd === false ? '' : '<i class="xb-crm-mk-f__dd"></i>') + (o.plus ? img(MK.plus, 'xb-crm-mk-f__plus') : '') + (o.gear ? img(MK.gear, 'xb-crm-mk-f__gear') : '') + '</span>';
  }
  function mkLabel(text, right, y){ return '<label class="xb-crm-mk-lbl" style="right:'+(1081 - right)+'px;top:'+y+'px">'+text+'</label>'; }
  function mkFlow(o){
    o = o || {};
    var camp = o.campaign || 'Co-Sell to Win Campaign';
    var prog = o.program || 'Co-Sell to Win Program';
    /* card body heights and contents in capture px (card x 327-1407, so x below is relative to the card) */
    var addChoice = function(y){ return '<span class="xb-crm-mk-addch" style="top:'+y+'px">'+img(MK.addChoice, '')+'Add Choice</span>'; };
    var emailBody = function(n){ return addChoice(17) + mkLabel('Email:', 124, 49) + mkField(prog + '.Email ' + n, { x: 130, y: 49, w: 837 }) + img(MK.lookup, 'xb-crm-mk-lookup'); };
    var steps = o.steps || [
      { icon: 'email', title: '1 - Send Email', h: 106, body: emailBody(1) },
      { icon: 'wait', title: '2 - Wait', h: 84, body: mkLabel('Duration:', 124, 27) + mkField('3 days', { x: 130, y: 27, w: 855, dd: false, gear: true }) },
      { icon: 'email', title: '3 - Send Email', h: 106, body: emailBody(2) },
      { icon: 'pmd', title: '4 - Change Program Member Data', h: 330, body: addChoice(17) +
        '<span class="xb-crm-mk-choice" style="left:31px;top:63px">Choice 1'+img(MK.choiceCaret, '')+'</span>' +
        mkLabel('If:', 144, 95) + mkField('Clicked Link in Email', { x: 150, y: 95, w: 273 }) + mkField('is', { x: 432, y: 95, w: 200 }) +
        mkField(prog + '.Email 1', { x: 638, y: 95, w: 301, plus: true }) +
        mkLabel('Program:', 124, 125) + mkField(prog, { x: 150, y: 125, w: 349 }) + mkLabel('Attribute:', 632, 125) + mkField('Select Attribute...', { x: 638, y: 125, w: 349, ph: true }) +
        mkLabel('New Value:', 632, 155) + mkField('Select...', { x: 638, y: 155, w: 349, ph: true, off: true, dd: false }) + img(MK.xbox, 'xb-crm-mk-xbox') +
        '<span class="xb-crm-mk-choice" style="left:17px;top:207px">Default Choice</span>' +
        mkLabel('Program:', 124, 244) + mkField('-- Do Nothing --', { x: 150, y: 244, w: 349 }) + mkLabel('Attribute:', 632, 244) + mkField('Select Attribute...', { x: 638, y: 244, w: 349, ph: true }) +
        mkLabel('New Value:', 632, 274) + mkField('Select...', { x: 638, y: 274, w: 349, ph: true, off: true, dd: false }) }
    ];
    var STEP_IC = { email: MK.stepEmail, wait: MK.stepWait, pmd: MK.stepPmd };
    var cards = steps.map(function(s, i){
      return '<section class="xb-crm-mk-step"'+t('mk-flow-step-' + (i + 1))+'><header>'+img(STEP_IC[s.icon] || MK.stepEmail, 'xb-crm-mk-step__ic')+'<b>'+esc(s.title)+'</b>'+img(MK.stepUp, 'xb-crm-mk-step__up')+img(MK.stepX, 'xb-crm-mk-step__x')+'</header>' +
        '<div class="xb-crm-mk-step__body" style="height:'+s.h+'px">'+s.body+'</div></section>';
    }).join('');
    var ci = 0;
    var palette = MK_PALETTE.map(function(g, gi){
      return '<div class="xb-crm-mk-pal__g">'+img(MK.palMinus, 'xb-crm-mk-pal__minus')+img(MK.palG[gi], 'xb-crm-mk-pal__gi')+'<span>'+g[0]+'</span></div>' +
        g[1].map(function(c){ return '<div class="xb-crm-mk-pal__c"'+t('mk-pal-' + c.toLowerCase().replace(/\s+/g, '-'))+'>'+img(MK.palC[ci++], '')+'<span>'+c+'</span></div>'; }).join('');
    }).join('');
    var main = mkTabs([[camp, 'mk-tab-campaign'], ['Smart List', 'mk-tab-smartlist'], ['Flow', 'mk-tab-flow'], ['Schedule', 'mk-tab-schedule'], ['Results', 'mk-tab-results']], 'Flow') +
      mkTb([{ label: 'New', ic: MK.newIc, dd: true }, { label: 'Campaign Actions', ic: MK.bulb, dd: true }, '|', { label: 'View Campaign Members', ic: MK.members }]) +
      '<div class="xb-crm-mk-vb xb-crm-mk-vb--flow"><span>'+img(MK.collapse, '')+'Collapse All</span><span>'+img(MK.expand, '')+'Expand All</span><span class="xb-crm-mk-vb__r">'+img(MK.disk, '')+'Auto-Save: no changes</span></div>' +
      '<div class="xb-crm-mk-flow"'+t('mk-flow')+'>' + cards + '</div>' +
      '<aside class="xb-crm-mk-pal"><div class="xb-crm-mk-pal__search"><i>Search...</i></div>' + palette + '</aside>';
    return mkFrame('xb-crm-mk--flow', mkTop(o) + mkTree({ selected: o.selected || 'campaign', tree: o.tree }) + '<main class="xb-crm-mk-main">' + main + '</main>', o);
  }

  /* --- Email preview (step 9) ---
     o.asset  title bar text   o.from { name, address, replyTo }   o.subject   o.body  HTML paragraphs
     o.device 'desktop' (default) | 'phone' | 'text'
     Defaults: the capture's copy with the sender replaced by the sample person (the capture showed a staff address). */
  function mkEmailPreview(o){
    o = o || {};
    var from = o.from || { name: 'Matt Brewer', address: 'matt@crowdblossom.com' };
    var body = o.body || ('<p>Hi there,</p><p>I thought you and your Marketing team might be interested in our <a>recent integration with Marketo</a>. It will save your team time by automating and personalizing your marketing program with partner overlap data directly in Marketo.</p>' +
      '<p>Marketers using this integration are already saving hours on co-marketing campaigns; for example targeted partner event/webinar invites, integration announcements to mutual customers &amp; ABM campaigns telling \u2018better together\u2019 stories.</p>' +
      '<p>I\u2019d love the opportunity to help you and your marketing team get started. If you\u2019re interested, let me know!</p><p>Thanks!<br>' + esc(from.name.split(' ')[0]) + '</p>');
    var dev = o.device || 'desktop';
    var device = function(id, label, src){ return '<div class="xb-crm-mk-pv__dev'+(dev === id ? ' is-on' : '')+'"'+t('mk-preview-' + id)+'><b>'+label+'</b>'+img(src, '')+'</div>'; };
    var inner = '<header class="xb-crm-mk-pv__top">'+img(MK.adobe, 'xb-crm-mk-top__logo')+'<span class="xb-crm-mk-pv__title">'+esc(o.asset || 'Co-Sell to Win Program.Email 1')+'</span><span class="xb-crm-mk-pv__help">'+img(MK.help2, '')+'Help</span></header>' +
      '<div class="xb-crm-mk-pv__tb"><span>'+img(MK.pvEnv, '')+'Preview Actions'+img(MK.pvCaret, 'xb-crm-mk-pv__caret')+'</span><i></i><span>'+img(MK.pvSample, '')+'Send Sample</span><i></i>' +
        '<span class="is-off">'+img(MK.pvRefresh, '')+'Refresh</span><i></i><span>View By:<em>Default<i class="xb-crm-mk-f__dd"></i></em></span><span class="xb-crm-mk-pv__edit is-off">'+img(MK.pvWrench, '')+'Edit Draft</span></div>' +
      '<aside class="xb-crm-mk-pv__rail">' + device('desktop', 'Desktop', MK.devDesktop) + device('phone', 'Phone', MK.devPhone) + device('text', 'Text', MK.devText) + '</aside>' +
      '<div class="xb-crm-mk-pv__mail"'+t('mk-email-preview')+'><div class="xb-crm-mk-pv__dots"><i></i><i></i><i></i></div>' +
        '<dl class="xb-crm-mk-pv__meta"><dt>From Name:</dt><dd>'+esc(from.name)+'</dd><dt>From Address:</dt><dd>'+esc(from.address)+'</dd><dt>Reply-to:</dt><dd>'+esc(from.replyTo || from.address)+'</dd><dt>Subject:</dt><dd>'+esc(o.subject || 'Crossbeam + Marketo')+'</dd></dl>' +
        '<div class="xb-crm-mk-pv__body">' + body + '</div></div>';
    return mkFrame('xb-crm-mk--preview', inner, o);
  }

  /* --- "Please Configure Overlaps" popup (step 6): the integration's configuration wizard in its own
     browser window over the Crossbeam Integrations page. 2872px capture at ratio 2.05 (1400 css px wide),
     drawn at capture size and scaled to the canvas (x 0.914286).
     o.under  HTML of the Crossbeam page underneath (default: XBApp.settings.integrationsPage() when loaded)
     o.rows   [[organization, crossbeamReport, marketoProgram]] (default: the capture's 3 rows)
     o.step   active dot 0-4 (default 2)    o.t { next, add, row: prefix } */
  var MK_CONFIG_ROWS = [['CrowdBlossom', 'Co-Sell to Win', 'Co-Selling to Win Program'], ['CrowdBlossom', 'Drive EQLs - All', 'Driving EQLs Program'], ['CrowdBlossom', 'CrowdBlossom + Yaarde Active Accounts', 'CrowdBlossom + Yaarde Program']];
  function mkConfigure(o){
    o = o || {};
    var tid = o.t || {};
    var under = o.under;
    if(under == null && A.settings && typeof A.settings.integrationsPage === 'function'){ try{ under = A.sidebar({ group: 'data', active: 'Integrations' }) + A.settings.integrationsPage(A.settings.INT_SCROLL && A.settings.INT_SCROLL.marketoInstalled ? { marketo: 'installed', scroll: A.settings.INT_SCROLL.marketoInstalled } : {}); }catch(e){ under = ''; } }
    var url = 'crossbeam.integration-configuration.com/external/solutions/crossbeam/configure/406641da-9be0-40ee-b500-5b6c63d42667?code=9154ad553b354147';
    var sel = function(v){ return '<span class="xb-crm-mkc-sel"><span>'+esc(v)+'</span><i></i></span>'; };
    var dots = ''; for(var i = 0; i < 5; i++) dots += '<i class="'+(i === (o.step == null ? 2 : o.step) ? 'is-on' : '')+'"></i>';
    var win = '<div class="xb-crm-mkc"'+t(tid.window || 'mk-config')+'>' +
      '<div class="xb-crm-mkc__title"><i class="is-r"></i><i class="is-y"></i><i class="is-g"></i><span>https://'+url+'</span></div>' +
      '<div class="xb-crm-mkc__addr"><svg viewBox="0 0 10 13" aria-hidden="true"><path d="M2 5V3.6a3 3 0 0 1 6 0V5h.6c.5 0 .9.4.9.9v5.7c0 .5-.4.9-.9.9H1.4a.9.9 0 0 1-.9-.9V5.9c0-.5.4-.9.9-.9zm1.3 0h3.4V3.6a1.7 1.7 0 0 0-3.4 0z"/></svg><span><b>crossbeam.integration-configuration.com</b>'+url.slice(url.indexOf('/'))+'</span></div>' +
      '<div class="xb-crm-mkc__body"><h1>Please Configure Overlaps</h1><h3>Configuration<em>*</em></h3>' +
        '<div class="xb-crm-mkc__cols"><b>Organization</b><b>Crossbeam Report</b><b>Marketo Program</b></div>' +
        (o.rows || MK_CONFIG_ROWS).map(function(r, k){ return '<div class="xb-crm-mkc__row"'+t((tid.row || 'mk-config-row-') + k)+'>' + sel(r[0]) + sel(r[1]) + sel(r[2]) + '</div>'; }).join('') +
        '<div class="xb-crm-mkc__add"'+t(tid.add || 'mk-config-add')+'>Add to Configuration</div></div>' +
      '<footer class="xb-crm-mkc__foot"><span class="xb-crm-mkc__dots">'+dots+'</span><span class="xb-crm-mkc__prev">Previous</span><span class="xb-crm-mkc__next"'+t(tid.next || 'mk-config-next')+'>Next</span></footer>' +
    '</div>';
    return '<div class="xb-crm xb-crm-mkc-wrap">' + (under || '') + '<div class="xb-crm-mkc-layer">' + win + '</div></div>';
  }

  /* =========================================================
     MICROSOFT SIGN-IN: permissions consent (connect-dynamics step 4, the
     "authorize in Microsoft Dynamics" page). The Navattic tour skips this page
     (no capture), so it is built from Microsoft's own converged sign-in
     stylesheet (aadcdn.msauth.net converged.v2.login.min.css: .inner 440px /
     44px padding / 0 2px 6px rgba(0,0,0,.2), .title 24px 600 #1b1b1b,
     .button.primary #0067b8, body 15px/20px). Logo: Microsoft's official
     logo file from the same CDN (assets/app/crm/ms-logo.svg).
     Font: Segoe UI is not on macOS; the stack falls back like Microsoft's own
     (-apple-system).
     o.account  signed-in email (identity banner)   o.app  app name   o.publisher  domain line
     o.scopes   permission lines   o.orgConsent  show the admin "Consent on behalf of your organization" box
     o.t  { accept, cancel } data-t ids (defaults 'ms-accept', 'ms-cancel')
     ========================================================= */
  var MS_SCOPES = ['Access Dynamics 365 as organization users', 'Maintain access to data you have given it access to', 'View your basic profile'];
  function msConsent(o){
    o = o || {};
    var tid = o.t || {};
    var chev = '<svg class="xb-crm-ms__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 2.6 11 8l-5.4 5.4-.7-.7L9.6 8 4.9 3.3z"/></svg>';
    return '<div class="xb-crm xb-crm-ms"'+t(tid.page || 'ms-consent')+'>' +
      '<div class="xb-crm-ms__box">' +
        img(R + 'assets/app/crm/ms-logo.svg', 'xb-crm-ms__logo') +
        '<div class="xb-crm-ms__id">'+esc(o.account || 'matt@crowdblossom.com')+'</div>' +
        '<h1 class="xb-crm-ms__title">Permissions requested</h1>' +
        '<div class="xb-crm-ms__app"><span class="xb-crm-ms__applogo"><img src="'+XB_MARK+'" alt=""></span><div><b>'+esc(o.app || 'Crossbeam')+'</b><span>'+esc(o.publisher || 'crossbeam.com')+'</span></div></div>' +
        '<p class="xb-crm-ms__lead">This app would like to:</p>' +
        '<ul class="xb-crm-ms__scopes">' + (o.scopes || MS_SCOPES).map(function(s){ return '<li>'+chev+'<span>'+esc(s)+'</span></li>'; }).join('') + '</ul>' +
        (o.orgConsent ? '<label class="xb-crm-ms__org"'+t('ms-org-consent')+'><i></i>Consent on behalf of your organization</label>' : '') +
        '<p class="xb-crm-ms__small">Accepting these permissions means that you allow this app to use your data as specified in their terms of service and privacy statement. You can change these permissions at https://myapps.microsoft.com. <a>Show details</a></p>' +
        '<p class="xb-crm-ms__small">Does this app look suspicious? <a>Report it here</a></p>' +
        '<div class="xb-crm-ms__btns"><span class="xb-crm-ms__btn"'+t(tid.cancel || 'ms-cancel')+'>Cancel</span><span class="xb-crm-ms__btn is-primary"'+t(tid.accept || 'ms-accept')+'>Accept</span></div>' +
      '</div>' +
      '<footer class="xb-crm-ms__foot"><a>Terms of use</a><a>Privacy &amp; cookies</a><a>...</a></footer>' +
    '</div>';
  }

  A.crm = { launcher: launcher, IMG: IMG, SLDS: SLDS };
  A.crm.mk = { top: mkTop, tree: mkTree, smartList: mkSmartList, flow: mkFlow, emailPreview: mkEmailPreview, configure: mkConfigure, PEOPLE: MK_PEOPLE, TREE: MK_TREE, CONFIG_ROWS: MK_CONFIG_ROWS, IMG: MK };
  A.crm.ms = { consent: msConsent, SCOPES: MS_SCOPES };
  A.crm.hs = { top: hsTop, reportsList: hsReportsList, createReport: hsCreateReport, dataSource: hsDataSource, builder: hsBuilder, company: hsCompany, ROWS: HS_ROWS };
  A.crm.sf = { account: sfAccount, crossbeam: sfCrossbeam, report: sfReport, REPORT_ROWS: SF_REPORT_ROWS, icon: sl, PANEL_SCALE: SF_PANEL_SCALE };
  A.crm.ps = { page: psPage, LEADS: PS_LEADS };

  /* ---------- gallery: HubSpot report builder (acquisition-fit) ---------- */
  var G = function(name, fn){ A.gallery('CRM & PartnerStack', name, fn, { w: 1280, h: 800 }); };
  var P4 = ['Name', 'Partner Name', 'Population', 'Partner Population'];
  var PN = { prop: 'Partner Name', op: 'contains exactly', value: 'Yaarde' };
  G('HubSpot: Reports list (Create report)', function(){ return hsReportsList({}); });
  G('HubSpot: Create report, templates (Single object)', function(){ return hsCreateReport({}); });
  G('HubSpot: Choose data source, nothing selected', function(){ return hsDataSource({}); });
  G('HubSpot: Choose data source, Crossbeam Overlaps selected', function(){ return hsDataSource({ selected: 'Crossbeam Overlaps' }); });
  G('HubSpot builder: Data tab, 2 properties', function(){ return hsBuilder({}); });
  G('HubSpot builder: Data tab, 4 properties', function(){ return hsBuilder({ props: P4 }); });
  G('HubSpot builder: date range menu open', function(){ return hsBuilder({ props: P4, dateMenu: true }); });
  G('HubSpot builder: All time', function(){ return hsBuilder({ props: P4, date: 'all' }); });
  G('HubSpot builder: Filters panel, no filters', function(){ return hsBuilder({ props: P4, date: 'all', filters: { empty: true } }); });
  G('HubSpot builder: Filters, Add filter (property list)', function(){ return hsBuilder({ props: P4, date: 'all', filters: { items: [], selected: 'new', side: 'add' } }); });
  G('HubSpot builder: Filters, edit Partner Name (no value)', function(){ return hsBuilder({ props: P4, date: 'all', filters: { items: [{ prop: 'Partner Name', op: 'is equal to any of' }], selected: 0, side: 'edit', edit: { prop: 'Partner Name', op: 'is equal to any of', values: [] } } }); });
  G('HubSpot builder: Filters, Partner Name = Yaarde applied', function(){ return hsBuilder({ props: P4, date: 'all', filters: { items: [PN], selected: 0, side: 'edit', edit: { prop: 'Partner Name', op: 'contains exactly', values: ['Yaarde'], applied: true } } }); });
  G('HubSpot builder: Filters, second Add filter', function(){ return hsBuilder({ props: P4, date: 'all', filters: { items: [PN], selected: 'new', side: 'add', focus: false } }); });
  G('HubSpot builder: Filters, Partner Population = Subscribers', function(){ return hsBuilder({ props: P4, date: 'all', filters: { items: [PN, { prop: 'Partner Population', op: 'contains exactly', value: 'Subscribers' }], selected: 1, side: 'edit', edit: { prop: 'Partner Population', op: 'contains exactly', values: ['Subscribers'] } } }); });
  G('HubSpot builder: filters applied', function(){ return hsBuilder({ props: P4, date: 'all', advApplied: true }); });
  G('HubSpot builder: Visualization tab, bar chart', function(){ return hsBuilder({ props: P4, tab: 'visualization' }); });
  G('HubSpot builder: Visualization, named report', function(){ return hsBuilder({ props: P4, tab: 'visualization', name: 'Yaarde Subscribers Overlaps' }); });
  G('HubSpot builder: Save report panel', function(){ return hsBuilder({ props: P4, tab: 'visualization', name: 'Yaarde Subscribers Overlaps', save: true }); });

  /* ---------- gallery: Copilot host pages, Salesforce Crossbeam tab, PartnerStack ---------- */
  G('HubSpot: company record (Brindlewood), Copilot launcher', function(){ return hsCompany({}); });
  /* the Copilot panel (copilot.js) when loaded, else a marked placeholder */
  var PANEL = function(preset, tab, scale){ return A.copilot && A.copilot.panel ? A.copilot.panel({ tab: tab, preset: preset, scale: scale || 0.888889 }) : '<div class="xb-crm-demo-slot" style="width:340px">panel slot (XBApp.copilot.panel)</div>'; };
  G('HubSpot: company record + Copilot panel in the slot (step 43)', function(){ return hsCompany({ launcher: false, panel: PANEL('hubspot', 'account') }); });
  G('Salesforce: account record (Brindlewood), Copilot launcher', function(){ return sfAccount({}); });
  G('Salesforce: account record scrolled to Address Information', function(){ return sfAccount({ scroll: 'address' }); });
  G('Salesforce: account record + Copilot panel in the slot (step 30)', function(){ return sfAccount({ launcher: false, panel: PANEL('sf', 'account', SF_PANEL_SCALE) }); });
  var EMBED = function(mod, label){ return mod && typeof mod.page === 'function' ? undefined : '<div class="xb-crm-demo-slot">embed slot ('+label+')</div>'; };
  G('Salesforce: Crossbeam tab, Deal Navigator embed', function(){ return sfCrossbeam({ view: 'dealnav', embed: EMBED(A.dealnav, 'XBApp.dealnav page') }); });
  G('Salesforce: Crossbeam tab, Performance Dashboard embed', function(){ return sfCrossbeam({ view: 'measure', embed: EMBED(A.measure, 'XBApp.measure page') }); });
  G('PartnerStack: Program home (Referrals in the menu)', function(){ return psPage({ page: 'home' }); });
  G('PartnerStack: Referrals, Leads tab', function(){ return psPage({ page: 'referrals' }); });
  /* ---------- gallery: Marketo (marketo-integration), Microsoft consent (connect-dynamics), Salesforce attribution report (attribution-hub) ---------- */
  G('Marketo: Configure Overlaps popup over Integrations (step 6)', function(){ return mkConfigure({}); });
  G('Marketo: Smart List, People matched to Overlapping Accounts (step 7)', function(){ return mkSmartList({}); });
  G('Marketo: Smart campaign Flow (step 8)', function(){ return mkFlow({}); });
  G('Marketo: Email 1 preview, Desktop (step 9)', function(){ return mkEmailPreview({}); });
  G('Microsoft: Permissions requested (consent)', function(){ return msConsent({}); });
  G('Microsoft: Permissions requested, admin org consent box', function(){ return msConsent({ orgConsent: true }); });
  G('Salesforce: Crossbeam Attribution report (attribution-hub step 10)', function(){ return sfReport({}); });
  G('Salesforce: account record, Bozer Enterprises attributions related list', function(){ return sfAccount({ account: 'Bozer Enterprises', attributions: [['a02Dn000003ioVb', 'Audiowolf', 'Sourced', '10/14/2026, 9:12 AM'], ['a02Dn000003iqjx', 'Sanguine', 'Influenced', '10/14/2026, 9:12 AM']] }); });
})();
