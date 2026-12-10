/* ============================================================
   APP AREA: DEAL NAVIGATOR (js/xb/dealnav.js)
   Deal Navigator page (/deal-navigator/close-deals): Recommended
   Opportunities toggle, Filter menu, quick-filter chips with their
   popovers (radio, checklist, amount), the opportunities grid with row
   hover / Open button, the "Recommended opportunity" hover card, and the
   account drawer (Account / Partners / Contacts tabs).
   Recreated from the live app (reference snapshots dealnav, dealnav-filter-menu,
   dealnav-filter-chip, dealnav-drawer-account2, dealnav-drawer-partners, Oct 2026);
   every value measured with tools/measure.py. The Contacts tab content, the
   checklist / amount popovers and the Apply footer do not exist in the live
   snapshots: they follow the Navattic captures (r2/shots/deal-navigator-tour
   03-07, 12) with the app's own CSS for those components.
   Styles: css/xb/dealnav.css. Pure functions: options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ICONS = window.XB_ICONS = window.XB_ICONS || {};
  /* clock-rotate-left: Font Awesome far, path copied from the app's own svg (dealnav-drawer-account2 snapshot) */
  ICONS['clock-rotate-left'] = [512, 512, 'M48 106.7L48 56c0-13.3-10.7-24-24-24S0 42.7 0 56L0 168c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-55.3 0c37-57.8 101.7-96 175.3-96c114.9 0 208 93.1 208 208s-93.1 208-208 208c-42.5 0-81.9-12.7-114.7-34.5c-11-7.3-25.9-4.3-33.3 6.7s-4.3 25.9 6.7 33.3C155.2 496.4 203.8 512 256 512c141.4 0 256-114.6 256-256S397.4 0 256 0C170.3 0 94.4 42.1 48 106.7zM256 128c-13.3 0-24 10.7-24 24l0 104c0 6.4 2.5 12.5 7 17l72 72c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-65-65 0-94.1c0-13.3-10.7-24-24-24z'];
  /* industry-windows: Font Awesome fas, path copied from the app's own svg (dealnav-drawer-account2 snapshot) */
  ICONS['industry-windows'] = [576, 512, 'M32 64c0-17.7 14.3-32 32-32l64 0c17.7 0 32 14.3 32 32l0 151.4L316.6 131c16-8.6 35.4 3 35.4 21.1l0 63.2L508.6 131c16-8.6 35.4 3 35.4 21.1L544 304l0 128c0 26.5-21.5 48-48 48L80 480c-26.5 0-48-21.5-48-48l0-80 0-48L32 64zM264 312c-8.8 0-16 7.2-16 16l0 48c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16l0-48c0-8.8-7.2-16-16-16l-48 0zM120 328l0 48c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16l0-48c0-8.8-7.2-16-16-16l-48 0c-8.8 0-16 7.2-16 16zm272-16c-8.8 0-16 7.2-16 16l0 48c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16l0-48c0-8.8-7.2-16-16-16l-48 0z'];
  /* messages: Font Awesome fas, path copied from the app's own svg (dealnav-drawer-partners snapshot) */
  ICONS['messages'] = [640, 512, 'M64 0C28.7 0 0 28.7 0 64L0 256c0 35.3 28.7 64 64 64l32 0 0 48c0 6.1 3.4 11.6 8.8 14.3s11.9 2.1 16.8-1.5L202.7 320 352 320c35.3 0 64-28.7 64-64l0-192c0-35.3-28.7-64-64-64L64 0zM352 352l-96 0 0 32c0 35.3 28.7 64 64 64l117.3 0 81.1 60.8c4.8 3.6 11.3 4.2 16.8 1.5s8.8-8.2 8.8-14.3l0-48 32 0c35.3 0 64-28.7 64-64l0-192c0-35.3-28.7-64-64-64l-128 0 0 128c0 53-43 96-96 96z'];
  /* globe: Font Awesome fad, path copied from the app's own svg (dealnav-drawer-account2 snapshot) */
  ICONS['globe-duotone'] = [512, 512, ['M0 256c0-22.1 2.8-43.5 8.1-64c41 0 82.1 0 123.1 0c-1 10.3-1.8 20.8-2.4 31.6c-.1 2.6-.2 5.3-.4 8.1c-.1 2.5-.2 5-.2 7.5l0 .6c-.1 2.6-.1 5.1-.1 7.5l0 .4c0 2.6 0 5.2-.1 7.7l0 .4c0 8.2 .2 16.4 .5 24.5c.1 2.6 .2 5.3 .3 7.9c.5 10.7 1.3 21.3 2.4 31.6L8.1 320C2.8 299.5 0 278.1 0 256zm18.6-96C48.5 86.3 111.6 29.6 189.5 8.7c-25 34.6-44.3 88-54.2 151.3c-38.9 0-77.8 0-116.6 0zm0 192l116.6 0c9.9 63.3 29.2 116.7 54.2 151.3C111.6 482.4 48.5 425.7 18.6 352zM160.5 231.4c.1-2.7 .2-5.4 .4-8.1c.6-10.7 1.4-21.1 2.5-31.4c61.8 0 123.6 0 185.3 0c2.2 20.4 3.3 41.9 3.3 64c0 22.1-1.2 43.5-3.3 64c-61.8 0-123.6 0-185.3 0c-1.1-10.2-1.9-20.7-2.5-31.4c-.3-5.4-.5-10.9-.6-16.4c-.1-2.7-.1-5.3-.2-8c0-2.6-.1-5.2-.1-7.8l0-.4c0-.1 0-.3 0-.4c0-2.8 0-5.5 .1-8.2c0-2.5 .1-5.1 .2-7.6l0-.6c.1-2.5 .2-5.1 .3-7.7zm7.2-71.4c6.1-36.7 15.5-69.2 27.1-95.5c10.5-23.8 22.2-41.2 33.6-52.1c6.8-6.5 12.8-10.2 18.1-12.2c3.2-.1 6.3-.2 9.5-.2s6.3 .1 9.5 .2c5.3 1.9 11.4 5.7 18.1 12.2c11.4 10.9 23.1 28.3 33.6 52.1c11.6 26.3 21 58.8 27.1 95.5c-58.9 0-117.8 0-176.7 0zm0 192l176.7 0c-6.1 36.7-15.5 69.2-27.1 95.5c-10.5 23.8-22.2 41.2-33.6 52.1c-6.8 6.5-12.8 10.2-18.1 12.2c-3.2 .1-6.3 .2-9.5 .2s-6.3-.1-9.5-.2c-5.3-1.9-11.4-5.7-18.1-12.2c-11.4-10.9-23.1-28.3-33.6-52.1c-11.6-26.3-21-58.8-27.1-95.5zM322.5 8.7c77.8 20.9 141 77.5 170.9 151.3c-38.9 0-77.8 0-116.6 0C366.9 96.7 347.5 43.3 322.5 8.7zm0 494.6c25-34.6 44.3-88 54.2-151.3l116.6 0c-29.8 73.7-93 130.4-170.9 151.3zM380.8 192c41 0 82.1 0 123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64c0-22-1.1-43.4-3.2-64z', 'M344.3 352c-6.1 36.7-15.5 69.2-27.1 95.5c-10.5 23.8-22.2 41.2-33.6 52.1c-6.8 6.5-12.8 10.2-18.1 12.2c19.7-.7 38.7-3.6 57-8.6c25-34.6 44.3-88 54.2-151.3l116.6 0c4.2-10.3 7.7-21 10.5-32l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64l123.1 0c-2.8-11-6.4-21.7-10.5-32l-116.6 0C366.9 96.7 347.5 43.3 322.5 8.7c-18.3-4.9-37.4-7.8-57-8.6c5.3 1.9 11.4 5.7 18.1 12.2c11.4 10.9 23.1 28.3 33.6 52.1c11.6 26.3 21 58.8 27.1 95.5l-176.7 0c6.1-36.7 15.5-69.2 27.1-95.5c10.5-23.8 22.2-41.2 33.6-52.1c6.8-6.5 12.8-10.2 18.1-12.2c-19.7 .7-38.7 3.6-57 8.6c-25 34.6-44.4 88-54.2 151.3L18.6 160c-4.2 10.3-7.7 21-10.5 32l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320c2.8 11 6.4 21.7 10.5 32l116.6 0c9.9 63.3 29.2 116.7 54.2 151.3c18.3 4.9 37.4 7.8 57 8.6c-5.3-1.9-11.4-5.7-18.1-12.2c-11.4-10.9-23.1-28.3-33.6-52.1c-11.6-26.3-21-58.8-27.1-95.5l176.7 0zm7.7-96c0 22.1-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.9-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.9 3.3 64z']];
  /* linkedin-in: Font Awesome Free 6.5.2 brands (official svg, cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/brands/linkedin-in.svg) */
  ICONS['linkedin-in'] = [448, 512, 'M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z'];

  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  function lg(f){ return ROOT + 'assets/app/logos/' + f; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var PARTNER_LOGO = { Bozala: lg('bozala.svg'), Holver: lg('holver.svg'), Surfzer: lg('surfzer.svg'), Yaarde: lg('yaarde.svg'), Northgale: lg('northgale.svg'), AcmeCo: lg('acmeco.offline.com.jpg') };
  function logoSrc(x){ return !x ? '' : (PARTNER_LOGO[x] || (/[\/:]/.test(x) ? x : lg(x))); }

  /* ---------- atoms ---------- */
  /* Bitts avatar: 24px (grid rows) reuses the Reports avatar; 32px medium (drawer) here */
  function av24(img){ return A.reports && A.reports.avatar ? A.reports.avatar(img ? logoSrc(img) : null, 'sm') : ''; }
  function av32(img){ return '<span class="xb-dn-av32">' + (img ? '<img src="' + logoSrc(img) + '" alt="">' : I('buildings')) + '</span>'; }
  function cb(on, id){ return A.reports.checkbox(!!on, id); }
  /* xs button (c-bitts-btn-xs): kind primary | neutral | outline | ghost | primary-ghost | neutral-ghost */
  function xs(label, kind, o){
    o = o || {};
    return '<button class="xb-dn-xs xb-dn-xs--' + (kind || 'outline') + (o.off ? ' is-off' : '') + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + '>' + (o.icon ? I(o.icon) : '') + (label ? '<span>' + esc(label) + '</span>' : '') + '</button>';
  }
  /* small (32px) button: outline neutral / outline primary (gradient text) */
  function sm(label, kind, o){
    o = o || {};
    return '<button class="xb-dn-sm xb-dn-sm--' + (kind || 'outline') + '"' + t(o.t) + '><span>' + esc(label) + '</span>' + (o.chevron ? I('chevron-down') : '') + '</button>';
  }
  /* Bitts small search input */
  function input(ph, id, cls){ return '<div class="xb-dn-input' + (cls ? ' ' + cls : '') + '"' + t(id) + '>' + I('search') + '<span>' + esc(ph || 'Search') + '</span></div>'; }
  /* antd popover arrow (pointing up, 14px from the popover's left edge unless o.arrow) */
  function arrow(x){ return '<i class="xb-dn-arrow"' + (x != null ? ' style="left:' + x + 'px"' : '') + '></i>'; }

  /* ---------- sample data: CrowdBlossom's open opportunities (dealnav snapshot, first 50 of 84) ---------- */
  /* [account, opportunity, logo, owner, partners (* = recommended partner), stage, amount, close date, recommended opportunity] */
  var RAW = [
    ['Brindlewood', 'Premium Tier', 'brindlewood.svg', 'Bianca Lavine', ['*Bozala', 'Holver'], 'Value Proposition', 150000, '16 Dec 2026', 1],
    ['Halvorn', 'Halvorn Lab Generators', 'halvorn.svg', 'Sawyer Porter', ['*Surfzer', '*Bozala', 'Yaarde'], 'Prospecting', 60000, '16 Dec 2026', 1],
    ['Ruscombe', 'Ruscombe Integrations', 'ruscombe.svg', 'Bianca Lavine', ['*Bozala'], 'Negotiation', 100000, '2 Dec 2026', 1],
    ['Cobaltine', 'Cobaltine Custom Project', 'cobaltine.svg', 'Bianca Lavine', ['*Surfzer', '*Yaarde', 'Bozala'], 'Value Proposition', 50000, '31 Dec 2026', 1],
    ['Marrow Hill Construction', 'Marrow Hill Construction Custom Project', null, 'Tracy Miller', ['*Surfzer', '*Bozala', '*Yaarde'], 'Value Proposition', 50000, '2 Dec 2026', 1],
    ['Ostrander', 'Ostrander Custom Project', null, 'Sara Johnson', ['*Bozala', '*Yaarde', 'AcmeCo'], 'Value Proposition', 50000, '11 Nov 2026', 1],
    ['Fennick Learning', 'Fennick Learning Custom Project', null, 'Sawyer Porter', ['*Bozala', '*Yaarde'], 'Value Proposition', 50000, '9 Dec 2026', 1],
    ['Halvorn', 'Halvorn Custom Project', 'halvorn.svg', 'Sawyer Porter', ['*Surfzer', '*Bozala', 'Yaarde'], 'Value Proposition', 50000, '21 Oct 2026', 1],
    ['Kestrel Analytics', 'Kestrel Analytics Implementation', null, 'Sawyer Porter', ['*Surfzer'], 'Value Proposition', 50000, '14 Oct 2026', 1],
    ['Cobaltine', 'Cobaltine Renewal', 'cobaltine.svg', 'Bianca Lavine', ['*Surfzer', '*Yaarde', 'Bozala'], 'Negotiation', 50000, '25 Nov 2026', 1],
    ['Bellhaven', 'Bellhaven Custom Project', null, 'Sara Johnson', ['*Yaarde', 'Bozala', 'AcmeCo'], 'Value Proposition', 50000, '31 Oct 2026', 1],
    ['Tallmere Energy', 'Tallmere Office Portable Generators', null, 'Sawyer Porter', ['AcmeCo'], 'Negotiation', 25000, '31 Oct 2026'],
    ['Quillstone Communications', 'Quillstone Emergency Generator', null, 'Bianca Lavine', ['AcmeCo'], 'Prospecting', 35000, '30 Nov 2026'],
    ['Tallmere Energy', 'Tallmere Refinery Generators', null, 'Sawyer Porter', ['AcmeCo'], 'Proposal', 27000, '11 Nov 2026'],
    ['Tallmere Energy', 'Tallmere Plant Standby Generators', null, 'Sawyer Porter', ['AcmeCo'], 'Prospecting', 36500, '15 Nov 2026'],
    ['Halvorn', 'Halvorn Services Retainer', 'halvorn.svg', 'Sawyer Porter', ['Surfzer', 'Bozala', 'Yaarde'], 'Qualification', 50000, '31 Oct 2026'],
    ['Marrow Hill Construction', 'Marrow Hill Construction Implementation', null, 'Tracy Miller', ['Surfzer', 'Bozala', 'Yaarde'], 'Proposal', 25000, '15 Nov 2026'],
    ['Mossgrove', 'Mossgrove Services Retainer', null, 'Sawyer Porter', ['AcmeCo'], 'Qualification', 30000, '16 Sept 2026'],
    ['Ambergate Network', 'Ambergate Network Implementation', null, 'Bianca Lavine', ['Yaarde'], 'Proposal', 50000, '18 Nov 2026'],
    ['Pennwick CRM', 'Pennwick CRM Implementation', null, 'Tracy Miller', ['Yaarde'], 'Prospecting', 25000, '15 Nov 2026'],
    ['Corvane', 'Corvane Renewal', null, 'Bianca Lavine', ['Holver'], 'Qualification', 50000, '25 Nov 2026'],
    ['Aldergate Productions', 'Aldergate Productions Custom Project', null, 'Sara Johnson', ['AcmeCo'], 'Proposal', 25000, '15 Nov 2026'],
    ['Brackenridge', 'Brackenridge Renewal', null, 'Tracy Miller', ['AcmeCo'], 'Qualification', 100000, '30 Nov 2026'],
    ['Tidemoor XP', 'Tidemoor XP Services Retainer', null, 'Tracy Miller', ['AcmeCo'], 'Qualification', 50000, '16 Sept 2026'],
    ['Halcyon Grove Media', 'Halcyon Grove Media Implementation', null, 'Tracy Miller', ['AcmeCo'], 'Qualification', 25000, '16 Dec 2026'],
    ['Thistlebyte', 'Thistlebyte Implementation', null, 'Sara Johnson', ['Yaarde'], 'Prospecting', 25000, '6 Oct 2026'],
    ['Kindleaf', 'Kindleaf Integrations', null, 'Sara Johnson', ['Holver'], 'Proposal', 25000, '18 Nov 2026'],
    ['Glimmerline', 'Glimmerline Integrations', null, 'Sara Johnson', ['Holver'], 'Value Proposition', 100000, '30 Nov 2026'],
    ['Quintel Chat', 'Quintel Chat Implementation', null, 'Tracy Miller', ['Surfzer', 'Holver'], 'Proposal', 25000, '15 Dec 2026'],
    ['Foliant', 'Foliant Implementation', null, 'Bianca Lavine', ['Holver'], 'Prospecting', 50000, '4 Nov 2026'],
    ['Velloro', 'Velloro Services Retainer', null, 'Bianca Lavine', ['Holver'], 'Proposal', 50000, '15 Dec 2026'],
    ['Ironmere Strategic Solutions', 'Ironmere Strategic Solutions Renewal', null, 'Tracy Miller', ['Holver'], 'Prospecting', 28500, '15 Sept 2026'],
    ['Wrenfield Digital', 'Wrenfield Digital Integrations', null, 'Bianca Lavine', ['Bozala'], 'Qualification', 25000, '15 Dec 2026'],
    ['Saltmarsh', 'Saltmarsh Implementation', null, 'Tracy Miller', ['Bozala'], 'Value Proposition', 50000, '6 Oct 2026'],
    ['Copperleaf', 'Copperleaf Renewal', null, 'Sawyer Porter', ['Bozala'], 'Value Proposition', 100000, '28 Oct 2026'],
    ['Bramblefield Digital', 'Bramblefield Digital Custom Project', null, 'Sara Johnson', ['Bozala'], 'Value Proposition', 25000, '15 Dec 2026'],
    ['Hollowmere', 'Hollowmere Implementation', null, 'Sawyer Porter', ['Bozala'], 'Value Proposition', 50000, '6 Oct 2026'],
    ['Tarnwick Talent', 'Tarnwick Talent Implementation', null, 'Sawyer Porter', ['Surfzer'], 'Prospecting', 50000, '21 Oct 2026'],
    ['Fernhollow', 'Fernhollow Implementation', null, 'Sawyer Porter', ['Bozala'], 'Prospecting', 50000, '2 Dec 2026'],
    ['Graymoor Technologies', 'Graymoor Technologies Integrations', null, 'Sara Johnson', ['Surfzer'], 'Qualification', 100000, '30 Nov 2026'],
    ['Vantreuil', 'Vantreuil Custom Project', null, 'Sara Johnson', ['Bozala'], 'Qualification', 25000, '15 Sept 2026'],
    ['Pellwick', 'Pellwick Implementation', null, 'Bianca Lavine', ['Surfzer'], 'Value Proposition', 25000, '22 Sept 2026'],
    ['Orrin Data', 'Orrin Data Renewal', null, 'Sawyer Porter', ['Surfzer'], 'Proposal', 35000, '4 Nov 2026'],
    ['Lumenvale', 'Lumenvale Implementation', null, 'Sawyer Porter', ['Holver', 'Bozala'], 'Proposal', 50000, '4 Nov 2026'],
    ['Quarrington', 'Quarrington Integrations', null, 'Sawyer Porter', ['Surfzer'], 'Negotiation', 25000, '15 Sept 2026'],
    ['Haverleigh', 'Haverleigh Implementation', null, 'Tracy Miller', ['Surfzer'], 'Value Proposition', 25000, '15 Sept 2026'],
    ['Merriton Events', 'Merriton Events Integrations', null, 'Sara Johnson', ['Yaarde'], 'Value Proposition', 25000, '30 Nov 2026'],
    ['Dunmore', 'Dunmore Implementation', null, 'Tracy Miller', ['Bozala'], 'Prospecting', 25000, '22 Sept 2026'],
    ['Kessock Marketing', 'Kessock Marketing Implementation', null, 'Tracy Miller', ['Yaarde'], 'Proposal', 50000, '6 Oct 2026'],
    ['Stonegrid', 'Stonegrid Renewal', null, 'Sawyer Porter', ['Bozala'], 'Qualification', 10000, '14 Oct 2026']
  ];
  function money(n){ return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  var used = {};
  var ROWS = RAW.map(function(r){
    var base = slug(r[0]), id = base, n = 2;
    while(used[id]) id = base + '-' + (n++);
    used[id] = 1;
    return {
      id: id, name: r[0], sub: r[1], logo: r[2], owner: r[3], stage: r[5], amount: r[6], close: r[7], rec: !!r[8],
      partners: r[4].map(function(p){ return { name: p.replace('*', ''), rec: p.charAt(0) === '*' }; }),
      /* the list action is disabled when the only partner is the offline partner (AcmeCo) */
      listOff: r[4].length === 1 && r[4][0] === 'AcmeCo'
    };
  });
  /* order with Recommended Opportunities off: by amount, high to low (Navattic capture deal-navigator-tour/09) */
  var ROWS_BY_AMOUNT = ROWS.slice().sort(function(a, b){ return b.amount - a.amount; });

  var STAGES = ['Closed Lost', 'Closed Won', 'Id. Decision Makers', 'Needs Analysis', 'Negotiation', 'Negotiation/Review', 'Proposal', 'Prospecting', 'Qualification', 'Value Proposition'];
  /* Opportunity owners (CRM users). Sample reps plus Salesforce's system users; never real people. */
  var OWNERS = ['Automated Process', 'Bianca Lavine', 'Chatter Expert', 'Crossbeam Integration User', 'Data.com Clean', 'Integration User', 'Matt Brewer', 'Platform Integration User', 'Sales Demo', 'Sara Johnson', 'Sawyer Porter', 'Security User', 'Tracy Miller'];
  /* Filter menu options and their icons (dealnav-filter-menu) */
  var FILTERS = [['Amount', 'usd'], ['Close Date', 'calendar'], ['Opportunity Owner', 'person'], ['Opportunity Type', 'opportunity'], ['Partner Tags', 'tag'], ['Partners', 'partner'], ['Product', 'product-type'], ['Stage', 'status']];
  function filterIcon(label){ for(var i = 0; i < FILTERS.length; i++){ if(FILTERS[i][0] === label) return FILTERS[i][1]; } return 'filter'; }

  /* filter the sample rows. o.owners [names] o.stages [names] o.min / o.max amount */
  function filterRows(o){
    o = o || {};
    return (o.rows || ROWS).filter(function(r){
      return (!o.owners || !o.owners.length || o.owners.indexOf(r.owner) > -1) &&
        (!o.stages || !o.stages.length || o.stages.indexOf(r.stage) > -1) &&
        (o.min == null || r.amount >= o.min) && (o.max == null || r.amount <= o.max);
    });
  }

  /* ---------- grid ---------- */
  var COLS = [
    { key: 'owner', label: 'Opportunity Owner', w: 175 },
    { key: 'partners', label: 'Is a Customer of', w: 412 },
    { key: 'stage', label: 'Opportunity Stage', w: 175 },
    { key: 'amount', label: 'Amount', w: 175, sort: true },
    { key: 'close', label: 'Close Date', w: 175, sort: true }
  ];
  function th(label, w, sort, id){
    return '<div class="xb-dn-th" style="width:' + w + 'px"' + t(id) + '><span>' + esc(label) + '</span>' + (sort ? I('arrow-up') : '') + '</div>';
  }
  function partnerTag(p, rowId){
    return '<span class="xb-dn-ptag' + (p.rec ? ' is-rec' : '') + '"' + t('dn-' + rowId + '-partner-' + slug(p.name)) + '>' + (p.rec ? I('trophy') : '') + '<span>' + esc(p.name) + '</span></span>';
  }
  function oppCell(r, i, o){
    return '<div class="xb-dn-td xb-dn-td--opp" style="width:300px"' + t('dn-opp-' + r.id) + '>' +
      (r.rec ? '<span class="xb-dn-recicon"' + t('dn-rec-' + r.id) + '>' + I('recommended') + '</span>' : '<span class="xb-dn-recgap"></span>') + av24(r.logo) +
      '<span class="xb-dn-opp"><b>' + esc(r.name) + '</b><span>' + esc(r.sub) + '</span>' +
        (o.hover === i ? '<button class="xb-dn-open"' + t('dn-open-' + r.id) + '>' + I('sidebar-right') + '<span>Open</span></button>' : '') +
      '</span></div>';
  }
  function actionsCell(r){
    return '<div class="xb-dn-td xb-dn-td--act" style="width:100px">' +
      '<span class="xb-dn-ib"' + t('dn-' + r.id + '-contacts') + '>' + I('team') + '</span>' +
      '<span class="xb-dn-ib"' + t('dn-' + r.id + '-message') + '>' + I('collaborate') + '</span>' +
      '<span class="xb-dn-ib' + (r.listOff ? ' is-off' : '') + '"' + t('dn-' + r.id + '-list') + '>' + I('list') + '</span></div>';
  }
  function cell(c, r){
    var w = ' style="width:' + c.w + 'px"';
    if(c.key === 'owner') return '<div class="xb-dn-td xb-dn-td--owner"' + w + '>' + I('person') + '<span>' + esc(r.owner) + '</span></div>';
    if(c.key === 'partners') return '<div class="xb-dn-td xb-dn-td--pc"' + w + '>' + r.partners.map(function(p){ return partnerTag(p, r.id); }).join('') + '</div>';
    if(c.key === 'amount') return '<div class="xb-dn-td"' + w + '>' + money(r.amount) + '</div>';
    return '<div class="xb-dn-td"' + w + '><span class="xb-dn-td__t">' + esc(r[c.key]) + '</span></div>';
  }
  /* o.rows, o.hover (row index, Open button), o.selected (row index, drawer open), o.scrollX, o.total/page/pages */
  function grid(o){
    var rows = o.rows, tt = o.t;
    var sx = o.scrollX ? ' style="transform:translateX(-' + o.scrollX + 'px)"' : '';
    var head = '<div class="xb-dn-thead"><div class="xb-dn-pin">' + th('Opportunity', 300, false, 'dn-col-opportunity') + th('Actions', 100, false, 'dn-col-actions') + '</div>' +
      '<div class="xb-dn-ctr"' + sx + '>' + COLS.map(function(c){ return th(c.label, c.w, c.sort, 'dn-col-' + slug(c.label)); }).join('') + '</div></div>';
    var body = rows.map(function(r, i){
      return '<div class="xb-dn-tr' + (o.hover === i ? ' is-hover' : '') + (o.selected === i ? ' is-sel' : '') + '"' + t(r.t || ('dn-row-' + r.id)) + '>' +
        '<div class="xb-dn-pin">' + oppCell(r, i, o) + actionsCell(r) + '</div>' +
        '<div class="xb-dn-ctr"' + sx + '>' + COLS.map(function(c){ return cell(c, r); }).join('') + '</div></div>';
    }).join('');
    var total = o.total != null ? o.total : rows.length, page = o.page || 1;
    var pages = o.pages || Math.max(1, Math.ceil(total / 50));
    var from = total ? (page - 1) * 50 + 1 : 0, to = Math.min(total, page * 50);
    var pager = '<div class="xb-dn-pager"' + t(tt.pager || 'dn-pager') + '><span class="xb-dn-pager__sum"' + t(tt.resultCount || 'dn-result-count') + '>' + from + ' to ' + to + ' of ' + total + '</span>' +
      '<span class="xb-dn-pager__nav"><i>&#xf116;</i><i>&#xf126;</i><em><span>Page</span><span>' + page + '</span><span>of</span><span>' + pages + '</span></em><i>&#xf120;</i><i>&#xf119;</i></span></div>';
    return '<div class="xb-dn-grid"' + t(tt.grid || 'dn-grid') + '>' + head + '<div class="xb-dn-body">' + body + '</div>' + pager + '</div>';
  }

  /* ---------- toolbar, chips ---------- */
  /* quick-filter chip (c-bitts-filter-button quick small).
     c = { label, icon (default from the Filter menu), value ('is any of 2 selected'; shows the applied style and the clear x),
           open (outlined, popover below), popover (html from radioPopover / checklistPopover / amountPopover), t } */
  function chip(c){
    var id = c.t || ('dn-chip-' + slug(c.label));
    return '<span class="xb-dn-chipw"><span class="xb-dn-chip' + (c.value ? ' is-active' : '') + (c.open ? ' is-open' : '') + '"' + t(id) + '>' + I(c.icon || filterIcon(c.label)) +
      '<span class="xb-dn-chip__l"><b>' + esc(c.label) + '</b>' + (c.value ? '<em>' + esc(c.value) + '</em>' : '') + '</span>' +
      (c.value ? '<span class="xb-dn-chip__x"' + t(id + '-clear') + '>' + I('xmark') + '</span>' : I(c.open ? 'chevron-up' : 'chevron-down')) + '</span>' + (c.popover || '') + '</span>';
  }
  function fbtn(label, icon, o){
    return '<button class="xb-dn-fbtn' + (o.rec ? ' is-rec' : '') + (o.open ? ' is-open' : '') + '"' + t(o.t) + '>' + I(icon) + '<span>' + esc(label) + '</span></button>';
  }

  /* Deal Navigator page: the main area to the right of A.sidebar({ active: 'Deal Navigator' }).
     o.recommended   Recommended Opportunities toggle on (default true); off lists rows by amount
     o.rows          row objects (default A.dealnav.ROWS, or ROWS_BY_AMOUNT when recommended is false); use filterRows()
     o.total         total in the pager (default 84 unfiltered, rows.length when rows are passed)
     o.page / o.pages pager
     o.filterOpen    Filter button outlined (the Filter menu is open; pass the menu as o.popover)
     o.chips         quick-filter chips [{ label, value, open, popover, t }] (row under the toolbar, with Remove all)
     o.hover         row index with hover state and Open button     o.selected  row index highlighted (drawer open)
     o.recCard       row index whose recommended icon shows the "Recommended opportunity" hover card
     o.popover       html placed over the page (e.g. A.dealnav.filterMenu())
     o.drawer        html of the account drawer (A.dealnav.drawer(...)), over the page's right side
     o.scrollX       px the unpinned columns are scrolled sideways
     o.t             data-t overrides: recommended, filter, search, actions, removeAll, grid, pager, resultCount */
  function page(o){
    o = o || {};
    var tt = o.t = o.t || {};
    var rec = o.recommended !== false;
    var rows = o.rows || (rec ? ROWS : ROWS_BY_AMOUNT);
    var total = o.total != null ? o.total : (o.rows ? rows.length : 84);
    var chips = o.chips || [];
    var gridTop = 24 + 56 + 24 + (chips.length ? 68 : 44) + 8; /* page padding + title + mb + toolbar + gap */
    var card = o.recCard != null ? recommendedCard({ top: gridTop + 33 + o.recCard * 40 + 42, left: 12 }) : '';
    return '<main class="xb-dn' + (o.drawer ? ' has-drawer' : '') + '">' +
      '<div class="xb-dn-title"><h1>Deal Navigator</h1><h2>Work on your open opportunities and close deals using ecosystem intelligence</h2></div>' +
      '<div class="xb-dn-tools' + (chips.length ? ' has-chips' : '') + '">' +
        '<div class="xb-dn-bar">' +
          fbtn('Recommended Opportunities', 'sort-switch', { rec: rec, t: tt.recommended || 'dn-recommended' }) +
          fbtn('Filter', 'filter', { open: o.filterOpen, t: tt.filter || 'dn-filter' }) +
          '<span class="xb-dn-bar__r"><span class="xb-dn-search"' + t(tt.search || 'dn-search') + '>' + I('search') + '</span>' +
            sm('Actions', 'outline', { chevron: true, t: tt.actions || 'dn-actions' }) + '</span>' +
        '</div>' +
        (chips.length ? '<div class="xb-dn-chips">' + chips.map(chip).join('') + xs('Remove all', 'primary-ghost', { t: tt.removeAll || 'dn-remove-all' }) + '</div>' : '') +
      '</div>' +
      grid({ rows: rows, hover: o.hover, selected: o.selected, scrollX: o.scrollX, total: total, page: o.page, pages: o.pages, t: tt }) +
      card + (o.popover || '') + (o.drawer || '') +
    '</main>';
  }

  /* ---------- popovers ---------- */
  /* Filter menu (BittsDropdownMenu + option list) under the Filter button. o.hover label ; o.items [[label, icon]] */
  function filterMenu(o){
    o = o || {};
    return '<div class="xb-dn-pop xb-dn-menu xb-anim-fade"' + t(o.t || 'dn-filter-menu') + ' style="left:230px;top:' + (o.top || 152) + 'px">' + arrow() +
      '<div class="xb-dn-menu__search">' + input('Search', 'dn-filter-search') + '</div>' +
      '<ul class="xb-dn-opts">' + (o.items || FILTERS).map(function(f){
        return '<li class="xb-dn-opt' + (o.hover === f[0] ? ' is-hover' : '') + '"' + t('dn-filter-' + slug(f[0])) + '>' + I(f[1]) + '<span>' + esc(f[0]) + '</span></li>';
      }).join('') + '</ul></div>';
  }
  /* quick-filter popover frame (BittsQuickFilter): header (title + Clear [+ search]), content, optional footer */
  function qpop(o, content, footer){
    return '<div class="xb-dn-pop xb-dn-qf xb-anim-fade' + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + ' style="left:' + (o.left || 0) + 'px;top:' + (o.top || 40) + 'px">' + arrow() +
      '<div class="xb-dn-qf__head"><div class="xb-dn-qf__top"><span>' + esc(o.title) + '</span>' + xs('Clear', 'neutral-ghost', { t: (o.t || 'dn-pop') + '-clear' }) + '</div>' +
        (o.search ? input(o.search, (o.t || 'dn-pop') + '-search') : '') + '</div>' +
      '<div class="xb-dn-qf__body">' + content + '</div>' +
      (footer ? '<div class="xb-dn-qf__foot">' + footer + '</div>' : '') +
    '</div>';
  }
  /* radio popover (BittsSimpleRadioFilter), as Opportunity Type. o.options [labels] o.value selected label */
  function radioPopover(o){
    o = o || {};
    var opts = o.options || ['All', 'New business', 'Existing business'], val = o.value || opts[0];
    return qpop({ title: o.title || 'Opportunity Type', t: o.t || 'dn-pop-opportunity-type', left: o.left, top: o.top },
      '<div class="xb-dn-radios">' + opts.map(function(x){
        return '<label class="xb-dn-radio' + (x === val ? ' is-on' : '') + '"' + t('dn-opt-' + slug(x)) + '><i></i><span>' + esc(x) + '</span></label>';
      }).join('') + '</div>');
  }
  /* checklist popover (Stage, Opportunity Owner). o.title, o.options [labels], o.checked [labels], o.hover label,
     o.search placeholder (default 'Search'), o.max visible rows (default 10), o.apply (Apply button, default true) */
  function checklistPopover(o){
    o = o || {};
    var opts = o.options || STAGES, checked = o.checked || [], max = o.max || 10;
    var id = o.t || ('dn-pop-' + slug(o.title || 'Stage'));
    var list = opts.slice(0, max).map(function(x){
      return '<div class="xb-dn-copt' + (o.hover === x ? ' is-hover' : '') + '"' + t('dn-opt-' + slug(x)) + '>' + cb(checked.indexOf(x) > -1) + '<span>' + esc(x) + '</span></div>';
    }).join('');
    return qpop({ title: o.title || 'Stage', t: id, left: o.left, top: o.top, search: o.search || 'Search' },
      '<div class="xb-dn-clist' + (opts.length > max ? ' is-more' : '') + '">' + list + '</div>',
      o.apply === false ? '' : '<button class="xb-dn-apply' + (checked.length ? '' : ' is-off') + '"' + t(id + '-apply') + '>Apply</button>');
  }
  /* amount popover (BittsSimpleNumberFilter). o.min / o.max (number) o.limit (slider end, default 1,000,000) */
  function amountPopover(o){
    o = o || {};
    var lim = o.limit || 1000000, lo = o.min || 0, hi = o.max == null ? lim : o.max;
    var a = Math.round(lo / lim * 1000) / 10, b = Math.round(hi / lim * 1000) / 10;
    return qpop({ title: o.title || 'Amount', t: o.t || 'dn-pop-amount', left: o.left, top: o.top, cls: 'xb-dn-qf--num' },
      '<div class="xb-dn-num">' +
        '<div class="xb-dn-num__ends"><span>' + money(0) + '</span><span>' + money(lim) + '+</span></div>' +
        '<div class="xb-dn-slider"' + t('dn-amount-slider') + '><i class="xb-dn-slider__rail"></i><i class="xb-dn-slider__track" style="left:' + a + '%;width:' + (b - a) + '%"></i>' +
          '<i class="xb-dn-slider__h" style="left:' + a + '%"' + t('dn-amount-min-handle') + '></i><i class="xb-dn-slider__h" style="left:' + b + '%"' + t('dn-amount-max-handle') + '></i></div>' +
        '<div class="xb-dn-num__amts"><span class="xb-dn-numin"' + t('dn-amount-min') + '>' + money(lo) + '</span><span>to</span><span class="xb-dn-numin"' + t('dn-amount-max') + '>' + money(hi) + '</span></div>' +
      '</div>',
      '<button class="xb-dn-apply"' + t((o.t || 'dn-pop-amount') + '-apply') + '>Apply</button>');
  }
  /* "Recommended opportunity" hover card (impact popover) for a row's recommended icon. o.top / o.left (px in the main area) */
  function recommendedCard(o){
    o = o || {};
    var items = o.items || ['Multiple recommended partners', 'A partner recently closed this account', "It's recently opened or considered high-value", "It's expected to close within 90 days"];
    return '<div class="xb-dn-pop xb-dn-impact xb-anim-fade"' + t(o.t || 'dn-recommended-card') + ' style="left:' + (o.left || 12) + 'px;top:' + (o.top || 0) + 'px">' + arrow() +
      '<h4>' + I('recommended') + ' Recommended opportunity</h4>' +
      '<div class="xb-dn-impact__row"><i></i><div><p>This opportunity is recommended based on one or more of the following criteria:</p>' +
        items.map(function(x){ return '<p>&bull; ' + esc(x) + '</p>'; }).join('') + '</div></div></div>';
  }

  /* ---------- account drawer ---------- */
  /* Brindlewood: Bianca Lavine's opportunity (dealnav-drawer-account2 snapshot; activity / contacts people are sample people) */
  var OPP = {
    name: 'Brindlewood', domain: 'brindlewood.com', logo: 'brindlewood.svg', title: 'Premium Tier',
    stage: 'Value Proposition', close: 'Dec 16, 2026', amount: '$150,000', owner: 'Bianca Lavine',
    best: 'Holver', customerOf: ['Northgale', 'Holver', 'Bozala'], openFor: ['Holver', 'AcmeCo'],
    wonNetwork: '3-5', wonCrossbeam: '10-19',
    activity: { who: 'Sawyer Porter', verb: 'received', what: 'message', about: 'Brindlewood' },
    company: [['information-circle', 'Description', 'Brindlewood Feedback Automation Software helps companies track how they are doing with customers on a day-to-day-basis.'],
      ['globe', 'Country', 'Finland'], ['industry-windows', 'Industry', 'Technology'], ['team', 'Employees', '500'],
      ['tag', 'Specialties', 'CSAT & Customer Feedback'], ['calendar', 'Founded', '-']],
    partners: [
      { name: 'Bozala', score: 'High', tags: ['PAM: Matt Brewer'], more: 4, pops: ['Customers'], popsMore: 2, contacts: ['B', 'M', 'H'],
        convo: { who: 'Sawyer Porter', date: '08/31/2026', slack: '#cosell-bozala' } },
      { name: 'Holver', score: 'High', tags: ['Tier 1'], more: 5, pops: ['Customers'], popsMore: 2, contacts: ['M', 'P'],
        convo: { who: 'Tracy Miller', date: '10/07/2026', text: "Hey Holver team \ud83d\udc4b! Here is some context about my account:" } },
      { name: 'Northgale', score: 'None', pops: ['Customers'], faded: true },
      { name: 'AcmeCo', score: 'None', pops: ['Open Opportunities'], popColor: 'opps', faded: true }
    ],
    contactsBest: { name: 'Brayden Russo', title: 'Director of Operations' },
    contacts: [
      { name: 'Brayden Russo', title: 'Director of Operations', tags: ['Economic Buyer', 'Key Contact'], best: true, added: true, linkedin: true, mail: true },
      { name: 'Maren Lin', title: 'CRO', tags: ['Economic Decision Maker'], added: true, linkedin: true, mail: true, phone: true },
      { name: 'Jonah Patel', title: 'VP of Customer Success', tags: ['Champion'], linkedin: true, mail: true },
      { name: 'Elise Moreno', title: 'Head of Customer Experience', tags: [], linkedin: true }
    ]
  };

  function hl(icon, title, lines){
    return '<div class="xb-dn-hl">' + I(icon) + '<div><h3>' + title + '</h3>' + lines.map(function(l){ return '<p>' + l + '</p>'; }).join('') + '</div></div>';
  }
  function bold(s){ return '<b>' + esc(s) + '</b>'; }
  function list(names){
    /* "Microsoft, Holver and Bozala" with the app's spacing (each bold name its own inline block) */
    if(names.length === 1) return bold(names[0]);
    return names.slice(0, -1).map(function(n, i){ return bold(n + (i < names.length - 2 ? ',' : '')); }).join(' ') + ' and ' + bold(names[names.length - 1]);
  }
  function accountTab(d, o){
    var a = d.activity;
    return '<div class="xb-dn-tabp xb-dn-acct">' +
      '<div class="xb-dn-hls"' + t('dn-account-highlights') + '><h2>Account Highlights</h2><div class="xb-dn-hlbox">' +
        hl('partner', 'Best partner to work with', [bold(d.best) + ' can help you pitch the stack']) +
        hl('population', 'Key overlaps with your partners', ['Customer of ' + list(d.customerOf), 'Open opportunity for ' + list(d.openFor)]) +
        '<div' + t('dn-highlight-deals-won') + '>' + hl('globe-duotone', 'Deals won with this account the past 3 months', [bold(d.wonNetwork) + ' companies in your network', bold(d.wonCrossbeam) + ' companies in the Crossbeam network']) + '</div>' +
        hl('clock-rotate-left', 'Last notable activity', ['<strong>' + esc(a.who) + '</strong> <span>' + esc(a.verb) + ' a</span> <a>' + esc(a.what) + '</a> <span>about ' + esc(a.about) + '</span>']) +
      '</div></div>' +
      '<div class="xb-dn-ci"><h2>Company Info</h2>' + d.company.map(function(c){
        return '<div class="xb-dn-ci__row">' + I(c[0]) + '<div><span>' + esc(c[1]) + '</span><p>' + esc(c[2]) + '</p></div></div>';
      }).join('') + '</div>' +
    '</div>';
  }
  function scoreTag(s){
    return s === 'High' ? '<span class="xb-dn-score">' + I('partner-score') + '<b>High</b></span>' : '<span class="xb-dn-score is-none"><b>' + esc(s) + '</b></span>';
  }
  function partnerCard(p, o){
    var id = 'dn-partner-' + slug(p.name);
    var pops = '<div class="xb-dn-pops">' + (p.pops || []).map(function(x){ return '<span class="xb-dn-pop1"><i' + (p.popColor ? ' class="is-' + p.popColor + '"' : '') + '></i><b>' + esc(x) + '</b></span>'; }).join('') +
      (p.popsMore ? '<span class="xb-dn-pop1"><b>+' + p.popsMore + '</b></span>' : '') + '</div>';
    var convo = '';
    if(p.convo){
      convo = '<div class="xb-dn-convo"><div><p>' + esc(p.convo.who) + ' on ' + esc(p.convo.date) + '</p>' +
        (p.convo.slack ? '<span class="xb-dn-convo__l">View conversation in Slack <span class="xb-dn-slack"><img src="' + ROOT + 'assets/app/slack/slack-icon.svg" alt="">' + esc(p.convo.slack) + '</span></span>'
          : '<span class="xb-dn-convo__l xb-dn-convo__t">' + esc(p.convo.text) + '</span>') + '</div>' +
        (p.convo.slack ? '' : '<span class="xb-dn-ib xb-dn-ib--msg">' + I('messages') + '</span>') + '</div>';
    }
    return '<div class="xb-dn-pcard' + (o.focus === p.name ? ' is-focus' : '') + '"' + t(id) + '>' +
      '<div class="xb-dn-pcard__top">' + av32(p.name) + '<div class="xb-dn-pcard__id">' +
        '<div class="xb-dn-pcard__r1"><p>' + esc(p.name) + '</p>' + scoreTag(p.score) + '<span class="xb-dn-pcard__btns">' +
          (p.score !== 'None' ? xs('Message', 'primary', { t: id + '-message' }) : '') + xs('Details', 'neutral', { t: id + '-details' }) + '</span></div>' +
        (p.tags ? '<div class="xb-dn-pcard__tags">' + p.tags.map(function(x){ return '<span class="xb-dn-btag">' + esc(x) + '</span>'; }).join('') + (p.more ? '<span class="xb-dn-btag">+' + p.more + '</span>' : '') + '</div>' : '') +
      '</div></div>' +
      '<div class="xb-dn-pcard__info"><p class="xb-dn-cap">Account</p><div class="xb-dn-pcard__acct' + (p.faded ? ' is-faded' : '') + '"><span>' + esc(o.account) + '</span>' + pops + '</div>' +
        (p.contacts ? '<div class="xb-dn-pcard__ct"><p class="xb-dn-cap">Contacts</p><span class="xb-dn-stack">' + p.contacts.map(function(c){ return '<i>' + esc(c) + '</i>'; }).join('') + '</span></div>' : '') +
        convo + '</div>' +
    '</div>';
  }
  function selectBox(label, id, cls){ return '<div class="xb-dn-sel' + (cls ? ' ' + cls : '') + '"' + t(id) + '><span>' + esc(label) + '</span>' + I('chevron-down') + '</div>'; }
  function partnersTab(d, o){
    var ps = o.partners || d.partners;
    return '<div class="xb-dn-tabp xb-dn-ptab">' +
      '<div class="xb-dn-ptab__f">' + input('Partner name or populations', 'dn-partners-search') +
        '<div class="xb-dn-ptab__sels">' + selectBox('View: All', 'dn-partners-view') + selectBox('Sort by: Default', 'dn-partners-sort') + '</div></div>' +
      '<div><p class="xb-dn-count">' + ps.length + ' Partners</p><div class="xb-dn-pcards">' + ps.map(function(p){ return partnerCard(p, { account: d.name, focus: o.focus }); }).join('') + '</div></div>' +
    '</div>';
  }
  function contactCard(c){
    var id = 'dn-contact-' + slug(c.name);
    return '<div class="xb-dn-ccard' + (c.best ? ' is-best' : '') + '"' + t(id) + '>' +
      '<div class="xb-dn-ccard__r1"><b>' + esc(c.name) + '</b><span class="xb-dn-ccard__btns">' +
        (c.added ? xs('Added', 'outline', { icon: 'check', off: true, t: id + '-added' }) : xs('Add to CRM', 'outline', { t: id + '-add' })) + xs('Profile', 'outline', { t: id + '-profile' }) + '</span></div>' +
      '<div class="xb-dn-ccard__r2"><span>' + esc(c.title) + '</span><span class="xb-dn-dot">&bull;</span>' +
        (c.linkedin ? '<span class="xb-dn-li">' + I('linkedin-in') + '</span>' : '') + (c.mail ? I('mail', 'xb-dn-ci-i') : '') + (c.phone ? I('phone', 'xb-dn-ci-i') : '') + '</div>' +
      (c.tags && c.tags.length ? '<div class="xb-dn-ccard__tags">' + c.tags.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
    '</div>';
  }
  function contactsTab(d, o){
    var cs = o.contacts || d.contacts, b = d.contactsBest;
    return '<div class="xb-dn-tabp xb-dn-ctab">' +
      '<section><h2>Contact Highlights</h2><div class="xb-dn-chl"' + t('dn-contact-highlights') + '>' + I('contacts') +
        '<div><h3>Best contact to work with in your network</h3><p><b>' + esc(b.name) + '</b> &bull; ' + esc(b.title) + '</p></div></div>' +
        input('Search contact name, email or phone', 'dn-contacts-search') + selectBox('Recommended', 'dn-contacts-sort', 'xb-dn-sel--md') + '</section>' +
      '<section><h2>' + cs.length + ' Contacts</h2><div class="xb-dn-cqf">' +
        '<span class="xb-dn-cqf__tag"' + t('dn-contacts-economic-buyer') + '>' + I('artificial-intelligence') + 'Economic Buyer</span>' +
        '<span class="xb-dn-cqf__tag"' + t('dn-contacts-economic-decision-maker') + '>' + I('artificial-intelligence') + 'Economic Decision Maker</span>' +
        xs('Filter', 'outline', { icon: 'filter', t: 'dn-contacts-filter' }) + '</div>' +
        '<div class="xb-dn-ccards">' + cs.map(contactCard).join('') + '</div></section>' +
    '</div>';
  }
  /* Account drawer (600px, right side).
     o.tab      'account' | 'partners' | 'contacts' | 'activity' (tab underline; activity has no content)
     o.data     opportunity data (default A.dealnav.OPP: Brindlewood)
     o.focus    partner name whose card is outlined (Partners tab)
     o.partners / o.contacts  override the lists
     o.anim     slide in (first render) */
  function drawer(o){
    o = o || {};
    var d = o.data || OPP, tab = o.tab || 'account';
    var tabs = [['account', 'Account', 'company'], ['partners', 'Partners', 'partner'], ['contacts', 'Contacts', 'person'], ['activity', 'Activity', 'time']];
    var body = tab === 'partners' ? partnersTab(d, o) : tab === 'contacts' ? contactsTab(d, o) : tab === 'account' ? accountTab(d, o) : '';
    return '<aside class="xb-dn-drawer' + (o.anim ? ' xb-dn-anim' : '') + '"' + t(o.t || 'dn-drawer') + '>' +
      '<div class="xb-dn-dh"><span class="xb-dn-gib"' + t('dn-drawer-close') + '>' + I('x') + '</span><span class="xb-dn-gib is-off">' + I('chevron-up') + '</span><span class="xb-dn-gib"' + t('dn-drawer-next') + '>' + I('chevron-down') + '</span></div>' +
      '<div class="xb-dn-dscroll"><div class="xb-dn-dinfo">' +
        '<div class="xb-dn-dacct"><div class="xb-dn-dacct__id">' + av32(d.logo) + '<div><b>' + esc(d.name) + '</b><span>' + esc(d.domain) + '</span></div></div>' +
          '<div class="xb-dn-dacct__btns">' + sm('Share with partner', 'primary', { t: 'dn-share-with-partner' }) + sm('View in CRM', 'outline', { t: 'dn-view-in-crm' }) + '</div></div>' +
        '<div class="xb-dn-dopp"' + t('dn-opportunity-card') + '><div class="xb-dn-dopp__t"><b>' + esc(d.title) + '</b><span class="xb-dn-xsib">' + I('open-link') + '</span></div>' +
          '<div class="xb-dn-dopp__f">' + [['status', 'Stage', d.stage], ['calendar', 'Close Date', d.close], ['usd', 'Opp Amount', d.amount], ['person', 'Opportunity Owner', d.owner]].map(function(f){
            return '<div><span>' + I(f[0]) + f[1] + '</span><p>' + esc(f[2]) + '</p></div>';
          }).join('') + '</div></div>' +
      '</div>' +
      '<div class="xb-dn-tabs">' + tabs.map(function(x){
        return '<span class="xb-dn-tab' + (x[0] === tab ? ' is-on' : '') + '"' + t('dn-tab-' + x[0]) + '>' + I(x[2]) + '<span>' + x[1] + '</span></span>';
      }).join('') + '</div>' + body + '</div>' +
    '</aside>';
  }

  A.dealnav = {
    page: page, grid: grid, chip: chip, filterMenu: filterMenu, radioPopover: radioPopover, checklistPopover: checklistPopover,
    amountPopover: amountPopover, recommendedCard: recommendedCard, drawer: drawer, filterRows: filterRows, money: money,
    ROWS: ROWS, ROWS_BY_AMOUNT: ROWS_BY_AMOUNT, STAGES: STAGES, OWNERS: OWNERS, FILTERS: FILTERS, OPP: OPP
  };

  /* ---------- gallery ---------- */
  var SB = function(){ return A.sidebar({ active: 'Deal Navigator' }); };
  var G = function(name, fn){ A.gallery('Deal Navigator', name, fn, { w: 1280, h: 800 }); };
  var P = function(o){ return SB() + page(o); };
  var VP = ['Value Proposition'], REPS = ['Bianca Lavine', 'Sara Johnson'];
  var FILTERED = filterRows({ stages: VP, owners: REPS });
  var stageChip = function(o){ return Object.assign({ label: 'Stage' }, o); };
  var ownerChip = function(o){ return Object.assign({ label: 'Opportunity Owner' }, o); };
  var applied = function(n){ return 'is any of ' + n + ' selected'; };
  G('Page: Recommended Opportunities on (default, 84 opportunities)', function(){ return P({}); });
  G('Page: Recommended Opportunities off (sorted by amount)', function(){ return P({ recommended: false }); });
  G('Filter menu open', function(){ return P({ filterOpen: true, popover: filterMenu({}) }); });
  G('Filter menu: hover Stage', function(){ return P({ filterOpen: true, popover: filterMenu({ hover: 'Stage' }) }); });
  G('Opportunity Type chip popover (radio, as in the live snapshot)', function(){ return P({ chips: [{ label: 'Opportunity Type', open: true, popover: radioPopover({}) }] }); });
  G('Stage chip popover: nothing selected', function(){ return P({ chips: [stageChip({ open: true, popover: checklistPopover({ title: 'Stage' }) })] }); });
  G('Stage chip popover: Value Proposition checked', function(){ return P({ chips: [stageChip({ open: true, popover: checklistPopover({ title: 'Stage', checked: VP }) })] }); });
  G('Stage applied (chip closed)', function(){ return P({ chips: [stageChip({ value: applied(1) })], rows: filterRows({ stages: VP }) }); });
  G('Opportunity Owner popover: nothing selected', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ open: true, popover: checklistPopover({ title: 'Opportunity Owner', options: OWNERS, left: 0 }) })], rows: filterRows({ stages: VP }) }); });
  G('Opportunity Owner popover: Bianca Lavine and Sara Johnson checked', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ open: true, popover: checklistPopover({ title: 'Opportunity Owner', options: OWNERS, checked: REPS }) })], rows: filterRows({ stages: VP }) }); });
  G('Filtered: Stage and two owners applied (8 rows)', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED }); });
  G('Amount popover over the filtered table', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) }), { label: 'Amount', open: true, popover: amountPopover({ max: 780000 }) }], rows: FILTERED }); });
  G('Row hover: Brindlewood with Open button', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED, hover: 0 }); });
  G('Recommended opportunity hover card', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED, hover: 0, recCard: 0 }); });
  G('Drawer: Account tab (Brindlewood)', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED, selected: 0, drawer: drawer({ tab: 'account' }) }); });
  G('Drawer: Contacts tab', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED, selected: 0, drawer: drawer({ tab: 'contacts' }) }); });
  G('Drawer: Partners tab', function(){ return P({ chips: [stageChip({ value: applied(1) }), ownerChip({ value: applied(2) })], rows: FILTERED, selected: 0, drawer: drawer({ tab: 'partners' }) }); });
  G('Drawer: Account tab over the unfiltered table (live snapshot match)', function(){ return P({ selected: 0, hover: 0, drawer: drawer({ tab: 'account' }) }); });
})();
