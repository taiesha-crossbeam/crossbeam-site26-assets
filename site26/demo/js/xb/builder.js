/* ============================================================
   APP AREA: LIST BUILDER (js/xb/builder.js)
   Account Mapping "Create List" builders: the New menu on the Account
   Mapping page, the Create List modal for Single Partner (partner select,
   partner dropdown, Select Comparison matrix with skeleton / loaded /
   selected cells) and Custom (Select Your Populations tree, partner trees),
   the report presets the demos land on after Create List (rendered with
   A.reports.reportPage), the PartnerStack column (Refer Lead / Sent) and the
   Refer Leads to PartnerStack modal.
   Recreated from the live app (reference snapshots am-single-empty,
   am-single-partner-dd, am-single-cell-selected, am-custom, account-mapping,
   Oct 2026) and the app's own CSS (reference/app-css ConfigureReportModal,
   AccountMappingMatrix rules). The PartnerStack column and the Refer Leads
   modal are not in the live org: built from Navattic
   r2/shots/partnerstack-integration/05 and 07 with the app's Bitts styles.
   Styles: css/xb/builder.css. Pure functions: options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var R = function(){ return A.reports; };
  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  var PS_LOGO = ROOT + 'assets/app/logos/int-partnerstack.png';

  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function av(k){ return R().avatar(k); }
  function cb(state, id){ return R().checkbox(state, id); }

  /* ---------- sample data (CrowdBlossom demo org) ---------- */
  /* partners in the Select Partner dropdown, app order (am-single-partner-dd). badge: 'odp' | 'offline' */
  var PARTNERS = [
    { slug: 'aws', name: 'AWS', badge: 'odp' }, { slug: 'acmeco', name: 'AcmeCo', badge: 'offline' },
    { slug: 'bozala', name: 'Bozala' }, { slug: 'holver', name: 'Holver' },
    { slug: 'microsoft', name: 'Microsoft', badge: 'odp' }, { slug: 'salesforce', name: 'Salesforce', badge: 'odp' },
    { slug: 'surfzer', name: 'Surfzer' }, { slug: 'yaarde', name: 'Yaarde' }
  ];
  function partner(s){ return PARTNERS.filter(function(p){ return p.slug === s; })[0] || { slug: s, name: s }; }
  var STD = ['Customers', 'Open Opportunities', 'Prospects'];
  /* Select Comparison matrices. rows = your populations, cols = the partner's, cells[row][col] = overlaps.
     Bozala: Navattic single-partner-report step 6 (the quiz: Customers x Open Opportunities = 26).
     Surfzer: Navattic partnerstack-integration step 4 (137 of your Customers are Surfzer Prospects). */
  var MATRIX = {
    bozala: {
      cols: ['Customers', 'Open Opportunities', 'Prospects', 'Customers with ...'],
      rows: ['Customers', 'Open Opportunities', 'Prospects', 'ABM List', 'AMER Prospects'],
      cells: [[14, 26, 15, 7], [15, 4, 4, 7], [77, 0, 0, 40], [106, 30, 19, 54], [25, 0, 0, 17]]
    },
    surfzer: {
      cols: ['Customers', 'Open Opportunities', 'Prospects'],
      rows: ['Customers', 'Open Opportunities', 'Prospects', 'Multi.CRM_BG'],
      cells: [[137, 137, 137], [30, 30, 30], [0, 0, 0], [137, 137, 137]]
    },
    /* Holver: only the cell Navattic r3 interactive-reports uses is known (Open Opportunities x Customers; the
       report lists 9 named companies). Other cells show "--"; pass o.cells to fill them. */
    holver: {
      cols: ['Customers', 'Open Opportunities', 'Prospects'],
      rows: ['Customers', 'Open Opportunities', 'Prospects'],
      cells: [[null, null, null], [9, null, null], [null, null, null]]
    },
    /* Surfzer as in Navattic r3 crossbeam-story 05 (Open Opportunities x Open Opportunities = 55). Use with
       o.data: 'surfzer-story'. The capture's "Customers (Hubspot)" rows map to this org's "Source: Hubspot" populations. */
    'surfzer-story': {
      cols: ['Customers', 'Open Opportunities', 'Prospects', 'Strategic Customers'],
      rows: ['Customers', 'Open Opportunities', 'Prospects', 'Source: Hubspot - Customers', 'Source: Hubspot - Prospects'],
      cells: [[5, 36, 28, 5], [54, 55, 33, 32], [0, 2, 0, 0], [5, 17, 30, 5], [46, 20, 5, 24]]
    }
  };
  /* CrowdBlossom populations in the Custom tree, app order (am-custom) */
  var MY_POPS = ['Customers', 'Open Opportunities', 'Prospects', 'ABM List', 'AMER Customers', 'AMER Prospects', 'APAC Customers', 'EMEA Customers',
    'Enterprise Accounts', 'Event List - Test', 'Expansion Opportunities', 'LATAM Customers', 'Leads - MQLs for partners test', 'New Business Open Opps - EMEA',
    'Open Opps - EMEA', 'Product Test - onboarding services', "SaaS Las Vegas Conference Attendees '26", 'Source: Hubspot - Customers', 'Source: Hubspot - Prospects',
    'Source: MSD - Customers', 'Target Accounts - EMEA', 'Target Open Opps - EMEA', 'Teset', 'Test', 'Test CSV pop', 'Tier A accounts', 'Whitespace Opportunities', 'name'];
  /* partner populations shown when a partner tree is expanded (Yaarde: Navattic acquisition-fit step 27) */
  var PARTNER_POPS = {
    yaarde: ['Customers', 'Open Opportunities', 'Prospects', 'Subscribers', 'Strategic Customers'],
    bozala: ['Customers', 'Open Opportunities', 'Prospects'],
    surfzer: ['Customers', 'Open Opportunities', 'Prospects']
  };

  /* ---------- atoms ---------- */
  /* Bitts x-small tag next to a partner (Open Data Partner / Offline Partner) */
  function badge(kind){
    if(kind === 'odp') return '<span class="xb-bd-tag xb-bd-tag--info">' + I('managed-offline-partner') + '<span>Open Data Partner</span></span>';
    if(kind === 'offline') return '<span class="xb-bd-tag xb-bd-tag--neutral">' + I('offline-partner') + '<span>Offline Partner</span></span>';
    return '';
  }
  function std(){ return '<span class="xb-bd-std">Standard</span>'; }
  function stepTitle(n, label, id){ return '<div class="xb-bd-title"' + t(id) + '><span class="xb-bd-num">' + n + '</span>' + esc(label) + '</div>'; }
  /* xs icon button (matrix pagination) */
  function pbtn(icon, off){ return '<span class="xb-bd-pg' + (off ? ' is-off' : '') + '">' + I(icon) + '</span>'; }

  /* ---------- partner select + dropdown ---------- */
  /* o.value partner slug | null ; o.open dropdown open (focused) ; o.hover option slug ; o.t id */
  function partnerSelect(o){
    o = o || {};
    var p = o.value ? partner(o.value) : null;
    return '<div class="xb-bd-select' + (o.open ? ' is-open' : '') + '"' + t(o.t || 'bd-partner-select') + '>' +
      (p ? av(p.slug) + '<span class="xb-bd-select__v">' + esc(p.name) + '</span>' : '<span class="xb-bd-select__ph">Select Partner</span>') +
      I('chevron-down') + '</div>';
  }
  /* the open dropdown under the select; o.hover (default the first option, as ant highlights it), o.value selected slug */
  function partnerMenu(o){
    o = o || {};
    var hover = o.hover == null ? PARTNERS[0].slug : o.hover;
    return '<div class="xb-bd-menu xb-anim-fade"' + t('bd-partner-menu') + '><div class="xb-bd-menu__list">' + (o.partners || PARTNERS).map(function(p){
      return '<div class="xb-bd-opt' + (p.slug === hover ? ' is-hover' : '') + (p.slug === o.value ? ' is-sel' : '') + '"' + t('bd-partner-' + p.slug) + '>' +
        av(p.slug) + '<span class="xb-bd-opt__l">' + esc(p.name) + '</span>' + (p.badge ? '<span class="xb-bd-opt__b">' + badge(p.badge) + '</span>' : '') +
        (p.slug === o.value ? I('check', 'xb-bd-opt__c') : '') + '</div>';
    }).join('') + '</div></div>';
  }

  /* ---------- Select Comparison matrix ---------- */
  /* o.partner slug | null (null: the loading skeleton with the generic "Partner" bar)
     o.data { cols, rows, cells } or a MATRIX key such as 'surfzer-story' (default MATRIX[partner]) ; o.cells { 'row-slug|col-slug': n } overrides
     o.selected 'row-slug|col-slug' (e.g. 'customers|open-opportunities') ; o.hover same form
     data-t: bd-matrix, bd-cell-<row>-<col>, bd-row-<row>, bd-col-<col> */
  function matrix(o){
    o = o || {};
    var p = o.partner ? partner(o.partner) : null;
    var data = typeof o.data === 'string' ? MATRIX[o.data] : o.data;
    var d = p ? (data || MATRIX[p.slug] || MATRIX.bozala) : { cols: STD.concat(['']), rows: STD.concat(['', '']), cells: [] };
    var over = o.cells || {};
    var moreCols = d.cols.length > 3, moreRows = d.rows.length > 4;
    var cols = d.cols.slice(0, moreCols ? 4 : d.cols.length), rows = d.rows.slice(0, moreRows ? 5 : d.rows.length);
    var colH = cols.map(function(c, ci){
      var cut = moreCols && ci === 3;
      if(cut) return '<div class="xb-bd-ch xb-bd-ch--cut"' + t('bd-col-' + slug(c || 'empty')) + '>' + (p ? '<span class="xb-bd-ch__n">' + esc(c) + '</span>' : '<i class="xb-bd-ch__empty"></i>') + '</div>';
      return '<div class="xb-bd-ch"' + t('bd-col-' + slug(c)) + '><i class="xb-bd-bar' + (STD.indexOf(c) > -1 ? '' : ' is-hidden') + '"></i><span class="xb-bd-ch__n">' + esc(c) + '</span></div>';
    }).join('');
    var body = rows.map(function(r, ri){
      var cutR = moreRows && ri === 4;
      var rh = '<div class="xb-bd-rh' + (cutR ? ' is-cut' : '') + '"' + (r ? t('bd-row-' + slug(r)) : '') + '><i class="xb-bd-bar' + (STD.indexOf(r) > -1 ? '' : ' is-hidden') + '"></i>' +
        '<div class="xb-bd-rh__in">' + (r ? '<span>' + esc(r) + '</span>' : '<i class="xb-bd-rh__empty"></i>') + '</div></div>';
      var cells = cols.map(function(c, ci){
        var cutC = moreCols && ci === 3;
        var cls = (cutC ? ' is-cutr' : '') + (cutR ? ' is-cutb' : '');
        if(!p || !r) return '<div class="xb-bd-ec' + cls + '"><i class="xb-bd-ec__t"></i><i class="xb-bd-ec__d"></i></div>';
        var key = slug(r) + '|' + slug(c);
        var n = over[key] != null ? over[key] : (d.cells[ri] || [])[ci];
        var sel = o.selected === key, hov = o.hover === key;
        return '<div class="xb-bd-cell' + cls + '"><div class="xb-bd-cell__in' + (sel ? ' is-sel' : '') + (hov ? ' is-hover' : '') + '"' + t('bd-cell-' + slug(r) + '-' + slug(c)) + '>' +
          '<b>' + (n == null ? '--' : n) + '</b><span>Overlaps</span></div></div>';
      }).join('');
      return '<div class="xb-bd-mrow' + (cutR ? ' is-cut' : '') + (!moreRows && ri === rows.length - 1 ? ' is-last' : '') + '">' + rh + cells + '</div>';
    }).join('');
    var orgBar = '<div class="xb-bd-vbar"><div class="xb-bd-vbar__name"><span class="xb-bd-vbar__org">CrowdBlossom</span><span class="xb-bd-vbar__you"> (You) </span></div>' +
      '<span class="xb-bd-vbar__av">' + av('crowdblossom') + '</span>' +
      '<div class="xb-bd-vbar__pg">' + pbtn('chevron-up', true) + pbtn('chevron-down', !(p && moreRows)) + '</div></div>';
    return '<div class="xb-bd-mx' + (p ? '' : ' is-loading') + '"' + t(o.t || 'bd-matrix') + '>' +
      '<div class="xb-bd-mx__head"><div class="xb-bd-mx__corner"></div><div class="xb-bd-mx__phead">' +
        '<div class="xb-bd-hbar">' + (p ? av(p.slug) : I('partner', 'xb-bd-hbar__i')) + '<span class="xb-bd-hbar__n">' + (p ? esc(p.name) : 'Partner') + '</span>' +
          '<span class="xb-bd-hbar__pg">' + pbtn('chevron-left', true) + pbtn('chevron-right', !(p && moreCols)) + '</span></div>' +
        '<div class="xb-bd-mx__cols">' + colH + '</div></div></div>' +
      '<div class="xb-bd-mx__body">' + orgBar + '<div class="xb-bd-mx__rows">' + body + '</div></div>' +
    '</div>';
  }

  /* ---------- population trees (Custom) ---------- */
  function treeRow(o){
    var tog = o.toggle == null ? '<span class="xb-bd-tog"></span>' :
      '<span class="xb-bd-tog' + (o.toggle ? ' is-open' : '') + '"' + t(o.togT) + '>' + I('chevron-right') + '</span>';
    return '<div class="xb-bd-trow' + (o.head ? ' is-head' : '') + '"' + t(o.t) + '>' + tog + cb(o.state, o.cbT) +
      (o.logo ? '<span class="xb-bd-trow__av">' + av(o.logo) + '</span>' : '') +
      '<span class="xb-bd-trow__l">' + esc(o.label) + '</span>' + (o.std ? std() : '') + (o.badge ? '<span class="xb-bd-trow__b">' + badge(o.badge) + '</span>' : '') + '</div>';
  }
  function groupState(list, checked){
    var n = list.filter(function(x){ return checked.indexOf(x) > -1; }).length;
    return n === 0 ? false : n === list.length ? true : 'mixed';
  }
  /* your populations: o.checked [names] ; o.pops [names] (default MY_POPS) */
  function myTree(o){
    o = o || {};
    var pops = o.pops || MY_POPS, chk = o.checked || [];
    return '<div class="xb-bd-tree"' + t('bd-my-populations') + '>' +
      treeRow({ head: true, toggle: true, state: groupState(pops, chk), logo: 'crowdblossom', label: 'CrowdBlossom', t: 'bd-org-crowdblossom', cbT: 'bd-pop-crowdblossom', togT: 'bd-toggle-crowdblossom' }) +
      '<div class="xb-bd-kids">' + pops.map(function(n){
        return treeRow({ state: chk.indexOf(n) > -1, label: n, std: STD.indexOf(n) > -1, t: 'bd-pop-' + slug(n), cbT: 'bd-popcb-' + slug(n) });
      }).join('') + '</div></div>';
  }
  /* one partner tree card. o.slug ; o.open ; o.checked [population names] */
  function partnerTree(o){
    var p = partner(o.slug), pops = PARTNER_POPS[p.slug] || STD, chk = o.checked || [];
    return '<div class="xb-bd-tree"' + t('bd-tree-' + p.slug) + '>' +
      treeRow({ head: true, toggle: !!o.open, state: groupState(pops, chk), logo: p.slug, label: p.name, badge: p.badge, t: 'bd-partner-' + p.slug, cbT: 'bd-partnercb-' + p.slug, togT: 'bd-toggle-' + p.slug }) +
      (o.open ? '<div class="xb-bd-kids">' + pops.map(function(n){
        return treeRow({ state: chk.indexOf(n) > -1, label: n, std: STD.indexOf(n) > -1, t: 'bd-pop-' + p.slug + '-' + slug(n), cbT: 'bd-popcb-' + p.slug + '-' + slug(n) });
      }).join('') + '</div>' : '') + '</div>';
  }

  /* ---------- Create List modal ----------
     o.type      'single' (default) | 'custom' | 'greenfield'
     single:     o.partner slug | null ; o.dropdown true (select focused, menu open) ; o.hoverPartner slug
                 o.data / o.cells / o.selected / o.hover  (see matrix) ; o.hideEmpty (default true)
     custom:     o.mine [your population names checked] ; o.partners { yaarde: ['Subscribers'] } checked partner pops
                 o.open [partner slugs expanded] ; o.scroll px the modal content is scrolled
     greenfield: o.mine [your population names checked] ; o.pops [names listed] ; o.partner slug | null (null: the disabled
                 "Partner Name" placeholder tree) ; o.dropdown / o.hoverPartner partner menu ; o.partnerPops [partner population names checked]
                 data-t: bd-greenfield-populations, bd-greenfield-partner-select, bd-greenfield-partner-tree, bd-pop-<name>, bd-pop-<partner>-<name>
     o.createOff force the Create List button state (default: enabled once the choice is complete)
     o.anim      entrance animation
     data-t: bd-modal, bd-close, bd-partner-select, bd-partner-<slug>, bd-cell-<row>-<col>, bd-hide-empty,
             bd-pop-<name>, bd-partner-<slug> (custom tree), bd-pop-<partner>-<name>, bd-toggle-<slug>, bd-cancel, bd-create */
  function createListModal(o){
    o = o || {};
    var body, ready;
    if(o.type === 'greenfield'){
      /* Greenfield: not in the live snapshots. Layout and copy from Navattic r3 list-types 13 (Select Your Populations,
         then Select Partner with that partner's populations), drawn with this modal's Custom / Single Partner components. */
      var gm = o.mine || [], gp = o.partnerPops || [];
      ready = gm.length > 0 && !!o.partner && gp.length > 0;
      var gtree;
      if(o.partner) gtree = partnerTree({ slug: o.partner, open: true, checked: gp });
      else gtree = '<div class="xb-bd-tree is-off"' + t('bd-greenfield-partner-tree') + '>' + treeRow({ head: true, toggle: true, state: 'off', label: 'Partner Name' }).replace('<span class="xb-bd-trow__l">', '<span class="xb-bd-trow__av">' + I('partner', 'xb-bd-gf-i') + '</span><span class="xb-bd-trow__l">') +
        '<div class="xb-bd-kids">' + STD.map(function(n){ return treeRow({ state: 'off', label: n, std: true }); }).join('') + '</div></div>';
      body = '<div class="xb-bd-sec"' + t('bd-greenfield-populations') + '>' + stepTitle(1, 'Select Your Populations', 'bd-step-1') + myTree({ checked: gm, pops: o.pops }) + '</div>' +
        '<div class="xb-bd-sec"><div class="xb-bd-title"' + t('bd-step-2') + '><span class="xb-bd-num">2</span>Select Partner</div>' +
          '<div class="xb-bd-field xb-bd-gf-field">' + partnerSelect({ value: o.partner, open: o.dropdown, t: 'bd-greenfield-partner-select' }) + (o.dropdown ? partnerMenu({ hover: o.hoverPartner, value: o.partner }) : '') + '</div>' +
          (o.partner ? '<div' + t('bd-greenfield-partner-tree') + '>' + gtree + '</div>' : gtree) + '</div>';
    } else if(o.type === 'custom'){
      var mine = o.mine || [], pchk = o.partners || {}, open = o.open || [];
      ready = mine.length > 0 && Object.keys(pchk).some(function(k){ return (pchk[k] || []).length; });
      body = '<div class="xb-bd-sec">' + stepTitle(1, 'Select Your Populations', 'bd-step-1') + myTree({ checked: mine }) + '</div>' +
        '<div class="xb-bd-sec2"><div class="xb-bd-sec2__h">' + stepTitle(2, 'Select Partners & Populations', 'bd-step-2') +
          '<div class="xb-bd-search"' + t('bd-partner-search') + '>' + I('search') + '<span>Search partners</span></div></div>' +
          '<div class="xb-bd-ptrees">' + PARTNERS.map(function(p){ return partnerTree({ slug: p.slug, open: open.indexOf(p.slug) > -1, checked: pchk[p.slug] }); }).join('') + '</div></div>';
    } else {
      ready = !!(o.partner && o.selected);
      body = '<div class="xb-bd-sec">' + stepTitle(1, 'Select Partner', 'bd-step-1') +
          '<div class="xb-bd-field">' + partnerSelect({ value: o.partner, open: o.dropdown }) + (o.dropdown ? partnerMenu({ hover: o.hoverPartner, value: o.partner }) : '') + '</div></div>' +
        '<div class="xb-bd-sec2"><div class="xb-bd-sec2__h">' + stepTitle(2, 'Select Comparison', 'bd-step-2') +
          '<label class="xb-bd-check"' + t('bd-hide-empty') + '>' + cb(o.hideEmpty !== false) + '<span>Hide Empty Populations</span></label></div>' +
          matrix({ partner: o.partner, data: o.data, cells: o.cells, selected: o.selected, hover: o.hover }) + '</div>';
    }
    if(o.createOff != null) ready = !o.createOff;
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-rp-modal xb-bd-modal' + (o.anim ? ' xb-anim' : '') + '"' + t(o.t || 'bd-modal') + '>' +
        '<button class="xb-rp-modal__x"' + t('bd-close') + '>' + I('xmark') + '</button>' +
        '<div class="xb-bd-modal__head"><h3>Create List</h3></div>' +
        '<div class="xb-bd-modal__content"><div class="xb-bd-builder" style="margin-top:-' + (o.scroll || 0) + 'px">' + body + '</div></div>' +
        '<div class="xb-bd-modal__foot">' + A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'bd-cancel' }) + A.btn('Create List', { size: 'lg', off: !ready, t: 'bd-create' }) + '</div>' +
      '</div>';
  }

  /* ---------- Account Mapping page with the New menu ----------
     o.menu true: the New menu open under the New button (A.lists.newMenu, same menu as on Lists)
     o.newActive hovered option label ('Single Partner' | 'Custom' ...) ; other options pass to A.reports.accountMappingPage
     menu option ids (from lists.js): new-single-partner, new-greenfield, new-custom, new-account-mapping, ... new-folder */
  function amPage(o){
    o = o || {};
    var opts = {};
    for(var k in o) if(k !== 'menu' && k !== 'newActive') opts[k] = o[k];
    if(o.menu && A.lists) opts.popover = '<div class="xbl-anchor xb-bd-newanchor">' + A.lists.newMenu({ active: o.newActive }) + '</div>' + (o.popover || '');
    return R().accountMappingPage(opts);
  }

  /* ---------- report presets (the List each Create List lands on) ---------- */
  /* row factory: [name, domain, logo, my owner, my owner email, partner owner email, partner owner name, extra] */
  function rows(list, extra){
    return list.map(function(r){
      var x = { name: r[0], domain: r[1], logo: r[2], note: 'Add a Note', owner: r[3], owner_email: r[4], p_email: r[5], p_owner: r[6] };
      if(extra) extra(x, r);
      return x;
    });
  }
  function pcol(key, label, src, type){ return { key: key, label: label, src: src, type: type || 'person' }; }
  /* CrowdBlossom's Customers vs. Bozala's Open Opportunities (Navattic single-partner-report step 9; 26 records).
     Emails the capture showed on @crossbeam.com are moved to @crowdblossom.com (sample data rule). */
  var BOZALA_CUST_OPPS = rows([
    ['PlanOmatic', 'planomatic.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'mdotson@bozala.com', 'Murphy Dotson'],
    ['Slack', 'slack.com', 'slack.com.jpg', 'Bianca Lavine', 'blavine@crowdblossom.com', 'mdotson@bozala.com', 'Murphy Dotson'],
    ['United Oil & Gas, UK', 'uos.com', null, 'Sara Johnson', 'sarajohnson@crowdblossom.com', 'mdotson@bozala.com', 'Murphy Dotson'],
    ['Dickenson plc', 'dickenson-consulting.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', 'mdotson@bozala.com', 'Murphy Dotson'],
    ['Crimcheck Holdings', 'crimcheck.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'cjohnson@bozala.com', 'Craig Johnson'],
    ['Sovrn', 'sovrn.com', null, 'Sara Johnson', 'sarajohnson@crowdblossom.com', 'sdaniels@bozala.com', 'Sara Daniels'],
    ['OTR Capital', 'otrcapital.com', null, 'Bianca Lavine', 'blavine@crowdblossom.com', 'cjohnson@bozala.com', 'Craig Johnson'],
    ['Citrusbyte', 'citrusbyte.com', null, 'Sara Johnson', 'sarajohnson@crowdblossom.com', 'cjohnson@bozala.com', 'Craig Johnson'],
    ['United Oil & Gas, Singapore', 'uos.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', 'mdotson@bozala.com', 'Murphy Dotson'],
    ['Mamaya', '', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'sdaniels@bozala.com', 'Sara Daniels']
  ], function(x){ x.pops = 'Customers'; });
  /* CrowdBlossom's Open Opportunities vs. Surfzer's Customers (Navattic partnerstack-integration step 5; 30 records).
     ps: PartnerStack status, 'refer' (Refer Lead button) or the sent date. */
  var SURFZER_OPPS_CUST = rows([
    ['CallPro CRM', 'callprocrm.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', '', 'Eric Nolan', 'Oct 25, 2023'],
    ['Walkme', 'walkme.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', '', 'Integration User'],
    ['ClassDojo', 'classdojo.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Integration User'],
    ['Scrumdesk', 'scrumdesk.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Rebecca Lynch'],
    ['Raytheon', 'raytheon.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Rebecca Lynch'],
    ['Elastic Grid', 'elasticgrid.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Eric Nolan'],
    ['Tranont', 'tranont.com', null, 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Eric Nolan'],
    ['Viraltag', 'viraltag.com', 'viraltag.com.jpg', 'Tracy Miller', 'tmiller@crowdblossom.com', '', 'Eric Nolan'],
    ['GetFiveStars', 'getfivestars.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', '', 'Eric Nolan']
  ], function(x, r){ x.ps = r[7] || 'refer'; x.overlaps = ['surfzer']; });
  /* CrowdBlossom's Open Opportunities vs. Bozala's Customers with Sales Stage and Amount (Navattic core-tour steps 15-18; 11 records) */
  var BOZALA_OPPS_CUST = [
    ['Surveypal', 'surveypal.com', null, 'Prospecting', '50,000'], ['ContentSquare', 'contentsquare.com', 'contentsquare.com.jpg', 'Proposal', '50,000'],
    ['Compass', 'compass.com', null, 'Prospecting', '50,000'], ['DANE', '', null, 'Qualification', '25,000'], ['Shogun', '', null, 'Value Proposition', '50,000'],
    ['HP', 'hp.com', null, 'Qualification', '25,000'], ['Conversio', '', null, 'Value Proposition', '100,000']
  ].map(function(r){ return { name: r[0], domain: r[1], logo: r[2], stage: r[3], amount: r[4], note: 'Add a Note' }; });
  /* Custom: CrowdBlossom populations vs. Yaarde Subscribers (Navattic acquisition-fit step 28; 107 records) */
  var YAARDE_SUBS = rows([
    ['Bigdoor', '', null, 'Tracy Miller', 'tmiller@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson'],
    ['Technical.ly', 'technical.ly', 'technical.ly.jpg', 'Sawyer Porter', 'sporter@crowdblossom.com', 'panderson@yaarde.com', 'Pat Anderson'],
    ['Smile.io', 'smile.io', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'esmit@yaarde.com', 'Emily Smith'],
    ['Guru', '', null, 'Sara Johnson', 'sarajohnson@crowdblossom.com', 'esmit@yaarde.com', 'Emily Smith'],
    ['Celgene', 'celgene.com', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson'],
    ['SDL', 'sdl.com', null, 'Sara Johnson', 'sarajohnson@crowdblossom.com', 'esmit@yaarde.com', 'Emily Smith'],
    ['Vesta Preferred', '', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson'],
    ['Prospect.io', 'prospect.io', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson'],
    ['Argosy', '', null, 'Bianca Lavine', 'blavine@crowdblossom.com', 'esmit@yaarde.com', 'Emily Smith'],
    ['Livecall', '', null, 'Bianca Lavine', 'blavine@crowdblossom.com', 'esmit@yaarde.com', 'Emily Smith'],
    ['InfoFlo', '', null, 'Tracy Miller', 'tmiller@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson'],
    ['Oat Foundry', '', null, 'Sawyer Porter', 'sporter@crowdblossom.com', 'jwilson@yaarde.com', 'Jim Wilson']
  ], function(x){ x.pops = 'Prospects'; x.overlaps = ['yaarde']; });

  /* CrowdBlossom's Open Opportunities vs. Holver's Customers (Navattic r3 interactive-reports 03-16; 9 named companies).
     p_region: Holver's Account Region (the field the EMEA filter uses) ; stage / amount: CrowdBlossom Opportunity ;
     owner: CrowdBlossom Account Owner Name (the capture's "Account Executive", the Darius Cole quick filter) ;
     p_owner: Holver Account Owner Name. Values the capture does not show are left empty ("--"). */
  var HOLVER_OPPS_CUST = [
    ['Nutonian', 'nutonian.com', null, 'NA', '', '$14,000.00', '', ''],
    ['Qixol', 'qixol.com', null, 'EMEA', 'Proposal/Price Quote', '$5,000.00', 'Darius Cole', 'Ruth Filmore'],
    ['Calendly', 'calendly.com', 'calendly.com.jpg', 'DACH', '', '$3,000.00', '', ''],
    ['Glisser Ltd', 'glisser.com', null, 'EMEA', 'Needs Analysis', '$16,000.00', 'Alvin Tran', 'Penelope Phipps'],
    ['Akero', 'akerolabs.com', 'akerolabs.com.jpg', 'BENELUX', '', '$85,000.00', '', ''],
    ['Sunken Stone', 'sunkenstone.com', null, 'EMEA', 'Proposal/Price Quote', '$47,000.00', 'Darius Cole', 'Sarah Dilworth'],
    ['Assembla', 'assembla.com', null, 'EMEA', 'Proposal/Price Quote', '$21,000.00', 'Darius Cole', 'Ruth Filmore'],
    ['Slyce', 'slyce.it', null, 'EMEA', 'Needs Analysis', '$48,000.00', 'Callie Jones', 'Sarah Dilworth'],
    ['WeVideo', 'wevideo.com', null, 'EMEA', 'Proposal/Price Quote', '$45,000.00', 'Alvin Tran', 'Ruth Filmore']
  ].map(function(r){ return { name: r[0], domain: r[1], logo: r[2], p_region: r[3], stage: r[4], amount: r[5], owner: r[6], p_owner: r[7], overlaps: ['holver'], note: 'Add a Note' }; });
  /* CrowdBlossom's Open Opportunities vs. Surfzer's Open Opportunities (Navattic r3 crossbeam-story 08-10; 55 records).
     The capture's "Crossbeam Demo Team" owner and its @crossbeam.com Surfzer owner are replaced with sample people. */
  var SURFZER_OPPS_OPPS = [
    ['United Oil & Gas Corp.', 'www.uos.com', 'www.uos.com.jpg', '$1,340,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['Flintanalytics', 'flintanalytics.com', 'flintanalytics.com.jpg', '$300,000.00', 'Value Proposition', 'Bianca Lavine', 'blavine@crowdblossom.com', 'lthomas@surfzer.com', 'Lisa Thomas'],
    ['Grand Hotels & Resorts', 'grandhotels.com', 'grandhotels.com.jpg', '$265,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['Saprex', 'saprex.com', null, '$250,000.00', 'Negotiation/Review', 'Bianca Lavine', 'blavine@crowdblossom.com', 'shamilton@surfzer.com', 'Sam Hamilton'],
    ['Interact iQ', 'interact.io', null, '$125,000.00', 'Needs Analysis', 'Tracy Miller', 'tmiller@crowdblossom.com', 'lthomas@surfzer.com', 'Lisa Thomas'],
    ['Snipp', 'snipp.com', null, '$100,000.00', 'Value Proposition', 'Tracy Miller', 'tmiller@crowdblossom.com', 'lthomas@surfzer.com', 'Lisa Thomas'],
    ['University of Arizona', 'arizona.edu', null, '$100,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['Pyramid Construction', '', null, '$100,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['GenePoint', 'genepoint.com', 'genepoint.com.jpg', '$60,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['PromoRepublic', 'promorepublic.com', null, '$50,000.00', 'Id. Decision Makers', 'Jerry Garcia', 'jgarcia@crowdblossom.com', 'lthomas@surfzer.com', 'Lisa Thomas'],
    ['Edge Communications', 'edgecomm.com', null, '$35,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis'],
    ['Dickenson plc', 'dickenson-consulting.com', null, '$15,000.00', '', 'Sawyer Porter', 'sporter@crowdblossom.com', 'adavis@surfzer.com', 'Alice Davis']
  ].map(function(r){ return { name: r[0], domain: r[1], logo: r[2], amount: r[3], stage: r[4], owner: r[5], owner_email: r[6], p_email: r[7], p_owner: r[8], overlaps: ['surfzer'], note: 'Add a Note' }; });
  /* the 5 Surfzer records the story adds to the Shared List (crossbeam-story 09-10), for A.lists.sharedListPage */
  var SURFZER_SHARED = [
    { name: 'Flintanalytics', domain: 'flintanalytics.com', own: 'Bianca Lavine', partner: 'Lisa Thomas', opp: 'Advanced Features', stage: 'Value Proposition', amount: '300,000' },
    { name: 'Interact iQ', domain: 'interact.io', own: 'Tracy Miller', partner: 'Lisa Thomas', opp: 'Premium Features', stage: 'Needs Analysis', amount: '125,000' },
    { name: 'PromoRepublic', domain: 'promorepublic.com', own: 'Jerry Garcia', partner: 'Lisa Thomas', opp: 'A La Carte Features', stage: 'Id. Decision Makers', amount: '50,000' },
    { name: 'Saprex', domain: 'saprex.com', own: 'Bianca Lavine', partner: 'Sam Hamilton', opp: 'Advanced Features', stage: 'Negotiation/Review', amount: '250,000' },
    { name: 'Snipp', domain: 'snipp.com', own: 'Tracy Miller', partner: 'Lisa Thomas', opp: 'Premium Features', stage: 'Value Proposition', amount: '100,000' }
  ];

  /* PartnerStack column cell: 'refer' -> Refer Lead button ; a date -> "Sent <date>" with the PartnerStack mark */
  function psCell(v, id){
    if(v === 'refer') return '<button class="xb-bd-refer"' + t(id) + '><img src="' + PS_LOGO + '" alt=""><span>Refer Lead</span></button>';
    return '<span class="xb-bd-sent"' + t(id) + '><img src="' + PS_LOGO + '" alt=""><span>Sent ' + esc(v) + '</span></span>';
  }
  /* custom cells for A.reports.reportPage: Overlaps With (avatar stack) and PartnerStack */
  function cell(c, r){
    var w = ' style="width:' + (c.w || 200) + 'px"';
    if(c.type === 'overlaps') return '<div class="xb-rp-td"' + w + '><span class="xb-am-stack">' + (r.overlaps || []).map(function(x){ return R().avatar(x, 'sm'); }).join('') + '</span></div>';
    if(c.type === 'partnerstack') return '<div class="xb-rp-td xb-bd-pstd"' + w + '>' + (r.ps ? psCell(r.ps, 'refer-lead-' + slug(r.name)) : '') + '</div>';
    return null;
  }
  var REPORTS = {
    'bozala-customers-opps': { title: "CrowdBlossom's Customers vs. Bozala's Open Opportunities", total: 26, rows: BOZALA_CUST_OPPS,
      columns: ['note', 'pops', pcol('owner', 'Account Owner Name', 'crowdblossom'), pcol('owner_email', 'Account Owner Email', 'crowdblossom'), pcol('p_email', 'Account Owner Email', 'bozala'), pcol('p_owner', 'Account Owner Name', 'bozala')] },
    'surfzer-opps-customers': { title: "CrowdBlossom's Open Opportunities vs. Surfzer's Customers", total: 30, rows: SURFZER_OPPS_CUST,
      columns: [{ key: 'overlaps', label: 'Overlaps With', src: 'crowdblossom', type: 'overlaps', sort: true, menu: true }, { key: 'ps', label: 'PartnerStack', type: 'partnerstack', w: 180 },
        pcol('owner', 'Account Owner Name', 'crowdblossom'), pcol('owner_email', 'Account Owner Email', 'crowdblossom'), pcol('p_owner', 'Account Owner Name', 'surfzer')] },
    'bozala-opps-customers': { title: "CrowdBlossom's Open Opportunities vs. Bozala's Customers", total: 11, rows: BOZALA_OPPS_CUST,
      columns: ['note', 'stage', { key: 'amount', label: 'Amount', src: 'crowdblossom', type: 'text' }] },
    'holver-opps-customers': { title: "CrowdBlossom's Open Opportunities vs. Holver's Customers", total: 9, rows: HOLVER_OPPS_CUST, filterCount: 2,
      /* column order puts Region, Sales Stage, Amount and Account Owner Name in view on the 1064px main area (the tour points at them) */
      columns: [{ key: 'p_region', label: 'Region', src: 'holver', type: 'text', sort: true, menu: true },
        { key: 'stage', label: 'Sales Stage', src: 'crowdblossom', type: 'text', sort: true, menu: true }, { key: 'amount', label: 'Amount', src: 'crowdblossom', type: 'text', sort: true, menu: true },
        { key: 'owner', label: 'Account Owner Name', src: 'crowdblossom', type: 'person', sort: true, menu: true },
        { key: 'overlaps', label: 'Overlaps With', src: 'crowdblossom', type: 'overlaps', sort: true, menu: true }, pcol('p_owner', 'Account Owner Name', 'holver')] },
    'surfzer-opps-opps': { title: "CrowdBlossom's Open Opportunities vs. Surfzer's Open Opportunities", total: 55, rows: SURFZER_OPPS_OPPS,
      columns: [{ key: 'overlaps', label: 'Overlaps With', src: 'crowdblossom', type: 'overlaps', sort: true, menu: true }, { key: 'amount', label: 'Total Amount', src: 'crowdblossom', type: 'text', sort: true, menu: true },
        { key: 'stage', label: 'Sales Stage', src: 'crowdblossom', type: 'text', sort: true, menu: true }, pcol('owner', 'Account Owner Name', 'crowdblossom'), pcol('owner_email', 'Account Owner Email', 'crowdblossom'),
        pcol('p_email', 'Account Owner Email', 'surfzer'), pcol('p_owner', 'Account Owner Name', 'surfzer')] },
    'yaarde-custom': { title: 'Your Populations vs. Yaarde', total: 107, rows: YAARDE_SUBS,
      columns: [{ key: 'overlaps', label: 'Overlaps With', src: 'crowdblossom', type: 'overlaps', sort: true, menu: true }, pcol('owner', 'Account Owner Name', 'crowdblossom'),
        pcol('owner_email', 'Account Owner Email', 'crowdblossom'), 'pops', pcol('p_email', 'Account Owner Email', 'yaarde'), pcol('p_owner', 'Account Owner Name', 'yaarde')] }
  };
  /* A.reports.reportPage for a preset. o.report key of REPORTS ; any reportPage option overrides (selected, hover, popover,
     sort, sortMenu, colMenu, t...). o.where { key: value } keeps only matching rows and sets total to their count
     (e.g. { p_region: 'EMEA' } -> 6 rows, { p_region: 'EMEA', owner: 'Darius Cole' } -> 3 rows on 'holver-opps-customers'). */
  function reportPage(o){
    o = o || {};
    var base = REPORTS[o.report || 'bozala-customers-opps'], opts = { cell: cell, filterCount: 2 };
    var k;
    for(k in base) opts[k] = base[k];
    for(k in o) if(k !== 'report' && k !== 'where') opts[k] = o[k];
    if(o.where){
      opts.rows = (o.rows || base.rows).filter(function(r){ for(var w in o.where) if(r[w] !== o.where[w]) return false; return true; });
      if(o.total == null) opts.total = opts.rows.length;
    }
    return R().reportPage(opts);
  }

  /* ---------- Refer Leads to PartnerStack modal ----------
     Built from Navattic partnerstack-integration step 7 with Bitts modal / field styles.
     o.values { partner, email, first, last, company, title, website, phone } (defaults as captured)
     o.focus field key with focus ring ('title' as captured) ; o.scroll px the form is scrolled
     data-t: refer-modal, refer-partner, refer-<field>, refer-cancel, refer-submit, refer-close */
  var REFER_FIELDS = [
    ['email', "Customer's Email", 'Required'], ['first', 'First Name', 'Required'], ['last', 'Last Name', 'Required'], ['company', 'Company', 'Required'],
    ['title', 'Title', 'Optional'], ['website', 'Website', 'Optional'], ['phone', 'Phone', 'Optional']
  ];
  function referLeadModal(o){
    o = o || {};
    var v = o.values || { partner: 'Alice Davis', email: 'alice@surfzer.net', first: 'Harper', last: 'Ames', company: 'Crowdblossom' };
    var ready = !!(v.partner && v.email && v.first && v.last && v.company);
    var fields = '<div class="xb-bd-ff"><div class="xb-bd-ff__l"><label>Partner</label></div>' +
      '<div class="xb-bd-select xb-bd-select--md"' + t('refer-partner') + '>' + (v.partner ? '<span class="xb-bd-select__v">' + esc(v.partner) + '</span>' : '<span class="xb-bd-select__ph">Select Partner</span>') + I('chevron-down') + '</div></div>' +
      REFER_FIELDS.map(function(f){
        var val = v[f[0]];
        return '<div class="xb-bd-ff"><div class="xb-bd-ff__l"><label>' + esc(f[1]) + '</label><span>' + f[2] + '</span></div>' +
          '<div class="xb-bd-input' + (o.focus === f[0] ? ' is-focus' : '') + '"' + t('refer-' + f[0]) + '>' + (val ? esc(val) : '<span class="is-ph">' + esc(f[1] === "Customer's Email" ? 'Email' : f[1]) + '</span>') + '</div></div>';
      }).join('');
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-rp-modal xb-bd-refermodal' + (o.anim ? ' xb-anim' : '') + '"' + t(o.t || 'refer-modal') + '>' +
        '<button class="xb-rp-modal__x"' + t('refer-close') + '>' + I('xmark') + '</button>' +
        '<div class="xb-bd-refermodal__head"><h3>Refer Leads to PartnerStack</h3></div>' +
        '<div class="xb-bd-refermodal__body"><div style="margin-top:-' + (o.scroll || 0) + 'px">' + fields + '</div></div>' +
        '<div class="xb-bd-modal__foot">' + A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'refer-cancel' }) + A.btn('Submit Lead', { size: 'lg', off: !ready, t: 'refer-submit' }) + '</div>' +
      '</div>';
  }

  A.builder = {
    createListModal: createListModal, matrix: matrix, partnerSelect: partnerSelect, partnerMenu: partnerMenu,
    myTree: myTree, partnerTree: partnerTree, amPage: amPage, reportPage: reportPage, cell: cell, psCell: psCell,
    referLeadModal: referLeadModal,
    PARTNERS: PARTNERS, MATRIX: MATRIX, MY_POPS: MY_POPS, PARTNER_POPS: PARTNER_POPS, REPORTS: REPORTS, SURFZER_SHARED: SURFZER_SHARED
  };

  /* ---------- gallery ---------- */
  var SB_AM = function(){ return A.sidebar({ active: 'Account Mapping' }); };
  var SB = function(){ return A.sidebar({ group: 'partners', active: '' }); };
  var AM = function(o){ return SB_AM() + amPage(o || {}); };
  var M = { modal: true };
  var G = function(name, fn, o){ A.gallery('List builder', name, fn, o || M); };
  G('Account Mapping: New menu open (Single Partner hovered)', function(){ return AM({ menu: true, newActive: 'Single Partner' }); });
  G('Account Mapping: New menu open (Custom hovered)', function(){ return AM({ menu: true, newActive: 'Custom' }); });
  G('Create List (Single Partner): empty, skeleton matrix', function(){ return AM() + createListModal({}); });
  G('Create List (Single Partner): partner dropdown open', function(){ return AM() + createListModal({ dropdown: true }); });
  G('Create List (Single Partner): partner dropdown open, Bozala hovered', function(){ return AM() + createListModal({ dropdown: true, hoverPartner: 'bozala' }); });
  G('Create List (Single Partner): Bozala loaded, no cell selected', function(){ return AM() + createListModal({ partner: 'bozala' }); });
  G('Create List (Single Partner): Bozala, Customers x Open Opportunities (26) selected', function(){ return AM() + createListModal({ partner: 'bozala', selected: 'customers|open-opportunities' }); });
  G('Create List (Single Partner): Surfzer loaded (137 Customers x Prospects)', function(){ return AM() + createListModal({ partner: 'surfzer' }); });
  G('Create List (Single Partner): Surfzer, Open Opportunities x Customers (30) selected', function(){ return AM() + createListModal({ partner: 'surfzer', selected: 'open-opportunities|customers' }); });
  G('Create List (Custom): nothing selected', function(){ return AM() + createListModal({ type: 'custom' }); });
  G('Create List (Custom): Customers, Open Opportunities, Prospects checked', function(){ return AM() + createListModal({ type: 'custom', mine: STD.slice() }); });
  G('Create List (Custom): scrolled to partners, Yaarde Subscribers checked', function(){ return AM() + createListModal({ type: 'custom', mine: STD.slice(), open: ['yaarde'], partners: { yaarde: ['Subscribers'] }, scroll: 850 }); });
  G('List: Customers vs. Bozala Open Opportunities (26)', function(){ return SB() + reportPage({ report: 'bozala-customers-opps' }); });
  G('List: Open Opportunities vs. Surfzer Customers, PartnerStack column', function(){ return SB() + reportPage({ report: 'surfzer-opps-customers' }); });
  G('Refer Leads to PartnerStack modal', function(){ return SB() + reportPage({ report: 'surfzer-opps-customers' }) + referLeadModal({ focus: 'title' }); });
  G('List: Open Opportunities vs. Bozala Customers, Sales Stage and Amount (11)', function(){ return SB() + reportPage({ report: 'bozala-opps-customers' }); });
  G('List: Open Opportunities vs. Bozala Customers, Surveypal hovered', function(){ return SB() + reportPage({ report: 'bozala-opps-customers', hover: 0 }); });
  G('List: Open Opportunities vs. Bozala Customers, 3 rows selected', function(){ return SB() + reportPage({ report: 'bozala-opps-customers', selected: [0, 1, 2], locked: true }); });
  G('List: Your Populations vs. Yaarde (custom, 107)', function(){ return SB() + reportPage({ report: 'yaarde-custom' }); });

  /* ---- Round 3: list types (Navattic r3 list-types) ---- */
  G('Account Mapping: New menu open (Greenfield hovered)', function(){ return AM({ menu: true, newActive: 'Greenfield' }); });
  G('Account Mapping: New menu open (Account Mapping, all partners, hovered)', function(){ return AM({ menu: true, newActive: 'Account Mapping' }); });
  G('Account Mapping: New menu open (Pipeline Generation hovered)', function(){ return AM({ menu: true, newActive: 'Pipeline Generation' }); });
  G('Account Mapping: New menu open (Deal Navigator hovered)', function(){ return AM({ menu: true, newActive: 'Deal Navigator' }); });
  G('Create List (Greenfield): nothing selected, placeholder partner', function(){ return AM() + createListModal({ type: 'greenfield', pops: MY_POPS.slice(0, 8) }); });
  G('Create List (Greenfield): Customers checked, partner dropdown open', function(){ return AM() + createListModal({ type: 'greenfield', pops: MY_POPS.slice(0, 8), mine: ['Customers'], dropdown: true, hoverPartner: 'bozala' }); });
  G('Create List (Greenfield): Customers vs. Bozala Customers (ready)', function(){ return AM() + createListModal({ type: 'greenfield', pops: MY_POPS.slice(0, 8), mine: ['Customers'], partner: 'bozala', partnerPops: ['Customers'] }); });

  /* ---- Round 3: interactive reports (Navattic r3 interactive-reports, Holver) ---- */
  var HV = function(o){ var x = { report: 'holver-opps-customers' }; for(var k in o) x[k] = o[k]; return SB() + reportPage(x); };
  var HVF = function(o){ return R().filterPanel({ partner: { title: 'Holver', logo: 'holver', groups: o.groups || [] }, my: o.my, applyOff: o.applyOff, picker: o.picker, pickerHover: o.pickerHover, owner: o.owner }); };
  var EMEA = { p_region: 'EMEA' };
  var DESC = { key: 'amount', dir: 'desc' };
  G('Create List (Single Partner): Holver, Open Opportunities x Customers (9) selected', function(){ return AM() + createListModal({ partner: 'holver', selected: 'open-opportunities|customers' }); });
  G('List: Open Opportunities vs. Holver Customers (9)', function(){ return HV({}); }, { w: 1280, h: 800 });
  G('List: Holver, Filter panel with Holver field picker', function(){ return HV({ open: 'filter', popover: HVF({ picker: 'partner', pickerHover: 'Account.Region' }) }); }, { w: 1280, h: 800 });
  G('List: Holver, Filter panel Region is EMEA', function(){ return HV({ open: 'filter', popover: HVF({ groups: [R().regionGroup(['EMEA'])] }) }); }, { w: 1280, h: 800 });
  G('List: Holver, filtered to EMEA (6)', function(){ return HV({ where: EMEA, filterCount: 3 }); }, { w: 1280, h: 800 });
  G('List: Holver EMEA, Sort menu open (Amount hovered)', function(){ return HV({ where: EMEA, filterCount: 3, sortMenu: { hover: 'amount' } }); }, { w: 1280, h: 800 });
  G('List: Holver EMEA, Sort menu, Amount chosen, Descending hovered', function(){ return HV({ where: EMEA, filterCount: 3, sort: { key: 'amount', dir: 'asc', keep: true }, sortMenu: { hover: 'desc' } }); }, { w: 1280, h: 800 });
  G('List: Holver EMEA, Amount column menu (Sort descending hovered)', function(){ return HV({ where: EMEA, filterCount: 3, colMenu: { key: 'amount', hover: 'desc' } }); }, { w: 1280, h: 800 });
  G('List: Holver EMEA, sorted by Amount descending', function(){ return HV({ where: EMEA, filterCount: 3, sort: DESC }); }, { w: 1280, h: 800 });
  G('List: Holver EMEA, Account Owner Name column menu (Add Filter hovered)', function(){ return HV({ where: EMEA, filterCount: 3, sort: DESC, colMenu: { key: 'owner', hover: 'filter' } }); }, { w: 1280, h: 800 });
  G('List: Holver, Filter panel EMEA + Account Owner Name is Darius Cole', function(){ return HV({ where: EMEA, filterCount: 3, sort: DESC, open: 'filter',
    popover: HVF({ my: { groups: [R().CROSSBEAM_GROUP, R().ownerGroup(['Darius Cole'])] }, groups: [R().regionGroup(['EMEA'])] }) }); }, { w: 1280, h: 800 });
  G('List: Holver, filtered to Darius Cole (3)', function(){ return HV({ where: { p_region: 'EMEA', owner: 'Darius Cole' }, filterCount: 4, sort: DESC }); }, { w: 1280, h: 800 });

  /* ---- Round 3: Crossbeam story (Navattic r3 crossbeam-story, Surfzer) ---- */
  var SZ = function(o){ var x = { report: 'surfzer-opps-opps', sort: { key: 'amount', dir: 'desc' } }; for(var k in o) x[k] = o[k]; return SB() + reportPage(x); };
  var PICK = [1, 3, 4, 5, 9];
  G('Create List (Single Partner): Surfzer (story data) loaded', function(){ return AM() + createListModal({ partner: 'surfzer', data: 'surfzer-story' }); });
  G('Create List (Single Partner): Surfzer, Open Opportunities x Open Opportunities (55) selected', function(){ return AM() + createListModal({ partner: 'surfzer', data: 'surfzer-story', selected: 'open-opportunities|open-opportunities' }); });
  G('List: Open Opportunities vs. Surfzer Open Opportunities (55), sorted by Total Amount', function(){ return SZ({}); }, { w: 1280, h: 800 });
  G('List: Surfzer, Configure Columns with Total Amount and Sales Stage checked', function(){ return SZ({ open: 'columns' }) + R().columnsModal({ partner: { name: 'Surfzer', logo: 'surfzer' }, open: { crowdblossom: true, cbOpportunity: true }, checked: ['cb.Opportunity.Sales Stage', 'cb.Opportunity.Total Amount'], treeScroll: 360,
    columns: [{ label: 'Note' }, { label: 'Overlaps With' }, { label: 'Total Amount', src: 'crowdblossom' }, { label: 'Sales Stage', src: 'crowdblossom' }, { label: 'Account Owner Name', src: 'crowdblossom' }, { label: 'Account Owner Email', src: 'crowdblossom' },
      { label: 'Account Owner Email', src: 'surfzer' }, { label: 'Account Owner Name', src: 'surfzer' }, { label: 'Matched' }] }); });
  G('List: Surfzer, 5 records selected', function(){ return SZ({ selected: PICK, locked: true }); }, { w: 1280, h: 800 });
  G('Share: Create a Static List with Surfzer, Select User menu open', function(){ return SZ({ selected: PICK, locked: true }) + R().shareModal({ step: 'create', partner: 'Surfzer', userMenu: true, hoverUser: 'Meghan Holt' }); });
  G('Share: Create a Static List with Surfzer, Meghan Holt chosen (filled)', function(){ return SZ({ selected: PICK, locked: true }) + R().shareModal({ step: 'create', partner: 'Surfzer', user: R().PARTNER_USERS.surfzer[0],
    name: 'CrowdBlossom & Surfzer Open Opps 9/19', description: "These mutual opps would be great for our next co-selling campaign. Let's collaborate on these accounts and determine next steps." }); });
})();
