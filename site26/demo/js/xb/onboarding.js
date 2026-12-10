/* ============================================================
   APP AREA: ONBOARDING (js/xb/onboarding.js)
   New-org onboarding: the /onboarding home checklist, the sidebar's
   "Complete Setup" card, Invite a partner (onboarding version), Connect a
   Data Source, Add Google Sheet (URL + column mapping), "Your data is
   connected! Let's define your populations" and the Create Population
   steps (the live app's populations Create modal, A.populations.createModal,
   with the field / value menus the tours open).
   The onboarding pages cannot be reached in the live org (it is already
   onboarded), so layout, copy and states come from the Navattic captures
   reference/navattic/r2/shots/{connect-partners,connect-data-source,activation-flow}
   (measured from the full-res PNGs, 1.5 px per CSS px), built with Bitts tokens,
   XB Inter and the app's own components. Styles: css/xb/onboarding.css (xb-ob-).
   Sample data: CrowdBlossom (Matt Brewer); partner and contact names replace
   the real people in the captures.
   Pure functions: each takes a plain options object and returns an HTML string.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');
  var IMG = {
    org: ROOT + 'assets/app/logos/crowdblossom.svg',
    bozala: ROOT + 'assets/app/logos/bozala.svg',
    salesforce: A.LOGO.salesforce,
    /* the app's own data source art (app.crossbeam.com/google_sheets-*.svg, file_upload-*.svg), cropped to the icon */
    sheets: ROOT + 'assets/app/onboarding/google-sheets-icon.svg',
    upload: ROOT + 'assets/app/onboarding/file-upload-icon.svg'
  };
  /* Font Awesome regular xmark (reference/app-data/regular.js): the Bitts modal close (fa-xmark) */
  window.XB_ICONS['ob-xmark'] = [384, 512, 'M345 137c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-119 119L73 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l119 119L39 375c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l119-119L311 409c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-119-119L345 137z'];
  /* Font Awesome regular circle-check / circle-play (reference/app-data/regular.js) */
  window.XB_ICONS['ob-circle-check'] = [512, 512, 'M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z'];
  window.XB_ICONS['ob-circle-play'] = [512, 512, 'M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z'];

  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function close(id){ return '<button class="xb-ob-x"'+t(id)+'>'+I('ob-xmark')+'</button>'; }
  /* square company avatar: logo, or the app's initial fallback */
  function cav(c){
    return c.logo ? '<span class="xb-ob-cav"><img src="'+(IMG[c.logo] || c.logo)+'" alt=""></span>'
      : '<span class="xb-ob-cav xb-ob-cav--i">'+c.name.charAt(0).toUpperCase()+'</span>';
  }
  function pav(name){ return '<span class="xb-ob-pav">'+name.charAt(0).toUpperCase()+'</span>'; }

  /* ============================================================
     1. SHELL: sidebar with the "Complete Setup" card
     ============================================================ */
  /* o: everything A.sidebar takes, plus
     o.done   tasks completed (0-4, default 0)        o.total  default 4
     o.badges keep the Notifications / Partners count badges (default off for a new org)
     data-t: 'setup-card' */
  function sidebar(o){
    o = o || {};
    var done = o.done || 0, total = o.total || 4;
    var card = '<div class="xb-ob-setup"'+t('setup-card')+'><b>Complete Setup</b>' +
      '<i class="xb-ob-setup__bar"><i style="width:'+(done / total * 100)+'%"></i></i>' +
      '<span>'+done+'/'+total+' tasks completed</span></div>';
    var html = A.sidebar(o).replace(/(<div class="xb-side__top">[\s\S]*?<\/div>)/, '$1' + card);
    /* a brand-new org has no notifications or partner invitations yet: drop the count badges */
    return o.badges ? html : html.replace(/<span class="xb-badge-n">[^<]*<\/span>/g, '');
  }

  /* ============================================================
     2. ONBOARDING HOME (/onboarding)
     ============================================================ */
  /* o.user      first name in the greeting (default 'Matt')
     o.open      which step is expanded: 1 | 2 | 0 (none)   (default 1)
     o.ecosystem 'todo' | 'done'   step 1 state (default 'todo')
     o.crm       'todo' | 'done'   "Invite your CRM admins"
     o.source    'todo' | 'added'  "Connect a data source" ('added' shows the yellow status tag)
     o.sourceTag status tag text when added (default 'Not added', only partly visible in the capture)
     o.define    'locked' | 'todo' "Define your Customers & Prospects"
     o.banner    show the Google Sheets "preview mode" banner (pushes the page down 40px)
     data-t: 'crossbeam-overview', 'step-ecosystem', 'step-data', 'step-sharing', 'step-uncover',
             'invite-partner', 'task-crm-admins', 'task-connect-source', 'task-define', 'schedule-call' */
  function home(o){
    o = o || {};
    var open = o.open === undefined ? 1 : o.open;
    var ecoDone = o.ecosystem === 'done';
    var data = { crm: o.crm || 'todo', source: o.source || 'todo', define: o.define || 'locked' };
    var head = function(n, title, state, meta, chevron){
      var num = state === 'done' ? '<span class="xb-ob-num is-done">'+I('check')+'</span>'
        : state === 'locked' ? '<span class="xb-ob-lock">'+I('lock')+'</span>'
        : '<span class="xb-ob-num'+(state === 'open' ? ' is-on' : '')+'">'+n+'</span>';
      return '<div class="xb-ob-step__head">'+num+'<b>'+title+'</b>' +
        (meta ? '<span class="xb-ob-step__meta">'+meta+(chevron ? I(chevron) : '')+'</span>' : (chevron ? '<span class="xb-ob-step__meta">'+I(chevron)+'</span>' : '')) + '</div>';
    };
    var step1 = ecoDone
      ? '<div class="xb-ob-step is-done"'+t('step-ecosystem')+'>'+head(1, 'Connect with your Ecosystem on Crossbeam', 'done', 'Complete')+'</div>'
      : open === 1
        ? '<div class="xb-ob-step is-open"'+t('step-ecosystem')+'>'+head(1, 'Connect with your Ecosystem on Crossbeam', 'open', '', 'chevron-down') +
            '<div class="xb-ob-step__body"><p>Crossbeam allows you to connect with companies from your ecosystem to securely share CRM data and uncover or accelerate business opportunities.</p>' +
            '<p>You will need to connect with at least 1 partner on Crossbeam to get started.</p>' +
            '<div class="xb-ob-step__act">'+A.btn('Invite a partner', { t: 'invite-partner' })+'</div></div></div>'
        : '<div class="xb-ob-step"'+t('step-ecosystem')+'>'+head(1, 'Connect with your Ecosystem on Crossbeam', 'closed', '', 'chevron-right')+'</div>';
    var nDone = (data.crm === 'done' ? 1 : 0) + (data.source === 'done' ? 1 : 0) + (data.define === 'done' ? 1 : 0);
    var meta2 = nDone + '/3 tasks complete';
    var task = function(id, label, state, extra){
      if(state === 'locked') return '<div class="xb-ob-task is-locked"'+t(id)+'>'+I('lock')+'<b>'+label+'</b></div>';
      return '<div class="xb-ob-task'+(state === 'done' ? ' is-done' : '')+'"'+t(id)+'><span class="xb-ob-radio">'+(state === 'done' ? I('check') : '')+'</span><b>'+label+'</b>'+(extra || '')+'</div>';
    };
    var step2 = open === 2
      ? '<div class="xb-ob-step is-open"'+t('step-data')+'>'+head(2, 'Add Data', 'open', meta2, 'chevron-down') +
          '<div class="xb-ob-step__body"><p>Connect your data source. We recommend starting with your CRM, but you can also use a Google Sheet or CSV file.</p>' +
          '<p>If you don\u2019t have permission to connect your CRM, you can invite your CRM admin to do it for you.</p>' +
          '<div class="xb-ob-tasks">' +
            task('task-crm-admins', 'Invite your CRM admins', data.crm, '<span class="xb-ob-opt">Optional</span><span class="xb-ob-task__end">'+I('chevron-right')+'</span>') +
            task('task-connect-source', 'Connect a data source', data.source === 'added' ? 'todo' : data.source, data.source === 'added' ? '<span class="xb-ob-task__end"><span class="xb-ob-warn">'+(o.sourceTag || 'Not added')+'</span></span>' : '') +
            task('task-define', 'Define your Customers & Prospects', data.define) +
          '</div></div></div>'
      : '<div class="xb-ob-step"'+t('step-data')+'>'+head(2, 'Add Data', 'closed', meta2, 'chevron-right')+'</div>';
    return '<main class="xb-main xb-ob'+(o.banner ? ' has-banner' : '')+'">' +
      (o.banner ? '<div class="xb-ob-banner"'+t('preview-banner')+'>'+I('loading')+'<span>Your Google Sheets data source is connected in preview mode. It\u2019s not yet fully synced, but you can start segmenting it into populations.</span></div>' : '') +
      '<div class="xb-ob-overview">'+A.btn('Crossbeam Overview', { size: 'sm', kind: 'outline', icon: 'ob-circle-play', t: 'crossbeam-overview' })+'</div>' +
      '<div class="xb-ob-col">' +
        '<h1 class="xb-ob-hello">Hello, '+(o.user || 'Matt')+'!<span>Let&#39;s get you set up!</span></h1>' +
        '<div class="xb-ob-steps">' + step1 + step2 +
          '<div class="xb-ob-step is-locked"'+t('step-sharing')+'>'+head(3, 'Set your sharing settings', 'locked')+'</div>' +
          '<div class="xb-ob-step is-locked"'+t('step-uncover')+'>'+head(4, 'Uncover your partner\u2019s customers', 'locked')+'</div>' +
        '</div>' +
        '<div class="xb-ob-help"><div class="xb-ob-help__av"><i>J</i><i>S</i><i>R</i></div><b>Need any help?</b><p>We\u2019re here to help you get started with Crossbeam</p>' +
          '<a'+t('schedule-call')+'>'+I('calendar')+'<span>Schedule a call</span></a></div>' +
      '</div>' +
    '</main>';
  }
  /* sidebar + home in one call. o.done feeds the setup card; the rest goes to home(). */
  function page(o){ o = o || {}; return sidebar({ done: o.done || 0, org: o.org }) + home(o); }

  /* two-line success toast ("Customers has been created") */
  function toast(title, sub){
    return '<div class="xb-ob-toast xb-anim"'+t('toast')+'>'+I('ob-circle-check')+'<div><b>'+title+'</b><span>'+(sub || 'It will take some time for these changes to be reflected.')+'</span></div>'+I('x')+'</div>';
  }

  /* ============================================================
     3. INVITE A PARTNER (onboarding version, /onboarding/invite-partner)
     ============================================================ */
  var RESULTS = {
    bozala: [{ name: 'Bozala', domain: 'bozala.io', logo: 'bozala', onCb: true }, { name: 'Bozala Studio', domain: 'bozalastudio.com' }]
  };
  var CONTACTS = ['Alex Morgan', 'Alana Price'];
  /* o.query        text typed in "Find a Partner" (dropdown open while no partner is picked)
     o.focus        search focused and empty: shows "No results found"
     o.results      [{ name, domain, logo?, onCb? }] (default: matches for 'Bozala')
     o.partner      picked company { name, logo? }      (enables the Contact pick list)
     o.contactOpen  contact list open                  o.contactQuery  text typed in Contact
     o.contacts     names (default Alex Morgan, Alana Price)   o.active  highlighted option index
     o.contact      picked contact name
     o.messageFocus message box focused                o.message  message text
     data-t: 'invite-modal', 'partner-search', 'result-<i>', 'invite-new', 'contact-select',
             'contact-<slug>', 'message', 'invite-cancel', 'invite-send', 'invite-close' */
  function inviteModal(o){
    o = o || {};
    var p = o.partner;
    var openP = !p && (o.focus || !!o.query);
    var results = o.results || (o.query ? (RESULTS[slug(o.query).split('-')[0]] || []) : []);
    var field = p
      ? '<div class="xb-ob-in"'+t('partner-search')+'>'+cav(p)+'<span class="xb-ob-in__v">'+p.name+'</span>'+I('chevron-down', 'xb-ob-in__chev')+'</div>'
      : '<div class="xb-ob-in'+(openP ? ' is-focus' : '')+'"'+t('partner-search')+'>' +
          (o.query ? '<span class="xb-ob-in__v">'+o.query+'<i class="xb-ob-caret"></i></span>' : (openP ? '<i class="xb-ob-caret"></i>' : '') + '<span class="xb-ob-in__ph">Search for a company</span>') +
          I(openP ? 'chevron-up' : 'chevron-down', 'xb-ob-in__chev') + '</div>';
    var dd = '';
    if(openP){
      dd = '<div class="xb-ob-dd xb-anim-fade"'+t('partner-results')+'>' + (o.query && results.length
        ? results.map(function(r, i){
            return '<div class="xb-ob-dd__opt'+(i === (o.active || 0) ? ' is-on' : '')+'"'+t('result-' + i)+'>'+cav(r)+'<span class="xb-ob-dd__n">'+r.name+'</span><span class="xb-ob-dd__d">('+r.domain+')</span>' +
              (r.onCb ? '<span class="xb-ob-oncb">on Crossbeam</span>' : '') + '</div>';
          }).join('') + '<button class="xb-ob-dd__invite"'+t('invite-new')+'>'+I('add')+'<span>Invite "'+o.query+'" to Crossbeam</span></button>'
        : '<div class="xb-ob-dd__none">No results found</div>') + '</div>';
    }
    var contacts = o.contacts || CONTACTS;
    var cfield, cdd = '';
    if(!p){
      cfield = '<div class="xb-ob-in is-off"'+t('contact-select')+'><span class="xb-ob-in__ph">Enter a contact email</span></div>';
    } else if(o.contact){
      cfield = '<div class="xb-ob-in"'+t('contact-select')+'>'+pav(o.contact)+'<span class="xb-ob-in__v">'+o.contact+'</span>'+I('chevron-down', 'xb-ob-in__chev')+'</div>';
    } else {
      cfield = '<div class="xb-ob-in'+(o.contactOpen ? ' is-focus' : '')+'"'+t('contact-select')+'>' +
        (o.contactQuery ? '<span class="xb-ob-in__v">'+o.contactQuery+'<i class="xb-ob-caret"></i></span>' : (o.contactOpen ? '<i class="xb-ob-caret"></i>' : '') + '<span class="xb-ob-in__ph">Select contact</span>') +
        I(o.contactOpen ? 'chevron-up' : 'chevron-down', 'xb-ob-in__chev') + '</div>';
      if(o.contactOpen){
        var act = o.active !== undefined ? o.active : 0;
        cdd = '<div class="xb-ob-dd xb-anim-fade"'+t('contact-list')+'>' + contacts.map(function(c, i){
          return '<div class="xb-ob-dd__opt'+(i === act ? ' is-on' : '')+'"'+t('contact-' + slug(c))+'>'+pav(c)+'<span class="xb-ob-dd__n">'+c+'</span></div>';
        }).join('') + '</div>';
      }
    }
    var msg = '<div class="xb-ob-ta'+(!p ? ' is-off' : '')+(o.messageFocus ? ' is-focus' : '')+(o.message ? ' has-val' : '')+'"'+t('message')+'>' +
      (o.message ? o.message : (o.messageFocus ? '<i class="xb-ob-caret"></i>' : '') + '<span class="xb-ob-in__ph">Enter a message</span>') + '</div>';
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-ob-modal xb-ob-modal--invite'+(o.anim ? ' xb-anim' : '')+'"'+t('invite-modal')+'>' + close('invite-close') +
        '<div class="xb-ob-mhead"><div class="xb-ob-pair"><span><img src="'+IMG.org+'" alt=""></span><span class="xb-ob-pair__add">'+I('add')+'</span></div>' +
          '<h3>Invite a partner to connect on Crossbeam</h3><p>Crossbeam is free for them to use.</p></div>' +
        '<div class="xb-ob-mbody">' +
          '<div class="xb-ob-f"><label>Find a Partner</label><div class="xb-ob-fw">'+field+dd+'</div></div>' +
          '<div class="xb-ob-f"><label>Contact<em>Optional</em></label><div class="xb-ob-fw">'+cfield+cdd+'</div></div>' +
          '<div class="xb-ob-f"><label>Write your message<em>Optional</em></label>'+msg+'</div>' +
          '<div class="xb-ob-ok">'+I('ob-circle-check')+'<p>No data is shared. You\u2019ll decide what to share after they accept your invitation.</p></div>' +
        '</div>' +
        '<div class="xb-ob-mfoot">'+A.btn('Cancel', { size: 'lg', kind: 'neutral', t: 'invite-cancel' })+'<span class="xb-ob-sp"></span>'+A.btn('Invite', { size: 'lg', off: !p, t: 'invite-send' })+'</div>' +
      '</div>';
  }

  /* ============================================================
     4. CONNECT A DATA SOURCE (/onboarding/choose-data-source)
     ============================================================ */
  /* o.sandbox  "I'm connecting to a sandbox" checked
     data-t: 'datasource-modal', 'connect-salesforce', 'connect-other-crm', 'sandbox',
             'connect-google-sheet', 'upload-csv', 'security-review', 'book-meeting', 'datasource-close' */
  function dataSourceModal(o){
    o = o || {};
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-ob-modal xb-ob-modal--ds'+(o.anim ? ' xb-anim' : '')+'"'+t('datasource-modal')+'>' + close('datasource-close') +
        '<div class="xb-ob-mhead xb-ob-mhead--ds"><h3>Connect a Data Source</h3><p>Salesforce is the recommended data source for you to use Crossbeam</p></div>' +
        '<div class="xb-ob-ds">' +
          '<div class="xb-ob-ds__crm"'+t('salesforce-card')+'><span class="xb-ob-rec">Recommended</span>' +
            '<img class="xb-ob-ds__sf" src="'+IMG.salesforce+'" alt="">' +
            '<h4>Connect Salesforce</h4>' +
            '<ul><li>'+I('check')+'Synced with real-time business</li><li>'+I('check')+'Optimized use of Crossbeam</li></ul>' +
            '<label class="xb-ob-chk"'+t('sandbox')+'><span class="xb-ob-chk__box'+(o.sandbox ? ' is-on' : '')+'">'+(o.sandbox ? I('check') : '')+'</span>I\u2019m connecting to a sandbox</label>' +
            '<div class="xb-ob-ds__btns">'+A.btn('Connect Salesforce', { size: 'sm', t: 'connect-salesforce' })+A.btn('Connect another CRM', { size: 'sm', kind: 'outline', t: 'connect-other-crm' })+'</div>' +
          '</div>' +
          '<div class="xb-ob-ds__alt">' +
            '<div class="xb-ob-ds__card"><img src="'+IMG.sheets+'" alt=""><button class="xb-ob-ds__btn"'+t('connect-google-sheet')+'>Connect a Google sheet</button></div>' +
            '<div class="xb-ob-ds__card"><img src="'+IMG.upload+'" alt=""><button class="xb-ob-ds__btn"'+t('upload-csv')+'>Upload a CSV file</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="xb-ob-ds__foot"><p>Crossbeam is SOC II and ISO 27001 certified. It also complies with Data Regulations, including GDPR.</p>' +
          '<p><b'+t('security-review')+'>Start a security review</b> or <b'+t('book-meeting')+'>Book a meeting with us</b></p></div>' +
      '</div>';
  }

  /* ============================================================
     5. ADD GOOGLE SHEET (/onboarding/google-sheets)
     ============================================================ */
  var SHEET_COLS = ['Company Name (required)', 'Country', 'Industry', 'Number of open opportunities', 'Status', 'Website'];
  var XB_FIELDS = ['Company Name', 'Company Website', 'Account Owner Email', 'Account Owner Name', 'Account Owner Phone', 'DUNS Number'];
  /* o.step      'url' (default) | 'map'
     url step:   o.url (typed URL; empty = focused placeholder), o.sheet (picked sheet name),
                 o.connected (green "You successfully connected" alert), o.type 'companies' | 'people'
     map step:   o.map [6 picked column names | null] for Company Name, Company Website, Account Owner
                 Email/Name/Phone, DUNS Number; o.menu row index whose column list is open;
                 o.active highlighted option in that list; o.columns sheet columns (default from the capture)
     data-t: 'sheet-modal', 'sheet-url', 'download-template', 'sheet-select', 'type-companies', 'type-people',
             'sheet-next', 'sheet-cancel', 'sheet-back', 'add-google-sheet', 'map-<i>', 'col-<slug>', 'sheet-close' */
  function sheetModal(o){
    o = o || {};
    var map = o.step === 'map';
    var body, foot;
    if(!map){
      var ready = !!(o.url && o.sheet);
      body = '<div class="xb-ob-mbody xb-ob-mbody--gs">' +
        (o.connected ? '<div class="xb-ob-ok xb-ob-ok--top">'+I('ob-circle-check')+'<p>You successfully connected to CRM data</p></div>' : '') +
        '<div class="xb-ob-f"><label>Google Sheet URL<a class="xb-ob-dl"'+t('download-template')+'>Download Template'+I('download')+'</a></label>' +
          '<div class="xb-ob-in xb-ob-in--sm'+(o.url ? '' : ' is-focus')+'"'+t('sheet-url')+'>' +
            (o.url ? '<span class="xb-ob-in__v xb-ob-clip">'+o.url+'</span>' : '<i class="xb-ob-caret"></i><span class="xb-ob-in__ph">docs.google.com/spreadsheets/12345</span>') + '</div></div>' +
        '<div class="xb-ob-f"><label>Select a sheet</label>' +
          '<div class="xb-ob-in xb-ob-in--sm'+(o.url ? '' : ' is-off')+'"'+t('sheet-select')+'>' + (o.sheet ? '<span class="xb-ob-in__v xb-ob-in__v--soft">'+o.sheet+'</span>' : '<span class="xb-ob-in__ph">Select Sheet</span>') + I('chevron-down', 'xb-ob-in__chev') + '</div></div>' +
        '<div class="xb-ob-f"><label>What type of data is this?</label>' +
          '<div class="xb-ob-seg"><span class="'+(o.type === 'people' ? '' : 'is-on')+(o.url ? '' : ' is-dim')+'"'+t('type-companies')+'><i class="xb-ob-rd"></i>Companies</span>' +
          '<span class="'+(o.type === 'people' ? 'is-on' : '')+(o.url ? '' : ' is-dim')+'"'+t('type-people')+'><i class="xb-ob-rd"></i>People</span></div></div>' +
      '</div>';
      foot = '<span class="xb-ob-sp"></span>'+A.btn('Cancel', { size: 'lg', kind: 'outline', t: 'sheet-cancel' })+A.btn('Next', { size: 'lg', off: !ready, t: 'sheet-next' });
    } else {
      var cols = o.columns || SHEET_COLS, picked = o.map || [];
      var rows = XB_FIELDS.map(function(f, i){
        var v = picked[i], isOpen = o.menu === i;
        var sel = '<div class="xb-ob-in xb-ob-in--sm'+(isOpen ? ' is-focus' : '')+'"'+t('map-' + i)+'>' +
          (v ? '<span class="xb-ob-in__v xb-ob-in__v--soft">'+v+'</span>' : (isOpen ? '<i class="xb-ob-caret"></i>' : '') + '<span class="xb-ob-in__ph">Select a field'+(i === 0 ? ' (Required)' : '')+'</span>') +
          I(isOpen ? 'chevron-up' : 'chevron-down', 'xb-ob-in__chev') + '</div>';
        var menu = '';
        if(isOpen){
          menu = '<div class="xb-ob-dd xb-ob-dd--map xb-anim-fade"'+t('map-menu')+'>' + cols.map(function(c, k){
            var used = picked.indexOf(c) > -1;
            return '<div class="xb-ob-dd__opt'+(used ? ' is-used' : '')+(k === (o.active || 0) ? ' is-on' : '')+'"'+t('col-' + slug(c))+'><span class="xb-ob-dd__n">'+c+'</span></div>';
          }).join('') + '</div>';
        }
        return '<div class="xb-ob-maprow"><div class="xb-ob-fw">'+sel+menu+'</div>'+I('arrow-right', 'xb-ob-arrow')+'<div class="xb-ob-xbf">'+f+'</div></div>';
      }).join('');
      body = '<div class="xb-ob-mbody xb-ob-mbody--map"><div class="xb-ob-maphead"><b>Google Sheet Columns</b><span></span><b>Crossbeam Fields</b></div>'+rows+'</div>';
      foot = A.btn('Back', { size: 'lg', kind: 'outline', icon: 'arrow-left', t: 'sheet-back' }) + '<span class="xb-ob-sp"></span>' +
        A.btn('Cancel', { size: 'lg', kind: 'outline', t: 'sheet-cancel' }) + A.btn('Add Google Sheet', { size: 'lg', off: !picked[0], t: 'add-google-sheet' });
    }
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-ob-modal xb-ob-modal--gs'+(o.anim ? ' xb-anim' : '')+'"'+t('sheet-modal')+'>' + close('sheet-close') +
        '<div class="xb-ob-mhead xb-ob-mhead--gs"><img src="'+IMG.sheets+'" alt=""><h3>Add Google Sheet</h3></div>' +
        body + '<div class="xb-ob-mfoot">'+foot+'</div>' +
      '</div>';
  }

  /* ============================================================
     6. DEFINE YOUR POPULATIONS (/onboarding/define-populations)
     ============================================================ */
  var STD = [
    { id: 'customers', name: 'Customers', tag: 'Required', danger: true },
    { id: 'open-opportunities', name: 'Open Opportunities', tag: 'Recommended' },
    { id: 'prospects', name: 'Prospects', tag: 'Recommended' }
  ];
  /* o.made   { customers: true | n, 'open-opportunities': ..., prospects: ... }
              true = created (edit button), a number = created with "n records"
     o.toast  population name for the "<name> has been created" toast
     Continue is enabled once Customers exists.
     data-t: 'define-modal', 'pop-<id>', 'create-<id>', 'edit-<id>', 'define-close', 'define-continue', 'define-x' */
  function defineModal(o){
    o = o || {};
    var made = o.made || {};
    var rows = STD.map(function(p){
      var m = made[p.id];
      var end = m
        ? (typeof m === 'number' ? '<span class="xb-count">'+m+' records</span>' : '') + '<button class="xb-ob-edit"'+t('edit-' + p.id)+'>'+I('edit')+'</button>'
        : A.btn('Create', { size: 'sm', icon: 'add', t: 'create-' + p.id });
      return '<div class="xb-ob-dp__row"'+t('pop-' + p.id)+'><b>'+p.name+'</b><span class="xb-ob-tag'+(p.danger ? ' xb-ob-tag--danger' : '')+'">'+p.tag+'</span><span class="xb-ob-sp"></span>'+end+'</div>';
    }).join('');
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-ob-modal xb-ob-modal--dp'+(o.anim ? ' xb-anim' : '')+'"'+t('define-modal')+'>' + close('define-x') +
        '<div class="xb-ob-dp__head"><h3>Your data is connected! Let\u2019s define your populations</h3><p>Help us identify your Customers, Prospects, and Open Opportunities</p></div>' +
        '<div class="xb-ob-dp__body"><div class="xb-ob-dp__table">'+rows+'</div></div>' +
        '<div class="xb-ob-mfoot xb-ob-mfoot--dp">'+A.btn('Close', { size: 'lg', kind: 'neutral', t: 'define-close' })+'<span class="xb-ob-sp"></span>'+A.btn('Continue', { size: 'lg', off: !made.customers, t: 'define-continue' })+'</div>' +
      '</div>' + (o.toast ? toast(o.toast + ' has been created') : '');
  }

  /* ============================================================
     7. CREATE POPULATION (onboarding): the live populations Create modal
     ============================================================ */
  var SHEET = 'Crossbeam-Template (2)';
  var PREVIEW = [
    ['Apply', 'United States', 'Technology'], ['Aster Partners', 'Japan', 'Automotive'], ['Atlas Collective', 'Japan', 'Technology'],
    ['Orion Dynamics', 'Japan', 'Automotive'], ['Orion Labs', 'Japan', 'Automotive'], ['Orion Solutions', 'Japan', 'Automotive'], ['Toyota', 'Japan', 'Automotive']
  ];
  var STATUS = ['Customer', 'Prospect', 'Open Opportunity'];
  /* Wraps A.populations.createModal (mode 'csv': the sheet is the population's source file).
     o.type      'Customers' | 'Open Opportunities'
     o.tab       'details' | 'filters'
     o.file      source picked (default 'Crossbeam-Template (2)'); null = empty
     o.menu      'file' (source list) | 'field' (filter field list) | 'values' (Status values) | null
     o.files     source names for the file menu
     o.field     filter field picked (null = empty filter row)    o.values  picked values
     o.active    highlighted option in the open field/values menu (default: Status / the type's value)
     o.preview   rows (default: the 7 sheet rows; 3 once a value is picked)
     data-t: createModal's, including its filter menus 'field-menu', 'field-<slug>', 'value-menu', 'value-<slug>' */
  function createPop(o){
    o = o || {};
    var file = o.file === undefined ? SHEET : o.file;
    var filtered = !!(o.values && o.values.length);
    var rows = o.preview || (filtered ? [PREVIEW[1], PREVIEW[4], PREVIEW[6]] : PREVIEW);
    var active = o.active !== undefined ? o.active : o.menu === 'field' ? 4 : o.menu === 'values' ? (o.type === 'Open Opportunities' ? 2 : 0) : undefined;
    return A.populations.createModal({
      type: o.type || 'Customers', mode: 'csv', tab: o.tab, file: file, anim: o.anim,
      menu: o.menu, files: o.files || [SHEET], fieldOptions: SHEET_COLS, valueOptions: STATUS, active: active,
      filters: o.tab === 'filters' ? { object: file, field: o.field || null, op: 'is', values: o.values || [] } : null,
      previewCols: ['Company Name (required)', 'Country', 'Industry'], preview: rows, previewCount: rows.length
    });
  }

  A.onboarding = {
    sidebar: sidebar, home: home, page: page, toast: toast, inviteModal: inviteModal,
    dataSourceModal: dataSourceModal, sheetModal: sheetModal, defineModal: defineModal, createPop: createPop,
    SHEET_COLS: SHEET_COLS, XB_FIELDS: XB_FIELDS
  };

  /* ---------- gallery ---------- */
  var FULL = { w: 1280, h: 800 };
  var G = function(name, fn){ A.gallery('Onboarding', name, fn, FULL); };
  var BOZ = RESULTS.bozala[0];
  var URL = 'https://docs.google.com/spreadsheets/d/1GWG6WmY16Jr_5c6EvWrNhYJt0pQx3';
  var P2 = { done: 1, ecosystem: 'done', open: 2 };          /* after the partner invite */
  var P3 = { done: 1, ecosystem: 'done', open: 2, banner: true, source: 'added' };   /* sheet in preview */
  var POPBG = { done: 1, ecosystem: 'done', open: 0 };
  var bg = function(o){ return page(o); };

  /* connect-partners */
  G('Home: step 1 open, 0/4 (connect-partners 1)', function(){ return page({}); });
  G('Invite: search focused, no results (connect-partners 2)', function(){ return bg({}) + inviteModal({ focus: true }); });
  G('Invite: "Bozala" typed, results (connect-partners 3)', function(){ return bg({}) + inviteModal({ query: 'Bozala' }); });
  G('Invite: Bozala picked, contact list open (connect-partners 4)', function(){ return bg({}) + inviteModal({ partner: BOZ, contactOpen: true }); });
  G('Invite: contact "Al" typed, Alana Price highlighted (connect-partners 5)', function(){ return bg({}) + inviteModal({ partner: BOZ, contactOpen: true, contactQuery: 'Al', active: 1 }); });
  G('Invite: contact picked, message focused (connect-partners 6)', function(){ return bg({}) + inviteModal({ partner: BOZ, contact: 'Alana Price', messageFocus: true }); });
  G('Invite: message written, Invite ready (connect-partners 7)', function(){ return bg({}) + inviteModal({ partner: BOZ, contact: 'Alana Price', message: 'Hello, should we collaborate on Crossbeam?' }); });
  /* connect-data-source */
  G('Home: step 1 complete, Add Data open, 1/4 (connect-data-source 1)', function(){ return page(P2); });
  G('Connect a Data Source (connect-data-source 2)', function(){ return bg(P2) + dataSourceModal({}); });
  G('Add Google Sheet: URL focused, Next disabled (connect-data-source 3)', function(){ return bg(P3) + sheetModal({}); });
  G('Add Google Sheet: connected, sheet picked, Next enabled (connect-data-source 4)', function(){ return bg(P3) + sheetModal({ url: URL, sheet: SHEET, connected: true }); });
  G('Add Google Sheet: mapping, Company Name list open (connect-data-source 5-6)', function(){ return bg(P3) + sheetModal({ step: 'map', menu: 0 }); });
  G('Add Google Sheet: Company Name mapped, website list open (connect-data-source 7)', function(){ return bg(P3) + sheetModal({ step: 'map', map: ['Company Name (required)'], menu: 1, active: 5 }); });
  G('Add Google Sheet: Company Name + Website mapped (connect-data-source 8)', function(){ return bg(P3) + sheetModal({ step: 'map', map: ['Company Name (required)', 'Website'] }); });
  /* activation-flow */
  G('Define populations: none created (activation-flow 1-2)', function(){ return bg(POPBG) + defineModal({}); });
  G('Create Customers: Details, source picked (activation-flow 3-4)', function(){ return bg(POPBG) + createPop({ type: 'Customers' }); });
  G('Create Customers: Details, source list open', function(){ return bg(POPBG) + createPop({ type: 'Customers', file: null, menu: 'file' }); });
  G('Create Customers: Filters, empty row (activation-flow 5)', function(){ return bg(POPBG) + createPop({ type: 'Customers', tab: 'filters' }); });
  G('Create Customers: field list open, Status highlighted (activation-flow 6)', function(){ return bg(POPBG) + createPop({ type: 'Customers', tab: 'filters', menu: 'field' }); });
  G('Create Customers: Status values open, Customer highlighted (activation-flow 7)', function(){ return bg(POPBG) + createPop({ type: 'Customers', tab: 'filters', field: 'Status', menu: 'values' }); });
  G('Create Customers: Status is Customer (activation-flow 8)', function(){ return bg(POPBG) + createPop({ type: 'Customers', tab: 'filters', field: 'Status', values: ['Customer'] }); });
  G('Define populations: Customers created, toast (activation-flow 9)', function(){ return bg({ done: 2, ecosystem: 'done', open: 0 }) + defineModal({ made: { customers: true }, toast: 'Customers' }); });
  G('Create Open Opportunities: Details, source picked (activation-flow 10)', function(){ return bg(POPBG) + createPop({ type: 'Open Opportunities' }); });
  G('Create Open Opportunities: Filters, empty row (activation-flow 11)', function(){ return bg(POPBG) + createPop({ type: 'Open Opportunities', tab: 'filters' }); });
  G('Create Open Opportunities: field list open (activation-flow 12)', function(){ return bg(POPBG) + createPop({ type: 'Open Opportunities', tab: 'filters', menu: 'field' }); });
  G('Create Open Opportunities: Status values open, Open Opportunity highlighted (activation-flow 13-14)', function(){ return bg(POPBG) + createPop({ type: 'Open Opportunities', tab: 'filters', field: 'Status', menu: 'values' }); });
  G('Create Open Opportunities: Status is Open Opportunity (activation-flow 15)', function(){ return bg(POPBG) + createPop({ type: 'Open Opportunities', tab: 'filters', field: 'Status', values: ['Open Opportunity'] }); });
  G('Define populations: Customers + Open Opportunities, 3 records each, toast (activation-flow 16)', function(){ return bg({ done: 2, ecosystem: 'done', open: 0 }) + defineModal({ made: { customers: 3, 'open-opportunities': 3 }, toast: 'Open Opportunities' }); });
})();
