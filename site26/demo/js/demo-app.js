/* ============================================================
   CROSSBEAM ACADEMY: APP COMPONENTS FOR DEMOS (demo-app.js)
   Shared building blocks that recreate the Crossbeam app UI.
   Every demo composes its screens from these, so a quarterly
   app refresh is made here once (plus css/demo.css and
   js/demo-icons.js) and every demo picks it up.
   Structure and copy match app.crossbeam.com as of Oct 2026.
   Sample data is illustrative, never a real customer's.
   ============================================================ */
(function(){
  'use strict';
  var I = function(n, c){ return window.AcademyDemo.icon(n, c); };
  var ROOT = (document.body.getAttribute('data-root') || '');
  /* a standalone page can pass embedded logos as window.XB_LOGOS */
  var LOGO = window.XB_LOGOS || {
    salesforce: ROOT + 'assets/app/salesforce-icon.svg',
    hubspot:    ROOT + 'assets/app/hubspot-icon.svg',
    dynamics:   ROOT + 'assets/app/dynamics-icon.svg',
    csv:        ROOT + 'assets/app/csv-icon.svg'
  };
  /* Crossbeam mark, from the app's sidebar */
  var MARK = 'data:image/svg+xml,%3csvg%20width=%2732%27%20height=%2732%27%20viewBox=%270%200%2032%2032%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3e%3cpath%20d=%27M12.4209%2022.0655H0V32H32V22.0655H19.5791L15.9875%2016L12.4209%2022.0655Z%27%20fill=%27%23F53251%27/%3e%3cpath%20d=%27M0%200V9.93448H12.4209L15.9875%2016L19.5791%209.93448H32V0H0Z%27%20fill=%27%2377D9E2%27/%3e%3c/svg%3e';

  function t(id){ return id ? ' data-t="'+id+'"' : ''; }

  /* ---------- shell ---------- */
  /* Sidebar groups and their sub-items, in app order (app.crossbeam.com, Oct 2026) */
  var GROUPS = {
    partners: { icon: 'partner', label: 'Partners', badge: '1', items: [['Partner List'], ['Invitations', '1'], ['Sharing Dashboard']] },
    data: { icon: 'data-source', label: 'Data', items: [['Data Sources'], ['Populations'], ['Sharing Settings'], ['Integrations']] },
    settings: { icon: 'settings', label: 'Settings', items: [['Organization Settings'], ['Sales Settings'], ['Team'], ['Roles & Permissions'], ['Plan & Billing'], ['Profile & Preferences'], ['Labs'], ['API Keys']] }
  };

  /* o.group: which group is expanded ('partners' | 'data' | 'settings'); o.active: the current page's
     label (a sub-item, or a top row like 'Lists' / 'Account Mapping'); o.t: map of label -> data-t id
     so a demo can target any sidebar row. */
  function sidebar(o){
    o = o || {};
    /* until a demo first uses the sidebar, show it in its resting state: groups closed, nothing selected
       (the player sets AcademyDemo.plainNav per step) */
    if(window.AcademyDemo && window.AcademyDemo.plainNav){
      o = Object.assign({}, o, { group: null, active: null });
    }
    var tid = o.t || {};
    var row = function(icon, label, extra){
      return '<div class="xb-nav__row'+(label === o.active ? ' is-on' : '')+'"'+t(tid[label])+'>'+I(icon)+'<span>'+label+'</span>'+(extra || '')+'</div>';
    };
    var group = function(key){
      var g = GROUPS[key], open = o.group === key;
      var badge = g.badge ? '<span class="xb-badge-n">'+g.badge+'</span>' : '';
      if(!open) return row(g.icon, g.label, badge + I('chevron-down'));
      var sub = g.items.map(function(s){
        return '<a class="'+(s[0] === o.active ? 'is-on' : '')+'"'+t(tid[s[0]])+'><span>'+s[0]+'</span>'+(s[1] ? '<span class="xb-badge-n">'+s[1]+'</span>' : '')+'</a>';
      }).join('');
      return '<div class="xb-nav__group"><div class="xb-nav__row"'+t(tid[g.label])+'>'+I(g.icon)+'<span>'+g.label+'</span>'+badge+I('chevron-up')+'</div><nav class="xb-nav__sub">'+sub+'</nav></div>';
    };
    return '' +
      '<aside class="xb-side">' +
        '<div class="xb-side__top"><img src="'+MARK+'" alt="">'+I('sidebar-left')+'</div>' +
        '<div class="xb-side__scroll'+(o.group ? ' is-grouped' : '')+'">' +
          '<div class="xb-nav">' +
            row('search', 'Search') + row('notifications', 'Notifications', '<span class="xb-badge-n">6</span>') +
            row('artificial-intelligence', 'Ask AI') + row('robot', 'Agents', '<span class="xb-badge-beta" style="flex:none">Beta</span>') +
          '</div>' +
          '<div class="xb-nav__sep"></div>' +
          '<div class="xb-nav">' + row('overlap', 'Account Mapping') + row('generate-new-pipeline', 'Pipeline Generation') + row('opportunity', 'Deal Navigator') + '</div>' +
          '<div class="xb-nav__sep"></div>' +
          '<div class="xb-nav">' + group('partners') + row('list', 'Lists') + row('collaborate', 'Messages') +
            row('value-potential', 'Performance') + row('revenue', 'Attribution') + '</div>' +
          '<div class="xb-nav__sep"></div>' +
          '<div class="xb-nav">' + group('data') + group('settings') + '</div>' +
        '</div>' +
        '<div class="xb-side__bottom">' +
          '<div class="xb-nav__sep" style="margin-top:0"></div>' +
          '<div class="xb-nav">' + row('question-circle', 'Help') + '</div>' +
          '<div class="xb-org"><i><img src="'+ROOT+'assets/app/logos/crowdblossom.svg" alt=""></i><span>'+(o.org || 'CrowdBlossom')+'</span></div>' +
        '</div>' +
      '</aside>';
  }

  function toast(text, anim){
    return '<div class="xb-toast'+(anim ? ' xb-anim' : '')+'">'+I('check-circle')+'<span>'+text+'</span>'+I('x')+'</div>';
  }

  /* ---------- buttons, tags, fields ---------- */
  function btn(label, o){
    o = o || {};
    return '<button class="xb-btn xb-btn--'+(o.size || 'md')+' xb-btn--'+(o.kind || 'primary')+(o.off ? ' is-off' : '')+'"'+t(o.t)+'>'+(o.icon ? I(o.icon) : '')+'<span>'+label+'</span></button>';
  }
  function pill(level){
    var map = { all: ['All Accounts', 'info'], overlap: ['Overlapping Accounts', 'info'], counts: ['Counts Only', 'warn'] };
    var m = map[level];
    return m ? '<span class="xb-pill xb-pill--'+m[1]+'">'+m[0]+'</span>' : '';
  }
  function logo(src){ return '<span class="xb-logo"><img src="'+(LOGO[src] || src)+'" alt=""></span>'; }
  function select(o){
    o = o || {};
    var cls = 'xb-select' + (o.off ? ' is-off' : '') + (o.focus ? ' is-focus' : '');
    var val = o.value
      ? (o.logo ? '<img src="'+LOGO[o.logo]+'" alt="">' : '') + '<span>'+o.value+'</span>'
      : '<span class="is-ph">'+(o.ph || 'Select')+'</span>';
    return '<div class="'+cls+'"'+t(o.t)+'>'+val+I(o.focus ? 'chevron-up' : 'chevron-down')+'</div>';
  }
  function menu(opts, o){
    o = o || {};
    return '<div class="xb-menu xb-anim-fade"'+t(o.t)+'>' + opts.map(function(x){
      return '<div class="xb-menu__opt'+(x.on ? ' is-on' : '')+'"'+t(x.t)+'>' +
        (x.logo ? '<img src="'+LOGO[x.logo]+'" alt="">' : '') + (x.add ? I('add', 'xi--add') : '') +
        '<span>'+x.label+'</span>' + (x.check ? I('check') : '') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------- populations page ---------- */
  function popRow(p){
    if(p.empty){
      return '<div class="xb-tr xb-row"'+t(p.t)+'><div class="xb-row__name"><b>'+p.name+'</b><span class="xb-tag xb-tag--info" style="margin-left:0">Required</span></div><div></div>' +
        '<div class="xb-row__end xb-row__end--create">'+btn('Create', { size: 'sm', icon: 'add', t: p.createT })+'</div></div>';
    }
    return '<div class="xb-tr xb-row"'+t(p.t)+'>' +
      '<div class="xb-row__name">'+logo(p.source || 'salesforce')+'<b>'+p.name+'</b>'+(p.tag ? '<span class="xb-tag xb-tag--neutral">'+p.tag+'</span>' : '')+'</div>' +
      '<div>'+pill(p.sharing)+'</div>' +
      '<div class="xb-row__end"><span class="xb-count">'+p.count+'</span><span class="xb-icon-btn">'+I('edit')+'</span><span class="xb-more">'+I('menu')+'</span></div>' +
    '</div>';
  }
  function popTable(rows){
    return '<div class="xb-table"><div class="xb-tr xb-thead"><span>Population Name</span><span>Sharing Setting</span><span>Records Count</span></div>' + rows.map(popRow).join('') + '</div>';
  }
  function populationsPage(o){
    return '' +
      '<main class="xb-main">' +
        '<div class="xb-h1-wrap"><h1 class="xb-h1">Populations</h1></div>' +
        '<p class="xb-sub">Populations are segments of accounts that can be shared with partners</p>' +
        '<div class="xb-callout">'+I('file-export')+'<p>Your populations include '+o.unique+' unique records</p><span class="xb-btn-xs">Learn more</span></div>' +
        '<div class="xb-sec"><div><h2 class="xb-h2">Standard Populations</h2><p>For an optimal use of Crossbeam, define your Customers, your Prospects, and your Open Opportunities</p></div></div>' +
        popTable(o.standard) +
        '<div class="xb-sec"><div><h2 class="xb-h2">Custom Populations</h2><p>Create custom populations for specific segments of your Customers, Prospects, Open Opportunities, or for other groups and share them with partners when needed</p></div>' +
          btn('Create Population', { size: 'sm', kind: 'outline', icon: 'add' }) + '</div>' +
        '<div class="xb-tools"><div class="xb-seg"><span class="is-on">All</span><span>Customers</span><span>Open Opportunities</span><span>Prospects</span><span>Other</span></div>' +
          '<div class="xb-search">'+I('search')+'<span>Search for populations</span></div></div>' +
        popTable(o.custom) +
      '</main>';
  }

  /* ---------- modal frame ---------- */
  function modal(o){
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-modal xb-modal--'+o.size+(o.anim ? ' xb-anim' : '')+'">' +
        '<div class="xb-modal__head"><h1>'+o.title+'</h1><span class="xb-modal__x">'+I('x')+'</span></div>' +
        o.body +
        '<div class="xb-modal__foot">'+o.foot+'</div>' +
      '</div>';
  }

  /* Component gallery: every area registers example states here; courses/demo-components.html
     renders them all. o.modal: render over a dimmed 1280x800 page; o.w/o.h: box size in px. */
  var GALLERY = [];
  function gallery(area, name, render, o){ GALLERY.push({ area: area, name: name, render: render, o: o || {} }); }

  gallery('Shell', 'Sidebar: Partners group open, Partner List active', function(){ return sidebar({ group: 'partners', active: 'Partner List' }); }, { w: 216, h: 800 });
  gallery('Shell', 'Sidebar: Data group open, Populations active', function(){ return sidebar({ group: 'data', active: 'Populations' }); }, { w: 216, h: 800 });
  gallery('Shell', 'Sidebar: Settings group open', function(){ return sidebar({ group: 'settings', active: 'Organization Settings' }); }, { w: 216, h: 800 });
  gallery('Shell', 'Sidebar: Lists active, groups closed', function(){ return sidebar({ active: 'Lists' }); }, { w: 216, h: 800 });
  gallery('Shell', 'Toast', function(){ return '<div style="position:relative;height:72px">' + toast('Settings saved') + '</div>'; }, { w: 360, h: 72 });
  gallery('Atoms', 'Buttons', function(){
    return '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:16px">' +
      btn('Primary') + btn('Disabled', { off: true }) + btn('Outline', { kind: 'outline' }) + btn('Neutral', { kind: 'neutral', size: 'lg' }) +
      btn('Create', { size: 'sm', icon: 'add' }) + btn('Create Population', { size: 'sm', kind: 'outline', icon: 'add' }) + btn('Add filter', { size: 'sm', kind: 'ghost', icon: 'plus' }) + '</div>';
  }, { w: 900, h: 80 });
  gallery('Atoms', 'Tags, pills, counts', function(){
    return '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:16px">' + pill('all') + pill('overlap') + pill('counts') +
      '<span class="xb-tag xb-tag--info">Required</span><span class="xb-tag xb-tag--neutral">Customers</span><span class="xb-count">124</span><span class="xb-count xb-count--sm">12</span><span class="xb-badge-beta">Beta</span></div>';
  }, { w: 900, h: 70 });
  gallery('Atoms', 'Select field: empty, filled, focused with menu, disabled', function(){
    return '<div style="display:grid;grid-template-columns:repeat(2,300px);gap:16px;padding:16px">' + select({ ph: 'Select' }) + select({ value: 'Salesforce', logo: 'salesforce' }) +
      '<div class="xb-field">' + select({ ph: 'Select', focus: true }) + menu([{ label: 'HubSpot', logo: 'hubspot', on: true }, { label: 'Salesforce', logo: 'salesforce' }, { label: 'Add New Data Source', add: true }]) + '</div>' + select({ ph: 'Select Field', off: true }) + '</div>';
  }, { w: 660, h: 240 });

  window.XBApp = {
    I: I, t: t, LOGO: LOGO, gallery: gallery, GALLERY: GALLERY,
    sidebar: sidebar, toast: toast, btn: btn, pill: pill, logo: logo,
    select: select, menu: menu, popTable: popTable, populationsPage: populationsPage, modal: modal
  };
})();
