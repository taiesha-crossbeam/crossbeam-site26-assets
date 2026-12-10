/* ============================================================
   APP AREA: REPORTS (js/xb/reports.js)
   Report (List) page with its data grid, the advanced Filter panel,
   the Configure Columns modal, the Share with partner / Static List
   modals, and the Account Mapping page with its quick-filter menus.
   Recreated from the live app (reference snapshots report-*, am-*,
   account-mapping, Oct 2026); every value measured with tools/measure.py.
   Styles: css/xb/reports.css. Pure functions: options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ICONS = window.XB_ICONS = window.XB_ICONS || {};

  /* xmark: Font Awesome solid (fas), path copied from the app's own svg (report-share-menu snapshot) */
  ICONS['xmark'] = [384, 512, 'M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z'];
  /* buildings: Font Awesome duotone (fad), from reference/app-data/duotone.js; the app's company-logo fallback */
  ICONS['buildings'] = [512, 512, ['M0 192L0 448c0 35.3 28.7 64 64 64l192 0 192 0c35.3 0 64-28.7 64-64l0-256 0-128c0-35.3-28.7-64-64-64L256 0c-35.3 0-64 28.7-64 64l0 64L64 128c-35.3 0-64 28.7-64 64zm64 16c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM384 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32z', 'M256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM80 192l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM272 320c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0zM80 288l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm304 16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zM272 224c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0zM384 112l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zm16 112c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0z']];

  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  function lg(f){ return ROOT + 'assets/app/logos/' + f; }
  /* org logos (partner logos from the app's HubSpot CDN, others from logo.dev, downloaded to assets/app/logos) */
  var ORG = {
    crowdblossom: lg('crowdblossom.svg'), bozala: lg('bozala.svg'), surfzer: lg('surfzer.svg'), holver: lg('holver.svg'), yaarde: lg('yaarde.svg'),
    aws: lg('aws.com.jpg'), salesforce: lg('salesforce.com.jpg'), microsoft: lg('microsoft.com.jpg'), acmeco: lg('acmeco.offline.com.jpg'),
    crossbeam: lg('crossbeam.com.jpg'), sfdc: A.LOGO.salesforce, csv: A.LOGO.csv
  };
  /* drag handle used by Organize Columns (the app's inline svg) */
  var GRIP = "data:image/svg+xml,%3csvg%20width='8'%20height='13'%20viewBox='0%200%208%2013'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1.5%203C2.32843%203%203%202.32843%203%201.5C3%200.671573%202.32843%200%201.5%200C0.671573%200%200%200.671573%200%201.5C0%202.32843%200.671573%203%201.5%203ZM6.5%203C7.32843%203%208%202.32843%208%201.5C8%200.671573%207.32843%200%206.5%200C5.67157%200%205%200.671573%205%201.5C5%202.32843%205.67157%203%206.5%203ZM3%206.5C3%207.32843%202.32843%208%201.5%208C0.671573%208%200%207.32843%200%206.5C0%205.67157%200.671573%205%201.5%205C2.32843%205%203%205.67157%203%206.5ZM6.5%208C7.32843%208%208%207.32843%208%206.5C8%205.67157%207.32843%205%206.5%205C5.67157%205%205%205.67157%205%206.5C5%207.32843%205.67157%208%206.5%208ZM3%2011.5C3%2012.3284%202.32843%2013%201.5%2013C0.671573%2013%200%2012.3284%200%2011.5C0%2010.6716%200.671573%2010%201.5%2010C2.32843%2010%203%2010.6716%203%2011.5ZM6.5%2013C7.32843%2013%208%2012.3284%208%2011.5C8%2010.6716%207.32843%2010%206.5%2010C5.67157%2010%205%2010.6716%205%2011.5C5%2012.3284%205.67157%2013%206.5%2013Z'%20fill='%23CFD8E3'/%3e%3c/svg%3e";

  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function src(x){ return !x ? '' : (ORG[x] || (/[\/:]/.test(x) ? x : lg(x))); }

  /* ---------- atoms ---------- */
  /* Bitts avatar. size 'xs' 16px (column source, menus) | 'sm' 24px (record cell) ; no image = buildings fallback */
  function av(img, size){
    size = size || 'xs';
    if(!img) return '<span class="xb-rp-av xb-rp-av--' + size + ' xb-rp-av--none">' + I('buildings') + '</span>';
    return '<span class="xb-rp-av xb-rp-av--' + size + '"><img src="' + src(img) + '" alt=""></span>';
  }
  /* person avatar fallback (circle, primary weak) */
  function pav(){ return '<span class="xb-rp-pav">' + I('person') + '</span>'; }
  /* Bitts checkbox: state true | false | 'mixed' | 'off' (disabled) */
  function cb(state, id){
    var c = state === true ? ' is-on' : state === 'mixed' ? ' is-mixed' : state === 'off' ? ' is-off' : '';
    return '<span class="xb-rp-cb' + c + '"' + t(id) + '></span>';
  }
  /* neutral count badge (antd badge in the app) */
  function count(n, kind){ return '<span class="xb-rp-count' + (kind ? ' xb-rp-count--' + kind : '') + '">' + n + '</span>'; }
  /* Bitts filter button (Sort / Filter / Columns) */
  function fbtn(label, icon, o){
    o = o || {};
    return '<span class="xb-rp-fbtn' + (o.active ? ' is-active' : '') + (o.open ? ' is-open' : '') + '"' + t(o.t) + '>' + I(icon) +
      '<span class="xb-rp-fbtn__l">' + label + '</span>' + (o.count ? count(o.count, 'upsell') : '') + '</span>';
  }
  /* small button with a right chevron (Actions) */
  function actionsBtn(o){
    o = o || {};
    return '<button class="xb-btn xb-btn--sm xb-btn--outline xb-rp-actions' + (o.off ? ' is-off' : '') + '"' + t(o.t) + '><span>Actions</span>' + I('chevron-down') + '</button>';
  }
  /* search input (bitts option list search) */
  function search(ph, id){ return '<div class="xb-rp-search"' + t(id) + '>' + I('search') + '<span>' + (ph || 'Search') + '</span></div>'; }

  /* ---------- sample data (CrowdBlossom demo org, from the live snapshots) ---------- */
  /* report columns. type: note | pops | person (person icon) | text. src: the source logo in the header */
  var COLS = {
    note:      { key: 'note', label: 'Note', src: 'crowdblossom', type: 'note', sort: true, menu: true },
    pops:      { key: 'pops', label: 'My Populations', src: 'crowdblossom', type: 'pops' },
    owner:     { key: 'owner', label: 'Account Owner Name', src: 'crowdblossom', type: 'person', sort: true, menu: true },
    b_owner:   { key: 'b_owner', label: 'Account Owner Name', src: 'bozala', type: 'person' },
    b_email:   { key: 'b_email', label: 'Account Owner Email', src: 'bozala', type: 'person' },
    country:   { key: 'country', label: 'Billing Country', src: 'crowdblossom', type: 'text' },
    industry:  { key: 'industry', label: 'Industry', src: 'crowdblossom', type: 'text', sort: true, menu: true },
    employees: { key: 'employees', label: 'Employees', src: 'crowdblossom', type: 'text' },
    stage:     { key: 'stage', label: 'Sales Stage', src: 'crowdblossom', type: 'text' },
    b_region:  { key: 'b_region', label: 'Region', src: 'bozala', type: 'text' }
  };
  function cols(keys){ return keys.map(function(k){ return COLS[k]; }); }
  /* row factory: [name, domain, logo, pops, owner, partner owner, partner email, country, industry, employees] */
  function mk(r){ return { name: r[0], domain: r[1], logo: r[2], note: 'Add a Note', pops: r[3], owner: r[4], b_owner: r[5], b_email: r[6], country: r[7], industry: r[8], employees: r[9] }; }
  /* CrowdBlossom's Prospects vs. Bozala's Customers (report-prospects-customers snapshot, first 25 rows) */
  var PROSPECTS = [
    ['Talk Fusion', 'talkfusion.com', 'talkfusion.com.jpg', 'Prospects', 'Sawyer Porter', 'Murphy Dotson', 'mdotson@bozala.com', 'Germany', 'Agriculture', '33,730'],
    ['Alignable', 'alignable.com', 'alignable.com.jpg', 'Prospects', 'Sawyer Porter', 'Craig Johnson', 'cjohnson@bozala.com', 'Brazil', 'Media', '40,320'],
    ['Vantage Payments', 'vantagepayments.com', 'vantagepayments.com.jpg', 'Prospects', 'Sara Johnson', 'Sara Daniels', 'sdaniels@bozala.com', 'Singapore', 'Banking', '25,050'],
    ['Technical.ly', 'technical.ly', 'technical.ly.jpg', 'Prospects, AMER Prospects', 'Sawyer Porter', 'Murphy Dotson', 'mdotson@bozala.com', 'France', 'Communications', '100'],
    ['Silk Worldwide', 'silkworldwide.com', 'silkworldwide.com.jpg', 'Prospects', 'Sara Johnson', 'Sara Daniels', 'sdaniels@bozala.com', 'Argentina', 'Apparel', '10,000'],
    ['salesEQUITY', 'salesequity.com', null, 'Prospects', 'Tracy Miller', 'Craig Johnson', 'cjohnson@bozala.com', 'China', 'Banking', '3,000'],
    ['Lumavate', 'lumavate.com', 'lumavate.com.jpg', 'Prospects', 'Bianca Lavine', 'Craig Johnson', 'cjohnson@bozala.com', 'Spain', 'Electronics', '2,000'],
    ['Meg', 'meg.com', 'meg.com.jpg', 'Prospects', 'Bianca Lavine', 'Sara Daniels', 'sdaniels@bozala.com', 'Germany', 'Entertainment', '2,000'],
    ['Celery', 'trycelery.com', 'trycelery.com.jpg', 'Prospects', 'Sawyer Porter', 'Sara Daniels', 'sdaniels@bozala.com', 'Singapore', 'Agriculture', '10,000'],
    ['Voraka', 'voraka.com', 'voraka.com.jpg', 'Prospects', 'Bianca Lavine', 'Sara Daniels', 'sdaniels@bozala.com', 'Mexico', 'Chemicals', '300'],
    ['ActiveTrail', 'activetrail.com', 'activetrail.com.jpg', 'Prospects', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Mexico', 'Healthcare', '650'],
    ['SoftClouds', 'softclouds.com', 'softclouds.com.jpg', 'Prospects', 'Sara Johnson', 'Craig Johnson', 'cjohnson@bozala.com', 'USA', 'Technology', '1,000'],
    ['Trail of Bits', 'dropio.com', 'dropio.com.jpg', 'Prospects', 'Sawyer Porter', 'Craig Johnson', 'cjohnson@bozala.com', 'China', 'Technology', '2,300'],
    ['NCR', 'ncr.com', 'ncr.com.jpg', 'Prospects', 'Sara Johnson', 'Murphy Dotson', 'mdotson@bozala.com', 'France', 'Consulting', '1,200'],
    ['MGM Resorts', 'mgmresorts.com', 'mgmresorts.com.jpg', 'Prospects', 'Sara Johnson', 'Craig Johnson', 'cjohnson@bozala.com', 'Japan', 'Hospitality', '10,000'],
    ['CleverTouch', 'clever-touch.com', 'clever-touch.com.jpg', 'Prospects', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'USA', 'Technology', '500'],
    ['Haystack', 'haystackcrm.com', 'haystackcrm.com.jpg', 'Prospects', 'Bianca Lavine', 'Murphy Dotson', 'mdotson@bozala.com', 'Spain', 'Agriculture', '450'],
    ['Convirza', 'convirza.com', 'convirza.com.jpg', 'Prospects', 'Tracy Miller', 'Murphy Dotson', 'mdotson@bozala.com', 'Germany', 'Technology', '375'],
    ['Experian', 'experian.com', 'experian.com.jpg', 'Prospects, AMER Prospects', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Spain', 'Technology', '5,000'],
    ['Lessonly', 'lessonly.com', 'lessonly.com.jpg', 'Prospects', 'Bianca Lavine', 'Murphy Dotson', 'mdotson@bozala.com', 'Singapore', 'Education', '6,090'],
    ['HTeaO', 'hteao.com', 'hteao.com.jpg', 'Prospects', 'Bianca Lavine', 'Sara Daniels', 'sdaniels@bozala.com', 'United Kingdom', 'Food & Beverage', '44,280'],
    ['Beemac Trucking & Logistics', 'beemactrucking.com', 'beemactrucking.com.jpg', 'Prospects, AMER Prospects', 'Tracy Miller', 'Craig Johnson', 'cjohnson@bozala.com', 'France', 'Transportation', '18,540'],
    ['BrainSell', 'brainsell.net', 'brainsell.net.jpg', 'Prospects, AMER Prospects', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Argentina', 'Agriculture', '36,400'],
    ['DXC Technology', 'dxc.technology', 'dxc.technology.jpg', 'Prospects', 'Sara Johnson', 'Sara Daniels', 'sdaniels@bozala.com', 'Brazil', 'Technology', '44,910'],
    ['Branding Brand', 'blog.brandingbrand.com', 'blog.brandingbrand.com.jpg', 'Prospects', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Mexico', 'Utilities', '30,870']
  ].map(mk);
  /* CrowdBlossom's Customers vs. Bozala's Customers, APAC Customers row (report-view snapshot, 27 records) */
  var APAC = [
    ['GenePoint', 'www.genepoint.com', 'genepoint.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Sara Daniels', 'sdaniels@bozala.com', 'China', 'Biotechnology', '12,000'],
    ['Silk Worldwide', 'silkworldwide.com', 'silkworldwide.com.jpg', 'APAC Customers', 'Sara Johnson', 'Sara Daniels', 'sdaniels@bozala.com', 'Argentina', 'Apparel', '10,000'],
    ['salesEQUITY', 'salesequity.com', null, 'APAC Customers', 'Tracy Miller', 'Craig Johnson', 'cjohnson@bozala.com', 'China', 'Banking', '3,000'],
    ['Lumavate', 'lumavate.com', 'lumavate.com.jpg', 'APAC Customers', 'Bianca Lavine', 'Craig Johnson', 'cjohnson@bozala.com', 'Spain', 'Electronics', '2,000'],
    ['Celery', 'trycelery.com', 'trycelery.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Sara Daniels', 'sdaniels@bozala.com', 'Singapore', 'Agriculture', '10,000'],
    ['ActiveTrail', 'activetrail.com', 'activetrail.com.jpg', 'APAC Customers', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Mexico', 'Healthcare', '650'],
    ['MGM Resorts', 'mgmresorts.com', 'mgmresorts.com.jpg', 'APAC Customers', 'Sara Johnson', 'Craig Johnson', 'cjohnson@bozala.com', 'Japan', 'Hospitality', '10,000'],
    ['Lessonly', 'lessonly.com', 'lessonly.com.jpg', 'APAC Customers', 'Bianca Lavine', 'Murphy Dotson', 'mdotson@bozala.com', 'Singapore', 'Education', '6,090'],
    ['Viraltag', 'viraltag.com', 'viraltag.com.jpg', 'APAC Customers', 'Tracy Miller', 'Murphy Dotson', 'mdotson@bozala.com', 'Brazil', 'Media', '29,470'],
    ['DXC Technology', 'dxc.technology', 'dxc.technology.jpg', 'APAC Customers', 'Sara Johnson', 'Sara Daniels', 'sdaniels@bozala.com', 'Brazil', 'Technology', '44,910'],
    ['Pondurance', 'pondurance.com', 'pondurance.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Murphy Dotson', 'mdotson@bozala.com', 'Brazil', 'Recreation', '38,180'],
    ['TJX', 'tjx.com', 'tjx.com.jpg', 'APAC Customers', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Spain', 'Electronics', '3,900'],
    ['RoboVent Solutions Group', 'robovent.com', 'robovent.com.jpg', 'APAC Customers', 'Bianca Lavine', 'Craig Johnson', 'cjohnson@bozala.com', 'France', 'Machinery', '37,400'],
    ['Featherston Media', 'featherstonmedia.com', 'featherstonmedia.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Craig Johnson', 'cjohnson@bozala.com', 'Canada', 'Retail', '2,940'],
    ['Akero', 'akerolabs.com', 'akerolabs.com.jpg', 'APAC Customers', 'Tracy Miller', 'Murphy Dotson', 'mdotson@bozala.com', 'Spain', 'Chemicals', '12,000'],
    ['Sustrana', 'zettlemoyer.com', 'zettlemoyer.com.jpg', 'APAC Customers', 'Tracy Miller', 'Craig Johnson', 'cjohnson@bozala.com', 'Mexico', 'Telecommunications', '43,170'],
    ['IKO System', 'iko-system.com', 'iko-system.com.jpg', 'APAC Customers', 'Sara Johnson', 'Craig Johnson', 'cjohnson@bozala.com', 'Mexico', 'Shipping', '14,710'],
    ['Talk Fusion', 'talkfusion.com', 'talkfusion.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Murphy Dotson', 'mdotson@bozala.com', 'Germany', 'Agriculture', '33,730'],
    ['Jrox', 'jrox.com', 'jrox.com.jpg', 'APAC Customers', 'Tracy Miller', 'Sara Daniels', 'sdaniels@bozala.com', 'Argentina', 'Other', '5,790'],
    ['Drmetrix', 'drmetrix.com', 'drmetrix.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Sara Daniels', 'sdaniels@bozala.com', 'Canada', 'Retail', '41,860'],
    ['Dash2 Group', 'dash2group.com', 'dash2group.com.jpg', 'APAC Customers', 'Tracy Miller', 'Murphy Dotson', 'mdotson@bozala.com', 'Argentina', 'Banking', '39,630'],
    ['Etailinsights', 'etailinsights.com', 'etailinsights.com.jpg', 'APAC Customers', 'Sara Johnson', 'Craig Johnson', 'cjohnson@bozala.com', 'Canada', 'Retail', '38,450'],
    ['TechCXO', 'techcxo.com', 'techcxo.com.jpg', 'APAC Customers', 'Bianca Lavine', 'Craig Johnson', 'cjohnson@bozala.com', 'Brazil', 'Technology', '40,630'],
    ['Upcontent', 'upcontent.com', 'upcontent.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Craig Johnson', 'cjohnson@bozala.com', 'Singapore', 'Telecommunications', '46,290'],
    ['Alignable', 'alignable.com', 'alignable.com.jpg', 'APAC Customers', 'Sawyer Porter', 'Craig Johnson', 'cjohnson@bozala.com', 'Brazil', 'Media', '40,320']
  ].map(mk);

  /* ---------- report page ---------- */
  /* header cell. o.sort { key, dir: 'asc' | 'desc' }: the sorted column's arrow turns secondary-accent
     (arrow-up asc, arrow-down desc; am-sorted snapshot). The column menu chevron is data-t <col id>-menu. */
  function headCell(c, first, o){
    var key = first ? 'record' : c.key, id = c.t || (first ? 'col-record' : 'col-' + c.key);
    var on = !!(o.sort && o.sort.key === key);
    var arrow = on ? I(o.sort.dir === 'desc' ? 'arrow-down' : 'arrow-up', 'is-sorted') : (c.sort ? I('arrow-up') : '');
    var lbl = '<span class="xb-rp-th__l">' + esc(c.label) + arrow + '</span>';
    return '<div class="xb-rp-th' + (first ? ' xb-rp-th--pin' : '') + (on ? ' is-sorted' : '') + '" style="width:' + (c.w || (first ? 220 : 200)) + 'px"' + t(id) + '>' +
      (first ? cb(o.allState || false, o.t.selectAll || 'select-all') : (c.src ? av(c.src) : '')) + lbl +
      (c.menu || on ? '<span class="xb-rp-th__m"' + t(id + '-menu') + '>' + I('chevron-down') + '</span>' : '') + '</div>';
  }
  /* rows re-ordered by a column (numbers, amounts with $ and commas, or text); '--' / empty last */
  function sortRows(rows, key, dir){
    var num = function(v){ var x = String(v == null ? '' : v).replace(/[$,\s]/g, ''); return /^-?\d+(\.\d+)?$/.test(x) ? parseFloat(x) : null; };
    var val = function(r){ return key === 'record' ? r.name : r[key]; };
    return rows.map(function(r, i){ return [r, i]; }).sort(function(a, b){
      var va = val(a[0]), vb = val(b[0]);
      var ea = va == null || va === '' || va === '--', eb = vb == null || vb === '' || vb === '--';
      if(ea || eb) return ea === eb ? a[1] - b[1] : (ea ? 1 : -1);
      var na = num(va), nb = num(vb), d;
      d = na != null && nb != null ? na - nb : String(Array.isArray(va) ? va.join(', ') : va).localeCompare(String(Array.isArray(vb) ? vb.join(', ') : vb));
      if(dir === 'desc') d = -d;
      return d || a[1] - b[1];
    }).map(function(x){ return x[0]; });
  }
  /* ---------- sort: toolbar button, sort menu, column header menu ---------- */
  /* Sort button. Unsorted: "Sort" (data-t o.t.sort || 'sort'). Sorted (o.sort { key, dir, label }): "Sorted by <column>"
     with the sort-ascending / sort-descending icon (am-sorted snapshot). Wrapped in data-t 'rp-sort' so tours can use either id. */
  function colLabel(key, columns){
    if(key === 'record') return 'Record';
    var c = (columns || []).filter(function(x){ return x.key === key; })[0];
    return c ? c.label : key;
  }
  function sortBtn(o, columns){
    var tt = o.t || {}, open = o.open === 'sort' || !!o.sortMenu, inner;
    if(o.sort){
      inner = '<span class="xb-rp-fbtn xb-rp-sorted' + (open ? ' is-open' : '') + '"' + t(tt.sort || 'sort') + '>' + I(o.sort.dir === 'desc' ? 'sort-descending' : 'sort-ascending') +
        '<span class="xb-rp-sorted__l"><b>Sorted by</b><b>' + esc(o.sort.label || colLabel(o.sort.key, columns)) + '</b></span></span>';
    } else inner = fbtn('Sort', 'sort-switch', { t: tt.sort || 'sort', open: open });
    return '<span class="xb-rp-sortw"' + t(tt.sortWrap || 'rp-sort') + '>' + inner + '</span>';
  }
  /* columns listed in the sort menu: Record, every column but My Populations / Partner Score, then Matched (am-sort-menu snapshot) */
  function sortColumns(columns){
    var icon = function(c){
      if(c.type === 'note') return 'note';
      if(c.type === 'overlaps') return 'partner';
      if(c.type === 'customerOf' || c.key === 'oppFor') return 'population';
      return null;
    };
    return [{ key: 'record', label: 'Record', icon: 'company' }].concat(columns.filter(function(c){ return c.type !== 'pops' && c.type !== 'score' && c.type !== 'partnerstack'; }).map(function(c){
      var i = icon(c); return { key: c.key, label: c.label, icon: i, src: i ? null : c.src };
    }), [{ key: 'matched', label: 'Matched', icon: 'time' }]);
  }
  /* Sort menu (Bitts dropdown under the Sort button).
     o.columns [{ key, label, icon | src }] ; o.key sorted column key (check + selected row) ; o.dir 'asc' | 'desc' (footer option active)
     o.hover column key or 'asc' | 'desc' ; o.scroll px the column list is scrolled (it is capped at 294px) ; o.left / o.top px in the main area
     data-t: rp-sort-menu, rp-sort-<column label> (a repeated label gets -<source>), rp-sort-asc, rp-sort-desc */
  function sortMenu(o){
    o = o || {};
    var seen = {};
    var items = (o.columns || []).map(function(c){
      var id = 'rp-sort-' + slug(c.label);
      if(seen[id]) id += '-' + (c.src || c.key); seen[id] = 1;
      var on = o.key === c.key;
      return '<li class="xb-rp-opt' + (on ? ' is-sel' : '') + (o.hover === c.key ? ' is-hover' : '') + '"' + t(id) + '>' +
        (c.icon ? I(c.icon, 'xb-rp-sm__i') : av(c.src)) + '<span class="xb-rp-opt__l">' + esc(c.label) + '</span>' + (on ? I('check', 'xb-rp-sm__c') : '') + '</li>';
    }).join('');
    var dirOpt = function(d, label){
      var on = (o.dir || 'asc') === d;
      return '<div class="xb-rp-sm__dir' + (on ? ' is-on' : '') + (o.hover === d ? ' is-hover' : '') + '"' + t('rp-sort-' + d) + '>' + I(d === 'asc' ? 'sort-ascending' : 'sort-descending', 'xb-rp-sm__di') +
        '<span class="xb-rp-opt__l">' + label + '</span>' + (on ? I('check', 'xb-rp-sm__dc') : '') + '</div>';
    };
    return '<div class="xb-rp-pop xb-rp-sm xb-anim-fade"' + t(o.t || 'rp-sort-menu') + ' style="left:' + (o.left == null ? 24 : o.left) + 'px;top:' + (o.top == null ? 129 : o.top) + 'px">' +
      '<div class="xb-rp-sm__list"><ul class="xb-rp-opts" style="margin-top:-' + (o.scroll || 0) + 'px">' + items + '</ul></div>' +
      '<div class="xb-rp-sm__foot">' + dirOpt('asc', 'Ascending') + dirOpt('desc', 'Descending') + '</div></div>';
  }
  /* Column header menu (the chevron in a column header): Sort ascending, Sort descending, Add Filter.
     Not in the live snapshots: items and copy from Navattic r3 interactive-reports 09 / 13, drawn with the Bitts option list styles.
     o.hover 'asc' | 'desc' | 'filter' ; o.left / o.top px in the main area
     data-t: rp-colmenu, rp-colmenu-asc, rp-colmenu-desc, rp-colmenu-filter */
  function colMenu(o){
    o = o || {};
    var opt = function(k, icon, label){ return '<li class="xb-rp-opt' + (o.hover === k ? ' is-hover' : '') + '"' + t('rp-colmenu-' + k) + '>' + I(icon, 'xb-rp-sm__i') + '<span class="xb-rp-opt__l">' + label + '</span></li>'; };
    return '<div class="xb-rp-pop xb-rp-colmenu xb-anim-fade"' + t(o.t || 'rp-colmenu') + ' style="left:' + (o.left || 0) + 'px;top:' + (o.top || 0) + 'px">' +
      '<ul class="xb-rp-opts">' + opt('asc', 'arrow-up', 'Sort ascending') + opt('desc', 'arrow-down', 'Sort descending') + opt('filter', 'add-circle', 'Add Filter') + '</ul></div>';
  }
  /* option objects for the menus a page draws itself (o.sortMenu true | {hover, scroll} ; o.colMenu { key, hover }) */
  function sortMenuOpts(o, columns, top){
    var m = o.sortMenu === true ? {} : o.sortMenu, r = {};
    for(var k in m) r[k] = m[k];
    if(!r.columns) r.columns = sortColumns(columns);
    if(r.key == null && o.sort) r.key = o.sort.key;
    if(r.dir == null && o.sort) r.dir = o.sort.dir;
    if(r.top == null) r.top = top;
    return r;
  }
  function colMenuOpts(o, columns, top){
    var m = o.colMenu, x = 220, w = 200, r = {};
    for(var k in m) r[k] = m[k];
    if(m.key !== 'record'){
      for(var i = 0; i < columns.length; i++){ if(columns[i].key === m.key){ w = columns[i].w || 200; break; } x += columns[i].w || 200; }
      x -= o.scrollX || 0;
    } else { x = 0; w = 220; }
    if(r.left == null) r.left = x + w - 169;
    if(r.top == null) r.top = top;
    return r;
  }
  function cell(c, r){
    var v = r[c.key], w = ' style="width:' + (c.w || 200) + 'px"';
    if(c.type === 'note') return '<div class="xb-rp-td xb-rp-td--note"' + w + '><span>' + esc(v || 'Add a Note') + '</span></div>';
    if(v == null || v === '') return '<div class="xb-rp-td"' + w + '><span class="xb-rp-td__t">--</span></div>';
    if(c.type === 'person') return '<div class="xb-rp-td xb-rp-td--person"' + w + '>' + I('person') + '<span>' + esc(v) + '</span></div>';
    return '<div class="xb-rp-td"' + w + '><span class="xb-rp-td__t">' + esc(v) + '</span></div>';
  }
  function recordCell(r, i, o){
    var on = (o.selected || []).indexOf(i) > -1;
    return '<div class="xb-rp-td xb-rp-td--rec" style="width:220px"' + t(r.t || ('record-' + slug(r.name))) + '>' +
      cb(on, (r.cbT || ('check-' + slug(r.name)))) + av(r.logo, 'sm') +
      '<span class="xb-rp-rec"><b>' + esc(r.name) + '</b><span>' + esc(r.domain) + '</span></span>' +
      (o.hover === i ? '<button class="xb-rp-open">' + I('sidebar-right') + '<span>Open</span></button>' : '') + '</div>';
  }
  /* AG-grid table (shared by the report page and Account Mapping).
     o.columns  [{key,label,src,type,sort,menu,w}] after the pinned Record column
     o.rows     [{name,domain,logo,...values by column key}]
     o.cell     optional custom cell renderer (c, r) -> html or null
     o.selected [row indexes]  o.hover row index  o.allState header checkbox state
     o.from/to/total/page/pages pager */
  function grid(o){
    var colsH = o.columns, rows = o.rows || [];
    /* o.scrollX: px the unpinned columns are scrolled sideways (the Record column stays pinned) */
    var sx = o.scrollX ? ' style="transform:translateX(-' + o.scrollX + 'px)"' : '';
    var head = '<div class="xb-rp-thead"><div class="xb-rp-pin">' + headCell({ key: 'record', label: 'Record', sort: true, menu: true }, true, o) + '</div>' +
      '<div class="xb-rp-ctr"' + sx + '>' + colsH.map(function(c){ return headCell(c, false, o); }).join('') + '</div></div>';
    var body = rows.map(function(r, i){
      var sel = (o.selected || []).indexOf(i) > -1;
      return '<div class="xb-rp-tr' + (o.hover === i ? ' is-hover' : '') + (sel ? ' is-sel' : '') + '">' +
        '<div class="xb-rp-pin">' + recordCell(r, i, o) + '</div>' +
        '<div class="xb-rp-ctr"' + sx + '>' + colsH.map(function(c){ return (o.cell && o.cell(c, r)) || cell(c, r); }).join('') + '</div></div>';
    }).join('');
    var total = o.total != null ? o.total : rows.length, from = o.from || (total ? 1 : 0), to = o.to || Math.min(total, 50);
    var pages = o.pages || Math.max(1, Math.ceil(total / 50)), page = o.page || 1;
    var pager = '<div class="xb-rp-pager"' + t(o.t.pager || 'pager') + '><span class="xb-rp-pager__sum"' + t(o.t.resultCount || 'result-count') + '>' + from + ' to ' + to + ' of ' + total + '</span>' +
      '<span class="xb-rp-pager__nav">' +
        '<i class="xb-rp-ag' + (page === 1 ? ' is-off' : '') + '">&#xf116;</i><i class="xb-rp-ag' + (page === 1 ? ' is-off' : '') + '">&#xf126;</i>' +
        '<em><span>Page</span><span>' + page + '</span><span>of</span><span>' + pages + '</span></em>' +
        '<i class="xb-rp-ag' + (page === pages ? ' is-off' : '') + '">&#xf120;</i><i class="xb-rp-ag' + (page === pages ? ' is-off' : '') + '">&#xf119;</i>' +
      '</span></div>';
    return '<div class="xb-rp-grid"' + t(o.t.grid || 'grid') + '>' + head + '<div class="xb-rp-body">' + body + '</div>' + pager + '</div>';
  }

  /* Report (List) page: the main area to the right of A.sidebar().
     o.title         report name, e.g. "CrowdBlossom's Prospects vs. Bozala's Customers"
     o.columns       column keys or column objects (default: Prospects report columns)
     o.rows          row objects (default: A.reports.PROSPECTS); slice it to show 18 or 4 results
     o.total/from/to/page/pages  pager numbers (o.total 80 shows "1 to 50 of 80")
     o.filterCount   number in the Filter badge (default 2)      o.open 'filter' | 'columns' (button outlined)
     o.selected      [row indexes] checked; shows the "N record(s) selected" bar
     o.hover         row index with hover state and Open button
     o.scrollX       px the grid's unpinned columns are scrolled sideways (to bring added columns into view)
     o.locked        Actions / Share / Save shown disabled (as while rows are selected)
     o.popover       html placed over the page (e.g. A.reports.filterPanel(...))
     o.cell          optional custom cell renderer (column, row) -> html, or null for the default cell
                     (used by A.builder for the Overlaps With and PartnerStack columns)
     o.sort          { key, dir: 'asc' | 'desc', label, keep } sorted state: "Sorted by <column>" button, accent arrow on the column, rows re-ordered
                     by that column (numbers and $ amounts numerically; keep: true leaves the given order)
     o.sortMenu      true | { hover, scroll, columns } the Sort menu open under the Sort button (A.reports.sortMenu)
     o.colMenu       { key, hover: 'asc'|'desc'|'filter' } the column header menu open under column <key>
     o.t             data-t overrides: filter, sort, sortWrap (default 'rp-sort'), columns, actions, share, save, shareWithPartner, grid, pager, resultCount, selectAll */
  function reportPage(o){
    o = o || {};
    var tt = o.t = o.t || {};
    var columns = (o.columns || ['note', 'pops', 'owner', 'b_owner', 'b_email', 'country', 'industry', 'employees']).map(function(c){ return typeof c === 'string' ? COLS[c] : c; });
    var sel = o.selected || [];
    var rows = o.rows || PROSPECTS;
    if(o.sort && !o.sort.keep) rows = sortRows(rows, o.sort.key, o.sort.dir);
    var bar = sel.length ? '<div class="xb-rp-selbar"><span' + t(tt.selectedCount || 'selected-count') + '>' + sel.length + ' record' + (sel.length > 1 ? 's' : '') + ' selected</span>' +
      '<button class="xb-rp-xsbtn xb-rp-xsbtn--primary"' + t(tt.shareWithPartner || 'share-with-partner') + '>' + I('list') + '<span>Share with partner</span></button></div>' : '';
    return '<main class="xb-rp' + (sel.length ? ' has-sel' : '') + '">' +
      '<div class="xb-rp-title"' + t(tt.title || 'report-title') + '><h1>' + esc(o.title || "CrowdBlossom's Prospects vs. Bozala's Customers") + '</h1></div>' +
      '<div class="xb-rp-bar">' +
        sortBtn(o, columns) +
        fbtn('Filter', 'filter', { count: o.filterCount == null ? 2 : o.filterCount, t: tt.filter || 'filter', open: o.open === 'filter' }) +
        fbtn('Columns', 'columns', { t: tt.columns || 'columns', open: o.open === 'columns' }) +
        '<span class="xb-rp-bar__r">' + actionsBtn({ t: tt.actions || 'actions', off: o.locked }) +
          A.btn('Share', { size: 'sm', kind: 'neutral', off: true, t: tt.share || 'share' }) +
          A.btn('Save', { size: 'sm', off: o.locked || o.saveOff, t: tt.save || 'save' }) + '</span>' +
      '</div>' +
      (sel.length ? '<div class="xb-rp-div"></div>' + bar : '') +
      grid({ columns: columns, rows: rows, selected: sel, hover: o.hover, allState: sel.length ? 'mixed' : false,
        total: o.total, from: o.from, to: o.to, page: o.page, pages: o.pages, scrollX: o.scrollX, cell: o.cell, sort: o.sort, t: tt }) +
      (o.sortMenu ? sortMenu(sortMenuOpts(o, columns, 129)) : '') +
      (o.colMenu ? colMenu(colMenuOpts(o, columns, sel.length ? 201 : 160)) : '') +
      (o.popover || '') +
    '</main>';
  }

  /* ---------- advanced filter panel ---------- */
  /* one filter row. r = { field, op, kind: 'segment' | 'tags' | 'multi', values: [], ph, fieldOff, opOff, trashOff, open, t } */
  function frow(r, i){
    var comb = '<span class="xb-rf-comb">' + (i ? 'And' : 'Where') + '</span>';
    var field = '<span class="xb-rf-sel xb-rf-sel--a' + (r.fieldOff ? ' is-off' : '') + '"' + t(r.fieldT) + '><span>' + esc(r.field) + '</span>' + I('chevron-down') + '</span>';
    var op = '<span class="xb-rf-sel xb-rf-sel--b' + (r.opOff ? ' is-off' : '') + '"><span>' + esc(r.op || 'is') + '</span>' + I('chevron-down') + '</span>';
    var vals = r.values || [], operand;
    if(r.kind === 'segment'){
      operand = '<span class="xb-rf-seg"' + t(r.t) + '><span class="xb-rf-seg__tags">' + vals.map(function(v){ return '<span class="xb-rf-tag xb-rf-tag--seg"><span>' + esc(v) + '</span>' + I('x') + '</span>'; }).join('') + '</span>' + I('chevron-down') + '</span>';
    } else if(r.kind === 'multi'){
      operand = '<span class="xb-rf-multi' + (r.open ? ' is-open' : '') + '"' + t(r.t) + '>' + (vals.length ? '<span class="xb-rf-seg__tags">' + vals.map(function(v){ return '<span class="xb-rf-tag"><span>' + esc(v) + '</span>' + I('x') + '</span>'; }).join('') + '</span>' : '<span class="xb-rf-ph">' + (r.ph || 'Select options') + '</span>') + I('chevron-down') + '</span>';
    } else {
      operand = '<span class="xb-rf-tagin' + (r.focus ? ' is-focus' : '') + '"' + t(r.t) + '>' + vals.map(function(v){ return '<span class="xb-rf-tag"><span>' + esc(v) + '</span>' + I('x') + '</span>'; }).join('') + '<span class="xb-rf-in">' + (vals.length ? '' : (r.ph || 'Enter values')) + '</span></span>';
    }
    return '<div class="xb-rf-row">' + comb + '<div class="xb-rf-fields">' + field + op + operand +
      '<span class="xb-rf-trash' + (r.trashOff ? ' is-off' : '') + '">' + I('delete') + '</span></div></div>';
  }
  /* object group. g = { title, logo, rows: [...], actions: bool, addGroupOff: bool, t } */
  function fgroup(g){
    return '<div class="xb-rf-group"' + t(g.t) + '><div class="xb-rf-group__h">' + (g.logo ? av(g.logo) : '') + '<span>' + esc(g.title) + '</span></div>' +
      '<div class="xb-rf-rows">' + (g.rows || []).map(frow).join('') + '</div>' +
      (g.actions ? '<div class="xb-rf-gact"><button class="xb-rf-ghost"' + t(g.addFilterT) + '>' + I('plus') + '<span>Add filter</span></button>' +
        '<button class="xb-rf-ghost' + (g.addGroupOff !== false ? ' is-off' : '') + '"' + t(g.addGroupT) + '>' + I('plus') + '<span>Add group</span></button>' +
        '<button class="xb-rf-ghost xb-rf-gact__del"' + t(g.deleteT) + '><span>Delete object</span></button></div>' : '<div></div>') +
    '</div>';
  }
  function fsection(s, bordered, newT){
    var groups = (s.groups || []).map(fgroup);
    return '<div class="xb-rf-sec' + (bordered ? ' xb-rf-sec--b' : '') + '"' + t(s.t) + '><div class="xb-rf-sec__h">' + av(s.logo) + '<h2>' + esc(s.title) + '</h2></div>' +
      groups.join('<div class="xb-rf-and"><i></i><span>And</span><i></i></div>') +
      '<div class="xb-rf-sact"><button class="xb-rf-ghost"' + t(newT) + '>' + I('plus') + '<span>New object filter</span></button></div></div>';
  }
  var CROSSBEAM_GROUP = { title: 'Crossbeam', logo: 'crossbeam', rows: [
    { field: 'Populations', op: 'is any of', kind: 'segment', values: ['Customers (1)'], fieldOff: true, opOff: true, trashOff: true },
    { field: 'Partner Populations', op: 'is any of', kind: 'segment', values: ['Customers (1)'], fieldOff: true, trashOff: true }
  ] };
  /* field picker (search + grouped field list) shown from "New object filter" */
  var PARTNER_FIELDS = [
    { title: 'Account', fields: ['# of Users', 'Account Created At', 'Account Name', 'Account Type', 'Account Website', 'Approved Intro', 'Health Score', 'Integration', 'Product Utilization', 'ProductType', 'Region', 'Revenue Bands', 'Source', 'SubRegion', 'Tenure', 'Tier', 'Web CTA'] },
    { title: 'Opportunity', fields: ['Account ID', 'Amount', 'Close Date', 'Closed', 'Days In Pipeline', 'Days To Close', 'Intent Data Competition', 'Intent Data InMarket', 'Last Activity', 'Name', 'Open Date', 'Sales Stage', 'Source', 'Web CTA', 'Won'] },
    { title: 'User', fields: ['Account Owner Email', 'Account Owner Name', 'Title'] }
  ];
  function fieldPicker(o){
    o = o || {};
    var groups = o.groups || PARTNER_FIELDS;
    return '<div class="xb-rp-pop xb-rf-picker xb-anim-fade"' + t(o.t || 'field-picker') + ' style="' + (o.style || '') + '">' +
      '<div class="xb-rp-pop__search">' + search('Search fields', 'field-search') + '</div>' +
      '<ul class="xb-rp-opts">' + groups.map(function(g, gi){
        return (gi ? '<li class="xb-rp-opts__hr"></li>' : '') + '<li class="xb-rp-opts__g">' + esc(g.title) + '</li>' +
          g.fields.map(function(f){ return '<li class="xb-rp-opt' + (o.hover === g.title + '.' + f ? ' is-hover' : '') + '"' + t('field-' + slug(g.title) + '-' + slug(f)) + '><span class="xb-rp-opt__l">' + esc(f) + '</span></li>'; }).join('');
      }).join('') + '</ul></div>';
  }
  /* CrowdBlossom users in the Account Owner Name pick list (report-filter-owner-options snapshot) */
  var OWNERS = ['Adam Reyes', 'Automated Process', 'Ben Garner', 'Bianca Lavine', 'Brent Vaughn', 'Chatter Expert', 'Crossbeam Integration User', 'Dana Stone', 'Data.com Clean', 'Emily Carver', 'Eric Nolan', 'Gabe Bell', 'Integration User', 'Jeremy Hale', 'Jill Warren', 'Logan Pierce', 'Mario Banks', 'Platform Integration User', 'Sales Demo', 'Sara Johnson', 'Sawyer Porter', 'Security User', 'Tim Walsh', 'Tony Shaw', 'Tracy Miller', 'Yuri Novak', 'Zoe Dalton'];
  function optionsList(o){
    o = o || {};
    var checked = o.checked || [], first = o.first || 0;
    var items = (o.options || OWNERS).slice(first, first + 9);
    return '<div class="xb-rp-pop xb-rf-optpop xb-anim-fade"' + t(o.t || 'owner-options') + ' style="' + (o.style || '') + '">' +
      '<div class="xb-rp-pop__search">' + search('Search', 'owner-search') + '</div>' +
      '<ul class="xb-rp-opts xb-rp-opts--cb">' + items.map(function(n){
        return '<li class="xb-rp-opt' + (o.hover === n ? ' is-hover' : '') + '"' + t('option-' + slug(n)) + '>' + cb(checked.indexOf(n) > -1) + '<span class="xb-rp-opt__l">' + esc(n) + '</span></li>';
      }).join('') + '</ul></div>';
  }
  /* Advanced filter panel (popover under the Filter button).
     o.my       { groups: [...] } My Fields section (default: the Crossbeam populations group)
     o.partner  { title: 'Bozala', logo: 'bozala', groups: [...] }
     o.applyOff Apply disabled          o.picker  'my' | 'partner' (field picker open from that section's New object filter)
     o.pickerHover 'Account.Region'     o.owner  options popover { checked: [...], hover } shown under the multiselect
     o.scroll   px the panel content is scrolled (the app caps the panel at 600px) */
  function filterPanel(o){
    o = o || {};
    var my = o.my || { groups: [CROSSBEAM_GROUP] };
    var partner = o.partner || { title: 'Bozala', logo: 'bozala', groups: [] };
    var content = fsection({ title: 'My Fields', logo: 'crowdblossom', groups: my.groups, t: 'my-fields' }, false, 'my-new-object-filter') +
      fsection({ title: partner.title, logo: partner.logo, groups: partner.groups, t: 'partner-fields' }, true, 'partner-new-object-filter');
    var picker = '';
    if(o.picker){
      /* anchored to the section's New object filter button: opens above it (placement topLeft) */
      picker = fieldPicker({ hover: o.pickerHover, style: 'left:17px;' + (o.picker === 'partner' ? 'top:-12px' : 'top:' + (o.pickerTop || 0) + 'px') });
    }
    var owner = o.owner ? optionsList({ checked: o.owner.checked, hover: o.owner.hover, first: o.owner.first, style: 'left:' + (o.owner.left || 342) + 'px;top:' + (o.owner.top || 310) + 'px' }) : '';
    return '<div class="xb-rp-pop xb-rf xb-anim-fade"' + t(o.t || 'filter-panel') + '>' +
      '<div class="xb-rf__content"><div class="xb-rf__inner" style="margin-top:-' + (o.scroll || 0) + 'px">' + content + '</div></div>' +
      '<div class="xb-rf__foot">' + A.btn('Close', { size: 'sm', kind: 'outline', t: 'filter-close' }) +
        '<span>' + A.btn('Clear all', { size: 'sm', kind: 'outline', t: 'filter-clear' }) + A.btn('Apply', { size: 'sm', off: o.applyOff, t: 'filter-apply' }) + '</span></div>' +
      picker + owner +
    '</div>';
  }
  /* ready-made groups the demos use */
  function regionGroup(values, o){ o = o || {}; return { title: 'Account', actions: true, addGroupOff: !values.length, t: 'partner-account-group', rows: [{ field: 'Region', op: 'is', kind: 'tags', values: values, focus: o.focus, t: 'region-values', fieldT: 'region-field' }] }; }
  function ownerGroup(values, o){ o = o || {}; return { title: 'User', logo: 'sfdc', actions: true, t: 'user-group', rows: [{ field: 'Account Owner Name', op: 'is', kind: 'multi', values: values, open: o.open, t: 'owner-select-options', fieldT: 'owner-field' }] }; }

  /* ---------- configure columns modal ---------- */
  var CB_OPP = ['Account ID', 'Amount', 'Close Date', 'Closed', 'Currency', 'Days In Pipeline', 'Days to Close', 'Forecast Category', 'Forecast Category', 'Intent Data Competition', 'Intent Data InMarket', 'Last Activity', 'Last Stage Change Date', 'Lead Source', 'Next Step', 'Open Date', 'Opportunity ID', 'Opportunity Name', 'Opportunity Type', 'Owner ID', 'Sales Stage', 'Total Amount', 'Web CTA', 'Won'];
  var BZ_ACCOUNT = ['# of Users', 'Account Created At', 'Account Name', 'Account Type', 'Account Website', 'Approved Intro', 'Health Score', 'Integration', 'Product Utilization', 'ProductType', 'Region', 'Revenue Bands', 'Source', 'SubRegion', 'Tenure', 'Tier', 'Web CTA'];
  var ORGANIZE = [
    { label: 'Note' }, { label: 'My Populations' }, { label: 'Account Owner Name', src: 'crowdblossom' }, { label: 'Account Owner Name', src: 'bozala' },
    { label: 'Account Owner Email', src: 'bozala' }, { label: 'Billing Country', src: 'crowdblossom' }, { label: 'Industry', src: 'crowdblossom' },
    { label: 'Employees', src: 'crowdblossom' }, { label: 'Matched' }
  ];
  function tnode(n, depth){
    var tog = n.leaf ? '<span class="xb-cc-tog"></span>' : '<span class="xb-cc-tog' + (n.open ? ' is-open' : '') + '"' + t(n.togT) + '>' + I('chevron-right') + '</span>';
    var lead = n.logo ? '<span class="xb-cc-org">' + av(n.logo) + '<span>' + esc(n.label) + '</span></span>' :
      cb(n.state, n.cbT) + '<span class="xb-cc-lbl' + (n.state === 'off' ? ' is-off' : '') + '">' + esc(n.label) + (n.help ? I('question-circle') : '') + '</span>';
    var kids = n.open && n.children ? '<div class="xb-cc-kids">' + n.children.map(function(c){ return tnode(c, depth + 1); }).join('') + '</div>' : '';
    return '<div class="xb-cc-node"><div class="xb-cc-row"' + t(n.t) + '>' + tog + lead + '</div>' + kids + '</div>';
  }
  /* Configure Columns modal.
     o.open      { crowdblossom, cbOpportunity, bozala, bzAccount } expanded nodes
     o.checked   ['cb.Opportunity.Sales Stage', 'bz.Account.Region'] checked fields
     o.oppOff    Opportunity disabled as in the live org (default false: enabled, as the demos need)
     o.columns   Organize Columns list [{label, src}] (default: the report's current columns)
     o.treeScroll / o.listScroll  px scrolled in each column (the Navattic steps scroll both)
     o.partner   { name, logo } the Partner Data node (default Bozala; ids node-<logo>, toggle-<logo>; open it with o.open.bozala or o.open[logo]) */
  function columnsModal(o){
    o = o || {};
    var op = o.open || {}, chk = o.checked || [];
    var pt = o.partner || { name: 'Bozala', logo: 'bozala' };
    var leaf = function(prefix, f){ var id = prefix + '.' + f; return { leaf: true, label: f, state: o.oppOff && /^cb\.Opportunity/.test(prefix) ? 'off' : chk.indexOf(id) > -1, t: 'col-' + slug(id), cbT: 'colcb-' + slug(id) }; };
    var some = function(prefix){ return chk.some(function(c){ return c.indexOf(prefix + '.') === 0; }); };
    var cbKids = [
      { label: 'Account', state: 'mixed', t: 'node-cb-account', togT: 'toggle-cb-account' },
      { label: 'Opportunity', state: o.oppOff ? 'off' : (some('cb.Opportunity') ? 'mixed' : false), help: !!o.oppOff, open: op.cbOpportunity, t: 'node-cb-opportunity', togT: 'toggle-cb-opportunity',
        children: CB_OPP.map(function(f){ return leaf('cb.Opportunity', f); }) },
      { label: 'User', state: 'mixed', t: 'node-cb-user', togT: 'toggle-cb-user' }
    ];
    var bzKids = [
      { label: 'Account', state: some('bz.Account') ? 'mixed' : false, open: op.bzAccount, t: 'node-bz-account', togT: 'toggle-bz-account', children: BZ_ACCOUNT.map(function(f){ return leaf('bz.Account', f); }) },
      { label: 'User', state: 'mixed', t: 'node-bz-user', togT: 'toggle-bz-user' },
      { label: 'Opportunity', state: false, t: 'node-bz-opportunity', togT: 'toggle-bz-opportunity' }
    ];
    var tree = tnode({ label: 'Crossbeam Columns', state: 'mixed', t: 'node-crossbeam-columns' }, 0) +
      '<p class="xb-cc-cap">Your Data</p>' + tnode({ label: 'CrowdBlossom', logo: 'crowdblossom', open: op.crowdblossom, children: cbKids, t: 'node-crowdblossom', togT: 'toggle-crowdblossom' }, 0) +
      '<p class="xb-cc-cap">Partner Data</p>' + tnode({ label: pt.name, logo: pt.logo, open: op.bozala || op[pt.logo], children: bzKids, t: 'node-' + pt.logo, togT: 'toggle-' + pt.logo }, 0);
    var list = o.columns || ORGANIZE;
    var items = list.map(function(c, i){
      return '<div class="xb-cc-item"' + t('organize-' + slug(c.label) + (c.src ? '-' + c.src : '')) + '><span class="xb-cc-item__l"><img src="' + GRIP + '" alt="">' + (c.src ? av(c.src) : '') + '<span>' + esc(c.label) + '</span></span>' +
        '<span class="xb-cc-item__a"><i' + (i === 0 ? ' class="is-off"' : '') + '>' + I('arrow-up') + '</i><i' + (i === list.length - 1 ? ' class="is-off"' : '') + '>' + I('arrow-down') + '</i><i>' + I('x-circle') + '</i></span></div>';
    }).join('');
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-rp-modal xb-cc' + (o.anim ? ' xb-anim' : '') + '"' + t(o.t || 'columns-modal') + '>' +
        '<button class="xb-rp-modal__x">' + I('xmark') + '</button>' +
        '<div class="xb-cc__head"><h3>Configure Columns</h3></div>' +
        '<div class="xb-cc__body">' +
          '<div class="xb-cc__sel"><div class="xb-cc__scroll" style="margin-top:-' + (o.treeScroll || 0) + 'px"><div class="xb-cc__title">Select Columns</div><div class="xb-cc-tree">' + tree + '</div></div></div>' +
          '<div class="xb-cc__org"><div class="xb-cc__scroll" style="margin-top:-' + (o.listScroll || 0) + 'px"><div class="xb-cc__title"><span>Organize Columns</span><span class="xb-cc__hint">(Drag or use arrows)</span></div>' +
            '<div class="xb-cc-item xb-cc-item--lock"><span class="xb-cc-item__l"><img src="' + GRIP + '" alt=""><span>Record Name</span></span></div>' + items + '</div></div>' +
        '</div>' +
        '<div class="xb-rp-modal__foot">' + A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'columns-cancel' }) + A.btn('Save', { size: 'lg', t: 'columns-save' }) + '</div>' +
      '</div>';
  }

  /* ---------- share with partner: static list modals ---------- */
  var CALLOUT = '<div class="xb-sl-callout">' + I('visible') + '<div><p class="xb-sl-callout__t">The sharing settings for Lists are independent of your default sharing settings</p>' +
    '<p>Therefore, all information included in this List will be shared with your partner. By default, record name, website, and Account Owner Name are added to the List. You can also share non-overlapping accounts with your partner.</p></div></div>';
  /* the CrowdBlossom & Bozala lists in the live org's Static List menu (report-share-listmenu snapshot) */
  var LISTS = ['Bozala Co-sell Priority', 'CrowdBlossom & Bozala Oct 2023', 'CrowdBlossom & Bozala Q4 2023', 'Greenfield for Bozala <3', 'Prospects that are your customers', 'CrowdBlossom & Bozala Nov 2023'];
  function selField(o){
    return '<div class="xb-sl-select' + (o.open ? ' is-open' : '') + '"' + t(o.t) + '>' + (o.value ? (o.logo ? av(o.logo) : o.person ? pav() : '') + '<span class="xb-sl-select__v">' + esc(o.value) + '</span>' :
      '<span class="xb-sl-select__ph">' + (o.icon ? I(o.icon) : '') + esc(o.ph) + '</span>') + I('chevron-down') + '</div>';
  }
  /* partner users in the Select User dropdown (sample people; "Meghan" is the partner user in Navattic r3 crossbeam-story) */
  var PARTNER_USERS = {
    surfzer: [{ name: 'Meghan Holt', email: 'meghan.holt@surfzer.com' }, { name: 'Lisa Thomas', email: 'lthomas@surfzer.com' }, { name: 'Sam Hamilton', email: 'shamilton@surfzer.com' }],
    bozala: [{ name: 'Matt Brewer', email: 'matt.brewer@bozala.com' }, { name: 'Sara Daniels', email: 'sdaniels@bozala.com' }, { name: 'Craig Johnson', email: 'cjohnson@bozala.com' }, { name: 'Murphy Dotson', email: 'mdotson@bozala.com' }]
  };
  /* the open Select User dropdown (antd select menu, same styles as the Static List menu). o.users [{name, email}] o.hoverUser name */
  function userMenu(o){
    if(!o.userMenu) return '';
    var users = o.users || PARTNER_USERS[slug(o.partner || 'bozala')] || [];
    return '<div class="xb-sl-menu xb-anim-fade"' + t('collaborator-user-menu') + '><div class="xb-sl-menu__list xb-sl-menu__list--users">' + users.map(function(u, i){
      var on = o.user && o.user.name === u.name;
      return '<div class="xb-sl-menu__opt xb-sl-menu__user' + ((o.hoverUser == null ? i === 0 : o.hoverUser === u.name) ? ' is-hover' : '') + (on ? ' is-sel' : '') + '"' + t('collaborator-user-' + slug(u.name)) + '>' + pav() + '<span>' + esc(u.name) + '</span></div>';
    }).join('') + '</div></div>';
  }
  /* Share modal. o.step 'add' ("Add records to a Static List") | 'create' ("Create a Static List").
     add:    o.list (selected list name) o.menu (list menu open) o.lists [names] o.hoverList
     create: o.partner ('Bozala') o.user ({name, email, role}) o.name (List Name) o.description
             o.userMenu true: Select User dropdown open (o.users, o.hoverUser; default A.reports.PARTNER_USERS[partner])
             a chosen user with an email is also listed under List Access as in Navattic r3 crossbeam-story 09 (o.access false hides it)
             o.owner ({name, email}) the signed-in user shown as List Access Owner (default sample person, never a real one) */
  function shareModal(o){
    o = o || {};
    var body, foot, title, sub = '', cls = 'xb-sl';
    if(o.step === 'create'){
      title = 'Create a Static List'; sub = '<p class="xb-sl__sub">Create a List of key accounts to collaborate in real-time with your partner</p>'; cls += ' xb-sl--create';
      var owner = o.owner || { name: 'Jordan Ellis', email: 'jordan.ellis@crowdblossom.com' };
      var ready = !!(o.partner && o.user && o.name);
      body = '<div class="xb-sl__collab"><p class="xb-sl__lbl xb-sl__lbl--sm">Collaborator</p>' +
          selField({ value: o.partner, logo: o.partner ? slug(o.partner) : null, ph: 'Select Partner', t: 'collaborator-partner' }) +
          '<div class="xb-sl__field">' + selField({ value: o.user && o.user.name, person: !!o.user, ph: 'Select User', icon: 'profile', open: o.userMenu, t: 'collaborator-user' }) + userMenu(o) + '</div></div>' +
        '<div class="xb-sl__access"><p class="xb-sl__lbl xb-sl__lbl--sm">List Access</p><div class="xb-sl-owner">' +
          '<span class="xb-sl-owner__av">' + pav() + av('crowdblossom') + '</span><span class="xb-sl-owner__n"><b>' + esc(owner.name) + '</b><span>' + esc(owner.email) + '</span></span><span class="xb-sl-owner__r">Owner</span></div>' +
          (o.user && o.user.email && o.access !== false ? '<div class="xb-sl-owner"' + t('collaborator-access') + '><span class="xb-sl-owner__av">' + pav() + av(o.partner ? slug(o.partner) : null) + '</span><span class="xb-sl-owner__n"><b>' + esc(o.user.name) + '</b><span>' + esc(o.user.email) + '</span></span><span class="xb-sl-owner__r">' + esc(o.user.role || 'Owner') + '</span></div>' : '') + '</div>' +
        '<div class="xb-sl__fld"><label>List Name</label><div class="xb-sl-input"' + t('list-name') + '>' + (o.name ? esc(o.name) : '<span class="is-ph">Enter a name</span>') + '</div></div>' +
        '<div class="xb-sl__fld"><label>List Description</label><div class="xb-sl-textarea"' + t('list-description') + '>' + (o.description ? esc(o.description) : '<span class="is-ph">Add a description to help your partner know what to expect when collaborating on this List together</span>') + '</div></div>' +
        CALLOUT;
      foot = A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'share-cancel' }) + A.btn('Share List', { size: 'lg', off: !ready, t: 'share-list' });
    } else {
      title = 'Add records to a Static List';
      var lists = o.lists || LISTS;
      var menu = o.menu ? '<div class="xb-sl-menu xb-anim-fade"' + t('list-menu') + '><div class="xb-sl-menu__list">' + lists.map(function(n, i){
          return '<div class="xb-sl-menu__opt' + ((o.hoverList == null ? i === 0 : o.hoverList === n) ? ' is-hover' : '') + '"' + t('list-' + slug(n)) + '><span>' + esc(n) + '</span></div>';
        }).join('') + '</div><div class="xb-sl-menu__new"><button class="xb-rp-xsbtn xb-rp-xsbtn--neutral"' + t('create-new-list') + '>' + I('add') + '<span>Create New List</span></button></div></div>' : '';
      body = '<p class="xb-sl__lbl">Static List</p><div class="xb-sl__field">' + selField({ value: o.list, ph: 'Select List', open: o.menu, t: 'static-list-select' }) + menu + '</div>' + CALLOUT;
      foot = A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'share-cancel' }) + A.btn('Share with partner', { size: 'lg', off: !o.list, t: 'share-submit' });
    }
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-rp-modal ' + cls + (o.anim ? ' xb-anim' : '') + '"' + t(o.t || 'share-modal') + '>' +
        '<button class="xb-rp-modal__x">' + I('xmark') + '</button>' +
        '<div class="xb-sl__head"><h1>' + title + '</h1>' + sub + '</div>' +
        '<div class="xb-sl__body">' + body + '</div>' +
        '<div class="xb-rp-modal__foot">' + foot + '</div>' +
      '</div>';
  }

  /* ---------- account mapping ---------- */
  /* rows: [name, domain, logo, overlapsWith[], partnerScore [partner, level, +n], myPops, isCustomerOf[], isOppFor, owner] (account-mapping snapshot) */
  var AM_ROWS = [
    ['Titan Growth', 'titangrowth.com', 'titangrowth.com.jpg', ['salesforce', 'surfzer'], ['Surfzer', 'medium'], 'Open Opportunities, Whitespace Opportunities', ['Salesforce', 'Surfzer'], 'Surfzer', 'Sara Johnson'],
    ['SeKON Enterprise', 'sekon.com', 'sekon.com.jpg', ['bozala', 'microsoft'], ['Bozala', 'high'], 'Open Opportunities, Whitespace Opportunities', ['Microsoft', 'Bozala'], '--', 'Tracy Miller'],
    ['Eversource Energy', 'eversource.com', 'eversource.com.jpg', ['aws', 'holver', 'microsoft', 'salesforce'], ['Holver', 'high'], 'Customers, AMER Customers', ['AWS', 'Salesforce', 'Microsoft'], 'Holver', 'Tracy Miller'],
    ['Care2', 'care2.com', 'care2.com.jpg', ['aws', 'yaarde'], ['Yaarde', 'medium'], 'Customers, AMER Customers', ['AWS', 'Yaarde'], '--', 'Sara Johnson'],
    ['American Electric Power', 'aep.com', 'aep.com.jpg', ['aws', 'microsoft', 'salesforce', 'yaarde'], ['Yaarde', 'medium'], 'Customers, APAC Customers', ['AWS', 'Salesforce', 'Microsoft', '+1'], '--', 'Tracy Miller'],
    ['HTeaO', 'hteao.com', 'hteao.com.jpg', ['bozala', 'microsoft'], ['Bozala', 'high'], 'LATAM Customers, Whitespace Opportunities', ['Microsoft', 'Bozala'], '--', 'Bianca Lavine'],
    ['Avionte', 'avionte.com', 'avionte.com.jpg', ['aws', 'bozala', 'microsoft'], ['Bozala', 'high'], 'Whitespace Opportunities', ['AWS', 'Microsoft', 'Bozala'], '--', 'Bianca Lavine'],
    ['Kartra', 'kartra.com', 'kartra.com.jpg', ['acmeco', 'aws', 'surfzer'], ['AcmeCo', 'none', '+1'], 'Open Opportunities, Whitespace Opportunities', ['AWS', 'Surfzer'], 'AcmeCo', 'Tracy Miller'],
    ['Chime', 'chime.com', 'chime.com.jpg', ['aws', 'holver', 'microsoft', 'salesforce'], ['Holver', 'high'], 'Whitespace Opportunities', ['AWS', 'Salesforce', 'Microsoft', '+1'], '--', 'Sawyer Porter'],
    ['Genuine Parts', 'genpt.com', 'genpt.com.jpg', ['salesforce', 'yaarde'], ['Yaarde', 'medium'], 'Open Opportunities, Whitespace Opportunities', ['Salesforce', 'Yaarde'], '--', 'Bianca Lavine'],
    ['Optimizely', 'optimizely.com', 'optimizely.com.jpg', ['acmeco', 'aws', 'microsoft', 'salesforce', 'yaarde'], ['AcmeCo', 'none', '+1'], 'Open Opportunities, Whitespace Opportunities', ['AWS', 'Salesforce', 'Microsoft', '+1'], 'AcmeCo', 'Tracy Miller'],
    ['Lee Company', 'leecompany.com', 'leecompany.com.jpg', ['acmeco', 'holver', 'microsoft', 'salesforce'], ['AcmeCo', 'none', '+1'], 'Open Opportunities, LATAM Customers', ['Salesforce', 'Microsoft', '+1'], 'AcmeCo', 'Sara Johnson'],
    ['General Electric', 'ge.com', 'ge.com.jpg', ['aws', 'microsoft', 'salesforce', 'yaarde'], ['Yaarde', 'medium'], 'Customers, LATAM Customers', ['AWS', 'Salesforce', 'Microsoft'], 'Yaarde', 'Bianca Lavine'],
    ['TJX', 'tjx.com', 'tjx.com.jpg', ['aws', 'bozala', 'microsoft'], ['Bozala', 'high'], 'APAC Customers, Whitespace Opportunities', ['AWS', 'Microsoft', 'Bozala'], '--', 'Tracy Miller'],
    ['Yahoo!', 'yahoo.com', 'yahoo.com.jpg', ['aws', 'microsoft', 'salesforce', 'surfzer'], ['Surfzer', 'medium'], 'Customers, LATAM Customers', ['AWS', 'Salesforce', 'Microsoft'], 'Surfzer', 'Sawyer Porter'],
    ['ContentSquare', 'contentsquare.com', 'contentsquare.com.jpg', ['aws', 'bozala', 'holver', 'microsoft', 'salesforce'], ['Bozala', 'high', '+1'], 'Open Opportunities, Whitespace Opportunities', ['AWS', 'Salesforce', 'Microsoft', '+2'], '--', 'Sawyer Porter'],
    ['Pfizer', 'pfizer.com', 'pfizer.com.jpg', ['aws', 'microsoft', 'salesforce', 'surfzer'], ['Surfzer', 'medium'], 'Open Opportunities, Whitespace Opportunities', ['AWS', 'Salesforce', 'Microsoft', '+1'], 'Surfzer', 'Sara Johnson'],
    ['Envoy', 'envoy.com', 'envoy.com.jpg', ['aws', 'microsoft', 'salesforce'], null, 'Customers', ['AWS', 'Salesforce', 'Microsoft'], '--', 'Sara Johnson'],
    ['ProcessMaker', 'processmaker.com', 'processmaker.com.jpg', ['aws', 'holver', 'salesforce'], ['Holver', 'high'], 'Customers, Expansion Opportunities, AMER Customers', ['AWS', 'Salesforce', 'Holver'], '--', 'Bianca Lavine'],
    ['Zipwhip', 'zipwhip.com', 'zipwhip.com.jpg', ['aws', 'salesforce', 'surfzer'], ['Surfzer', 'medium'], 'Customers, Expansion Opportunities, AMER Customers', ['AWS', 'Salesforce'], 'Surfzer', 'Bianca Lavine']
  ].map(function(r){ return { name: r[0], domain: r[1], logo: r[2], overlaps: r[3], score: r[4], pops: r[5], customerOf: r[6], oppFor: r[7], owner: r[8], note: 'Add a Note' }; });
  var AM_COLS = [
    { key: 'note', label: 'Note', src: 'crowdblossom', type: 'note', sort: true, menu: true },
    { key: 'overlaps', label: 'Overlaps With', src: 'crowdblossom', type: 'overlaps', sort: true, menu: true },
    { key: 'score', label: 'Partner Score', src: 'crowdblossom', type: 'score', w: 300 },
    { key: 'pops', label: 'My Populations', src: 'crowdblossom', type: 'pops' },
    { key: 'customerOf', label: 'Is a Customer of', src: 'crowdblossom', type: 'customerOf', w: 230 },
    { key: 'oppFor', label: 'Is an Opportunity for', src: 'crowdblossom', type: 'text' },
    { key: 'owner', label: 'Account Owner Name', src: 'crowdblossom', type: 'person', sort: true, menu: true }
  ];
  function amCell(c, r){
    var w = ' style="width:' + (c.w || 200) + 'px"';
    if(c.type === 'overlaps') return '<div class="xb-rp-td"' + w + '><span class="xb-am-stack">' + (r.overlaps || []).map(function(x){ return av(x, 'sm'); }).join('') + '</span></div>';
    if(c.type === 'score'){
      if(!r.score) return '<div class="xb-rp-td xb-am-score"' + w + '><span class="xb-rp-td__t">--</span></div>';
      return '<div class="xb-rp-td xb-am-score"' + w + '><span class="xb-am-ptag xb-am-ptag--' + r.score[1] + '">' + av(slug(r.score[0])) + '<span>' + esc(r.score[0]) + '</span></span>' +
        (r.score[2] ? '<span class="xb-am-more">' + r.score[2] + '</span>' : '') + '</div>';
    }
    if(c.type === 'customerOf') return '<div class="xb-rp-td"' + w + '><span class="xb-am-cust">' + (r.customerOf || []).map(function(x){
      return /^\+/.test(x) ? '<span class="xb-am-cust__n">' + x + '</span>' : '<span class="xb-am-cust__t">' + esc(x) + '</span>';
    }).join('') + '</span></div>';
    return null;
  }
  /* quick-filter chip. c = { label, icon: 'population' | 'tag', value, open, t, popover: html shown under the chip (amChecklist / amTagList) } */
  function chip(c){
    return '<span class="xb-am-chipw"><span class="xb-am-chip' + (c.open ? ' is-open' : '') + (c.value ? '' : ' is-empty') + '"' + t(c.t || ('chip-' + slug(c.label))) + '>' + I(c.icon || 'population') +
      '<span class="xb-am-chip__k">' + esc(c.label) + '</span>' + (c.value ? '<span class="xb-am-chip__v">' + esc(c.value) + '</span>' : '') +
      (c.value ? '<span class="xb-am-chip__x"' + t((c.t || ('chip-' + slug(c.label))) + '-remove') + '>' + I('xmark') + '</span>' : I(c.open ? 'chevron-up' : 'chevron-down')) + '</span>' + (c.popover || '') + '</span>';
  }
  /* the Sort menu's column list on Account Mapping, app order (am-sort-menu snapshot) */
  var AM_SORT = [
    { key: 'record', label: 'Record', icon: 'company' }, { key: 'note', label: 'Note', icon: 'note' }, { key: 'overlaps', label: 'Overlaps With', icon: 'partner' },
    { key: 'customerOf', label: 'Is a Customer of', icon: 'population' }, { key: 'oppFor', label: 'Is an Opportunity for', icon: 'population' },
    { key: 'owner', label: 'Account Owner Name', src: 'crowdblossom' }, { key: 'country', label: 'Billing Country', src: 'crowdblossom' },
    { key: 'industry', label: 'Industry', src: 'crowdblossom' }, { key: 'employees', label: 'Employees', src: 'crowdblossom' }, { key: 'matched', label: 'Matched', icon: 'time' }
  ];
  var AM_CHIPS = [
    { label: 'My Populations', value: 'is any of 13 selected', t: 'chip-my-populations' },
    { label: 'Partner Populations', value: 'is any of 17 selected', t: 'chip-partner-populations' }
  ];
  /* Account Mapping page (main area).
     o.chips     quick-filter chips (default My Populations 13 / Partner Populations 17); add { label: 'Partner Tag', icon: 'tag', value: 'Tech Partner' }
     o.filterCount Filter badge (default chips.length)   o.filterOpen  Filter button outlined (menu open)
     o.rows / o.columns / o.total / o.pages  grid data (default 20 rows, "1 to 50 of 377")
     o.popover   html over the page (A.reports.amMenu / amChecklist)
     o.selected / o.hover  as in reportPage
     o.sort { key, dir: 'asc'|'desc', label, keep } toolbar shows "Sorted by <label>", the column arrow turns accent, rows re-ordered (keep: true leaves order)
     o.sortMenu true | { hover, scroll, columns } Sort menu open (default column list from am-sort-menu)
     o.colMenu { key, hover } column header menu open under that column
     o.scrollX px the unpinned columns are scrolled sideways (bring Account Owner Name into view: 700) */
  function accountMappingPage(o){
    o = o || {};
    var tt = o.t = o.t || {};
    var chips = o.chips || AM_CHIPS;
    var amCols = o.columns || AM_COLS, amRows = o.rows || AM_ROWS;
    if(o.sort && !o.sort.keep) amRows = sortRows(amRows, o.sort.key, o.sort.dir);
    if(o.sortMenu && !(o.sortMenu.columns)){ var sm = o.sortMenu === true ? {} : o.sortMenu, c2 = {}; for(var k in sm) c2[k] = sm[k]; if(!o.columns) c2.columns = AM_SORT; o.sortMenu = c2; }
    return '<main class="xb-rp xb-am">' +
      '<div class="xb-am-head"><div><h1>Account Mapping</h1><h2>Uncover overlaps across your entire partner ecosystem</h2></div>' + A.btn('New', { icon: 'add', t: tt.new || 'am-new' }) + '</div>' +
      '<div class="xb-am-tools"><div class="xb-rp-bar">' +
        sortBtn(o, amCols) +
        fbtn('Filter', 'filter', { count: o.filterCount == null ? chips.length : o.filterCount, active: true, open: o.filterOpen, t: tt.filter || 'filter' }) +
        fbtn('Columns', 'columns', { t: tt.columns || 'columns' }) +
        '<span class="xb-rp-bar__r"><span class="xb-am-score-sel"' + t(tt.partnerScore || 'partner-score-select') + '><span>Select partner score</span>' + I('chevron-down') + '</span>' +
          actionsBtn({ t: tt.actions || 'actions' }) + A.btn('Share', { size: 'sm', kind: 'neutral', off: true, t: tt.share || 'share' }) +
          A.btn('Save as new List', { size: 'sm', t: tt.saveAsList || 'save-as-new-list' }) + '</span></div>' +
        (chips.length ? '<div class="xb-am-chips">' + chips.map(chip).join('') + '<button class="xb-am-removeall"' + t(tt.removeAll || 'remove-all') + '>Remove all</button></div>' : '') +
      '</div>' +
      grid({ columns: amCols, rows: amRows, cell: amCell, selected: o.selected || [], hover: o.hover, allState: (o.selected || []).length ? 'mixed' : false,
        total: o.total == null ? 377 : o.total, pages: o.pages, page: o.page, sort: o.sort, scrollX: o.scrollX, t: tt }) +
      (o.sortMenu ? sortMenu(sortMenuOpts(o, amCols, 152)) : '') +
      (o.colMenu ? colMenu(colMenuOpts(o, amCols, chips.length ? 216 : 184)) : '') +
      (o.popover || '') +
    '</main>';
  }
  /* Filter menu popovers anchored under the Filter button.
     o.level 'sources' (Data Sources list) | 'crossbeam' (Crossbeam submenu) ; o.selected labels with a check ; o.hover label */
  function amMenu(o){
    o = o || {};
    var body;
    if(o.level === 'crossbeam'){
      var items = o.items || [{ label: 'My Populations', icon: 'population' }, { label: 'Partner Populations', icon: 'population' }, { label: 'Partner Tag', icon: 'tag' }];
      var sel = o.selected || ['My Populations', 'Partner Populations'];
      body = '<div class="xb-am-crumb"><button class="xb-rp-xsbtn xb-rp-xsbtn--ghost"' + t('menu-back') + '>' + I('chevron-left') + '<span>Crossbeam</span></button></div>' +
        '<div class="xb-rp-pop__search">' + search('Search', 'menu-search') + '</div>' +
        '<ul class="xb-rp-opts">' + items.map(function(it){
          var on = sel.indexOf(it.label) > -1;
          return '<li class="xb-rp-opt' + (on ? ' is-sel' : '') + (o.hover === it.label ? ' is-hover' : '') + '"' + t('menu-' + slug(it.label)) + '>' + I(it.icon, 'xb-am-opt-i') + '<span class="xb-rp-opt__l">' + esc(it.label) + '</span>' + (on ? I('check', 'xb-am-opt-c') : '') + '</li>';
        }).join('') + '</ul>';
    } else {
      var srcs = o.sources || [{ label: 'Crossbeam', logo: 'crossbeam', n: 3 }, { label: 'Salesforce', logo: 'salesforce', n: 90 }, { label: 'CrossbeamTemplate', logo: 'csv', n: 8 }];
      body = '<div class="xb-rp-pop__search">' + search('Search', 'menu-search') + '</div>' +
        '<ul class="xb-rp-opts"><li class="xb-rp-opts__g">Data Sources</li>' + srcs.map(function(s, i){
          return '<li class="xb-rp-opt' + ((o.hover == null ? i === 0 : o.hover === s.label) ? ' is-act' : '') + '"' + t('source-' + slug(s.label)) + '>' + av(s.logo) + '<span class="xb-rp-opt__l">' + esc(s.label) + '</span>' + count(s.n) + '<i class="xb-am-dot">' + I('chevron-right') + '</i></li>';
        }).join('') + '</ul>';
    }
    return '<div class="xb-rp-pop xb-am-menu xb-anim-fade"' + t(o.t || 'filter-menu') + ' style="left:97px;top:' + (o.top || 192) + 'px">' + body + '</div>';
  }
  /* Populations checklist popover under a chip (My Populations / Partner Populations).
     o.title 'Populations' | 'Partner Populations' ; o.groups [{label, n, checked}] ; o.all ('mixed' | true | false) shows the All Partners row.
     Pass it as a chip's popover so it sits under that chip (16px below). */
  function amChecklist(o){
    o = o || {};
    var groups = o.groups || [{ label: 'Customers', n: 7, checked: true }, { label: 'Prospects', n: 0 }, { label: 'Open Opportunities', n: 6, checked: true }, { label: 'Other', n: 0 }];
    var rows = (o.all != null ? '<div class="xb-am-tree__row xb-am-tree__row--all"' + t('pop-all-partners') + '>' + cb(o.all) + '<p>All Partners</p></div>' : '') +
      groups.map(function(g){ return '<div class="xb-am-tree__row"' + t('pop-' + slug(g.label)) + '><span class="xb-cc-tog">' + I('chevron-right') + '</span>' + cb(!!g.checked) + '<p>' + esc(g.label) + '</p>' + count(g.n) + '</div>'; }).join('');
    return '<div class="xb-rp-pop xb-am-check xb-anim-fade"' + t(o.t || 'populations-popover') + ' style="left:' + (o.left || 0) + 'px;top:' + (o.top || 40) + 'px">' +
      '<div class="xb-am-check__op"><span>' + esc(o.title || 'Populations') + '</span><span class="xb-am-op">is any of' + I('chevron-down') + '</span></div>' +
      '<div class="xb-am-check__search">' + search('Search populations', 'populations-search') + '</div>' +
      '<div class="xb-am-tree">' + rows + '</div>' +
      '<div class="xb-am-convert"><span class="xb-rp-opt"' + t('convert-advanced') + '>' + I('cycle') + '<span class="xb-rp-opt__l">Convert to advanced filter</span></span></div>' +
    '</div>';
  }
  /* Partner Tag checklist popover (pass as the Partner Tag chip's popover). o.tags [names] o.checked [names] */
  var TAGS = ['Tech Partner', 'active', 'APAC', 'Authorized Partner', 'autotag_test', 'Channel Partner', 'dormant', 'EMEA', 'Exploring Integration', 'Gold Tier', 'High Lead Conversion', 'ISV', 'LATAM'];
  function amTagList(o){
    o = o || {};
    var checked = o.checked || [];
    return '<div class="xb-rp-pop xb-am-tags xb-anim-fade"' + t(o.t || 'partner-tag-popover') + ' style="left:' + (o.left || 0) + 'px;top:' + (o.top || 40) + 'px">' +
      '<div class="xb-rp-pop__search">' + search('Search', 'tag-search') + '</div>' +
      '<ul class="xb-rp-opts xb-rp-opts--cb xb-am-tags__list">' + (o.tags || TAGS).slice(0, 8).map(function(n){
        return '<li class="xb-rp-opt' + (o.hover === n ? ' is-hover' : '') + '"' + t('tag-' + slug(n)) + '>' + cb(checked.indexOf(n) > -1) + '<span class="xb-rp-opt__l">' + esc(n) + '</span></li>';
      }).join('') + '</ul>' +
      '<div class="xb-am-convert"><span class="xb-rp-opt"' + t('convert-advanced') + '>' + I('cycle') + '<span class="xb-rp-opt__l">Convert to advanced filter</span></span></div>' +
    '</div>';
  }

  A.reports = {
    reportPage: reportPage, grid: grid, filterPanel: filterPanel, fieldPicker: fieldPicker, optionsList: optionsList,
    regionGroup: regionGroup, ownerGroup: ownerGroup, CROSSBEAM_GROUP: CROSSBEAM_GROUP,
    columnsModal: columnsModal, shareModal: shareModal,
    accountMappingPage: accountMappingPage, amMenu: amMenu, amChecklist: amChecklist, amTagList: amTagList, chip: chip,
    COLS: COLS, PROSPECTS: PROSPECTS, APAC: APAC, AM_ROWS: AM_ROWS, AM_COLS: AM_COLS, OWNERS: OWNERS, TAGS: TAGS, LISTS: LISTS,
    PARTNER_FIELDS: PARTNER_FIELDS, ORGANIZE: ORGANIZE, logo: src, avatar: av, checkbox: cb,
    sortMenu: sortMenu, colMenu: colMenu, sortRows: sortRows, sortColumns: sortColumns, AM_SORT: AM_SORT, PARTNER_USERS: PARTNER_USERS
  };

  /* ---------- gallery ---------- */
  var SB = function(){ return A.sidebar({ group: 'partners', active: '' }); };
  var SB_AM = function(){ return A.sidebar({ group: 'partners', active: 'Account Mapping' }); };
  var PT = "CrowdBlossom's Prospects vs. Bozala's Customers";
  var G = function(name, fn){ A.gallery('Reports', name, fn, { w: 1280, h: 800 }); };
  G('Report page: Prospects vs. Customers, 80 results', function(){ return SB() + reportPage({ title: PT, total: 80 }); });
  G('Report page: row hover with Open button', function(){ return SB() + reportPage({ title: PT, total: 83, hover: 0 }); });
  G('Report page: 1 record selected, Share with partner bar', function(){ return SB() + reportPage({ title: PT, total: 83, selected: [0], locked: true }); });
  G('Report page: filtered to 18 results (Region is EMEA)', function(){ return SB() + reportPage({ title: PT, rows: PROSPECTS.slice(0, 18), total: 18, filterCount: 3 }); });
  G('Report page: filtered to 4 results (Sawyer Porter)', function(){ return SB() + reportPage({ title: PT, rows: PROSPECTS.filter(function(r){ return r.owner === 'Sawyer Porter'; }).slice(0, 4), total: 4, filterCount: 4 }); });
  G('Report page: Customers vs. Customers, APAC (27)', function(){ return SB() + reportPage({ title: "CrowdBlossom's Customers vs. Bozala's Customers", rows: APAC, total: 27, columns: ['note', 'pops', 'owner', 'b_email', 'b_owner', 'country', 'industry', 'employees'] }); });
  G('Report page: Sales Stage and Region columns added', function(){ return SB() + reportPage({ title: PT, total: 80, columns: ['note', 'pops', 'owner', 'b_owner', 'b_email', 'b_region', 'country', 'industry', 'employees', 'stage'],
    rows: PROSPECTS.map(function(r, i){ var c = Object.assign({}, r); c.b_region = ['EMEA', 'AMER', 'APAC', 'EMEA', 'LATAM'][i % 5]; c.stage = ['Discovery', 'Qualification', 'Proposal', 'Negotiation'][i % 4]; return c; }) }); });
  var FP = function(o){ return SB() + reportPage({ title: PT, total: 80, open: 'filter', popover: filterPanel(o) }); };
  G('Filter panel: My Fields (Crossbeam populations) and empty Bozala section', function(){ return FP({}); });
  G('Filter panel: Bozala field picker open', function(){ return FP({ picker: 'partner', pickerHover: 'Account.Region' }); });
  G('Filter panel: Region row, empty value (Apply disabled)', function(){ return FP({ applyOff: true, partner: { title: 'Bozala', logo: 'bozala', groups: [regionGroup([])] } }); });
  G('Filter panel: Region is EMEA', function(){ return FP({ partner: { title: 'Bozala', logo: 'bozala', groups: [regionGroup(['EMEA'])] } }); });
  G('Filter panel: Account Owner Name row, Select options', function(){ return FP({ applyOff: true, my: { groups: [CROSSBEAM_GROUP, ownerGroup([])] }, partner: { title: 'Bozala', logo: 'bozala', groups: [regionGroup(['EMEA'])] } }); });
  G('Filter panel: Account Owner Name options open', function(){ return FP({ applyOff: true, my: { groups: [CROSSBEAM_GROUP, ownerGroup([], { open: true })] }, partner: { title: 'Bozala', logo: 'bozala', groups: [regionGroup(['EMEA'])] }, owner: { checked: [] } }); });
  G('Filter panel: Sawyer Porter selected', function(){ return FP({ my: { groups: [CROSSBEAM_GROUP, ownerGroup(['Sawyer Porter'], { open: true })] }, partner: { title: 'Bozala', logo: 'bozala', groups: [regionGroup(['EMEA'])] }, owner: { checked: ['Sawyer Porter'], first: 13 } }); });
  var CM = function(o){ return SB() + reportPage({ title: PT, total: 83, open: 'columns' }) + columnsModal(o); };
  G('Configure Columns: collapsed', function(){ return CM({}); });
  G('Configure Columns: CrowdBlossom expanded', function(){ return CM({ open: { crowdblossom: true } }); });
  G('Configure Columns: Opportunity expanded (enabled)', function(){ return CM({ open: { crowdblossom: true, cbOpportunity: true } }); });
  G('Configure Columns: Sales Stage checked and added', function(){ return CM({ open: { crowdblossom: true, cbOpportunity: true }, checked: ['cb.Opportunity.Sales Stage'], treeScroll: 330, listScroll: 0,
    columns: ORGANIZE.slice(0, 8).concat([{ label: 'Sales Stage', src: 'crowdblossom' }, { label: 'Matched' }]) }); });
  G('Configure Columns: Bozala Account expanded', function(){ return CM({ open: { bozala: true, bzAccount: true }, checked: ['cb.Opportunity.Sales Stage'], columns: ORGANIZE.slice(0, 8).concat([{ label: 'Sales Stage', src: 'crowdblossom' }, { label: 'Matched' }]) }); });
  G('Configure Columns: Region checked, columns reordered', function(){ return CM({ open: { bozala: true, bzAccount: true }, checked: ['cb.Opportunity.Sales Stage', 'bz.Account.Region'], treeScroll: 120, listScroll: 100,
    columns: ORGANIZE.slice(0, 5).concat([{ label: 'Region', src: 'bozala' }], ORGANIZE.slice(5, 8), [{ label: 'Sales Stage', src: 'crowdblossom' }, { label: 'Matched' }]) }); });
  G('Configure Columns: Opportunity disabled (live org)', function(){ return CM({ open: { crowdblossom: true, cbOpportunity: true }, oppOff: true }); });
  var SH = function(o){ return SB() + reportPage({ title: PT, total: 83, selected: [0], locked: true }) + shareModal(o); };
  G('Share: Add records to a Static List', function(){ return SH({}); });
  G('Share: Static List menu open', function(){ return SH({ menu: true }); });
  G('Share: Create a Static List (empty)', function(){ return SH({ step: 'create', partner: 'Bozala' }); });
  G('Share: Create a Static List (filled)', function(){ return SH({ step: 'create', partner: 'Bozala', user: { name: 'Matt Brewer' }, name: 'CrowdBlossom & Bozala Oct 2026' }); });
  G('Account Mapping: page with My / Partner Populations chips', function(){ return SB_AM() + accountMappingPage({}); });
  G('Account Mapping: Filter menu, Data Sources', function(){ return SB_AM() + accountMappingPage({ filterOpen: true, popover: amMenu({}) }); });
  G('Account Mapping: Filter menu, Crossbeam', function(){ return SB_AM() + accountMappingPage({ filterOpen: true, popover: amMenu({ level: 'crossbeam' }) }); });
  G('Account Mapping: My Populations checklist', function(){ return SB_AM() + accountMappingPage({ chips: [{ label: 'My Populations', value: 'is any of 13 selected', open: true, popover: amChecklist({}) }, AM_CHIPS[1]] }); });
  G('Account Mapping: Partner Populations checklist, Customers only', function(){ return SB_AM() + accountMappingPage({ chips: [{ label: 'My Populations', value: 'is any of 3 selected' }, { label: 'Partner Populations', value: 'is any of 12 selected', open: true,
    popover: amChecklist({ title: 'Partner Populations', all: 'mixed', groups: [{ label: 'Customers', n: 12, checked: true }, { label: 'Prospects', n: 0 }, { label: 'Open Opportunities', n: 5 }, { label: 'Other', n: 4 }] }) }] }); });
  G('Account Mapping: Partner Tag chip open', function(){ return SB_AM() + accountMappingPage({ chips: [{ label: 'My Populations', value: 'is any of 3 selected' }, { label: 'Partner Populations', value: 'is any of 12 selected' }, { label: 'Partner Tag', icon: 'tag', open: true, popover: amTagList({}) }], filterCount: 3 }); });
  G('Account Mapping: Partner Tag is Tech Partner', function(){ return SB_AM() + accountMappingPage({ chips: [{ label: 'My Populations', value: 'is any of 3 selected' }, { label: 'Partner Populations', value: 'is any of 12 selected' }, { label: 'Partner Tag', icon: 'tag', value: 'Tech Partner', open: true, popover: amTagList({ checked: ['Tech Partner'] }) }], filterCount: 3 }); });
  /* ---- Round 3: sort (am-sorted, am-sort-menu snapshots) ---- */
  var OWNER = { key: 'owner', dir: 'asc' };
  G('Account Mapping: sorted by Account Owner Name', function(){ return SB_AM() + accountMappingPage({ sort: OWNER }); });
  G('Account Mapping: Sort menu open (Account Owner Name, Ascending)', function(){ return SB_AM() + accountMappingPage({ sort: OWNER, sortMenu: true }); });
  G('Account Mapping: Sort menu open, Descending hovered', function(){ return SB_AM() + accountMappingPage({ sort: OWNER, sortMenu: { hover: 'desc' } }); });
  G('Account Mapping: sorted by Account Owner Name descending', function(){ return SB_AM() + accountMappingPage({ sort: { key: 'owner', dir: 'desc' } }); });
  G('Account Mapping: column menu open (Account Owner Name)', function(){ return SB_AM() + accountMappingPage({ scrollX: 700, colMenu: { key: 'owner', hover: 'asc' } }); });
  G('Report page: Sort menu open (unsorted)', function(){ return SB() + reportPage({ title: PT, total: 80, sortMenu: { hover: 'industry' } }); });
  G('Report page: sorted by Industry ascending', function(){ return SB() + reportPage({ title: PT, total: 80, sort: { key: 'industry', dir: 'asc' } }); });
  G('Report page: Sort menu, Industry sorted, Descending hovered', function(){ return SB() + reportPage({ title: PT, total: 80, sort: { key: 'industry', dir: 'asc' }, sortMenu: { hover: 'desc' } }); });
})();
