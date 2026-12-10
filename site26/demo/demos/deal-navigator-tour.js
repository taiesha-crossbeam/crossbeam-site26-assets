/* ============================================================
   DEMO: Deal Navigator tour, website version (crossbeam.com /platform/deal-navigator)
   Built on the Academy demo "deal-navigator-tour" (same render() and steps, screens from js/xb/dealnav.js and js/xb/crm.js), with
   copy that only shows what Deal Navigator does: no lesson voice ("Great!", "Let's", "Welcome", exclamation marks; Taiesha, Nov 2:
   "get rid of things like 'Great!' calm down all the exclamation marks"). demoembed.py renames the sample account (Brindlewood ->
   Brindlewood). Drawer tabs are highlighted around their icon and label only, not the tab's full box down to the underline ("this
   contacts highlight is a little too tall").
   Every name and number in the copy is on the screen it points at (reps Bianca Lavine and Sara Johnson, Value Proposition, 3-5
   companies in the network, Brayden Russo as Economic Buyer and Key Contact, Bozala). The closing card's Salesforce claim: Help Center
   11501777 (Crossbeam tab in Salesforce).
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp;
  var VP = ['Value Proposition'], REPS = ['Bianca Lavine', 'Sara Johnson'];
  function applied(n){ return 'is any of ' + n + ' selected'; }

  /* Brayden Russo not yet added to the CRM (the copy asks the rep to add them) */
  function contacts(){
    return A.dealnav.OPP.contacts.map(function(c){
      var x = {}; for(var k in c) x[k] = c[k];
      if(c.name === 'Brayden Russo') x.added = false;
      return x;
    });
  }

  function render(s, prev){
    if(s.page === 'salesforce'){
      return '<div class="xb">' + A.crm.sf.crossbeam({ view: 'dealnav' }) + '</div>';
    }
    var D = A.dealnav, chips = [], o = { recommended: s.recommended };
    var stages = s.stage === 'applied' ? VP : null;
    var owners = s.owner === 'applied' ? REPS : null;

    if(s.stage === 'open' || s.stage === 'checked'){
      chips.push({ label: 'Stage', open: true, popover: D.checklistPopover({ title: 'Stage', checked: s.stage === 'checked' ? VP : [] }) });
    } else if(s.stage === 'applied'){
      chips.push({ label: 'Stage', value: applied(1) });
    }
    if(s.owner === 'checked'){
      chips.push({ label: 'Opportunity Owner', open: true, popover: D.checklistPopover({ title: 'Opportunity Owner', options: D.OWNERS, checked: REPS }) });
    } else if(s.owner === 'applied'){
      chips.push({ label: 'Opportunity Owner', value: applied(2) });
    }
    if(s.amount) chips.push({ label: 'Amount', open: true, popover: D.amountPopover({ max: 780000 }) });

    if(stages || owners) o.rows = D.filterRows({ stages: stages, owners: owners });
    o.chips = chips;
    if(s.menu){ o.filterOpen = true; o.popover = D.filterMenu({}); }
    if(s.hover) o.hover = 0;
    if(s.drawer){
      o.selected = 0;
      o.drawer = D.drawer({ tab: s.drawer, focus: s.drawer === 'partners' ? 'Bozala' : null,
        contacts: s.drawer === 'contacts' ? contacts() : null, anim: !prev || !prev.drawer });
    }
    var nav = A.sidebar({ active: 'Deal Navigator' });
    var html = '<div class="xb">' + nav + D.page(o) + '</div>';
    return html.replace(/(<span class="xb-dn-tab[^"]*")( data-t="dn-tab-[a-z]+")>([\s\S]*?<span>[^<]*<\/span>)<\/span>/g,
      '$1><span class="xb-dn-tabt" style="display:inline-flex;align-items:flex-start"$2>$3</span></span>');
  }

  var steps = [
    /* 1 */
    { kind: 'modal', button: 'Explore',
      state: { page: 'dealnav', recommended: false, menu: false, stage: null, owner: null, amount: false, hover: false, drawer: null },
      body: '<p>Real-time ecosystem data on your open deals, from missing contacts to buyer behavior and tech stacks, so sales teams close the accounts that matter most.</p>' },
    /* 2 */
    { kind: 'tip', target: 'dn-recommended', place: 'bottom', advance: 'click',
      body: '<p>Sort by <strong>Recommended Opportunities</strong> to put the deals partners can influence most at the top.</p>' },
    /* 3 */
    { kind: 'tip', target: 'dn-filter', place: 'bottom', advance: 'click', state: { recommended: true },
      body: '<p>Filters narrow the list further, for example to opportunities in one stage that might be stalled.</p><p>Click <strong>Filter</strong>.</p>' },
    /* 4 */
    { kind: 'tip', target: 'dn-filter-stage', place: 'right', advance: 'click', state: { menu: true },
      body: '<p>Click <strong>Stage</strong>.</p>' },
    /* 5 */
    { kind: 'tip', target: 'dn-opt-value-proposition', place: 'right', advance: 'click', state: { menu: false, stage: 'open' },
      body: '<p>Select <strong>Value Proposition</strong>.</p>' },
    /* 6 */
    { kind: 'tip', target: 'dn-pop-stage-apply', place: 'right', advance: 'click', state: { stage: 'checked' },
      body: '<p>Then, click <strong>Apply</strong>.</p>' },
    /* 7 */
    { kind: 'tip', target: 'dn-filter', place: 'bottom', advance: 'click', state: { stage: 'applied' },
      body: '<p>Managers see the whole team and can filter by <strong>Opportunity Owner</strong> (rep) to focus on top-priority deals.</p><p>Click <strong>Filter</strong>.</p>' },
    /* 8 */
    { kind: 'tip', target: 'dn-filter-opportunity-owner', place: 'right', advance: 'click', state: { menu: true },
      body: '<p>Click <strong>Opportunity Owner</strong>.</p>' },
    /* 9 */
    { kind: 'tip', target: 'dn-pop-opportunity-owner-apply', place: 'right', advance: 'click', state: { menu: false, owner: 'checked' },
      body: '<p>Click <strong>Apply</strong>.</p>' },
    /* 10 */
    { kind: 'tip', target: 'dn-pop-amount', place: 'right', advance: 'next', state: { owner: 'applied', amount: true },
      body: '<p>Filters also cover opportunity amount, close date, and specific partners.</p>' },
    /* 11 */
    { kind: 'tip', target: 'dn-chip-opportunity-owner', place: 'bottom', advance: 'next', state: { amount: false },
      body: '<p>The list now shows the open opportunities of two reps, Bianca Lavine and Sara Johnson, ready for quick coaching to push deals forward.</p>' },
    /* 12 */
    { kind: 'tip', target: 'dn-brindlewood-partner-bozala', place: 'bottom', advance: 'next',
      body: '<p>When an account <strong><em>Is a customer of</em></strong> your partner, Deal Navigator shows the recommended partners and key decision-makers, so your team knows which deals partners can help close faster.</p>' },
    /* 13 */
    { kind: 'tip', target: 'dn-open-brindlewood', place: 'right', advance: 'click', state: { hover: true },
      body: '<p><strong>Bianca\u2019s Brindlewood opportunity</strong> is the one to move along.</p><p>Hover over Brindlewood and click to open the account drawer.</p>' },
    /* 14 */
    { kind: 'tip', target: 'dn-tab-contacts', place: 'left', advance: 'click', state: { hover: false, drawer: 'account' },
      body: '<p>Account Highlights show that 3-5 companies in your network won deals with Brindlewood in the past 3 months, a good moment to reach out.</p><p>Click <strong>Contacts</strong>.</p>' },
    /* 15 */
    { kind: 'tip', target: 'dn-contact-brayden-russo', place: 'left', advance: 'next', state: { drawer: 'contacts' },
      body: '<p>Contacts come from partner data in your ecosystem. <strong>Brayden</strong> is an Economic Buyer and Key Contact, and the best contact to work with. Add Brayden to your CRM from here.</p>' },
    /* 16 */
    { kind: 'tip', target: 'dn-partner-bozala-message', place: 'bottom', advance: 'next', state: { drawer: 'partners' },
      body: '<p>Bozala is a top partner on this deal. Your rep can message Bozala for a warm intro to Brayden and any intel they have.</p>' },
    /* 17 */
    { kind: 'modal', state: { page: 'salesforce', drawer: null },
      body: '<p><strong>Deal Navigator in Salesforce</strong></p><p>The same view runs in the Crossbeam tab in Salesforce, so reps can work their deals where they already sell.</p>' }
  ];

  window.AcademyDemo.register('deal-navigator-tour', {
    title: 'Deal Navigator tour',
    summary: 'Sort and filter open opportunities in Deal Navigator, then open Brindlewood\u2019s account drawer to find the best contact and partner to work with.',
    source: 'Remake of the Navattic demo "Deal Navigator tour" on the current app.',
    render: render,
    steps: steps
  });
})();
