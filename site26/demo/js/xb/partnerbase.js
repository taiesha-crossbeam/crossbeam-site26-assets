/* ============================================================
   APP AREA: PARTNERBASE (js/xb/partnerbase.js)
   Full recreation of partnerbase.com (Crossbeam's public partnerships
   directory) as it is live on Oct 14 2026: home hero with the company
   search dropdown, a company page (/hubspot) with its Partner List
   table, and a partnership page (/google/hubspot) with Shared Partners.
   Sources: reference/snapshots/pb-home, pb-search-dd, pb-hubspot and the
   live pages (curl + computed styles at a 1280px viewport). The 2023
   Navattic captures (reference/navattic/r3/shots/partnerbase-overview)
   only tell which states the tour shows; the live site wins.
   The canvas IS the browser viewport (1280 x 800): the site is laid out
   at its real 1280px breakpoint, nothing is scaled.
   Not on the live site any more (so not built): the in-list partner
   search, the filter dropdowns, the expandable partner rows and the
   company-profile "General Info / Partnership Info" blocks of the 2023
   captures. "Details" now opens the partnership page.
   The yellow/dark AI Summit promo bar at the top of the site is
   temporary and never built.

   Exports (window.XBApp.partnerbase):
     home(o)        o.query (text in the hero search, '' = placeholder)
                    o.dropdown (true: quick-search results open)
                    o.hover (result slug highlighted, e.g. 'hubspot')
                    o.focus (true: yellow focus ring + caret in the input)
                    o.results (override [{name, slug, logo, partners}])
     company(o)     o.slug ('hubspot') ; o.scroll (px, or 'list' = Partner List at top)
                    o.hover (row slug, e.g. 'google') ; o.hoverLink ('details'|'source'|'name')
                    o.rows (override partner rows) ; o.search (navbar search text)
     partnership(o) o.a ('google'), o.b ('hubspot') ; o.scroll (px, or 'shared')
                    o.hover (shared row slug) ; o.hoverLink ('view')
   data-t ids: pb-search (hero search row), pb-search-input, pb-search-button,
     pb-nav-search, pb-dropdown, pb-result-<slug>, pb-company-<slug> (company
     header), pb-partner-count, pb-partner-list, pb-row-<slug>,
     pb-name-<slug>, pb-details-<slug>, pb-source-<slug>, pb-load-more,
     pb-partnership, pb-company-a / pb-company-b, pb-view-<slug>,
     pb-partnership-type, pb-partnership-stats, pb-shared-count,
     pb-shared-partners, pb-shared-<slug>, pb-trace-cta.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, t = A.t;
  var R = (document.body.getAttribute('data-root') || '');

  /* literal paths so tools/build_demo_artifact.py can inline them */
  var IMG = {
    logoLight: R + 'assets/app/partnerbase/partnerbase-logo-dark.svg', /* navy wordmark, white navbar */
    logoDark: R + 'assets/app/partnerbase/partnerbase-logo.svg',       /* white wordmark, navy navbar */
    heroLines: R + 'assets/app/partnerbase/hero-lines.svg',
    funLines: R + 'assets/app/partnerbase/fun-lines__intro.svg',
    fallback: R + 'assets/app/partnerbase/company-fallback.svg'
  };
  /* company logos: the files the site serves at partnerbase.com/api/logo/<domain> */
  var LOGO = {
    'google.com': R + 'assets/app/partnerbase/logos/google.com.png',
    'microsoft.com': R + 'assets/app/partnerbase/logos/microsoft.com.png',
    'amazonaws.cn': R + 'assets/app/partnerbase/logos/amazonaws.cn.png',
    'salesforce.com': R + 'assets/app/partnerbase/logos/salesforce.com.png',
    'shopify.com': R + 'assets/app/partnerbase/logos/shopify.com.png',
    'slack.com': R + 'assets/app/partnerbase/logos/slack.com.png',
    'zapier.com': R + 'assets/app/partnerbase/logos/zapier.com.png',
    'xero.com': R + 'assets/app/partnerbase/logos/xero.com.png',
    'facebook.com': R + 'assets/app/partnerbase/logos/facebook.com.png',
    'linkedin.com': R + 'assets/app/partnerbase/logos/linkedin.com.png',
    'amazon.com': R + 'assets/app/partnerbase/logos/amazon.com.png',
    'stripe.com': R + 'assets/app/partnerbase/logos/stripe.com.png',
    'meta.com': R + 'assets/app/partnerbase/logos/meta.com.png',
    'bigcommerce.com': R + 'assets/app/partnerbase/logos/bigcommerce.com.png',
    'wufoo.com': R + 'assets/app/partnerbase/logos/wufoo.com.png',
    'mailchimp.com': R + 'assets/app/partnerbase/logos/mailchimp.com.png',
    'cloud.google.com': R + 'assets/app/partnerbase/logos/cloud.google.com.png',
    'zendesk.com': R + 'assets/app/partnerbase/logos/zendesk.com.png',
    'hubspot.com': R + 'assets/app/partnerbase/logos/hubspot.com.png',
    'crossbeam.com': R + 'assets/app/partnerbase/logos/crossbeam.com.png',
    'psdtohubspot.com': R + 'assets/app/partnerbase/logos/psdtohubspot.com.png',
    'guepard.tech': R + 'assets/app/partnerbase/logos/guepard.tech.png',
    'academy.hubspot.com': R + 'assets/app/partnerbase/logos/academy.hubspot.com.png',
    'markestac.com': R + 'assets/app/partnerbase/logos/markestac.com.png',
    'eduhubspot.com': R + 'assets/app/partnerbase/logos/eduhubspot.com.png',
    'hubspotemail.net': R + 'assets/app/partnerbase/logos/hubspotemail.net.png',
    'hubspotero.com': R + 'assets/app/partnerbase/logos/hubspotero.com.png'
  };
  function logo(domain){ return LOGO[domain] || IMG.fallback; }

  /* the site's own fonts (partnerbase.com/static/fonts, WOFF unpacked to sfnt so the
     artifact builder inlines them; the Commuters file is CFF-flavoured OpenType).
     Only these weights exist on the site; 600/700 are synthesised there too. */
  (function fonts(){
    if (document.getElementById('xb-pb-fonts')) return;
    var s = document.createElement('style');
    s.id = 'xb-pb-fonts';
    s.textContent = '';
    document.head.appendChild(s);
  })();

  /* Font Awesome 6.5.1 solid paths (cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.1/svgs/solid/*.svg) */
  var FA = {
    search: [512, 'M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z'],
    globe: [512, 'M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z'],
    flag: [448, 'M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32V64 368 480c0 17.7 14.3 32 32 32s32-14.3 32-32V352l64.3-16.1c41.1-10.3 84.6-5.5 122.5 13.4c44.2 22.1 95.5 24.8 141.7 7.4l34.7-13c12.5-4.7 20.8-16.6 20.8-30V66.1c0-23-24.2-38-44.8-27.7l-9.6 4.8c-46.3 23.2-100.8 23.2-147.1 0c-35.1-17.6-75.4-22-113.5-12.5L64 48V32z'],
    ext: [512, 'M352 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9L370.7 96 201.4 265.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L416 141.3l41.4 41.4c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6V32c0-17.7-14.3-32-32-32H352zM80 32C35.8 32 0 67.8 0 112V432c0 44.2 35.8 80 80 80H400c44.2 0 80-35.8 80-80V320c0-17.7-14.3-32-32-32s-32 14.3-32 32V432c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16H192c17.7 0 32-14.3 32-32s-14.3-32-32-32H80z'],
    calendar: [448, 'M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z'],
    handshake: [640, 'M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L512 316.8V128h-.7l-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48V352h28.2l91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123zM16 128c-8.8 0-16 7.2-16 16V352c0 17.7 14.3 32 32 32H64c17.7 0 32-14.3 32-32V128H16zM48 320a16 16 0 1 1 0 32 16 16 0 1 1 0-32zM544 128V352c0 17.7 14.3 32 32 32h32c17.7 0 32-14.3 32-32V144c0-8.8-7.2-16-16-16H544zm32 208a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z']
  };
  function fa(name){
    var g = FA[name];
    return '<svg class="xb-pb-fa" viewBox="0 0 ' + g[0] + ' 512" style="width:' + (g[0] / 512) + 'em" aria-hidden="true"><path d="' + g[1] + '"/></svg>';
  }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- data (live site, Oct 14 2026) ---------- */
  var ND = '\u2013'; /* the site writes employee ranges with an en dash, e.g. 5001-10000 */
  var COMPANY = {
    hubspot: { name: 'HubSpot', domain: 'hubspot.com', partners: '5,089', employees: '5001' + ND + '10000', industry: 'Software & Tech', location: 'US', stack: 'crossbeam.com' },
    google: { name: 'Google', domain: 'google.com', partners: '8,862', employees: '10,001+', industry: 'Software & Tech', location: 'US' }
  };
  /* HubSpot's Partner List, first rows in site order: [name, slug, domain, type, employees, industry, has Source Link] */
  var HS_ROWS = [
    ['Google', 'google', 'google.com', 'technology', '10,001+', 'Software & Tech', 1],
    ['Microsoft', 'microsoft', 'microsoft.com', 'technology', '10,001+', 'Software & Tech', 1],
    ['Amazon Web Services', 'amazon-web-services', 'amazonaws.cn', 'technology', '10,001+', 'Software & Tech', 0],
    ['Salesforce', 'salesforce', 'salesforce.com', 'technology', '10,001+', 'Software & Tech', 1],
    ['Shopify', 'shopify', 'shopify.com', 'technology', '5001' + ND + '10000', 'Retail & Consumer', 0],
    ['Slack', 'slack', 'slack.com', 'technology', '1001' + ND + '5000', 'Software & Tech', 1],
    ['Zapier', 'zapier', 'zapier.com', 'technology', '501' + ND + '1000', 'Software & Tech', 1],
    ['Xero', 'xero', 'xero.com', 'technology', '5001' + ND + '10000', 'Software & Tech', 0],
    ['Facebook', 'facebook', 'facebook.com', 'technology', '10,001+', 'Software & Tech', 1],
    ['LinkedIn', 'linkedin', 'linkedin.com', 'technology', '5001' + ND + '10000', 'Software & Tech', 1],
    ['Amazon', 'amazon', 'amazon.com', 'technology', '10,001+', 'Retail & Consumer', 1],
    ['Stripe', 'stripe', 'stripe.com', 'technology', '5001' + ND + '10000', 'Financial Services', 0],
    ['Meta Platforms', 'meta-platforms', 'meta.com', 'technology', '10,001+', 'Software & Tech', 0],
    ['Commerce.com, Inc.', 'bigcommerce', 'bigcommerce.com', 'technology', '1001' + ND + '5000', 'Software & Tech', 0],
    ['Wufoo', 'wufoo', 'wufoo.com', 'channel', '11' + ND + '50', 'Software & Tech', 1],
    ['Mailchimp', 'mailchimp', 'mailchimp.com', 'technology', '501' + ND + '1000', 'Software & Tech', 0],
    ['Google Cloud', 'google-cloud', 'cloud.google.com', 'technology', '10,001+', 'Software & Tech', 1],
    ['Zendesk', 'zendesk', 'zendesk.com', 'technology', '5001' + ND + '10000', 'Software & Tech', 1]
  ];
  /* Google + HubSpot shared partners: [name, slug, domain, employees, industry, partners] */
  var SHARED = [
    ['Microsoft', 'microsoft', 'microsoft.com', '10,001+', 'Software & Tech', '8,353'],
    ['Amazon Web Services', 'amazon-web-services', 'amazonaws.cn', '10,001+', 'Software & Tech', '6,872'],
    ['Salesforce', 'salesforce', 'salesforce.com', '10,001+', 'Software & Tech', '6,706'],
    ['Shopify', 'shopify', 'shopify.com', '5001' + ND + '10000', 'Retail & Consumer', '3,546'],
    ['Slack', 'slack', 'slack.com', '1001' + ND + '5000', 'Software & Tech', '3,509'],
    ['Zapier', 'zapier', 'zapier.com', '501' + ND + '1000', 'Software & Tech', '3,261'],
    ['Xero', 'xero', 'xero.com', '5001' + ND + '10000', 'Software & Tech', '2,956'],
    ['Facebook', 'facebook', 'facebook.com', '10,001+', 'Software & Tech', '2,899'],
    ['LinkedIn', 'linkedin', 'linkedin.com', '5001' + ND + '10000', 'Software & Tech', '2,850'],
    ['Amazon', 'amazon', 'amazon.com', '10,001+', 'Retail & Consumer', '2,778'],
    ['Stripe', 'stripe', 'stripe.com', '5001' + ND + '10000', 'Financial Services', '2,461'],
    ['Meta Platforms', 'meta-platforms', 'meta.com', '10,001+', 'Software & Tech', '2,040'],
    ['Commerce.com, Inc.', 'bigcommerce', 'bigcommerce.com', '1001' + ND + '5000', 'Software & Tech', '1,945'],
    ['Wufoo', 'wufoo', 'wufoo.com', '11' + ND + '50', 'Software & Tech', '1,877'],
    ['Mailchimp', 'mailchimp', 'mailchimp.com', '501' + ND + '1000', 'Software & Tech', '1,785'],
    ['Google Cloud', 'google-cloud', 'cloud.google.com', '10,001+', 'Software & Tech', '1,737']
  ];
  /* quick-search results for "HubSpot" (pb-search-dd) */
  var RESULTS = [
    { name: 'HubSpot', slug: 'hubspot', logo: 'hubspot.com', partners: '5,089 partners' },
    { name: 'PSDtoHUBSPOT', slug: 'psdtohubspot', logo: 'psdtohubspot.com', partners: '6 partners' },
    { name: 'Gu\u00e9pard - Experts HubSpot', slug: 'guepard-experts-hubspot', logo: 'guepard.tech', partners: '2 partners' },
    { name: 'HubSpot Academy', slug: 'hubspot-academy', logo: 'academy.hubspot.com', partners: '2 partners' },
    { name: 'A Complete HubSpot Agency - MarkeStac', slug: 'a-complete-hubspot-agency-markestac', logo: 'markestac.com', partners: '0 partners' },
    { name: 'EduHubSpot', slug: 'eduhubspot', logo: 'eduhubspot.com', partners: '0 partners' },
    { name: 'hubspotemail.net', slug: 'hubspotemailnet', logo: 'hubspotemail.net', partners: '0 partners' },
    { name: 'Hubspotero', slug: 'hubspotero', logo: 'hubspotero.com', partners: '0 partners' }
  ];
  var PARTNERSHIP = { 'google/hubspot': { type: 'technology', first: '2026-02-24', shared: '1,728', source: true } };

  /* ---------- shell ---------- */
  function quickSearch(o){
    /* o.value, o.ph, o.hero, o.focus, o.dropdown (html), o.t */
    var val = o.value ? esc(o.value) + (o.focus ? '<span class="xb-pb-qs__caret"></span>' : '') : (o.focus ? '<span class="xb-pb-qs__caret" style="margin:0 1px 0 0"></span>' : '') + esc(o.ph);
    var input = '<div class="xb-pb-qs__field"><i class="xb-pb-qs__icon">' + fa('search') + '</i>' +
      '<div class="xb-pb-qs__input' + (o.value ? '' : ' is-ph') + (o.focus ? ' is-focus' : '') + '"' + t(o.tInput) + '>' + val + '</div></div>';
    if (!o.hero) return '<div class="xb-pb-qs" style="width:260px"' + t(o.t) + '>' + input + (o.dropdown || '') + '</div>';
    return '<div class="xb-pb-qs xb-pb-qs--hero"><div class="xb-pb-qs__row"' + t(o.t) + '>' + input +
      '<span class="xb-pb-btn"' + t('pb-search-button') + '>Search</span></div>' + (o.dropdown || '') + '</div>';
  }
  function nav(o){
    o = o || {};
    return '<div class="xb-pb-nav"><div class="xb-pb-nav__main">' +
      '<span class="xb-pb-nav__logo"><img src="' + (o.dark ? IMG.logoDark : IMG.logoLight) + '" alt="Partnerbase"></span>' +
      '<div class="xb-pb-nav__search">' + quickSearch({ value: o.search, ph: 'Search companies...', t: 'pb-nav-search' }) + '</div>' +
      '<div class="xb-pb-nav__spacer"></div>' +
      ['My Lists', 'Browse', 'Partner Tech Stack', 'About', 'Log In'].map(function(l){ return '<span class="xb-pb-navitem">' + l + '</span>'; }).join('') +
      '<span class="xb-pb-navitem xb-pb-navitem--button">Sign Up</span>' +
      '</div><div class="xb-pb-nav__divider"></div></div>';
  }
  function page(o, body){
    return '<div class="xb-pb' + (o.dark ? ' xb-pb--dark' : '') + '">' + nav(o) +
      '<div class="xb-pb-doc" style="transform:translateY(-' + (o.scrollPx || 0) + 'px)">' + body + '</div></div>';
  }
  function crumbs(items){
    return '<div class="xb-pb-wrap"><div class="xb-pb-crumbs">' + items.map(function(c, i){
      return (i ? '<span aria-hidden="true">/</span>' : '') + '<span' + (i === items.length - 1 ? ' class="xb-pb-crumbs__cur"' : '') + '>' + esc(c) + '</span>';
    }).join('') + '</div></div>';
  }
  /* column widths as the live table lays them out at 1280 (auto layout over all 50 rows, which the
     recreation does not carry), read from the live screenshot; th stay left-aligned like the site
     (.data-table th{text-align:left} beats Tailwind's .text-right there) */
  function cols(w){ return '<colgroup>' + w.map(function(x){ return '<col style="width:' + x + 'px">'; }).join('') + '</colgroup>'; }
  function badge(type){ return '<span class="xb-pb-badge xb-pb-badge--' + type + '">' + (type === 'channel' ? 'Channel' : 'Technology') + '</span>'; }

  /* ---------- HOME ---------- */
  function home(o){
    o = o || {};
    var dd = '';
    if (o.dropdown) {
      dd = '<div class="xb-pb-dd"' + t('pb-dropdown') + '>' + (o.results || RESULTS).map(function(r){
        return '<div class="xb-pb-dd__item' + (o.hover === r.slug ? ' is-hover' : '') + '"' + t('pb-result-' + r.slug) + '>' +
          '<img src="' + logo(r.logo) + '" alt=""><div class="xb-pb-dd__text"><div class="xb-pb-dd__name">' + esc(r.name) + '</div>' +
          '<div class="xb-pb-dd__sub">' + esc(r.partners) + '</div></div></div>';
      }).join('') + '</div>';
    }
    var hero = '<section class="xb-pb-hero" style="background-image:url(\'' + IMG.funLines + '\')">' +
      '<div class="xb-pb-hero__content">' +
        '<div class="xb-pb-hero__h1">Grow your ecosystem, grow your revenue potential</div>' +
        '<p class="xb-pb-hero__sub">Partnerbase is your launchpad for Ecosystem-Led Growth. Find new partnerships in the world\'s largest database of partnerships and open up new revenue channels for your business.</p>' +
        '<div class="xb-pb-hero__cta">' +
          quickSearch({ hero: true, value: o.query, ph: 'Search for a company...', focus: o.focus, dropdown: dd, t: 'pb-search', tInput: 'pb-search-input' }) +
          '<p class="xb-pb-note">Need partnership data at scale? <a>Join Trace for Free</a>.</p>' +
        '</div>' +
      '</div>' +
      '<img class="xb-pb-hero__img" src="' + IMG.heroLines + '" alt="" aria-hidden="true">' +
    '</section>';
    return page({ dark: true }, hero);
  }

  /* ---------- COMPANY PAGE ---------- */
  var COMPANY_LIST_TOP = 335; /* y of the Partner List section in the document (breadcrumb 32 + header 303) */
  function company(o){
    o = o || {};
    var slug = o.slug || 'hubspot', c = COMPANY[slug] || COMPANY.hubspot;
    var rows = o.rows || HS_ROWS;
    var head = '<section><div class="xb-pb-wrap xb-pb-head"' + t('pb-company-' + slug) + '>' +
      '<div class="xb-pb-head__row">' +
        '<div class="xb-pb-head__id"><img class="xb-pb-head__logo" src="' + logo(c.domain) + '" alt="' + esc(c.name) + '"><div style="min-width:0"><div class="xb-pb-h1">' + esc(c.name) + '</div></div></div>' +
        '<div class="xb-pb-head__stat"' + t('pb-partner-count') + '><div class="xb-pb-head__num">' + c.partners + '</div><div class="xb-pb-head__lbl">Partners</div></div>' +
      '</div>' +
      '<div class="xb-pb-meta">' +
        '<span><span class="xb-pb-meta__ico">' + fa('globe') + '</span> ' + c.domain + '</span>' +
        '<span class="xb-pb-meta__sep" aria-hidden="true">|</span>' +
        (c.stack ? '<span class="xb-pb-meta__stack"><span>Partner tech stack:</span><img src="' + logo(c.stack) + '" alt="Crossbeam"></span>' : '') +
        '<span class="xb-pb-flag">' + fa('flag') + ' Flag incorrect data</span>' +
      '</div>' +
      '<div class="xb-pb-cta xb-pb-cta--ruled"' + t('pb-trace-cta') + '><p class="xb-pb-cta__p">Need to track ' + esc(c.name) + ' or find similar companies at scale? Use Trace for saved lists, company monitoring, and richer firmographic and technographic filters.</p>' +
        '<span class="xb-pb-btn">Join Trace for Free</span></div>' +
    '</div></section>';
    var body = rows.map(function(r){
      var hov = o.hover === r[1], hl = hov ? (o.hoverLink || '') : '';
      return '<tr' + (hov ? ' class="is-hover"' : '') + t('pb-row-' + r[1]) + '>' +
        '<td><div class="xb-pb-co"><img src="' + logo(r[2]) + '" alt=""><a' + (hl === 'name' ? ' style="text-decoration:underline"' : '') + t('pb-name-' + r[1]) + '>' + esc(r[0]) + '</a></div></td>' +
        '<td>' + badge(r[3]) + '</td>' +
        '<td class="is-g">' + r[4] + '</td>' +
        '<td class="is-g">' + esc(r[5]) + '</td>' +
        '<td class="is-r"><div class="xb-pb-acts">' +
          '<a class="xb-pb-act' + (hl === 'details' ? ' is-hover' : '') + '"' + t('pb-details-' + r[1]) + '>Details</a>' +
          (r[6] ? '<a class="xb-pb-act' + (hl === 'source' ? ' is-hover' : '') + '"' + t('pb-source-' + r[1]) + '>Source Link ' + fa('ext') + '</a>' : '') +
        '</div></td></tr>';
    }).join('');
    var list = '<section class="xb-pb-list"><div class="xb-pb-wrap">' +
      '<div class="xb-pb-list__head"><div class="xb-pb-h2">Partner List</div></div>' +
      '<table class="xb-pb-table"' + t('pb-partner-list') + '>' + cols([269, 135, 139, 227, 222]) + '<thead><tr><th>Company</th><th>Type</th><th>Employees</th><th>Industry</th><th>Details</th></tr></thead>' +
      '<tbody>' + body + '</tbody></table>' +
      (o.loadMore ? '<div class="xb-pb-more"><span class="xb-pb-btn xb-pb-btn--outline"' + t('pb-load-more') + '>Load More</span></div>' : '') +
    '</div></section>';
    var s = o.scroll === 'list' ? COMPANY_LIST_TOP : (+o.scroll || 0);
    return page({ scrollPx: s, search: o.search }, crumbs(['Home', c.name]) + '<article>' + head + list + '</article>');
  }

  /* ---------- PARTNERSHIP PAGE (/<a>/<b>) ---------- */
  var SHARED_TOP = 537; /* y of the Shared Partners section in the document (breadcrumb 32 + partnership header 505) */
  function partnership(o){
    o = o || {};
    var as = o.a || 'google', bs = o.b || 'hubspot';
    var a = COMPANY[as], b = COMPANY[bs], p = PARTNERSHIP[as + '/' + bs] || PARTNERSHIP['google/hubspot'];
    var rows = o.rows || SHARED;
    function side(c, s, isB){
      return '<div class="xb-pb-pair__side"' + t(isB ? 'pb-company-b' : 'pb-company-a') + '><div class="xb-pb-pair__co' + (isB ? ' xb-pb-pair__co--b' : '') + '">' +
        '<img class="xb-pb-pair__logo" src="' + logo(c.domain) + '" alt="' + esc(c.name) + '">' +
        '<div class="xb-pb-pair__txt"><div class="xb-pb-h2">' + esc(c.name) + '</div><span class="xb-pb-btn xb-pb-btn--sm"' + t('pb-view-' + s) + '>View Company</span></div>' +
      '</div></div>';
    }
    function stats(c){
      return '<div><ul class="xb-pb-stats__ul">' + [['Partners', c.partners], ['Employees', c.employees], ['Industry', c.industry], ['Location', c.location]].map(function(x){
        return '<li class="xb-pb-stats__li"><span class="xb-pb-stats__lbl">' + x[0] + '</span><p class="xb-pb-stats__val">' + esc(x[1]) + '</p></li>';
      }).join('') + '</ul></div>';
    }
    var head = '<section class="xb-pb-ps"' + t('pb-partnership') + '><div class="xb-pb-wrap">' +
      '<div class="xb-pb-pair">' + side(a, as) +
        '<div class="xb-pb-pair__mid"><div' + t('pb-partnership-type') + '>' + badge(p.type) + '</div></div>' +
        side(b, bs, true) + '</div>' +
      '<div class="xb-pb-stats"' + t('pb-partnership-stats') + '>' + stats(a) + stats(b) + '</div>' +
      '<div class="xb-pb-pmeta"><span>' + fa('calendar') + ' First seen ' + p.first + '</span><span>' + fa('handshake') + ' ' + p.shared + ' shared partners</span>' +
        (p.source ? '<span class="xb-pb-pmeta__src">' + fa('ext') + ' Source Link</span>' : '') + '</div>' +
      '<div class="xb-pb-cta"' + t('pb-trace-cta') + '><p class="xb-pb-cta__p">Want to turn this ecosystem into a working account list? Trace combines Partnerbase partnership data with company attributes and technology signals.</p>' +
        '<span class="xb-pb-btn">Join Trace for Free</span></div>' +
    '</div></section>';
    var body = rows.map(function(r){
      var hov = o.hover === r[1];
      return '<tr' + (hov ? ' class="is-hover"' : '') + t('pb-shared-' + r[1]) + '>' +
        '<td><div class="xb-pb-co"><img src="' + logo(r[2]) + '" alt=""><a>' + esc(r[0]) + '</a></div></td>' +
        '<td class="is-g">' + r[3] + '</td><td class="is-g">' + esc(r[4]) + '</td><td class="is-g is-r">' + r[5] + '</td>' +
        '<td class="is-r"><a class="xb-pb-vc' + (hov && o.hoverLink === 'view' ? ' is-hover' : '') + '">View Company</a></td></tr>';
    }).join('');
    var shared = '<section><div class="xb-pb-wrap">' +
      '<div class="xb-pb-shared__head"><div class="xb-pb-h2">Shared Partners <span class="xb-pb-shared__count"' + t('pb-shared-count') + '>(' + p.shared + ')</span></div>' +
        '<a class="xb-pb-tlink">Build from this ecosystem in Trace</a></div>' +
      '<table class="xb-pb-table xb-pb-shared__table"' + t('pb-shared-partners') + '>' + cols([292, 152, 247, 131, 170]) + '<thead><tr><th>Company</th><th>Employees</th><th>Industry</th><th>Partners</th><th></th></tr></thead>' +
      '<tbody>' + body + '</tbody></table></div></section>';
    var s = o.scroll === 'shared' ? SHARED_TOP : (+o.scroll || 0);
    return page({ scrollPx: s }, crumbs(['Home', a.name, a.name + ' + ' + b.name]) + '<article>' + head + '</article>' + shared);
  }

  window.XBApp.partnerbase = { home: home, company: company, partnership: partnership, nav: nav, COMPANY: COMPANY, HS_ROWS: HS_ROWS, SHARED: SHARED, RESULTS: RESULTS };

  /* ---------- gallery (full 1280 x 800 canvas = the browser viewport) ---------- */
  var G = function(name, fn){ A.gallery('Partnerbase', name, fn, { w: 1280, h: 800 }); };
  G('Home: hero, empty search', function(){ return home(); });
  G('Home: "HubSpot" typed, results dropdown open', function(){ return home({ query: 'HubSpot', dropdown: true, focus: true }); });
  G('Home: results dropdown, HubSpot hovered', function(){ return home({ query: 'HubSpot', dropdown: true, focus: true, hover: 'hubspot' }); });
  G('Company /hubspot: top of page', function(){ return company({ slug: 'hubspot' }); });
  G('Company /hubspot: scrolled to Partner List', function(){ return company({ slug: 'hubspot', scroll: 'list' }); });
  G('Company /hubspot: Partner List, Google row hovered', function(){ return company({ slug: 'hubspot', scroll: 'list', hover: 'google' }); });
  G('Company /hubspot: Partner List, Google Details link hovered', function(){ return company({ slug: 'hubspot', scroll: 'list', hover: 'google', hoverLink: 'details' }); });
  G('Partnership /google/hubspot: top of page', function(){ return partnership({ a: 'google', b: 'hubspot' }); });
  G('Partnership /google/hubspot: scrolled to Shared Partners', function(){ return partnership({ a: 'google', b: 'hubspot', scroll: 'shared' }); });
})();
