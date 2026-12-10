/* ============================================================
   APP AREA: LISTS (js/xb/lists.js)
   Lists page (tabs, table, New menu, bulk Actions menu), Create Folder
   modal, Folders tab, folder page, saved list page (+ Actions menu),
   Notification Settings modal (+ Slack channel menu), shared (static)
   list page, Edit Static List modal and the Delete List confirmation.
   Recreated from the live app (reference snapshots lists*, saved-list*,
   shared-list*, Oct 2026). The Delete List dialog is not in the live
   snapshots: built from Navattic edit-delete-shared-list-8 with the
   app's Bitts modal and button styles.
   Styles: css/xb/lists.css. Pure functions: options object in, HTML out.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');

  /* Icons used here that the kit list does not include: paths copied from the
     snapshot SVGs (fas xmark / fas folder-plus from lists-folders + saved-list-notifications-channels,
     far grip from shared-list). */
  window.XB_ICONS = window.XB_ICONS || {};
  window.XB_ICONS['xmark'] = [384, 512, 'M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z'];
  window.XB_ICONS['folder-plus'] = [512, 512, 'M512 416c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l128 0c20.1 0 39.1 9.5 51.2 25.6l19.2 25.6c6 8.1 15.5 12.8 25.6 12.8l160 0c35.3 0 64 28.7 64 64l0 256zM232 376c0 13.3 10.7 24 24 24s24-10.7 24-24l0-64 64 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-64 0 0-64c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 64-64 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l64 0 0 64z'];
  window.XB_ICONS['grip'] = [448, 512, 'M408 376l0-48-48 0 0 48 48 0zm40 0c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48zM408 184l0-48-48 0 0 48 48 0zm40 0c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48zM200 376l48 0 0-48-48 0 0 48zm48 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40zm0-232l0-48-48 0 0 48 48 0zm40 0c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48zM40 376l48 0 0-48-48 0 0 48zm48 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40zm0-232l0-48-48 0 0 48 48 0zm40 0c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48z'];

  var LOGOS = {
    crowdblossom: ROOT + 'assets/app/logos/crowdblossom.svg',
    bozala: ROOT + 'assets/app/logos/bozala.svg',
    acmeco: ROOT + 'assets/app/logos/acmeco.offline.com.jpg',
    surfzer: ROOT + 'assets/app/logos/surfzer.svg',
    holver: ROOT + 'assets/app/logos/holver.svg',
    yaarde: ROOT + 'assets/app/logos/yaarde.svg'
  };
  /* Slack channel glyphs: the app renders these as inline SVG data images (saved-list-notifications-channels) */
  var SLACK = {
    channel: ROOT + 'assets/app/slack/slack-channel.svg',
    connect: ROOT + 'assets/app/slack/slack-connect.svg',
    private: ROOT + 'assets/app/slack/slack-private.svg'
  };
  function logoSrc(k){ return LOGOS[k] || (k && k.indexOf('/') < 0 && k.indexOf('.') > 0 ? ROOT + 'assets/app/logos/' + k : k); }
  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- atoms ---------- */
  /* ag-grid checkbox as the app styles it (BittsTablePro): 'off' | 'on' | 'mixed' */
  function cb(state, o){
    o = o || {};
    return '<span class="xbl-cb' + (state === 'on' ? ' is-on' : state === 'mixed' ? ' is-mixed' : '') + (o.off ? ' is-off' : '') + '"' + t(o.t) + '>' + (state === 'on' ? I('check') : '') + '</span>';
  }
  /* Bitts count badge (ant-badge in a segment tab or filter button) */
  function count(n, kind){
    var s = String(n);
    return '<span class="xbl-count' + (kind ? ' xbl-count--' + kind : '') + (s.length > 1 ? ' is-wide' : '') + '">' + s + '</span>';
  }
  /* c-bitts-filter-button (Filter, Sort, Columns, list Actions) */
  function fbtn(label, o){
    o = o || {};
    return '<button class="xbl-fbtn' + (o.open ? ' is-open' : '') + (o.iconOnly ? ' is-icon' : '') + '"' + t(o.t) + '>' + (o.icon ? I(o.icon) : '') +
      (label ? '<span>' + label + '</span>' : '') + (o.count ? count(o.count, 'filter') : '') + '</button>';
  }
  function search(o){
    o = o || {};
    return '<div class="xbl-search"' + t(o.t) + '>' + I('search') + (o.value ? '<span class="is-val">' + o.value + '</span>' : '<span>' + (o.ph || 'Search lists') + '</span>') + '</div>';
  }
  /* small Bitts button with a class hook the core helper does not take */
  function sbtn(label, kind, o){
    o = o || {};
    return '<button class="xb-btn xb-btn--' + (o.size || 'sm') + ' xb-btn--' + kind + (o.off ? ' is-off' : '') + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + '>' +
      (o.icon ? I(o.icon) : '') + (label ? '<span>' + label + '</span>' : '') + (o.right ? I(o.right, 'xbl-ri') : '') + '</button>';
  }
  /* ag-grid paging panel */
  function pager(o){
    return '<div class="xbl-pager"><span>' + o.from + ' to ' + o.to + ' of ' + o.total + '</span>' +
      '<span class="xbl-pager__box"><i class="is-first">' + I('chevron-left') + '</i><i>' + I('chevron-left') + '</i><em>Page ' + (o.page || 1) + ' of ' + (o.pages || 1) + '</em><i>' + I('chevron-right') + '</i><i class="is-last">' + I('chevron-right') + '</i></span></div>';
  }
  /* round initials avatar (BittsAvatar, user) */
  function avatar(initials, o){
    o = o || {};
    return '<span class="xbl-av' + (o.size ? ' xbl-av--' + o.size : '') + (o.tone ? ' xbl-av--' + o.tone : '') + '">' + initials + '</span>';
  }
  /* square org avatar (BittsAvatar, org) */
  function orgAv(k, size){ return '<span class="xbl-org xbl-org--' + (size || 16) + '"><img src="' + logoSrc(k) + '" alt=""></span>'; }

  /* ---------- Bitts modal ----------
     o.variant 'primary' (centred title, tinted header: Create Folder, Edit Static List)
             | 'data' (left title, ruled header: Notification Settings, Delete List)
     o.w width; o.title; o.desc (header description, data variant); o.body; o.foot;
     o.footEnd: footer packed right (default space-between); o.t: close button id */
  function bmodal(o){
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xbl-modal xbl-modal--' + (o.variant || 'primary') + (o.cls ? ' ' + o.cls : '') + (o.anim ? ' xb-anim' : '') + '" style="width:' + o.w + 'px"' + t(o.mt) + '>' +
        (o.noX ? '' : '<span class="xbl-modal__x"' + t(o.xt) + '>' + I('xmark') + '</span>') +
        '<div class="xbl-modal__head"><h3>' + o.title + '</h3>' + (o.desc ? '<p>' + o.desc + '</p>' : '') + '</div>' +
        (o.body ? '<div class="xbl-modal__body">' + o.body + '</div>' : '') +
        '<div class="xbl-modal__foot' + (o.footEnd ? ' is-end' : '') + (o.footSplit ? ' is-split' : '') + '">' + o.foot + '</div>' +
      '</div>';
  }

  /* ---------- sample data (CrowdBlossom demo org, as in the live snapshot) ---------- */
  var ROWS = [
    { name: "CrowdBlossom's Customers vs. AcmeCo's Customers", overlaps: 'AcmeCo', shared: { n: 1 }, owner: 'Matt Brewer', edited: '12 October 2026', notif: 'on' },
    { name: "Adobe's Open Opportunities vs. Google's Open Opportunities", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Sara Johnson', edited: '9 October 2026', notif: 'on' },
    { name: "CrowdBlossom's Customers vs. Bozala's Prospects", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Sawyer Porter', edited: '7 October 2026', notif: 'on' },
    { name: "CrowdBlossom's Open Opportunities vs. Bozala's Customers", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Tracy Miller', edited: '6 October 2026', notif: 'on' },
    { name: "CrowdBlossom's Customers vs. Bozala's Customers", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Sawyer Porter', edited: '6 October 2026', notif: 'on' },
    { name: "CrowdBlossom's Prospects vs. Bozala's Customers", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Bianca Lavine', edited: '5 October 2026', notif: 'on' },
    { name: 'Custom List - Customers vs. Customers', overlaps: 'Bozala', shared: { n: 1 }, owner: 'Jordan Ellis', edited: '25 September 2026', notif: 'on' },
    { name: 'Account Mapping - Partnerstack', overlaps: 'All Partners', shared: { n: 1 }, owner: 'Dana Stone', edited: '25 September 2026', notif: 'off' },
    { name: '360-Degree Account Mapping', overlaps: 'All Partners', shared: { org: 'CrowdBlossom', more: 1 }, owner: 'Emily Carver', edited: '24 September 2026', notif: 'on' },
    { name: "CrowdBlossom's Prospects vs. Bozala's Customers (9)", overlaps: 'Bozala', shared: { n: 1 }, owner: 'Logan Pierce', edited: '23 September 2026', notif: 'on' },
    { name: "CrowdBlossom's Customers vs. Holver's Customers", overlaps: 'Holver', shared: { n: 1 }, owner: 'Zoe Dalton', edited: '21 September 2026', notif: 'on' },
    { name: 'Custom List - Open Opportunities vs. Prospects', overlaps: '2 Partners', shared: { n: 1 }, owner: 'Logan Pierce', edited: '21 September 2026', notif: 'on' },
    { name: "CrowdBlossom's Customers vs. Bozala's Prospects", overlaps: 'Bozala', shared: { people: 2, from: 'Bozala' }, owner: 'Eric Nolan', edited: '18 September 2026', notif: 'on' }
  ];
  /* folder names in the live org's Move to menu, in app order */
  var FOLDERS = ['Partner Integration Reports', 'Co-Marketing Reports', 'targets for Q1--Joy', 'EQL Reports', 'Customer Success Reports', 'Partnership Reports', 'Test AK', 'PartnerStack Integration', 'Opportunity Reports', 'Solutions Reports', 'AE Reports', 'Slack Alerts'];

  /* ---------- lists table ----------
     row: { name, folder ('Unfiled'), overlaps ('Bozala' | 'All Partners' | '2 Partners'),
            shared: { n } | { people, from } | { org, more }, owner, edited, editor (defaults to owner),
            notif: 'on' | 'off' | null ('--', static lists), static: true (shared static list: no
            checkbox / menu), selected, t (name id), cbT, bellT, menuT } */
  function sharedCell(s){
    s = s || { n: 1 };
    if(s.people) return '<div class="xbl-two"><span class="xbl-ic">' + I('partner') + '<span>' + s.people + ' People</span></span><span class="xbl-sub">' + (s.from ? '1 from ' + s.from : '') + '</span></div>';
    if(s.org) return '<span class="xbl-ic">' + I('company') + '<span>' + s.org + (s.more ? ' <b>+' + s.more + '</b>' : '') + '</span></span>';
    return '<span class="xbl-ic">' + I('team') + '<span>' + (s.n || 1) + ' Person' + ((s.n || 1) > 1 ? 's' : '') + '</span></span>';
  }
  function bell(state, id){
    if(!state) return '<span class="xbl-dash"' + t(id) + '>--</span>';
    return state === 'on'
      ? '<span class="xbl-bell xbl-bell--on"' + t(id) + '>' + I('notifications-on') + 'On</span>'
      : '<span class="xbl-bell xbl-bell--off"' + t(id) + '>' + I('notifications-off') + 'Off</span>';
  }
  function listRow(r, i){
    var s = slug(r.name) + (r.key ? '-' + r.key : '');
    var folder = r.folder || 'Unfiled';
    return '<div class="xbl-row' + (i % 2 === 0 ? ' is-even' : '') + (r.selected ? ' is-sel' : '') + (r.hl ? ' is-hl' : '') + '"' + t(r.rowT) + '>' +
      '<div class="xbl-c xbl-c--cb">' + (r.static ? '' : cb(r.selected ? 'on' : 'off', { t: r.cbT || 'list-cb-' + s })) + '</div>' +
      '<div class="xbl-c xbl-c--name">' + I('list') + '<div><span class="xbl-name"' + t(r.t || 'list-' + s) + '>' + r.name + '</span>' +
        '<span class="xbl-folder' + (folder === 'Unfiled' ? ' is-unfiled' : '') + '">' + folder + '</span></div></div>' +
      '<div class="xbl-c">' + (r.overlaps === 'All Partners' ? '<span class="xbl-ic">' + I('globe') + '<span>All Partners</span></span>' : '<span class="xbl-trunc">' + r.overlaps + '</span>') + '</div>' +
      '<div class="xbl-c">' + sharedCell(r.shared) + '</div>' +
      '<div class="xbl-c"><span class="xbl-owner">' + I('person') + '<span>' + r.owner + '</span></span></div>' +
      '<div class="xbl-c"><div class="xbl-edited"><span>' + r.edited + '</span><span class="xbl-ic xbl-ic--sm">' + I('person') + '<span>' + (r.editor || r.owner) + '</span></span></div></div>' +
      '<div class="xbl-c">' + bell(r.static ? null : (r.notif || 'on'), r.bellT || 'bell-' + s) + '</div>' +
      '<div class="xbl-c xbl-c--end">' + (r.static ? '' : '<span class="xbl-dots"' + t(r.menuT) + '>' + I('menu') + '</span>') + '</div>' +
    '</div>';
  }
  function headCb(rows){
    var sel = rows.filter(function(r){ return r.selected; }).length, can = rows.filter(function(r){ return !r.static; }).length;
    return cb(sel === 0 ? 'off' : sel === can ? 'on' : 'mixed', { t: 'list-cb-all' });
  }
  function listsTable(o){
    var rows = o.rows || ROWS;
    return '<div class="xbl-table' + (o.pager ? ' has-pager' : '') + '"' + t(o.t || 'lists-table') + '>' +
      '<div class="xbl-head"><div class="xbl-hc xbl-c--cb">' + headCb(rows) + '</div><div class="xbl-hc">List Name</div><div class="xbl-hc">Partner Overlaps</div>' +
        '<div class="xbl-hc">Shared With ' + I('information-circle', 'xbl-info') + '</div><div class="xbl-hc">Owner</div><div class="xbl-hc">Last Edited <span class="xbl-sort">' + I('arrow-down') + '</span></div>' +
        '<div class="xbl-hc">Notifications</div><div class="xbl-hc">Actions</div></div>' +
      '<div class="xbl-body">' + rows.map(listRow).join('') + '</div>' +
      (o.pager ? pager(o.pager) : '') +
    '</div>';
  }

  /* ---------- menus ---------- */
  var NEW_MENU = [
    { h: 'Build Your Own' },
    { icon: 'single-partner', label: 'Single Partner', desc: 'Account map with a single partner' },
    { icon: 'greenfield', label: 'Greenfield', desc: 'See all of your non-overlapping accounts with partners' },
    { icon: 'wrench', label: 'Custom', desc: 'Build a List using your own filters' },
    { sep: true }, { h: 'Quick Start' },
    { icon: 'overlap', label: 'Account Mapping', desc: 'A complete view of account overlap across all partners' },
    { icon: 'generate-new-pipeline', label: 'Pipeline Generation', desc: "Discover high-potential prospects in your partners' customers" },
    { icon: 'opportunity', label: 'Deal Navigator', desc: "View open opportunities that overlap with your partners' customers" },
    { sep: true, last: true },
    { icon: 'folder', label: 'Folder' }
  ];
  /* o.active: label of a hovered option */
  function newMenu(o){
    o = o || {};
    return '<div class="xbl-pop xbl-newmenu xb-anim-fade"' + t('new-menu') + '>' + NEW_MENU.map(function(x){
      if(x.h) return '<div class="xbl-newmenu__h">' + x.h + '</div>';
      if(x.sep) return '<div class="xbl-sep' + (x.last ? ' is-last' : '') + '"></div>';
      return '<div class="xbl-newmenu__opt' + (o.active === x.label ? ' is-on' : '') + '"' + t('new-' + slug(x.label)) + '>' + I(x.icon) +
        '<div><p>' + x.label + '</p>' + (x.desc ? '<span>' + x.desc + '</span>' : '') + '</div></div>';
    }).join('') + '</div>';
  }
  /* bulk Actions menu: o.folders (names), o.active (hovered folder) */
  function actionsMenu(o){
    o = o || {};
    var opt = function(icon, label, id, cls){ return '<div class="xbl-dd__opt' + (cls ? ' ' + cls : '') + (o.active === label ? ' is-on' : '') + '"' + t(id) + '>' + I(icon) + '<span>' + label + '</span></div>'; };
    return '<div class="xbl-pop xbl-dd xbl-movemenu xb-anim-fade"' + t('actions-menu') + '><div class="xbl-dd__in">' +
      '<div class="xbl-dd__h">Move to</div>' +
      (o.folders || FOLDERS).map(function(f){ return opt('folder', f, 'move-' + slug(f)); }).join('') +
      '<div class="xbl-sep"></div>' +
      opt('folder-plus', 'New Folder', 'move-new-folder') + opt('share', 'Share', 'actions-share') + opt('delete', 'Delete Lists', 'actions-delete', 'is-danger') +
    '</div></div>';
  }

  /* ---------- Lists page ----------
     o.tab 'all' | 'yours' | 'shared' | 'folders'
     o.counts { all, yours, shared, folders } (defaults: 99+, 0, 99+, 12)
     o.rows list rows (see listsTable); o.folderRows rows for the Folders tab
     o.menu null | 'new' | 'actions'; o.newActive hovered New option; o.folders Move to names
     o.actions force the Actions button (it shows when rows are selected)
     o.toast text of a toast (e.g. 'Notification Settings Saved') */
  function listsPage(o){
    o = o || {};
    var c = o.counts || {}, tab = o.tab || 'all';
    var cnt = { all: c.all || '99+', yours: c.yours == null ? 0 : c.yours, shared: c.shared || '99+', folders: c.folders == null ? 12 : c.folders };
    var tabs = [['all', 'All'], ['yours', 'Your Lists'], ['shared', 'Shared with You'], ['folders', 'Folders']].map(function(x){
      var on = x[0] === tab, zero = String(cnt[x[0]]) === '0';
      return '<span class="xbl-tab' + (on ? ' is-on' : '') + (zero ? ' is-off' : '') + '"' + t('tab-' + x[0]) + '><b>' + x[1] + '</b>' + count(cnt[x[0]], on ? 'on' : 'off') + '</span>';
    }).join('');
    var rows = o.rows || ROWS;
    var anySel = rows.some(function(r){ return r.selected; });
    var showActions = o.actions || anySel || o.menu === 'actions';
    var table = tab === 'folders' ? foldersTable({ rows: o.folderRows }) : listsTable({ rows: rows });
    return '<main class="xb-main xbl-page">' +
      '<div class="xbl-title"><div><h1 class="xb-h1">Lists</h1><p class="xb-sub">Compare data with your partners to find strategic opportunities to work together</p></div>' +
        '<div class="xbl-anchor">' + sbtn('New', 'primary', { size: 'md', icon: 'add', cls: 'xbl-new', t: 'new-button' }) + (o.menu === 'new' ? newMenu({ active: o.newActive }) : '') + '</div></div>' +
      '<div class="xbl-tools"><div class="xbl-seg">' + tabs + '</div>' +
        '<div class="xbl-ctrl">' + fbtn('Filter', { icon: 'filter', t: 'filter-button' }) +
          (showActions ? '<div class="xbl-anchor">' + fbtn('Actions', { open: o.menu === 'actions', t: 'actions-button' }) + (o.menu === 'actions' ? actionsMenu({ folders: o.folders, active: o.moveActive }) : '') + '</div>' : '') +
          search({ t: 'lists-search' }) + '</div></div>' +
      table +
      (o.toast ? A.toast(o.toast, true) : '') +
    '</main>';
  }

  /* ---------- Folders tab ----------
     o.rows [{ name, edited, editor, t }] */
  var FOLDER_ROWS = FOLDERS.map(function(f, i){ return { name: f, edited: ['10 October 2026', '8 October 2026', '2 October 2026', '30 September 2026', '26 September 2026', '22 September 2026', '19 September 2026', '15 September 2026', '11 September 2026', '4 September 2026', '28 August 2026', '20 August 2026'][i] }; });
  function foldersTable(o){
    o = o || {};
    var rows = o.rows || FOLDER_ROWS;
    return '<div class="xbl-table xbl-table--folders has-pager"' + t('folders-table') + '>' +
      '<div class="xbl-head"><div class="xbl-hc xbl-c--cb">' + cb('off', { off: true }) + '</div><div class="xbl-hc">Folder Name</div><div class="xbl-hc">Last Edited <span class="xbl-sort">' + I('arrow-down') + '</span></div></div>' +
      '<div class="xbl-body">' + rows.map(function(r, i){
        return '<div class="xbl-row' + (i % 2 === 0 ? ' is-even' : '') + '">' +
          '<div class="xbl-c xbl-c--cb">' + cb('off', { off: true }) + '</div>' +
          '<div class="xbl-c xbl-c--name">' + I('folder') + '<div><span class="xbl-name"' + t(r.t || 'folder-' + slug(r.name)) + '>' + r.name + '</span></div></div>' +
          '<div class="xbl-c"><div class="xbl-edited"><span>' + r.edited + '</span>' + (r.editor ? '<span class="xbl-ic xbl-ic--sm">' + I('person') + '<span>' + r.editor + '</span></span>' : '') + '</div></div>' +
        '</div>';
      }).join('') + '</div>' +
      pager({ from: 1, to: rows.length, total: rows.length }) +
    '</div>';
  }

  /* ---------- folder page ----------
     o.name folder name; o.rows lists inside (listsTable rows) */
  function folderPage(o){
    o = o || {};
    var rows = o.rows || ROWS.slice(0, 3).map(function(r){ var x = {}; for(var k in r) x[k] = r[k]; x.folder = o.name || 'Co-Marketing Reports'; return x; });
    return '<main class="xb-main xbl-page">' +
      '<nav class="xbl-crumbs"><span' + t('crumb-lists') + '>Lists</span>' + I('chevron-right') + '<b>' + (o.name || 'Co-Marketing Reports') + '</b></nav>' +
      '<div class="xbl-tools xbl-tools--folder"><div class="xbl-ftitle"' + t('folder-title') + '>' + (o.name || 'Co-Marketing Reports') + fbtn('', { icon: 'edit', iconOnly: true, t: 'folder-rename' }) + '</div>' +
        '<div class="xbl-ctrl">' + fbtn('Filter', { icon: 'filter' }) + search() + '</div></div>' +
      listsTable({ rows: rows, pager: { from: 1, to: rows.length, total: rows.length }, t: 'folder-table' }) +
    '</main>';
  }

  /* ---------- Create Folder modal ----------
     o.name typed name ('' = empty, Create disabled) */
  function folderModal(o){
    o = o || {};
    return bmodal({
      variant: 'primary', w: 360, anim: o.anim, title: 'Create Folder', xt: 'folder-close', mt: 'folder-modal',
      body: '<div class="xbl-input' + (o.focus ? ' is-focus' : '') + '"' + t('folder-name') + '>' + (o.name ? '<span class="is-val">' + o.name + '</span>' : '<span>Folder Name</span>') + '</div>',
      foot: sbtn('Cancel', 'neutral', { size: 'lg', t: 'folder-cancel' }) + sbtn('Create', 'primary', { size: 'lg', off: !o.name, t: 'folder-create' })
    });
  }

  /* ---------- saved list page ----------
     o.title; o.filters count on Filter (2); o.initials owner avatar ('TL'); o.menu 'actions' | null
     o.columns [{ label, org: 'crowdblossom'|'acmeco'|logo file, type: 'note'|'text'|'person', sort, menu }]
     o.rows [{ name, domain, logo, cells: [..] }]; o.total record count for the pager */
  var SAVED_COLS = [
    { label: 'Note', org: 'crowdblossom', type: 'note', sort: true, menu: true },
    { label: 'My Populations', org: 'crowdblossom' },
    { label: 'Account Owner Name', org: 'crowdblossom', type: 'person', sort: true, menu: true, short: 'Account Owner Na...' },
    { label: 'Account Owner Email', org: 'acmeco', type: 'person' },
    { label: 'Account Owner Name', org: 'acmeco', type: 'person' }
  ];
  var SAVED_ROWS = [
    ['Steelhead Productions', 'exhibithappy.com', 'Customers, AMER Customers', 'Sara Johnson'],
    ['SUMO Communications', 'sumocom.com', 'Customers, AMER Customers', 'Bianca Lavine'],
    ['Turnberry Solutions', 'turnberrysolutions.com', 'Customers, AMER Customers', 'Bianca Lavine'],
    ['Edge Communications', 'edgecomm.com', 'Customers, AMER Customers', 'Bianca Lavine', 'none'],
    ['Allied Mission Group', 'alliedmission.com', 'AMER Customers', 'Sawyer Porter'],
    ['Upstream', 'upstreamsystems.com', 'Customers, AMER Customers', 'Bianca Lavine'],
    ['productboard', 'productboard.com', 'Customers, AMER Customers', 'Sara Johnson'],
    ['Burlington Textiles Corp...', 'www.burlington.com', 'Customers, AMER Customers', 'Sawyer Porter'],
    ['Arkadium', 'arkadium.com', 'Customers, AMER Customers', 'Bianca Lavine'],
    ['United Oil & Gas Corp.', 'www.uos.com', 'Customers, AMER Customers', 'Sawyer Porter', null, 'iaurelija@acmeco.com', 'Iris Aurelija'],
    ['New Vision Nutrition', 'newvisionbody.com', 'Customers, LATAM Customers', 'Sawyer Porter'],
    ['Exponent CMS', 'exponentcms.org', 'Customers, LATAM Customers', 'Sara Johnson'],
    ['ProLink Staffing', 'prolinkstaff.com', 'Customers', 'Sawyer Porter'],
    ['PlanView', 'planview.com', 'Customers', 'Bianca Lavine'],
    ['Mabbly', 'mabbly.com', 'Customers, APAC Customers', 'Sawyer Porter']
  ].map(function(r){
    return { name: r[0], domain: r[1], logo: r[4] === 'none' ? null : r[1] + '.jpg', cells: [null, r[2], r[3], r[5] || 'dcaramia@acmeco.com', r[6] || 'Dvora Caramia'] };
  });
  function savedHead(c, i){
    var label = c.short || c.label;
    return '<div class="xbl-gh"' + t(c.t) + '>' + (c.org ? orgAv(c.org, 16) : '') + '<span class="xbl-gh__l">' + label + (c.sort ? I('arrow-up') : '') + '</span>' + (c.menu ? '<span class="xbl-gh__m">' + I('chevron-down') + '</span>' : '') + '</div>';
  }
  function savedCell(c, v){
    if(c.type === 'note') return '<div class="xbl-gc"><span class="xbl-note-ph">Add a Note</span></div>';
    if(c.type === 'person') return '<div class="xbl-gc"><span class="xbl-gperson">' + I('person') + '<span>' + esc(v) + '</span></span></div>';
    return '<div class="xbl-gc"><span class="xbl-trunc">' + esc(v) + '</span></div>';
  }
  function savedActionsMenu(o){
    o = o || {};
    var opt = function(icon, label, id, danger){ return '<div class="xbl-dd__opt xbl-dd__opt--22' + (danger ? ' is-danger' : '') + (o.active === label ? ' is-on' : '') + '"' + t(id) + '>' + I(icon) + '<span>' + label + '</span></div>'; };
    return '<div class="xbl-pop xbl-dd xbl-savedmenu xb-anim-fade"' + t('saved-actions-menu') + '><div class="xbl-dd__in">' +
      opt('notifications-on', 'Notifications', 'saved-notifications') + opt('download', 'Export', 'saved-export') + opt('copy', 'Duplicate', 'saved-duplicate') + opt('delete', 'Delete', 'saved-delete', true) +
    '</div></div>';
  }
  function savedListPage(o){
    o = o || {};
    var cols = o.columns || SAVED_COLS, rows = o.rows || SAVED_ROWS;
    var grid = '<div class="xbl-grid"' + t('saved-grid') + '>' +
      '<div class="xbl-grid__pin"><div class="xbl-gh xbl-gh--pin"><span class="xbl-gh__l">Record' + I('arrow-up') + '</span><span class="xbl-gh__m">' + I('chevron-down') + '</span></div>' +
        rows.map(function(r, i){
          return '<div class="xbl-gc xbl-gc--rec"' + t(r.t || 'record-' + i) + '><span class="xbl-recav">' + (r.logo ? '<img src="' + logoSrc(r.logo) + '" alt="">' : I('company')) + '</span>' +
            '<span class="xbl-rec"><b>' + esc(r.name) + '</b><span>' + esc(r.domain) + '</span></span></div>';
        }).join('') + '</div>' +
      '<div class="xbl-grid__main"><div class="xbl-grid__hrow">' + cols.map(savedHead).join('') + '</div>' +
        rows.map(function(r){ return '<div class="xbl-grid__row">' + cols.map(function(c, j){ return savedCell(c, r.cells[j]); }).join('') + '</div>'; }).join('') +
      '</div>' +
      pager({ from: 1, to: o.total || 32, total: o.total || 32 }) +
    '</div>';
    return '<main class="xb-main xbl-page xbl-page--flush">' +
      '<div class="xbl-stitle"' + t('saved-title') + '>' + (o.title || "CrowdBlossom's Customers vs. AcmeCo's Customers") + '</div>' +
      '<div class="xbl-sbar"><div class="xbl-sbar__l">' + fbtn('Sort', { icon: 'sort-switch', t: 'saved-sort' }) + fbtn('Filter', { icon: 'filter', count: o.filters == null ? 2 : o.filters, t: 'saved-filter' }) + fbtn('Columns', { icon: 'columns', t: 'saved-columns' }) + '</div>' +
        '<div class="xbl-sbar__r"><span class="xbl-sbar__av">' + avatar(o.initials || 'MB', { size: 32 }) + '</span>' +
          '<div class="xbl-anchor">' + sbtn('Actions', 'outline', { right: 'chevron-down', t: 'saved-actions', cls: 'xbl-act' + (o.menu === 'actions' ? ' is-open' : '') }) + (o.menu === 'actions' ? savedActionsMenu({ active: o.menuActive }) : '') + '</div>' +
          sbtn('Share', 'neutral', { t: 'saved-share' }) + sbtn('Save', 'primary', { off: !o.dirty, t: 'saved-save' }) + '</div></div>' +
      grid +
      (o.toast ? A.toast(o.toast, true) : '') +
    '</main>';
  }

  /* ---------- Notification Settings modal ----------
     o.title (default 'Notification Settings'; the Navattic flow from the lists bell used
       'Notification Settings for <list name>')
     o.emails ['matt.brewer@crowdblossom.com'] tags; o.channel null | channel name (selected)
     o.menu true: channel menu open; o.channels [{ name, type: 'channel'|'connect'|'private' }]
     o.activeChannel hovered channel name; o.partner partner name for the Slack Connect alert */
  var CHANNELS = [
    { name: 'attribution' }, { name: 'cosell-bozala', type: 'connect' }, { name: 'crossbeam-overlaps-all-mutual-customers' },
    { name: 'crossbeam-webhook' }, { name: 'general' }, { name: 'intro-to-prospects' }, { name: 'notifications' },
    { name: 'random' }, { name: 'warm-up-cold-prospect' }, { name: 'yardee-crowdblossom', type: 'private' }
  ];
  function chanIcon(c){ return '<img src="' + SLACK[c.type || 'channel'] + '" alt="">'; }
  function notificationsModal(o){
    o = o || {};
    var chans = o.channels || CHANNELS;
    var sel = o.channel ? chans.filter(function(c){ return c.name === o.channel; })[0] || { name: o.channel } : null;
    var emails = o.emails || ['matt.brewer@crowdblossom.com'];
    var body = '<div class="xbl-ns">' +
      '<label class="xbl-label">Email Addresses</label>' +
      '<div class="xbl-tags"' + t('notif-emails') + '>' + (emails.length ? emails.map(function(e){ return '<span class="xbl-tag">' + e + I('x-circle') + '</span>'; }).join('') : '<span class="xbl-tags__ph">Start typing...</span>') + '</div>' +
      '<label class="xbl-label xbl-label--chan">Slack Channel <span' + t('notif-channel-info') + '>' + I('information-circle') + '</span></label>' +
      '<div class="xbl-field">' +
        '<div class="xbl-sel' + (o.menu ? ' is-open' : '') + '"' + t('notif-channel') + '>' + (sel ? chanIcon(sel) + '<span class="is-val">' + sel.name + '</span>' : '<span>Select Channel</span>') + I('chevron-down') + '</div>' +
        (o.menu ? '<div class="xbl-chanmenu xb-anim-fade"' + t('channel-menu') + '>' + chans.map(function(c){
          return '<div class="xbl-chan' + ((o.activeChannel || chans[0].name) === c.name ? ' is-on' : '') + '"' + t('channel-' + slug(c.name)) + '>' + chanIcon(c) + '<span>' + c.name + '</span></div>';
        }).join('') + '</div>' : '') +
      '</div>' +
      '<span class="xbl-help">Note: Ensure that everyone in this Slack channel should have access to this partner data</span>' +
      (sel && sel.type === 'connect' ? '<div class="xbl-alert"' + t('notif-connect-alert') + '>' + I('warning') + '<p>This report is sending notifications to a Slack Connect Channel with ' + (o.partner || 'Bozala') + '</p></div>' : '') +
    '</div>';
    return bmodal({
      variant: 'data', w: 800, anim: o.anim, title: o.title || 'Notification Settings', xt: 'notif-close', mt: 'notif-modal', footEnd: true,
      body: body,
      foot: sbtn('Cancel', 'neutral', { size: 'lg', t: 'notif-cancel' }) + sbtn('Save Preferences', 'primary', { size: 'lg', t: 'notif-save' })
    });
  }

  /* ---------- shared (static) list page ----------
     o.title; o.orgs ['crowdblossom','bozala']; o.desc description under the title (optional)
     o.created 'May 13, 2025'; o.updated '1 year ago'; o.users [['MB','pink'],['SD','blue']]
     o.rows [{ name, domain, own, partner, opp, stage, amount, note, partnerNote, status }]
     o.scroll px the grid is scrolled horizontally (0 shows owners; 600 shows the notes columns)
     o.partner partner name for the column groups ('Bozala')
     o.extra extra columns before the add-column button: [{ label, w, cell: function(row) -> html }]
       (e.g. the PartnerStack column: cell: function(r){ return A.builder.psCell(r.ps, slug) }) */
  /* owner names in ROWS are sample people (the live snapshot's users replaced, per the build brief) */
  var SHARED_ROWS = [{ name: 'Surveypal', domain: 'surveypal.com', own: 'Bianca Lavine', partner: 'Sara Daniels', opp: 'Premium Tier', stage: 'Value Proposition', amount: '150,000', note: 'hey, do you know the decision maker?' }];
  function chip(icon, text, kind){ return '<span class="xbl-chip xbl-chip--' + kind + '">' + I(icon) + '<span>' + esc(text) + '</span></span>'; }
  function sharedListPage(o){
    o = o || {};
    var partner = o.partner || 'Bozala', orgs = o.orgs || ['crowdblossom', 'bozala'];
    var rows = o.rows || SHARED_ROWS;
    var extra = o.extra || [];
    var users = o.users || [['MB', 'pink'], ['SD', 'blue']];
    var group = function(kind, w, label, org){
      return '<div class="xbl-sg xbl-sg--' + kind + '" style="width:' + w + 'px">' + (kind === 'private' ? I('hidden', 'xbl-sg__eye') : (label ? orgAv(org, 16) + '<span>' + label + '</span>' : '')) + I('grip', 'xbl-sg__grip') + '</div>';
    };
    var hcell = function(label, o2){
      o2 = o2 || {};
      return '<div class="xbl-sh' + (o2.priv ? ' is-priv' : '') + '" style="width:' + (o2.w || 200) + 'px">' + (o2.edit ? I('edit', 'xbl-sh__edit') : '') + '<b>' + label + '</b>' + I('arrow-up', 'xbl-sh__sort') + (o2.more ? '<span class="xbl-sh__more">' + I('menu') + '</span>' : '') + '</div>';
    };
    var cells = rows.map(function(r){
      return '<div class="xbl-sr">' +
        '<div class="xbl-sc" style="width:200px">' + chip('person', r.own, 'own') + '</div>' +
        '<div class="xbl-sc" style="width:200px">' + chip('person', r.partner, 'partner') + '</div>' +
        '<div class="xbl-sc is-priv" style="width:200px">' + (r.opp ? chip('opportunity', r.opp, 'opp') : '') + '</div>' +
        '<div class="xbl-sc is-priv" style="width:200px">' + (r.stage ? chip('status', r.stage, 'opp') : '') + '</div>' +
        '<div class="xbl-sc is-priv" style="width:200px">' + (r.amount ? chip('usd', r.amount, 'opp') : '') + '</div>' +
        '<div class="xbl-sc" style="width:200px"' + t('note-' + slug(r.name)) + '>' + (r.note ? '<p class="xbl-snote">' + esc(r.note) + '</p>' : '') + '</div>' +
        '<div class="xbl-sc" style="width:200px"' + t('partner-note-' + slug(r.name)) + '>' + (r.partnerNote ? '<p class="xbl-snote">' + esc(r.partnerNote) + '</p>' : '') + '</div>' +
        '<div class="xbl-sc" style="width:200px">' + (r.status || '') + '</div>' +
        extra.map(function(c){ return '<div class="xbl-sc" style="width:' + (c.w || 200) + 'px">' + (c.cell ? c.cell(r) : '') + '</div>'; }).join('') +
        '<div class="xbl-sc" style="width:60px"></div>' +
      '</div>';
    }).join('');
    return '<main class="xb-main xbl-page xbl-page--shared">' +
      '<div class="xbl-stop">' +
        '<div class="xbl-stop__row"><div class="xbl-stop__l"><span class="xbl-orgs">' + orgs.map(function(k){ return orgAv(k, 32); }).join('') + '</span><p class="xbl-stop__title"' + t('shared-title') + '>' + (o.title || 'CrowdBlossom &amp; Bozala June Co-Sell Targets') + '</p></div>' +
          '<div class="xbl-stop__r"><span class="xbl-users">' + users.map(function(u){ return avatar(u[0], { size: 24, tone: u[1] }); }).join('') + '</span>' +
            sbtn('Share', 'neutral', { t: 'shared-share', cls: 'xbl-mr8' }) + sbtn('', 'outline', { icon: 'edit', cls: 'xbl-sq', t: 'shared-edit' }) + '</div></div>' +
        '<div class="xbl-stop__info"><p class="xbl-stop__desc"' + t('shared-desc') + '>' + (o.desc || '') + '</p>' +
        '<div class="xbl-stop__meta"><span class="xbl-pip">' + avatar(users[0][0], { size: 24, tone: users[0][1] }) + orgAv(orgs[0], 12) + '</span><span>Created ' + (o.created || 'May 13, 2025') + '</span>' +
          '<span class="xbl-pip">' + avatar((users[1] || users[0])[0], { size: 24, tone: (users[1] || users[0])[1] }) + orgAv(orgs[0], 12) + '</span><span>Last updated ' + (o.updated || '1 year ago') + '</span></div></div>' +
      '</div>' +
      '<div class="xbl-srec"><span' + t('shared-records') + '>' + rows.length + ' Records</span>' + sbtn('Add more records', 'outline', { icon: 'add', t: 'shared-add-records', cls: 'xbl-addrec' }) + '</div>' +
      '<div class="xbl-sgrid"' + t('shared-grid') + '>' +
        '<div class="xbl-sgrid__pin"><div class="xbl-sg xbl-sg--own xbl-sg--pin"></div>' +
          '<div class="xbl-sh xbl-sh--pin">' + cb('off') + '<b>Name</b>' + I('arrow-up', 'xbl-sh__sort') + '</div>' +
          rows.map(function(r){ return '<div class="xbl-sr"><div class="xbl-sc xbl-sc--pin">' + cb('off') + '<span class="xbl-srec__n"><b>' + esc(r.name) + '</b><span>' + esc(r.domain) + '</span></span><span class="xbl-send">' + I('send') + '</span></div></div>'; }).join('') +
        '</div>' +
        '<div class="xbl-sgrid__vp"><div class="xbl-sgrid__in" style="transform:translateX(-' + (o.scroll || 0) + 'px)">' +
          '<div class="xbl-sgrid__g">' + group('own', 200, 'You', orgs[0]) + group('partner', 200, partner, orgs[1]) + group('private', 600) + group('own', 200, 'You', orgs[0]) + group('partner', 200, partner, orgs[1]) + group('own', 200) + extra.map(function(c){ return group('own', c.w || 200); }).join('') + '<div class="xbl-sg xbl-sg--blank" style="width:60px"></div></div>' +
          '<div class="xbl-sgrid__h">' + hcell('Account Owner Name') + hcell('Account Owner Name') + hcell('Opportunity Name', { priv: true }) + hcell('Opportunity Stage', { priv: true }) + hcell('Opportunity Amount', { priv: true }) +
            hcell('Notes', { edit: true }) + hcell('Notes') + hcell('status', { edit: true, more: true }) + extra.map(function(c){ return hcell(c.label, { w: c.w }); }).join('') + '<div class="xbl-sh xbl-sh--add" style="width:60px"><span class="xbl-addcol"' + t('shared-add-column') + '>' + I('add') + '</span></div></div>' +
          cells +
        '</div></div>' +
      '</div>' +
      (o.toast ? A.toast(o.toast, true) : '') +
    '</main>';
  }

  /* ---------- Edit Static List modal ----------
     o.name list name; o.desc description ('' shows the placeholder); o.changed enables Save Changes */
  function editListModal(o){
    o = o || {};
    return bmodal({
      variant: 'primary', w: 600, anim: o.anim, title: 'Edit Static List', xt: 'edit-close', mt: 'edit-modal',
      body: '<label class="xbl-label">List Name</label><div class="xbl-input xbl-mb12"' + t('edit-name') + '><span class="is-val">' + (o.name || 'CrowdBlossom &amp; Bozala June Co-Sell Targets') + '</span></div>' +
        '<label class="xbl-label">List Description</label><div class="xbl-textarea' + (o.focus ? ' is-focus' : '') + '"' + t('edit-desc') + '>' +
          (o.desc ? '<span class="is-val">' + o.desc + '</span>' : '<span>Add a description to help your partner know what to expect when collaborating on this List together</span>') + '</div>',
      foot: '<button class="xb-btn xb-btn--lg xbl-btn--danger-ghost"' + t('edit-delete') + '><span>Delete List</span></button>' +
        sbtn('Cancel', 'neutral', { size: 'lg', cls: 'xbl-ml-auto', t: 'edit-cancel' }) + sbtn('Save Changes', 'primary', { size: 'lg', off: !o.changed, t: 'edit-save' })
    });
  }

  /* ---------- Delete List confirmation (Navattic edit-delete-shared-list-8; Bitts data modal) ---------- */
  /* Delete List confirmation: from the live app (Oct 2026): centred, no close button,
     two equal buttons "Don't delete" (neutral) and "Delete" (danger). */
  function deleteListModal(o){
    o = o || {};
    return bmodal({
      variant: 'primary', cls: 'xbl-modal--confirm', w: 400, anim: o.anim, title: 'Delete List?', mt: 'delete-modal', noX: true, footSplit: true,
      desc: 'Are you sure you want to delete this List?',
      foot: sbtn('Don\u2019t delete', 'neutral', { size: 'lg', t: 'delete-cancel' }) + '<button class="xb-btn xb-btn--lg xbl-btn--danger"' + t('delete-confirm') + '><span>Delete</span></button>'
    });
  }

  A.lists = {
    listsPage: listsPage, listsTable: listsTable, newMenu: newMenu, actionsMenu: actionsMenu,
    foldersTable: foldersTable, folderPage: folderPage, folderModal: folderModal,
    savedListPage: savedListPage, savedActionsMenu: savedActionsMenu, notificationsModal: notificationsModal,
    sharedListPage: sharedListPage, editListModal: editListModal, deleteListModal: deleteListModal,
    ROWS: ROWS, FOLDERS: FOLDERS, CHANNELS: CHANNELS, SAVED_COLS: SAVED_COLS, SAVED_ROWS: SAVED_ROWS, SHARED_ROWS: SHARED_ROWS
  };

  /* ---------- gallery ---------- */
  var side = function(){ return A.sidebar({ active: 'Lists' }); };
  var page = function(fn){ return function(){ return side() + fn(); }; };
  var sel2 = function(){ return ROWS.map(function(r, i){ var x = {}; for(var k in r) x[k] = r[k]; x.selected = i === 2 || i === 3; return x; }); };
  var CO = { w: 1280, h: 800 };
  A.gallery('Lists', 'Lists page: All tab', page(function(){ return listsPage({}); }), CO);
  A.gallery('Lists', 'Lists page: + New menu open', page(function(){ return listsPage({ menu: 'new' }); }), CO);
  A.gallery('Lists', 'Lists page: two rows selected, Actions button shown', page(function(){ return listsPage({ rows: sel2() }); }), CO);
  A.gallery('Lists', 'Lists page: bulk Actions menu open (Move to)', page(function(){ return listsPage({ rows: sel2(), menu: 'actions' }); }), CO);
  A.gallery('Lists', 'Lists page: Folders tab', page(function(){ return listsPage({ tab: 'folders', counts: {} }); }), CO);
  A.gallery('Lists', 'Lists page: shared static list row, bell Off, toast', page(function(){
    var rows = ROWS.slice(0, 9).map(function(r){ var x = {}; for(var k in r) x[k] = r[k]; return x; });
    rows.splice(1, 0, { name: 'CrowdBlossom &amp; Bozala Coselling Opptys Jun 2026', overlaps: 'Bozala', shared: { people: 2, from: 'Bozala' }, owner: 'Gabe Bell', edited: '10 June 2026', static: true });
    rows[0].notif = 'off';
    return listsPage({ rows: rows, toast: 'Notification Settings Saved' });
  }), CO);
  A.gallery('Lists', 'Create Folder modal: empty', page(function(){ return listsPage({}) + folderModal({}); }), { modal: true });
  A.gallery('Lists', 'Create Folder modal: name typed', page(function(){ return listsPage({}) + folderModal({ name: 'Co-Selling Lists', focus: true }); }), { modal: true });
  A.gallery('Lists', 'Folder page (Co-Marketing Reports)', page(function(){ return folderPage({}); }), CO);
  A.gallery('Lists', 'Saved list page', page(function(){ return savedListPage({}); }), CO);
  A.gallery('Lists', 'Saved list page: Actions menu open', page(function(){ return savedListPage({ menu: 'actions' }); }), CO);
  A.gallery('Lists', 'Notification Settings modal', page(function(){ return savedListPage({}) + notificationsModal({}); }), { modal: true });
  A.gallery('Lists', 'Notification Settings modal: Slack channel menu open', page(function(){ return savedListPage({}) + notificationsModal({ menu: true, activeChannel: 'cosell-bozala' }); }), { modal: true });
  A.gallery('Lists', 'Notification Settings modal: Slack Connect channel selected (from the lists bell)', page(function(){ return listsPage({}) + notificationsModal({ title: "Notification Settings for CrowdBlossom's accounts vs. Bozala's accounts", emails: [], channel: 'cosell-bozala' }); }), { modal: true });
  A.gallery('Lists', 'Shared list page', page(function(){ return sharedListPage({}); }), CO);
  A.gallery('Lists', 'Shared list page: description, scrolled to notes', page(function(){ return sharedListPage({ title: 'CrowdBlossom &amp; Bozala Coselling Opptys Jun 2026', desc: "These mutual opptys would be great for our next co-selling campaign. Let's collab on these accounts. Drop next steps in the Notes column.", created: 'Jun 5, 2026', updated: '8 seconds ago', scroll: 600 }); }), CO);
  /* Round 3: the Surfzer co-sell Shared List (Navattic r3 crossbeam-story 10-11; partner user Meghan Holt is a sample person) */
  var SZ_ROWS = function(notes){ return (A.builder ? A.builder.SURFZER_SHARED : []).map(function(r, i){ var x = {}; for(var k in r) x[k] = r[k]; if(notes){ x.note = notes[i][0]; x.partnerNote = notes[i][1]; } return x; }); };
  var SZ_LIST = { title: 'CrowdBlossom &amp; Surfzer Open Opps 9/19', orgs: ['crowdblossom', 'surfzer'], partner: 'Surfzer', users: [['MB', 'pink'], ['MH', 'blue']],
    desc: "These mutual opps would be great for our next co-selling campaign. Let's collaborate on these accounts and determine next steps.", created: 'Sep 19, 2026', updated: '24 seconds ago' };
  var szList = function(o){ var x = {}; for(var k in SZ_LIST) x[k] = SZ_LIST[k]; for(k in o) x[k] = o[k]; return sharedListPage(x); };
  A.gallery('Lists', 'Shared list page: Surfzer co-sell list (5 records)', page(function(){ return szList({ rows: SZ_ROWS() }); }), CO);
  A.gallery('Lists', 'Shared list page: Surfzer list, notes from you and Meghan', page(function(){ return szList({ scroll: 600, rows: SZ_ROWS([
    ["They're up for a renewal 11/3", "let's chat about this one"], ['', 'this is a great co-selling opp'], ['', ''], ['', 'I can loop Sam in with your AE'], ['', ''] ]) }); }), CO);
  A.gallery('Lists', 'Edit Static List modal: unchanged', page(function(){ return sharedListPage({}) + editListModal({}); }), { modal: true });
  A.gallery('Lists', 'Edit Static List modal: description typed', page(function(){ return sharedListPage({}) + editListModal({ desc: "These mutual opptys would be great for our next co-selling campaign. Let's collab on these accounts.", changed: true, focus: true }); }), { modal: true });
  A.gallery('Lists', 'Delete List confirmation', page(function(){ return sharedListPage({}) + deleteListModal({}); }), { modal: true });
})();
