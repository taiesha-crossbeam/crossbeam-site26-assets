/* ============================================================
   APP AREA: TEAM, ROLES & PROFILE (js/xb/team.js)
   Settings > Team (My Team page + Invite teammates modal),
   Settings > Roles & Permissions (role list + Edit role modal),
   Settings > Profile & Preferences (profile cards, notifications,
   edit profile modal) and the invitation email a new user receives.
   Recreated from the live app (reference snapshots: team, team-invite,
   team-invite-role-dd, roles, roles-edit, roles-edit-perm-dd, profile2,
   profile-edit, Oct 2026). The edit profile modal body and the invitation
   email exist only in the Navattic captures (r2/shots/user-profile-settings/05,
   adding-user step 14 image) and are built from those.
   Styles: css/xb/team.css (prefix xb-tm-). Pure functions: each takes a plain
   options object and returns an HTML string.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');

  /* Icons not in the app's custom kit. Paths copied from the app's own DOM in the snapshots:
     far eye / far gear (roles-edit-perm-dd permission selects), fas envelope (team-invite-role-dd
     invited row avatar). xmark: Font Awesome regular, same entry js/xb/settings.js registers. */
  var XI = window.XB_ICONS;
  XI['xmark'] = XI['xmark'] || [384, 512, 'M345 137c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-119 119L73 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l119 119L39 375c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l119-119L311 409c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-119-119L345 137z'];
  XI['tm-eye'] = [576, 512, 'M288 80c-65.2 0-118.8 29.6-159.9 67.7C89.6 183.5 63 226 49.4 256c13.6 30 40.2 72.5 78.6 108.3C169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256c-13.6-30-40.2-72.5-78.6-108.3C406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1c3.3 7.9 3.3 16.7 0 24.6c-14.9 35.7-46.2 87.7-93 131.1C433.5 443.2 368.8 480 288 480s-145.5-36.8-192.6-80.6C48.6 356 17.3 304 2.5 268.3c-3.3-7.9-3.3-16.7 0-24.6C17.3 208 48.6 156 95.4 112.6zM288 336c44.2 0 80-35.8 80-80s-35.8-80-80-80c-.7 0-1.3 0-2 0c1.3 5.1 2 10.5 2 16c0 35.3-28.7 64-64 64c-5.5 0-10.9-.7-16-2c0 .7 0 1.3 0 2c0 44.2 35.8 80 80 80zm0-208a128 128 0 1 1 0 256 128 128 0 1 1 0-256z'];
  XI['tm-gear'] = [512, 512, 'M256 0c17 0 33.6 1.7 49.8 4.8c7.9 1.5 21.8 6.1 29.4 20.1c2 3.7 3.6 7.6 4.6 11.8l9.3 38.5C350.5 81 360.3 86.7 366 85l38-11.2c4-1.2 8.1-1.8 12.2-1.9c16.1-.5 27 9.4 32.3 15.4c22.1 25.1 39.1 54.6 49.9 86.3c2.6 7.6 5.6 21.8-2.7 35.4c-2.2 3.6-4.9 7-8 10L459 246.3c-4.2 4-4.2 15.5 0 19.5l28.7 27.3c3.1 3 5.8 6.4 8 10c8.2 13.6 5.2 27.8 2.7 35.4c-10.8 31.7-27.8 61.1-49.9 86.3c-5.3 6-16.3 15.9-32.3 15.4c-4.1-.1-8.2-.8-12.2-1.9L366 427c-5.7-1.7-15.5 4-16.9 9.8l-9.3 38.5c-1 4.2-2.6 8.2-4.6 11.8c-7.7 14-21.6 18.5-29.4 20.1C289.6 510.3 273 512 256 512s-33.6-1.7-49.8-4.8c-7.9-1.5-21.8-6.1-29.4-20.1c-2-3.7-3.6-7.6-4.6-11.8l-9.3-38.5c-1.4-5.8-11.2-11.5-16.9-9.8l-38 11.2c-4 1.2-8.1 1.8-12.2 1.9c-16.1 .5-27-9.4-32.3-15.4c-22-25.1-39.1-54.6-49.9-86.3c-2.6-7.6-5.6-21.8 2.7-35.4c2.2-3.6 4.9-7 8-10L53 265.7c4.2-4 4.2-15.5 0-19.5L24.2 218.9c-3.1-3-5.8-6.4-8-10C8 195.3 11 181.1 13.6 173.6c10.8-31.7 27.8-61.1 49.9-86.3c5.3-6 16.3-15.9 32.3-15.4c4.1 .1 8.2 .8 12.2 1.9L146 85c5.7 1.7 15.5-4 16.9-9.8l9.3-38.5c1-4.2 2.6-8.2 4.6-11.8c7.7-14 21.6-18.5 29.4-20.1C222.4 1.7 239 0 256 0zM218.1 51.4l-8.5 35.1c-7.8 32.3-45.3 53.9-77.2 44.6L97.9 120.9c-16.5 19.3-29.5 41.7-38 65.7l26.2 24.9c24 22.8 24 66.2 0 89L59.9 325.4c8.5 24 21.5 46.4 38 65.7l34.6-10.2c31.8-9.4 69.4 12.3 77.2 44.6l8.5 35.1c24.6 4.5 51.3 4.5 75.9 0l8.5-35.1c7.8-32.3 45.3-53.9 77.2-44.6l34.6 10.2c16.5-19.3 29.5-41.7 38-65.7l-26.2-24.9c-24-22.8-24-66.2 0-89l26.2-24.9c-8.5-24-21.5-46.4-38-65.7l-34.6 10.2c-31.8 9.4-69.4-12.3-77.2-44.6l-8.5-35.1c-24.6-4.5-51.3-4.5-75.9 0zM208 256a48 48 0 1 0 96 0 48 48 0 1 0 -96 0zm48 96a96 96 0 1 1 0-192 96 96 0 1 1 0 192z'];
  XI['tm-envelope'] = [512, 512, 'M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z'];
  /* ant-design close-circle (the email chip's remove icon), copied from the snapshot DOM with its own viewBox */
  var CLOSE_CIRCLE = '<svg class="xb-tm-chip__x" viewBox="64 64 896 896" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm127.98 274.82h-.04l-.08.06L512 466.75 384.14 338.88c-.04-.05-.06-.06-.08-.06a.12.12 0 00-.07 0c-.03 0-.05.01-.09.05l-45.02 45.02a.2.2 0 00-.05.09.12.12 0 000 .07v.02a.27.27 0 00.06.06L466.75 512 338.88 639.86c-.05.04-.06.06-.06.08a.12.12 0 000 .07c0 .03.01.05.05.09l45.02 45.02a.2.2 0 00.09.05.12.12 0 00.07 0c.02 0 .04-.01.08-.05L512 557.25l127.86 127.87c.04.04.06.05.08.05a.12.12 0 00.07 0c.03 0 .05-.01.09-.05l45.02-45.02a.2.2 0 00.05-.09.12.12 0 000-.07v-.02a.27.27 0 00-.05-.06L557.25 512l127.87-127.86c.04-.04.05-.06.05-.08a.12.12 0 000-.07c0-.03-.01-.05-.05-.09l-45.02-45.02a.2.2 0 00-.09-.05.12.12 0 00-.07 0z"/></svg>';

  /* Crossbeam mark (same data URI the app uses for the Full Access seat tag and the sidebar) */
  var MARK = 'data:image/svg+xml,%3csvg%20width=%2732%27%20height=%2732%27%20viewBox=%270%200%2032%2032%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3e%3cpath%20d=%27M12.4209%2022.0655H0V32H32V22.0655H19.5791L15.9875%2016L12.4209%2022.0655Z%27%20fill=%27%23F53251%27/%3e%3cpath%20d=%27M0%200V9.93448H12.4209L15.9875%2016L19.5791%209.93448H32V0H0Z%27%20fill=%27%2377D9E2%27/%3e%3c/svg%3e';
  var GOOGLE = ROOT + 'assets/app/google-g.png'; /* the app's Google login-method icon (base64 png in the team snapshot) */

  function slug(s){ return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function attr(o, key, def){ return (o && o.t && o.t[key]) || def; }
  function initials(name){ return String(name).split(/\s+/).map(function(w){ return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }

  /* ---------- atoms ---------- */
  /* Bitts button. size: xs 24 | sm 32 | md 38 | lg 46.
     kind: primary | n-outline (white, neutral ring) | n-fill (neutral gradient) | ghost-p (table Edit: primary
     gradient text) | danger-icon (table delete) | danger-outline (Delete role). */
  function B(label, o){
    o = o || {};
    var inner = (o.icon ? I(o.icon, 'xb-tm-b__l') : '') + (label ? '<span>' + label + '</span>' : '');
    return '<button class="xb-tm-b xb-tm-b--' + (o.size || 'sm') + ' xb-tm-b--' + (o.kind || 'primary') + (label ? '' : ' xb-tm-b--icon') +
      (o.off ? ' is-off' : '') + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + '>' + inner + '</button>';
  }
  /* ant checkbox with Bitts colours. state: true | false | 'mixed' */
  function cb(label, state, tid){
    var c = state === 'mixed' ? ' is-mixed' : (state ? ' is-on' : '');
    return '<label class="xb-tm-cb' + c + '"' + t(tid) + '><span class="xb-tm-cb__box"></span>' + (label ? '<span class="xb-tm-cb__l">' + label + '</span>' : '') + '</label>';
  }
  /* Bitts avatar: initials circle (the app's fallback when a user has no photo) or the envelope for invites */
  function avatar(name, size){
    return '<span class="xb-tm-av xb-tm-av--' + (size || 'md') + '"><span>' + initials(name) + '</span></span>';
  }
  /* Bitts form label (12/18/600) with an optional right-hand note */
  function flabel(text, note){
    return '<div class="xb-tm-fl"><label>' + text + '</label>' + (note ? '<span>' + note + '</span>' : '') + '</div>';
  }
  /* Bitts select (ant lg, 40px). o.value | o.ph, o.icon (value icon), o.open (focused ring + arrow up), o.t */
  function sel(o){
    var val = o.value
      ? '<span class="xb-tm-sel__v">' + (o.icon ? I(o.icon, 'xb-tm-sel__i') : '') + '<span>' + o.value + '</span></span>'
      : '<span class="xb-tm-sel__ph">' + (o.ph || 'Select') + '</span>';
    return '<div class="xb-tm-sel' + (o.open ? ' is-open' : '') + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + '>' + val + I('chevron-down', 'xb-tm-sel__a') + '</div>';
  }
  /* ant select dropdown. items: [{ label, desc, icon, t }]; o.active label (highlight), o.selected label (check), o.style */
  function dropdown(items, o){
    o = o || {};
    return '<div class="xb-tm-dd xb-anim-fade' + (o.cls ? ' ' + o.cls : '') + '"' + (o.style ? ' style="' + o.style + '"' : '') + t(o.tid) + '>' + items.map(function(it){
      var on = it.label === o.active || it.label === o.selected;
      var check = it.label === o.selected ? I('check', 'xb-tm-dd__ck') : '';
      var body = it.desc != null
        ? '<div class="xb-tm-dd__c"><div class="xb-tm-dd__t">' + (it.icon ? I(it.icon, 'xb-tm-dd__i') : '') + '<span>' + it.label + '</span></div><div class="xb-tm-dd__d">' + it.desc + '</div></div>'
        : '<div class="xb-tm-dd__c"><span>' + it.label + '</span></div>';
      return '<div class="xb-tm-dd__o' + (on ? ' is-on' : '') + '"' + t(it.t) + '>' + body + check + '</div>';
    }).join('') + '</div>';
  }
  /* page scroll: the app scrolls the whole page; px shifts the content up */
  function scrolled(html, px){ return '<div class="xb-tm-scroll"' + (px ? ' style="transform:translateY(-' + px + 'px)"' : '') + '>' + html + '</div>'; }
  function pageTitle(title, sub, right){
    return '<div class="xb-tm-pt' + (sub ? ' xb-tm-pt--sub' : '') + '"><div><div class="xb-tm-h1">' + title + '</div>' + (sub ? '<div class="xb-tm-h2">' + sub + '</div>' : '') + '</div>' + (right || '') + '</div>';
  }
  /* Settings sidebar with tour ids on every Settings row. active: 'Team' | 'Roles & Permissions' | 'Profile & Preferences' | ...
     open: false collapses the Settings group (default open). o.t merges extra label -> id pairs. */
  var NAV_T = { 'Settings': 'nav-settings', 'Organization Settings': 'nav-org-settings', 'Sales Settings': 'nav-sales-settings', 'Team': 'nav-team',
    'Roles & Permissions': 'nav-roles', 'Plan & Billing': 'nav-billing', 'Profile & Preferences': 'nav-profile', 'Labs': 'nav-labs', 'API Keys': 'nav-api-keys' };
  function sidebar(active, o){
    o = o || {};
    var map = {}, k;
    for(k in NAV_T) map[k] = NAV_T[k];
    for(k in (o.t || {})) map[k] = o.t[k];
    return A.sidebar({ group: o.open === false ? o.group : 'settings', active: active, t: map });
  }

  /* ============================================================
     1. MY TEAM PAGE
     ============================================================ */
  /* Sample team (CrowdBlossom). seat: 'full' | 'sales'; login: 'google' | 'standard'; invited: pending invite (no name shown) */
  var MEMBERS = [
    { name: 'Bianca Lavine', email: 'blavine@crowdblossom.com', seat: 'full', role: 'Standard User', sales: 'Manager', login: 'standard' },
    { name: 'Jordan Lee', email: 'jlee@crowdblossom.com', seat: 'sales', role: 'Sales User', sales: 'Standard', login: 'google' },
    { name: 'Matt Brewer', email: 'mbrewer@crowdblossom.com', seat: 'full', role: 'Admin', sales: 'Manager', login: 'google' },
    { name: 'Sara Johnson', email: 'sjohnson@crowdblossom.com', seat: 'full', role: 'Standard User', sales: 'Standard', login: 'standard' },
    { name: 'Sawyer Porter', email: 'sporter@crowdblossom.com', seat: 'sales', role: 'Sales User', sales: 'Manager', login: 'standard' },
    { name: 'Tracy Miller', email: 'tmiller@crowdblossom.com', seat: 'full', role: 'Limited User', sales: 'Limited', login: 'google' },
    { name: 'Vanessa Ortiz', email: 'vortiz@crowdblossom.com', seat: 'sales', role: 'Sales User', sales: 'Limited', login: 'standard' }
  ];
  /* Ted's pending invite, as it appears once Send invites is clicked (sorted after Sawyer Porter) */
  var TED = { name: 'Ted Wards', email: 'tedwards@crowdblossom.com', seat: 'full', role: 'Standard User', sales: 'Manager', invited: true };

  function seatTag(seat){
    return seat === 'sales'
      ? '<span class="xb-tm-tag xb-tm-tag--sales">' + I('sales', 'xb-tm-tag__i') + '<span> Sales </span></span>'
      : '<span class="xb-tm-tag xb-tm-tag--full"><img src="' + MARK + '" alt=""><span> Full Access </span></span>';
  }
  function loginTag(login){
    if(!login) return '';
    return login === 'google'
      ? '<span class="xb-tm-tag xb-tm-tag--login"><img src="' + GOOGLE + '" alt=""><span>Google</span></span>'
      : '<span class="xb-tm-tag xb-tm-tag--login">' + I('lock', 'xb-tm-tag__lock') + '<span>Standard</span></span>';
  }
  function memberRow(m, i, o){
    var id = slug(m.name);
    var user = m.invited
      ? '<div class="xb-tm-uc xb-tm-uc--inv"><span class="xb-tm-av xb-tm-av--inv">' + I('tm-envelope') + '</span>' +
          '<div class="xb-tm-uc__i"><span class="xb-tm-tag xb-tm-tag--xs">Invited</span><p>' + m.email + '</p></div></div>'
      : '<div class="xb-tm-uc">' + cb('', false) + avatar(m.name) + '<div class="xb-tm-uc__i"><strong>' + m.name + '</strong><p>' + m.email + '</p></div></div>';
    var actions = (m.invited ? '' : B('Edit', { size: 'xs', kind: 'ghost-p', icon: 'edit', t: attr(o, 'member-' + id + '-edit', 'member-' + id + '-edit') })) +
      B('', { size: 'xs', kind: 'danger-icon', icon: 'delete', t: attr(o, 'member-' + id + '-delete', 'member-' + id + '-delete') });
    return '<div class="xb-tm-tr' + (i % 2 ? '' : ' is-even') + (m.invited ? ' is-invited' : '') + '"' + t(attr(o, 'member-' + id, 'member-' + id)) + '>' +
      '<div class="xb-tm-td">' + user + '</div>' +
      '<div class="xb-tm-td">' + seatTag(m.seat) + '</div>' +
      '<div class="xb-tm-td"><span class="xb-tm-role">' + (m.role || '') + '</span></div>' +
      '<div class="xb-tm-td"><span class="xb-tm-role">' + (m.sales || '') + '</span></div>' +
      '<div class="xb-tm-td">' + loginTag(m.invited ? null : m.login) + '</div>' +
      '<div class="xb-tm-td xb-tm-td--end"><div class="xb-tm-acts">' + actions + '</div></div>' +
    '</div>';
  }
  function th(label, o){
    o = o || {};
    return '<div class="xb-tm-th' + (o.sorted ? ' is-sorted' : '') + '"' + t(o.t) + '>' + (o.check ? cb('', false) : '') + (o.icon ? I(o.icon, 'xb-tm-th__i') : '') +
      (label ? '<span>' + label + '</span>' : '') + (o.sort === false || !label ? '' : I('arrow-down', 'xb-tm-th__s')) + '</div>';
  }

  /* My Team page (Settings > Team).
     o.seats    { full: [used, total], sales: [...], integration: [...] } (default the live org's 121/500, 7/500, 0/1)
     o.members  [member] (default MEMBERS) member: { name, email, seat: 'full'|'sales', role, sales, login: 'google'|'standard', invited }
     o.invited  true adds Ted Wards' pending invite row (or pass a member object)
     o.scroll   px to scroll the page
     o.t        custom ids. Defaults: 'team-seats-full|sales|integration', 'team-tab-members', 'team-tab-requests', 'team-filter',
                'team-search', 'team-invite', 'team-col-name|seat|full-role|sales-role|login', 'member-<slug>' rows,
                'member-<slug>-edit', 'member-<slug>-delete' (Ted's row: 'member-ted-wards') */
  function teamPage(o){
    o = o || {};
    var s = o.seats || { full: [121, 500], sales: [7, 500], integration: [0, 1] };
    var card = function(key, title){
      return '<div class="xb-tm-card xb-tm-seat"' + t(attr(o, 'team-seats-' + key, 'team-seats-' + key)) + '><div class="xb-tm-h2">' + title + '</div>' +
        '<div class="xb-tm-seat__n">' + s[key][0] + '<span>/' + s[key][1] + '</span></div></div>';
    };
    var rows = (o.members || MEMBERS).slice();
    if(o.invited){
      var inv = o.invited === true ? TED : o.invited;
      var at = rows.length;
      for(var i = 0; i < rows.length; i++){ if(rows[i].name.toLowerCase() > inv.name.toLowerCase()){ at = i; break; } }
      rows.splice(at, 0, inv);
    }
    var body =
      pageTitle('My Team') +
      '<div class="xb-tm-seats">' + card('full', 'Full Access Seats') + card('sales', 'Sales Seats') + card('integration', 'Integration Seats') + '</div>' +
      '<div class="xb-tm-tw">' +
        '<div class="xb-tm-seg"><span class="is-on"' + t(attr(o, 'team-tab-members', 'team-tab-members')) + '>Team Members</span>' +
          '<span class="is-off"' + t(attr(o, 'team-tab-requests', 'team-tab-requests')) + '>Seat Requests</span></div>' +
        '<div class="xb-tm-ctl">' +
          '<button class="xb-tm-filter"' + t(attr(o, 'team-filter', 'team-filter')) + '>' + I('filter') + '<span>Filter</span></button>' +
          '<div class="xb-tm-ctl__r"><div class="xb-tm-search"' + t(attr(o, 'team-search', 'team-search')) + '>' + I('search') + '<span>Search for users</span></div>' +
            B('Invite user', { size: 'sm', icon: 'add', cls: 'xb-tm-b--add', t: attr(o, 'team-invite', 'team-invite') }) + '</div>' +
        '</div>' +
        '<div class="xb-tm-table">' +
          '<div class="xb-tm-thead">' +
            th('Name', { check: true, sorted: true, t: attr(o, 'team-col-name', 'team-col-name') }) +
            th('Seat', { t: attr(o, 'team-col-seat', 'team-col-seat') }) +
            th('Full Access Role', { t: attr(o, 'team-col-full-role', 'team-col-full-role') }) +
            th('Sales Role', { icon: 'sales', t: attr(o, 'team-col-sales-role', 'team-col-sales-role') }) +
            th('Login Method', { sort: false, t: attr(o, 'team-col-login', 'team-col-login') }) +
            th('') +
          '</div>' +
          rows.map(function(m, i){ return memberRow(m, i, o); }).join('') +
        '</div>' +
      '</div>';
    return '<main class="xb-main xb-tm-main">' + scrolled(body, o.scroll) + '</main>';
  }

  /* ---------- Invite teammates modal ---------- */
  var FULL_ROLES = ['Admin', 'Standard User', 'Limited User', 'Marketing Manager', 'Partner Manager - NonSharing', 'Restricted User - Partner Specific Access'];
  var SALES_ROLES = ['Manager', 'Standard', 'Limited', 'No Access'];
  var SEATS = [
    { key: 'full', label: 'Full Access', desc: 'Access to all products in the Crossbeam platform' },
    { key: 'sales', label: 'Sales', desc: 'Access to sales features' },
    { key: 'integration', label: 'Integration', desc: 'Connect and manage data sources and integrations' }
  ];
  /* Invite teammates modal (over teamPage). Steps of the adding-user demo map to:
       {}                                         empty (Full Access preselected, as the app opens it)
       { emails: ['tedwards@crowdblossom.com'] }   email chip entered
       { ..., menu: 'full' }                       Full Access Role select open (o.hover highlights an option)
       { ..., fullRole: 'Standard User' }          role picked
       { ..., menu: 'sales' }                      Sales Role select open
       { ..., salesRole: 'Manager' }               ready to send (Send invites enabled once emails + roles are set)
     o.seat     'full' | 'sales' | 'integration' (default 'full'); with 'sales' the Full Access Role field is hidden
     o.typing   text being typed in the email field (shown after the chips)
     o.roles / o.salesRoles   option lists (default FULL_ROLES / SALES_ROLES)
     o.anim     fade/scale in
     o.t        custom ids. Defaults: 'invite-modal', 'invite-close', 'invite-seat-<key>', 'invite-emails',
                'invite-full-role', 'invite-sales-role', 'invite-role-<slug>' / 'invite-sales-<slug>' options,
                'invite-cancel', 'invite-send' */
  function inviteModal(o){
    o = o || {};
    var seat = o.seat || 'full', emails = o.emails || [];
    var radios = SEATS.map(function(s, i){
      return '<div class="xb-tm-rc' + (s.key === seat ? ' is-on' : '') + (i === 0 ? ' is-first' : '') + (i === SEATS.length - 1 ? ' is-last' : '') + '"' +
        t(attr(o, 'invite-seat-' + s.key, 'invite-seat-' + s.key)) + '><span class="xb-tm-radio"></span><div><div class="xb-tm-rc__l">' + s.label + '</div><div class="xb-tm-rc__d">' + s.desc + '</div></div></div>';
    }).join('');
    var chips = emails.map(function(e){ return '<span class="xb-tm-chip"><span>' + e + '</span>' + CLOSE_CIRCLE + '</span>'; }).join('');
    var emailField = '<div class="xb-tm-tags' + (o.typing != null ? ' is-focus' : '') + '"' + t(attr(o, 'invite-emails', 'invite-emails')) + '>' +
      (chips || o.typing ? chips + (o.typing ? '<span class="xb-tm-tags__typed">' + o.typing + '</span>' : '') : '<span class="xb-tm-tags__ph">Start typing...</span>') + '</div>';
    var roleField = function(key, label, ph, value, list, pre){
      var open = o.menu === key;
      var menu = open ? dropdown(list.map(function(r){ return { label: r, t: attr(o, pre + slug(r), pre + slug(r)) }; }), { active: o.hover || value, cls: 'xb-tm-dd--field' }) : '';
      return '<div class="xb-tm-fld xb-tm-fld--rel">' + flabel(label) + sel({ value: value, ph: ph, open: open, t: attr(o, 'invite-' + key + '-role', 'invite-' + key + '-role') }) + menu + '</div>';
    };
    var ready = emails.length && (seat === 'sales' || o.fullRole) && o.salesRole;
    var body =
      '<div class="xb-tm-mc">' +
        flabel('Seat Type') + '<div class="xb-tm-rcs">' + radios + '</div>' +
        '<div class="xb-tm-fld xb-tm-fld--emails">' + flabel('Email Addresses') + emailField + '<p class="xb-tm-note">Note: You may paste in lists, or finalize your entries by hitting tab or enter</p></div>' +
        '<div class="xb-tm-roles">' +
          (seat === 'sales' ? '' : roleField('full', 'Full Access Role', 'Select Full Access Role', o.fullRole, o.roles || FULL_ROLES, 'invite-role-')) +
          (seat === 'integration' ? '' : roleField('sales', 'Sales Role', 'Select Sales Role', o.salesRole, o.salesRoles || SALES_ROLES, 'invite-sales-')) +
        '</div>' +
      '</div>';
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-tm-modal xb-tm-modal--primary xb-tm-modal--invite' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'invite-modal', 'invite-modal')) + '>' +
        '<span class="xb-tm-x"' + t(attr(o, 'invite-close', 'invite-close')) + '>' + I('xmark') + '</span>' +
        '<div class="xb-tm-mh"><div class="xb-tm-h3">Invite teammates to Crossbeam</div></div>' + body +
        '<div class="xb-tm-mf">' + B('Cancel', { size: 'lg', kind: 'n-fill', t: attr(o, 'invite-cancel', 'invite-cancel') }) +
          B('Send invites', { size: 'lg', off: !ready && !o.sendOn, t: attr(o, 'invite-send', 'invite-send') }) + '</div>' +
      '</div>';
  }

  /* ---------- invitation email (adding-user step 14) ---------- */
  /* The email Ted receives, recreated from the Navattic step image (594 x 311 px, Helvetica/Arial email type).
     o.inviter (default 'Matt Brewer'), o.org (default 'CrowdBlossom'), o.t: 'invite-email', 'invite-email-join' */
  function inviteEmail(o){
    o = o || {};
    return '<div class="xb-tm-mail"' + t(attr(o, 'invite-email', 'invite-email')) + '>' +
      '<div class="xb-tm-mail__logo"><img src="' + ROOT + 'assets/crossbeam-logo-black.svg" alt="Crossbeam"><img class="xb-tm-mail__mark" src="' + MARK + '" alt=""></div>' +
      '<div class="xb-tm-h1">Join your team on Crossbeam</div>' +
      '<p>' + (o.inviter || 'Matt Brewer') + ' has invited you to join ' + (o.org || 'CrowdBlossom') + ' on Crossbeam. Crossbeam helps companies securely share customer data with their ecosystem to discover new opportunities and accelerate business growth.</p>' +
      '<a class="xb-tm-mail__btn"' + t(attr(o, 'invite-email-join', 'invite-email-join')) + '>Join your team</a>' +
    '</div>';
  }

  /* ============================================================
     2. ROLES & PERMISSIONS
     ============================================================ */
  var ROLES = [
    { section: 'Full Access', name: 'Admin', type: 'System', desc: 'Manage all aspects of your organization, its partnerships, and its users.', members: 3, action: 'View' },
    { section: 'Full Access', name: 'Standard User', desc: 'Manage partnerships and partnership-related features like offline partners, data sharing, reports, shared lists, and attribution. Data sources and integrations are view only.', members: 2 },
    { section: 'Full Access', name: 'Limited User', type: 'System', desc: 'All features are view-only.', members: 1 },
    { section: 'Full Access', name: 'Marketing Manager', type: 'Custom', desc: 'Mainly View Only Access, with the ability to create / edit reports.', members: 0 },
    { section: 'Full Access', name: 'Partner Manager - NonSharing', type: 'Custom', desc: 'Manage partnerships and partnership-related features like reports and threads. Data sources, data sharing, integrations, and users are view-only.', members: 0 },
    { section: 'Full Access', name: 'Restricted User - Partner Specific Access', type: 'Custom', desc: 'View Only, Per-partner Access', members: 0 },
    { section: 'Sales', name: 'Sales User', type: 'System', desc: 'Sales-only user', members: 3 },
    { section: 'Integration', name: 'Integration', type: 'System', desc: 'Service account for managing data sources, populations, and outbound integrations.', members: 0 }
  ];
  function roleCard(r, o){
    var id = slug(r.name);
    var n = r.members;
    return '<div class="xb-tm-card xb-tm-rcard"' + t(attr(o, 'role-' + id, 'role-' + id)) + '><div class="xb-tm-rcard__g">' +
      '<div class="xb-tm-rcard__nd"><div class="xb-tm-rcard__n"><span>' + r.name + '</span>' +
        (r.type ? '<span class="xb-tm-rtype' + (r.type === 'Custom' ? ' is-custom' : '') + '">' + r.type + '</span>' : '') + '</div>' +
        '<div class="xb-tm-rcard__d">' + r.desc + '</div></div>' +
      '<div class="xb-tm-rcard__m' + (n ? '' : ' is-none') + '">' + (n ? n + (n === 1 ? ' member' : ' members') : 'No members') + '</div>' +
      '<div class="xb-tm-rcard__e">' + B(r.action || 'Edit', { size: 'xs', kind: 'n-fill', t: attr(o, 'role-' + id + '-' + slug(r.action || 'Edit'), 'role-' + id + '-' + slug(r.action || 'Edit')) }) + '</div>' +
    '</div></div>';
  }
  /* Roles & Permissions page (Settings > Roles & Permissions).
     o.roles   [{ section: 'Full Access'|'Sales'|'Integration', name, type: 'System'|'Custom'|undefined, desc, members, action: 'View'|'Edit' }]
               (default ROLES). The live app shows Edit on Limited User; pass action 'View' to match older tours.
     o.scroll  px
     o.t       custom ids. Defaults: 'add-role', 'role-<slug>' cards, 'role-<slug>-edit' / 'role-<slug>-view' buttons,
               'roles-section-<slug>' section headers */
  function rolesPage(o){
    o = o || {};
    var list = o.roles || ROLES, order = [], by = {};
    list.forEach(function(r){ if(!by[r.section]){ by[r.section] = []; order.push(r.section); } by[r.section].push(r); });
    var body = pageTitle('Roles &amp; Permissions', 'Roles make it easier to assign different permissions to specific members of your team',
        B('Add Role', { size: 'sm', kind: 'n-outline', t: attr(o, 'add-role', 'add-role') })) +
      order.map(function(sec){
        return '<section class="xb-tm-rsec"><div class="xb-tm-rsec__h"' + t(attr(o, 'roles-section-' + slug(sec), 'roles-section-' + slug(sec))) + '><div class="xb-tm-h2">' + sec + '</div><span class="xb-tm-tag xb-tm-tag--count">' + by[sec].length + '</span></div>' +
          by[sec].map(function(r){ return roleCard(r, o); }).join('') + '</section>';
      }).join('');
    return '<main class="xb-main xb-tm-main">' + scrolled(body, o.scroll) + '</main>';
  }

  /* ---------- Edit role modal ---------- */
  var LEVEL = { manage: ['Manage', 'tm-gear'], view: ['View only', 'tm-eye'], none: ['No access', 'hidden'], access: ['Access', 'tm-eye'], viewp: ['View', 'tm-eye'] };
  /* Standard User's permissions as the live app lists them (roles-edit-perm-dd). desc: level -> option description.
     Descriptions are the app's own; levels with no captured description are omitted from that permission's menu. */
  var PERMS = [
    { name: 'API Keys', value: 'none', desc: { manage: 'View and manage API keys', view: 'View API keys', none: 'No access to API keys' } },
    { name: 'Activity Timeline', value: 'view', desc: { view: 'Read Activity Timeline' } },
    { name: 'Agents', value: 'manage', desc: { manage: 'Create, edit, enable, or disable Agents' } },
    { name: 'Applications', value: 'none', desc: { none: 'No access to applications' } },
    { name: 'Attribution', value: 'manage', desc: { manage: 'Create, edit, and delete Attributions' } },
    { name: 'Audit Log', value: 'none', desc: { none: 'No access to Audit Log' } },
    { name: 'Billing', value: 'none', desc: { none: 'No access to billing' } },
    { name: 'Data Sources', value: 'view', desc: { manage: 'Connect data sources, upload files, and manage connections', view: 'View Data Sources' } },
    { name: 'Integrations', value: 'view', desc: { view: 'View integrations' } },
    { name: 'Lists', value: 'manage', desc: { manage: 'Full access to create, edit, delete, and share Lists with your team' } },
    { name: 'MCP', value: 'access', desc: { access: 'Access to the Crossbeam MCP Server' } },
    { name: 'Offline Partners', value: 'manage', desc: { manage: 'Create and upload data for Offline Partners' } },
    { name: 'Organization', value: 'view', desc: { view: 'View organization settings' } },
    { name: 'Partner Access', value: 'viewp', desc: { viewp: 'View new partnerships' } },
    { name: 'Partner Data Sharing', value: 'view', desc: { view: 'View data sharing on a per-partner basis' } },
    { name: 'Partner Invites', value: 'manage', desc: { manage: 'Send, receive and accept partner invitations' } },
    { name: 'Partner Shared Lists', value: 'manage', desc: { manage: 'Create, edit, delete, and share Lists with partners' } },
    { name: 'Populations', value: 'view', desc: { view: 'View Populations' } },
    { name: 'Report Exports', value: 'manage', desc: { manage: 'Create and export Reports' } },
    { name: 'SSO', value: 'none', desc: { none: 'No access to SSO' } }
  ];
  var PERM_ROW = 56; /* 40px select + 16px gap */
  /* Edit role modal (over rolesPage).
     o.role      { name, desc } (default Standard User)
     o.perms     [{ name, value: 'manage'|'view'|'none'|..., desc: { level: text } }] (default PERMS)
     o.values    { 'Data Sources': 'manage' } overrides current levels (the changed state)
     o.menu      permission name whose select is open, e.g. 'Data Sources'
     o.hover     level key highlighted in the open menu (default the current value, which also carries the check)
     o.scroll    px the permissions list is scrolled, or o.scrollTo: permission name to bring to the 3rd row
     o.anim
     o.t         custom ids. Defaults: 'role-modal', 'role-close', 'role-name', 'role-desc', 'perm-<slug>' selects,
                 'perm-opt-<level>' menu options (manage | view | none), 'role-delete', 'role-save' */
  function editRoleModal(o){
    o = o || {};
    var role = o.role || { name: 'Standard User', desc: ROLES[1].desc };
    var perms = o.perms || PERMS, vals = o.values || {};
    var idx = -1;
    perms.forEach(function(p, i){ if(p.name === o.menu) idx = i; });
    var scroll = o.scroll != null ? o.scroll : 0;
    if(o.scrollTo){ perms.forEach(function(p, i){ if(p.name === o.scrollTo) scroll = Math.max(0, (i - 2) * PERM_ROW); }); }
    var rows = perms.map(function(p){
      var v = vals[p.name] || p.value, L = LEVEL[v];
      return '<div class="xb-tm-perm"><span>' + p.name + '</span>' +
        sel({ value: L[0], icon: L[1], open: p.name === o.menu, cls: 'xb-tm-sel--perm', t: attr(o, 'perm-' + slug(p.name), 'perm-' + slug(p.name)) }) + '</div>';
    }).join('');
    var menu = '';
    if(idx > -1){
      var p = perms[idx], cur = vals[p.name] || p.value;
      var items = ['manage', 'view', 'none', 'access', 'viewp'].filter(function(k){ return p.desc[k]; }).map(function(k){
        return { key: k, label: LEVEL[k][0], icon: LEVEL[k][1], desc: p.desc[k], t: attr(o, 'perm-opt-' + k, 'perm-opt-' + k) };
      });
      var hover = o.hover ? LEVEL[o.hover][0] : LEVEL[cur][0];
      menu = dropdown(items, { active: hover, selected: LEVEL[cur][0], cls: 'xb-tm-dd--perm', style: 'top:' + (1 + idx * PERM_ROW - scroll + 44) + 'px' });
    }
    var body =
      '<div class="xb-tm-mc xb-tm-mc--role">' +
        '<div class="xb-tm-fld">' + flabel('Role name') + '<div class="xb-tm-in"' + t(attr(o, 'role-name', 'role-name')) + '>' + role.name + '</div></div>' +
        '<div class="xb-tm-fld xb-tm-mt16">' + flabel('Description') + '<div class="xb-tm-ta"' + t(attr(o, 'role-desc', 'role-desc')) + '>' + role.desc + '</div></div>' +
        '<div class="xb-tm-hint">Note: Use a description to give your team context on the role</div>' +
        '<div class="xb-tm-fl xb-tm-fl--perm"><label>Permissions</label>' + I('information-circle', 'xb-tm-fl__i') + '</div>' +
        '<div class="xb-tm-perms"><div class="xb-tm-perms__vp"><div class="xb-tm-perms__in"' + (scroll ? ' style="transform:translateY(-' + scroll + 'px)"' : '') + '>' + rows + '</div></div>' + menu + '</div>' +
        '<div class="xb-tm-div"></div>' +
        '<div class="xb-tm-rf">' + B('Delete role', { size: 'md', kind: 'danger-outline', t: attr(o, 'role-delete', 'role-delete') }) +
          B('Save Changes', { size: 'md', t: attr(o, 'role-save', 'role-save') }) + '</div>' +
      '</div>';
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-tm-modal xb-tm-modal--role' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'role-modal', 'role-modal')) + '>' +
        '<span class="xb-tm-x"' + t(attr(o, 'role-close', 'role-close')) + '>' + I('xmark') + '</span>' +
        '<div class="xb-tm-mh xb-tm-mh--left"><div class="xb-tm-h3">Edit ' + role.name + '</div></div>' + body +
      '</div>';
  }

  /* ============================================================
     3. PROFILE & PREFERENCES
     ============================================================ */
  var NOTIFS = [
    { group: 'Company Notifications', icon: 'company', items: [
      ['Data Connection Error', 'A data source connection needs to be fixed'], ['Data Ready', 'A new data source is ready to be used'],
      ['Push Connection Error', 'A push connection needs to be fixed'], ['Seat Requests', 'A new user is requesting a seat in your Crossbeam account']] },
    { group: 'Data Notifications', icon: 'population', items: [
      ['Data Shared', 'A partner shared new overlaps or Greenfield data with you'], ['Data Share Request', 'A partner is requesting data from you'],
      ['Data Sharing Changed', 'A partner has changed their data sharing'], ['Population Revealed', 'A new partner Population is now available to you']] },
    { group: 'Partnership Notifications', icon: 'team', items: [
      ['Partnership Accepted', 'A company accepted your partnership request'], ['Partnership Reminder', 'Reminders about pending partnership requests'],
      ['Partnership Request', 'A company wants to partner with you']] },
    { group: 'List Notifications', icon: 'collaborate', items: [
      ['Notes Added to List', 'A partner or team member added Notes in a List'], ['List Sharing', 'A partner or team member shared or unshared a List with you'],
      ['List Collaborator', 'A new person joined a List'], ['Notes Added to Static List', 'A partner or team member added or updated Notes in a Static List'],
      ['Static List Sharing', 'A partner or team member shared or unshared a Static List with you'], ['New Records Added to Static List', 'A partner or team member added new records to a Static List']] }
  ];
  /* page offsets (px) for o.scroll presets, measured on the rendered page */
  var PROFILE_SCROLL = { notifications: 370, save: 1254 };
  var USER = { name: 'Matt Brewer', email: 'mbrewer@crowdblossom.com' };

  /* Profile & Preferences page (Settings > Profile & Preferences).
     o.user      { name, email, pronouns, title, department } (default Matt Brewer; title/department add the job line)
     o.email     true | false: every Email checkbox (default true)
     o.inapp     true | false: every In App checkbox (default true)
     o.overrides { '<notification slug>': { email: bool, inapp: bool } } per-row exceptions
     o.changed   shows "You have unsaved changes" next to Save Changes
     o.scroll    px, or 'notifications' | 'save' (PROFILE_SCROLL presets)
     o.t         custom ids. Defaults: 'profile-card', 'edit-profile', 'reset-password', 'profile-resources', 'notifications',
                 'notif-all-email', 'notif-all-inapp', 'notif-<slug>' rows, 'notif-<slug>-email', 'notif-<slug>-inapp',
                 'profile-save' */
  function profilePage(o){
    o = o || {};
    var u = o.user || USER, ov = o.overrides || {};
    var defE = o.email !== false, defA = o.inapp !== false;
    var all = { e: [], a: [] };
    var groups = NOTIFS.map(function(g){
      return '<div class="xb-tm-ng"><div class="xb-tm-ng__h">' + I(g.icon) + '<span>' + g.group + '</span></div>' +
        g.items.map(function(it){
          var id = slug(it[0]), x = ov[id] || {};
          var e = x.email != null ? x.email : defE, a = x.inapp != null ? x.inapp : defA;
          all.e.push(e); all.a.push(a);
          return '<div class="xb-tm-nr"' + t(attr(o, 'notif-' + id, 'notif-' + id)) + '><div class="xb-tm-nr__row"><div><div class="xb-tm-nr__t">' + it[0] + '</div><div class="xb-tm-nr__d">' + it[1] + '</div></div>' +
            '<div class="xb-tm-ncb">' + cb('Email', e, attr(o, 'notif-' + id + '-email', 'notif-' + id + '-email')) + cb('In App', a, attr(o, 'notif-' + id + '-inapp', 'notif-' + id + '-inapp')) + '</div></div>' +
            '<div class="xb-tm-nr__div"></div></div>';
        }).join('') + '</div>';
    }).join('');
    var agg = function(arr){ var n = arr.filter(Boolean).length; return n === arr.length ? true : (n === 0 ? false : 'mixed'); };
    var job = u.title || u.department
      ? '<div class="xb-tm-pi__job">' + I('profile') + [u.title, u.department].filter(Boolean).map(function(s){ return '<span>' + s + '</span>'; }).join('<span>&bull;</span>') + '</div>' : '';
    var body =
      pageTitle('Profile &amp; Preferences') +
      '<div class="xb-tm-prow">' +
        '<div class="xb-tm-pi"' + t(attr(o, 'profile-card', 'profile-card')) + '><div class="xb-tm-pi__bg"></div>' + avatar(u.name, 'lg') +
          '<div class="xb-tm-pi__b"><div class="xb-tm-pi__n">' + u.name + (u.pronouns ? '<span>(' + u.pronouns + ')</span>' : '') + '</div>' +
            '<div class="xb-tm-pi__e">' + u.email + '</div>' + job +
            B('Edit Profile Information', { size: 'sm', kind: 'n-outline', cls: 'xb-tm-pi__btn', t: attr(o, 'edit-profile', 'edit-profile') }) + '</div></div>' +
        '<div class="xb-tm-card xb-tm-pr">' +
          '<div class="xb-tm-pr__s"' + t(attr(o, 'reset-password-card', 'reset-password-card')) + '><div class="xb-tm-pr__t">Reset your password</div><div class="xb-tm-pr__x">If you need a new password, we can send you an email to reset it</div>' +
            B('Reset Password', { size: 'sm', kind: 'n-outline', t: attr(o, 'reset-password', 'reset-password') }) + '</div>' +
          '<div class="xb-tm-pr__s xb-tm-pr__s--res"' + t(attr(o, 'profile-resources', 'profile-resources')) + '><div class="xb-tm-pr__t">Resources</div><div class="xb-tm-pr__x">Learn more about profile settings, preferences, and notifications</div>' +
            '<a class="xb-tm-link">Profile &amp; Preferences' + I('open-link') + '</a><a class="xb-tm-link xb-tm-mt4">Activity Notifications' + I('open-link') + '</a></div>' +
        '</div>' +
      '</div>' +
      '<div class="xb-tm-card xb-tm-notif"' + t(attr(o, 'notifications', 'notifications')) + '>' +
        '<div class="xb-tm-notif__h"><div class="xb-tm-notif__title">Notifications</div><div class="xb-tm-ncb">' +
          cb('Enable all email notifications', agg(all.e), attr(o, 'notif-all-email', 'notif-all-email')) +
          cb('Enable all in app notifications', agg(all.a), attr(o, 'notif-all-inapp', 'notif-all-inapp')) + '</div></div>' +
        '<div class="xb-tm-notif__div"></div>' +
        '<div class="xb-tm-notif__b">' + groups +
          '<div class="xb-tm-notif__f"><div class="xb-tm-unsaved' + (o.changed ? ' is-on' : '') + '">You have unsaved changes</div>' +
            B('Save Changes', { size: 'md', t: attr(o, 'profile-save', 'profile-save') }) + '</div></div>' +
      '</div>';
    var px = typeof o.scroll === 'string' ? PROFILE_SCROLL[o.scroll] : o.scroll;
    return '<main class="xb-main xb-tm-main">' + scrolled(body, px) + '</main>';
  }

  /* ---------- Edit profile modal ("Tell us more about you") ---------- */
  /* Built from the Navattic capture (shots/user-profile-settings/05) on the Bitts primary modal frame the
     profile-edit snapshot shows (600px card, footer Cancel / Save, both disabled until a change).
     o.user { name }, o.department (default 'Something else'), o.role, o.pronouns, o.jobTitle, o.changed (enables the buttons), o.anim
     o.t: 'profile-modal', 'profile-department', 'profile-role', 'profile-pronouns', 'profile-job-title', 'profile-edit-cancel', 'profile-edit-save' */
  function editProfileModal(o){
    o = o || {};
    var u = o.user || USER, first = u.name.split(' ')[0];
    var dep = o.department === undefined ? 'Something else' : o.department;
    var input = function(val, ph, key){
      return '<div class="xb-tm-in' + (val ? '' : ' is-ph') + '"' + t(attr(o, key, key)) + '>' + (val || ph) + '</div>';
    };
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-tm-modal xb-tm-modal--primary xb-tm-modal--profile' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'profile-modal', 'profile-modal')) + '>' +
        '<div class="xb-tm-mh xb-tm-mh--profile">' + avatar(u.name, 'lg') + '<div class="xb-tm-h3">Tell us more about you, ' + first + '</div><p>Improve your Crossbeam experience by telling us more</p></div>' +
        '<div class="xb-tm-mc xb-tm-pf">' +
          '<div class="xb-tm-fld">' + flabel('Department') + sel({ value: dep, ph: 'Select Department', t: attr(o, 'profile-department', 'profile-department') }) + '</div>' +
          '<div class="xb-tm-fld">' + flabel('Role') + sel({ value: o.role, ph: 'Select Role', t: attr(o, 'profile-role', 'profile-role') }) + '</div>' +
          '<div class="xb-tm-fld">' + flabel('Pronouns', 'Optional') + input(o.pronouns, 'they/them', 'profile-pronouns') + '</div><div></div>' +
          '<div class="xb-tm-fld xb-tm-pf__wide">' + flabel('What is your job title?', 'Optional') + input(o.jobTitle, 'Job Title', 'profile-job-title') + '</div>' +
        '</div>' +
        '<div class="xb-tm-mf xb-tm-mf--end">' + B('Cancel', { size: 'lg', kind: 'n-fill', off: !o.changed, t: attr(o, 'profile-edit-cancel', 'profile-edit-cancel') }) +
          B('Save', { size: 'lg', off: !o.changed, t: attr(o, 'profile-edit-save', 'profile-edit-save') }) + '</div>' +
      '</div>';
  }

  A.team = {
    sidebar: sidebar, teamPage: teamPage, inviteModal: inviteModal, inviteEmail: inviteEmail,
    rolesPage: rolesPage, editRoleModal: editRoleModal, profilePage: profilePage, editProfileModal: editProfileModal,
    MEMBERS: MEMBERS, TED: TED, FULL_ROLES: FULL_ROLES, SALES_ROLES: SALES_ROLES, ROLES: ROLES, PERMS: PERMS, NOTIFS: NOTIFS, PROFILE_SCROLL: PROFILE_SCROLL
  };

  /* ---------- gallery ---------- */
  var G = function(name, fn, o){ A.gallery('Team & roles', name, fn, o || { modal: true }); };
  var TEDM = ['tedwards@crowdblossom.com'];
  var team = function(over, pg){ return sidebar('Team') + teamPage(pg || {}) + (over || ''); };
  G('My Team page', function(){ return team(); });
  G('My Team page: Ted Wards invited', function(){ return team('', { invited: true }); });
  G('Invite modal: empty, Full Access selected', function(){ return team(inviteModal({})); });
  G('Invite modal: Sales seat selected', function(){ return team(inviteModal({ seat: 'sales' })); });
  G('Invite modal: email chip entered', function(){ return team(inviteModal({ emails: TEDM })); });
  G('Invite modal: Full Access Role menu open, Standard User highlighted', function(){ return team(inviteModal({ emails: TEDM, menu: 'full', hover: 'Standard User' })); });
  G('Invite modal: Standard User picked', function(){ return team(inviteModal({ emails: TEDM, fullRole: 'Standard User' })); });
  G('Invite modal: Sales Role menu open, Manager highlighted', function(){ return team(inviteModal({ emails: TEDM, fullRole: 'Standard User', menu: 'sales', hover: 'Manager' })); });
  G('Invite modal: Manager picked, ready to Send invites', function(){ return team(inviteModal({ emails: TEDM, fullRole: 'Standard User', salesRole: 'Manager' })); });
  G('Invitation email Ted receives', function(){ return inviteEmail({}); }, { w: 594, h: 311 });
  G('Roles & Permissions page', function(){ return sidebar('Roles & Permissions') + rolesPage({}); });
  G('Edit Standard User modal: top', function(){ return sidebar('Roles & Permissions') + rolesPage({}) + editRoleModal({}); });
  G('Edit Standard User modal: Data Sources menu open (View only)', function(){ return sidebar('Roles & Permissions') + rolesPage({}) + editRoleModal({ scrollTo: 'Data Sources', menu: 'Data Sources' }); });
  G('Edit Standard User modal: Data Sources menu open, Manage highlighted', function(){ return sidebar('Roles & Permissions') + rolesPage({}) + editRoleModal({ scrollTo: 'Data Sources', menu: 'Data Sources', hover: 'manage' }); });
  G('Edit Standard User modal: Data Sources changed to Manage, ready to Save Changes', function(){ return sidebar('Roles & Permissions') + rolesPage({}) + editRoleModal({ scrollTo: 'Data Sources', values: { 'Data Sources': 'manage' } }); });
  G('Edit Standard User modal: API Keys menu open (as captured)', function(){ return sidebar('Roles & Permissions') + rolesPage({}) + editRoleModal({ menu: 'API Keys' }); });
  G('Profile & Preferences page', function(){ return sidebar('Profile & Preferences') + profilePage({}); });
  G('Edit profile modal', function(){ return sidebar('Profile & Preferences') + profilePage({}) + editProfileModal({}); });
  G('Profile: all in-app notifications off (email only), unsaved', function(){ return sidebar('Profile & Preferences') + profilePage({ inapp: false, changed: true }); });
  G('Profile: in-app off, scrolled to notifications', function(){ return sidebar('Profile & Preferences') + profilePage({ inapp: false, changed: true, scroll: 'notifications' }); });
  G('Profile: all email notifications off, Data Connection Error email kept', function(){ return sidebar('Profile & Preferences') + profilePage({ email: false, overrides: { 'data-connection-error': { email: true } }, changed: true, scroll: 'notifications' }); });
  G('Profile: scrolled to Save Changes (unsaved changes)', function(){ return sidebar('Profile & Preferences') + profilePage({ inapp: false, changed: true, scroll: 'save' }); });
})();
