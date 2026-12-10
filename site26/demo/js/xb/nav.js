/* ============================================================
   APP AREA: NAVIGATION (js/xb/nav.js)
   Everything around the app's left sidebar for the navigation tour:
   - sidebar(): A.sidebar with a data-t id on every row, sub-item, the
     org switcher and the collapse button, plus hover / open states
   - rail(): the collapsed sidebar (56px icon rail) and its hover flyouts
   - orgMenu(), helpMenu(), notifications(), searchModal(): the panels
     the sidebar opens.
   Recreated from the live app (reference snapshots nav-org-menu,
   nav-help-menu, nav-search, nav-notifications, Oct 2026). The collapsed
   rail has no snapshot: it follows the app's own sidebar component code
   and stylesheet (ApplicationLayout: .sidebar-content.closed{width:56px},
   SidebarLink teleported badge, SidebarLinkNavItems flyout, SidebarHeading
   concealed toggle). Styles: css/xb/nav.css (prefix xb-nv-).
   Pure functions: each takes a plain options object and returns HTML.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');
  var ORG_LOGO = ROOT + 'assets/app/logos/crowdblossom.svg';
  var LOGOS = { surfzer: ROOT + 'assets/app/logos/surfzer.svg', yaarde: ROOT + 'assets/app/logos/yaarde.svg',
    bozala: ROOT + 'assets/app/logos/bozala.svg', holver: ROOT + 'assets/app/logos/holver.svg' };
  /* Crossbeam mark (same data URI as A.sidebar's top) */
  var MARK = 'data:image/svg+xml,%3csvg%20width=%2732%27%20height=%2732%27%20viewBox=%270%200%2032%2032%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3e%3cpath%20d=%27M12.4209%2022.0655H0V32H32V22.0655H19.5791L15.9875%2016L12.4209%2022.0655Z%27%20fill=%27%23F53251%27/%3e%3cpath%20d=%27M0%200V9.93448H12.4209L15.9875%2016L19.5791%209.93448H32V0H0Z%27%20fill=%27%2377D9E2%27/%3e%3c/svg%3e';

  function slug(s){ return String(s).toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* Sidebar rows in app order (mirrors A.sidebar). [icon, label, badge, sub-items] */
  var NAV = [
    [['search', 'Search'], ['notifications', 'Notifications', '6'], ['artificial-intelligence', 'Ask AI'], ['robot', 'Agents']],
    [['overlap', 'Account Mapping'], ['generate-new-pipeline', 'Pipeline Generation'], ['opportunity', 'Deal Navigator']],
    [['partner', 'Partners', '1', ['Partner List', 'Invitations', 'Sharing Dashboard']], ['list', 'Lists'], ['collaborate', 'Messages'], ['value-potential', 'Performance'], ['revenue', 'Attribution']],
    [['data-source', 'Data', null, ['Data Sources', 'Populations', 'Sharing Settings', 'Integrations']],
     ['settings', 'Settings', null, ['Organization Settings', 'Sales Settings', 'Team', 'Roles & Permissions', 'Plan & Billing', 'Profile & Preferences', 'Labs', 'API Keys']]]
  ];
  var ALL = [];
  NAV.forEach(function(sec){ sec.forEach(function(r){ ALL.push(r[1]); (r[3] || []).forEach(function(s){ ALL.push(s); }); }); });
  ALL.push('Help');

  /* data-t id of a sidebar label: 'nv-' + slug ('Roles & Permissions' -> 'nv-roles-permissions') */
  function navId(label){ return 'nv-' + slug(label); }
  function defaultIds(over){
    var m = {};
    ALL.forEach(function(l){ m[l] = navId(l); });
    for(var k in (over || {})) m[k] = over[k];
    return m;
  }
  /* add a class to the element carrying data-t="id" (A.sidebar writes class before data-t) */
  function addClass(html, id, cls){
    if(!id) return html;
    return html.replace(new RegExp('class="([^"]*)"(\\s*data-t="' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '")'), function(m, c, rest){ return 'class="' + (c ? c + ' ' : '') + cls + '"' + rest; });
  }

  /* ---------- expanded sidebar ---------- */
  /* Expanded sidebar: A.sidebar plus ids and states.
     o.group / o.active / o.org   as A.sidebar
     o.t       { label: id } overrides; every row, group header, sub-item and Help gets navId(label)
               by default, the org switcher 'nv-org', the collapse button 'nv-collapse', the whole
               sidebar 'nv-sidebar' (key 'side'; same on rail())
     o.hover   label (or 'org' | 'collapse') drawn hovered (bg white 10%, text white)
     o.open    'org' marks the org switcher open (bg white 15%, white text, as when its menu shows)
     o.scroll  'top': with a group open, keep the list scrolled to the top instead of the bottom */
  function sidebar(o){
    o = o || {};
    var ids = defaultIds(o.t);
    var html = A.sidebar({ group: o.group, active: o.active, org: o.org, t: ids });
    /* A.sidebar shows an open group scrolled to the bottom; scroll: 'top' keeps the list at the top
       (Search / Notifications visible, as when those panels are open) */
    if(o.scroll === 'top') html = html.replace('xb-side__scroll is-grouped', 'xb-side__scroll');
    /* xb-nv-side: live-app vertical metrics (heading 68px, separators 34px), see css/xb/nav.css */
    html = html.replace('<aside class="xb-side">', '<aside class="xb-side xb-nv-side"' + t(ids.side || 'nv-sidebar') + '>');
    var orgCls = 'xb-nv-org' + (o.open === 'org' ? ' is-open' : '') + (o.hover === 'org' ? ' is-hover' : '');
    html = html.replace('<div class="xb-org">', '<div class="xb-org ' + orgCls + '"' + t(ids.org || 'nv-org') + '>');
    html = html.replace(/(<div class="xb-side__top"><img src="[^"]*" alt="">)(<svg[^]*?<\/svg>)/, function(m, a, svg){
      return a + '<span class="xb-nv-toggle' + (o.hover === 'collapse' ? ' is-hover' : '') + '"' + t(ids.collapse || 'nv-collapse') + '>' + svg + '</span>';
    });
    if(o.hover && o.hover !== 'org' && o.hover !== 'collapse') html = addClass(html, ids[o.hover], 'xb-nv-hover');
    return html;
  }

  /* ---------- collapsed rail ---------- */
  /* Collapsed sidebar (56px): icons only, counts as small badges on the icon, no Beta tag.
     o.active   label of the current page (a top row, or a sub-item: its group icon is then highlighted)
     o.hover    label drawn hovered, or 'collapse' (the expand toggle replaces the logo, as on hover)
     o.flyout   label whose hover flyout is open: a group lists its pages (title + items),
                a top row shows its name in a dark tooltip
     o.open     'org' marks the org switcher open
     o.scroll   px the icon list is scrolled by (Settings sits under the footer at 800px tall; 24 shows it)
     o.t        { label: id } overrides (same defaults as sidebar(); 'nv-org', 'nv-collapse')
     Flyout data-t: 'nv-flyout', its items navId(label) + '-fly'. */
  function rail(o){
    o = o || {};
    var ids = defaultIds(o.t);
    var groupOf = {};
    NAV.forEach(function(sec){ sec.forEach(function(r){ (r[3] || []).forEach(function(s){ groupOf[s] = r[1]; }); }); });
    var activeTop = groupOf[o.active] || o.active;
    var y = 68, rowsY = {}, flyout = '';
    var row = function(r){
      var on = r[1] === activeTop, hov = r[1] === o.hover || r[1] === o.flyout;
      rowsY[r[1]] = y; y += (r[1] === 'Search' || r[1] === 'Ask AI') ? 36 : 40; /* app: no mb-4 under Search and Ask AI */
      return '<div class="xb-nv-rail__row' + (on ? ' is-on' : '') + (hov && !on ? ' is-hover' : '') + '"' + t(ids[r[1]]) + '>' +
        '<span class="xb-nv-rail__ic">' + I(r[0]) + (r[2] ? '<span class="xb-nv-rail__badge">' + r[2] + '</span>' : '') + '</span></div>';
    };
    var secs = NAV.map(function(sec, i){
      if(i) y += 34; /* separator: 4px + 30px block with the line at 13px */
      var h = '<div class="xb-nv-rail__nav"' + (!i && o.scroll ? ' style="margin-top:-' + o.scroll + 'px"' : '') + '>' + sec.map(row).join('') + '</div>';
      y -= 4; /* last row has no gap below */
      return h;
    });
    var top = o.hover === 'collapse'
      ? '<span class="xb-nv-toggle is-hover"' + t(ids.collapse || 'nv-collapse') + '>' + I('sidebar-left') + '</span>'
      : '<img src="' + MARK + '" alt=""><span class="xb-nv-toggle is-concealed"' + t(ids.collapse || 'nv-collapse') + '>' + I('sidebar-left') + '</span>';
    var orgCls = 'xb-org xb-nv-org' + (o.open === 'org' ? ' is-open' : '') + (o.hover === 'org' ? ' is-hover' : '');
    var helpOn = o.hover === 'Help' || o.flyout === 'Help';
    if(o.scroll) for(var k in rowsY) rowsY[k] -= o.scroll;
    rowsY.Help = 712;
    if(o.flyout) flyout = railFlyout(o.flyout, rowsY[o.flyout], o.active, ids);
    return '<aside class="xb-side xb-nv-side xb-nv-rail"' + t(ids.side || 'nv-sidebar') + '>' +
        '<div class="xb-side__top xb-nv-rail__top">' + top + '</div>' +
        '<div class="xb-side__scroll">' + secs.join('<div class="xb-nav__sep"></div>') + '</div>' +
        '<div class="xb-side__bottom">' +
          '<div class="xb-nav__sep" style="margin-top:0"></div>' +
          '<div class="xb-nv-rail__nav"><div class="xb-nv-rail__row' + (helpOn ? ' is-hover' : '') + '"' + t(ids.Help) + '><span class="xb-nv-rail__ic">' + I('question-circle') + '</span></div></div>' +
          '<div class="' + orgCls + '"' + t(ids.org || 'nv-org') + '><i><img src="' + ORG_LOGO + '" alt=""></i></div>' +
        '</div>' +
      '</aside>' + flyout;
  }
  /* hover flyout next to a rail row (app: .sidebar-link__popover at left 46px + 12px popover gutter) */
  function railFlyout(label, rowY, active, ids){
    var r = null;
    NAV.forEach(function(sec){ sec.forEach(function(x){ if(x[1] === label) r = x; }); });
    var id = ' data-t="nv-flyout"';
    if(r && r[3]){
      var items = r[3].map(function(s){
        return '<li><a class="xb-nv-fly__item' + (s === active ? ' is-on' : '') + '"' + t(ids[s] + '-fly') + '>' + s + '</a></li>';
      }).join('');
      /* popover vertically centred on the 36px row */
      var h = 8 + 18 + r[3].length * 38 + (r[3].length - 1) * 4 + 8;
      var top = Math.max(8, Math.min(800 - 8 - h, rowY + 18 - h / 2));
      return '<div class="xb-nv-fly xb-nv-fly--wide xb-anim-fade" style="top:' + top + 'px"' + id + '><span class="xb-nv-fly__title">' + label + '</span><ul>' + items + '</ul></div>';
    }
    return '<div class="xb-nv-fly xb-anim-fade" style="top:' + (rowY + 5) + 'px"' + id + '><span class="xb-nv-fly__link">' + label + '</span></div>';
  }

  /* ---------- org switcher menu ---------- */
  /* Org switcher menu (opens to the right of the CrowdBlossom row).
     o.orgs     [{ name, domain, logo }] in the app's order (A-Z); default the one CrowdBlossom org.
                With one org the row is inert; with several the current one is highlighted.
     o.current  name of the current org (default the first)
     o.collapsed  true when the sidebar is collapsed (menu sits at 58px instead of 218px)
     o.hover    'logout' or an org name drawn hovered
     o.anim     fade in
     data-t: 'nv-org-menu', each org 'nv-org-' + slug(name), 'nv-logout' */
  function orgMenu(o){
    o = o || {};
    var orgs = o.orgs || [{ name: 'CrowdBlossom', domain: 'crowdblossom.software.2.0.com', logo: ORG_LOGO }];
    var cur = o.current || orgs[0].name, many = orgs.length > 1;
    var rows = orgs.map(function(g){
      var on = many && g.name === cur, hov = o.hover === g.name;
      return '<div class="xb-nv-orgopt' + (on ? ' is-on' : '') + (hov ? ' is-hover' : '') + '"' + t('nv-org-' + slug(g.name)) + '>' +
        '<i class="xb-nv-orgav"><img src="' + (g.logo || ORG_LOGO) + '" alt=""></i>' +
        '<div><b>' + g.name + '</b><small>' + g.domain + '</small></div></div>';
    }).join('');
    return '<div class="xb-nv-orgmenu' + (o.collapsed ? ' is-rail' : '') + (o.anim ? ' xb-anim-fade' : '') + '"' + t('nv-org-menu') + '><div class="xb-nv-orgmenu__in">' +
      rows + '<div class="xb-nv-orgmenu__div"></div>' +
      '<div class="xb-nv-orgopt xb-nv-orgopt--out' + (o.hover === 'logout' ? ' is-hover' : '') + '"' + t('nv-logout') + '>' + I('logout') + '<span>Logout</span></div>' +
    '</div></div>';
  }

  /* ---------- Help menu ---------- */
  /* "Need Help?" menu next to the Help row.
     o.hover     'chat' | 'help-center' | 'academy' drawn hovered
     o.collapsed true when the sidebar is collapsed      o.anim  fade in
     data-t: 'nv-help-menu', 'nv-help-chat', 'nv-help-center', 'nv-help-academy' */
  var HELP = [
    { id: 'chat', t: 'nv-help-chat', icon: 'collaborate', title: 'Chat with Support', desc: 'Get help from our support team' },
    { id: 'help-center', t: 'nv-help-center', icon: 'question-circle', title: 'Visit Help Center', desc: 'Browse articles and guides', ext: true },
    { id: 'academy', t: 'nv-help-academy', icon: 'academy', title: 'Crossbeam Academy', desc: 'Learn best practices and strategies', ext: true }
  ];
  function helpMenu(o){
    o = o || {};
    return '<div class="xb-nv-help' + (o.collapsed ? ' is-rail' : '') + (o.anim ? ' xb-anim-fade' : '') + '"' + t('nv-help-menu') + '>' +
      '<span class="xb-nv-help__head">Need Help?</span>' +
      HELP.map(function(h){
        return '<div class="xb-nv-help__item' + (o.hover === h.id ? ' is-hover' : '') + '"' + t(h.t) + '>' + I(h.icon, 'xb-nv-help__ic') +
          '<div class="xb-nv-help__txt"><b>' + h.title + (h.ext ? I('external-link', 'xb-nv-help__ext') : '') + '</b><span>' + h.desc + '</span></div></div>';
      }).join('') +
    '</div>';
  }

  /* ---------- Notifications panel ---------- */
  var NOTIFS = [
    { title: 'Data Shared', partner: 'surfzer', kind: 'population', body: 'Surfzer has shared Greenfield accounts from their Customers Population with you', action: 'Create List' },
    { title: 'Data Shared', partner: 'yaarde', kind: 'population', body: 'Yaarde has shared Greenfield accounts from their Prospects Population with you', action: 'Create List' },
    { title: 'Data Shared', partner: 'yaarde', kind: 'population', body: 'Yaarde has shared Greenfield accounts from their Open Opportunities Population with you', action: 'Create List' },
    { title: 'Data Shared', partner: 'yaarde', kind: 'population', body: 'Yaarde has shared Greenfield accounts from their Customers Population with you', action: 'Create List' },
    { title: 'Data Ready', source: 'csv', kind: 'company', body: 'Your CSV Upload data has finished processing', action: 'Create Population' },
    { title: 'Connection Error', source: 'dynamics', kind: 'data-source', danger: true, body: 'Your Microsoft Dynamics connection encountered an error', action: 'View Error' }
  ];
  /* Notifications panel (opens to the right of the Notifications row).
     o.items  [{ title, partner: logo key (surfzer|yaarde|bozala|holver) or logo URL, source: core LOGO key
                 (csv|dynamics|salesforce|hubspot) for system notices, kind: icon after the time
                 (population|company|data-source|...), danger: red icon, time (default '2 years ago'),
                 body, action: button label, unread (default true) }]
              default: the six notices of the live CrowdBlossom org
     o.collapsed true when the sidebar is collapsed          o.anim  fade in
     o.scroll    px the list is scrolled by
     data-t: 'nv-notif-menu', 'nv-mark-all', items 'nv-notif-<n>' (from 1), their buttons 'nv-notif-<n>-action' */
  function notifications(o){
    o = o || {};
    var items = (o.items || NOTIFS).map(function(n, i){
      var src = n.partner
        ? '<span class="xb-nv-ntf__av"><img src="' + (LOGOS[n.partner] || n.partner) + '" alt=""></span>'
        : '<img class="xb-nv-ntf__src" src="' + (A.LOGO[n.source] || n.source) + '" alt="">';
      var id = 'nv-notif-' + (i + 1);
      return (i ? '<hr class="xb-nv-ntf__hr">' : '') +
        '<div class="xb-nv-ntf__item"' + t(id) + '>' +
          '<div class="xb-nv-ntf__lead"><span class="xb-nv-ntf__dot' + (n.unread === false ? ' is-read' : '') + '"></span>' + src + '</div>' +
          '<div class="xb-nv-ntf__msg">' +
            '<div class="xb-nv-ntf__title"><span>' + n.title + '</span><span class="xb-nv-ntf__time"><span>' + (n.time || '2 years ago') + ' &bull;</span>' + I(n.kind || 'population', n.danger ? 'is-danger' : '') + '</span></div>' +
            '<div class="xb-nv-ntf__body">' + n.body + '</div>' +
            (n.action ? '<div class="xb-nv-ntf__foot"><span class="xb-nv-btnxs"' + t(id + '-action') + '>' + n.action + '</span></div>' : '') +
          '</div>' +
        '</div>';
    }).join('');
    return '<div class="xb-nv-ntf' + (o.collapsed ? ' is-rail' : '') + (o.anim ? ' xb-anim-fade' : '') + '"' + t('nv-notif-menu') + '>' +
      '<div class="xb-nv-ntf__scroll">' +
        /* header is position:sticky in the app, so it stays put while the list scrolls under it */
        '<div class="xb-nv-ntf__head"><span>Notifications</span><span class="xb-nv-btnxs"' + t('nv-mark-all') + '>Mark all as read</span></div>' +
        '<div' + (o.scroll ? ' style="margin-top:-' + o.scroll + 'px"' : '') + '>' + items + '</div>' +
      '</div></div>';
  }

  /* ---------- Search modal ---------- */
  var POPS = ['Whitespace Opportunities', 'Source: MSD - Customers', 'AMER Prospects', 'Source: Hubspot - Customers', 'Target Accounts - EMEA'];
  /* Universal search modal (Search row / Cmd+K).
     o.query     text typed (empty: placeholder "Search for anything")
     o.sections  [{ title, items: [{ title, subtitle, logo }] }] result groups. The app's group titles are
                 'Your Partners' (items with logo: logo key or URL, subtitle: domain), 'Populations',
                 'Records', 'Suggested Partners'. Default: one 'Populations' group (the live org's first five)
     o.invite    false hides the Invite Partner group (shown by default: Invite "<query>" to Crossbeam)
     o.hover     index of the result row drawn hovered (across sections; the invite row comes last)
     o.anim      animate in
     data-t: 'nv-search-modal', 'nv-search-input', rows 'nv-search-' + slug(title), 'nv-search-invite' */
  function searchModal(o){
    o = o || {};
    var secs = o.sections || [{ title: 'Populations', items: POPS.map(function(p){ return { title: p }; }) }];
    var n = 0;
    /* populations: plain title; partners (x.logo): org avatar + bold title + domain subtitle */
    var item = function(x){
      var av = x.logo ? '<span class="xb-nv-sr__org"><img src="' + (LOGOS[x.logo] || x.logo) + '" alt=""></span>' : '';
      var h = '<div class="xb-nv-sr__item' + (x.logo ? ' xb-nv-sr__item--org' : '') + (n === o.hover ? ' is-hover' : '') + '"' + t(x.t || 'nv-search-' + slug(x.title)) + '>' + av +
        '<span class="xb-nv-sr__txt">' + (x.logo ? '<b>' + x.title + '</b>' : '<span>' + x.title + '</span>') +
        (x.subtitle ? '<small>' + x.subtitle + '</small>' : '') + '</span></div>';
      n++; return h;
    };
    var body = secs.map(function(s){ return '<div class="xb-nv-sr__sec">' + s.title + '</div>' + s.items.map(item).join(''); }).join('');
    if(o.invite !== false){
      var inv = '<div class="xb-nv-sr__sec">Invite Partner</div>' +
        '<div class="xb-nv-sr__item xb-nv-sr__item--inv' + (n === o.hover ? ' is-hover' : '') + '"' + t('nv-search-invite') + '>' +
          '<span class="xb-nv-sr__av">' + I('company') + '</span>' +
          '<span class="xb-nv-sr__txt"><b>Invite "' + (o.query || '') + '" to Crossbeam</b></span></div>';
      body += inv;
    }
    var q = o.query ? '<span class="xb-nv-sr__q">' + o.query + '<i class="xb-nv-caret"></i></span>' : '<span class="xb-nv-sr__ph">Search for anything</span>';
    return '<div class="xb-overlay xb-nv-sr-dim' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-nv-sr' + (o.anim ? ' xb-anim' : '') + '"' + t('nv-search-modal') + '><div class="xb-nv-sr__content">' +
        '<div class="xb-nv-sr__input"' + t('nv-search-input') + '>' + I('search') + q + '</div>' +
        '<div class="xb-nv-sr__list">' + body + '</div>' +
      '</div></div>';
  }

  /* ---------- full screens ---------- */
  /* A whole 1280x800 frame: sidebar (or rail) + a main page + one open panel.
     o.panel     null | 'org' | 'help' | 'notifications' | 'search'
     o.collapsed true draws rail() instead of sidebar()
     o.main      main-area HTML (default: Data Sources page from XBApp.settings, else Partners page)
     o.nav       options for sidebar()/rail() (default Data group open, Data Sources active; with the
                 notifications / search panels the list stays scrolled to the top)
     o.menu      options for the open panel */
  function screen(o){
    o = o || {};
    var nav = o.nav || { group: 'data', active: 'Data Sources' };
    if(!o.nav && (o.panel === 'notifications' || o.panel === 'search')) nav.scroll = 'top';
    if(o.panel === 'org') nav.open = 'org';
    var side = o.collapsed ? rail(nav) : sidebar(nav);
    var main = o.main;
    if(main === undefined){
      main = A.settings && A.settings.dataSourcesPage ? A.settings.dataSourcesPage({})
        : (A.partners && A.partners.partnersPage ? A.partners.partnersPage({}) : '<main class="xb-main"></main>');
    }
    var m = o.menu || {};
    if(o.collapsed) m.collapsed = true;
    var panel = o.panel === 'org' ? orgMenu(m) : o.panel === 'help' ? helpMenu(m) : o.panel === 'notifications' ? notifications(m) : o.panel === 'search' ? searchModal(m) : '';
    return '<div class="xb-nv' + (o.collapsed ? ' xb-nv--rail' : '') + '">' + side + main + panel + '</div>';
  }

  A.nav = {
    sidebar: sidebar, rail: rail, orgMenu: orgMenu, helpMenu: helpMenu,
    notifications: notifications, searchModal: searchModal, screen: screen, navId: navId
  };

  /* ---------- gallery ---------- */
  var G = function(name, fn){ A.gallery('Navigation', name, fn, { modal: true }); };
  G('Sidebar: Data group open, Data Sources active (every row has a data-t id)', function(){ return screen({}); });
  G('Sidebar: Partners group open, Partner List active', function(){ return screen({ nav: { group: 'partners', active: 'Partner List' } }); });
  G('Sidebar: Settings group open, Profile & Preferences active', function(){ return screen({ nav: { group: 'settings', active: 'Profile & Preferences' } }); });
  G('Sidebar: hover on Attribution', function(){ return screen({ nav: { group: 'data', active: 'Data Sources', hover: 'Attribution' } }); });
  G('Sidebar: hover on the collapse button', function(){ return screen({ nav: { group: 'data', active: 'Data Sources', hover: 'collapse' } }); });
  G('Sidebar: hover on the org switcher', function(){ return screen({ nav: { group: 'data', active: 'Data Sources', hover: 'org' } }); });
  G('Collapsed rail (Data Sources page)', function(){ return screen({ collapsed: true }); });
  G('Collapsed rail: hover on the logo shows the expand button', function(){ return screen({ collapsed: true, nav: { active: 'Data Sources', hover: 'collapse' } }); });
  G('Collapsed rail: Data flyout (hover on Data)', function(){ return screen({ collapsed: true, nav: { active: 'Data Sources', flyout: 'Data' } }); });
  G('Collapsed rail: Settings flyout (list scrolled 24px)', function(){ return screen({ collapsed: true, nav: { active: 'Data Sources', flyout: 'Settings', scroll: 24 } }); });
  G('Collapsed rail: Partners flyout', function(){ return screen({ collapsed: true, nav: { active: 'Data Sources', flyout: 'Partners' } }); });
  G('Collapsed rail: Lists tooltip (hover on a single page)', function(){ return screen({ collapsed: true, nav: { active: 'Data Sources', flyout: 'Lists' } }); });
  G('Org switcher menu open (one org)', function(){ return screen({ panel: 'org' }); });
  G('Org switcher menu: several orgs, current highlighted', function(){
    return screen({ panel: 'org', menu: { orgs: [
      { name: 'CrowdBlossom', domain: 'crowdblossom.software.2.0.com' },
      { name: 'CrowdBlossom EMEA', domain: 'emea.crowdblossom.com' },
      { name: 'CrowdBlossom Sandbox', domain: 'sandbox.crowdblossom.com' }] } });
  });
  G('Org switcher menu: Logout hovered', function(){ return screen({ panel: 'org', menu: { hover: 'logout' } }); });
  G('Help menu open', function(){ return screen({ panel: 'help' }); });
  G('Help menu: Crossbeam Academy hovered', function(){ return screen({ panel: 'help', menu: { hover: 'academy' } }); });
  G('Help menu over the collapsed rail', function(){ return screen({ collapsed: true, panel: 'help' }); });
  G('Search modal (empty)', function(){ return screen({ panel: 'search' }); });
  G('Search modal: "Bozala" typed, Your Partners result hovered + invite row', function(){
    return screen({ panel: 'search', menu: { query: 'Bozala', hover: 0, sections: [{ title: 'Your Partners', items: [{ title: 'Bozala', subtitle: 'bozala.com', logo: 'bozala' }] }] } });
  });
  G('Notifications panel', function(){ return screen({ panel: 'notifications' }); });
  G('Notifications panel scrolled to the end', function(){ return screen({ panel: 'notifications', menu: { scroll: 60 } }); });
  G('Notifications panel over the collapsed rail', function(){ return screen({ collapsed: true, panel: 'notifications' }); });
})();
