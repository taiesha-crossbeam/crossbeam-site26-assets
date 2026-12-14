/* ============================================================
   DEMO: Crossbeam Copilot, website version (crossbeam.com /platform/copilot)
   Built on the Academy demo "copilot-demo" (same render() and screens from js/xb/copilot.js and js/xb/crm.js), with:
     - copy that only shows what Copilot does: no lesson voice ("Let's", "Simply", "How easy is that!", "And that's it!")
     - 10 to 11 steps per path (Nov 2: the Message partner step folded into Why High Impact)
     - the three CRM branches only (Salesforce, HubSpot, Microsoft Dynamics). The Academy's Chrome-website and LinkedIn
       branches are built from a real company's website and LinkedIn page, so they stay out of the public site.
   demoembed.py renames the sample account (Brindlewood -> Brindlewood) in the shared screens.
   Every number and name in the copy is on the screen it points at:
     Account Highlights: HL_WON (Salesforce), HL_STACK (HubSpot, Dynamics); Overlap Detail: 1.8x, $30,000, 50 days;
     Contacts: Brayden Russo (Economic Buyer), Peter Jackson (Executive Sponsor, Add to CRM, Salesforce only);
     Plays: Recently Won (2 partners won in the last 80d; Laura Keene at Holver), Pitch the Stack (Holver and Bozala).
   Feature names and descriptions: live crossbeam.com Copilot page and Help Center 4779242.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp;
  var C = A.copilot;

  var PRESET = { sf: 'sf', hubspot: 'hubspot', dynamics: 'dynamics' };

  function render(s, prev){
    var po = null;
    if(s.tab){
      po = { tab: s.tab, preset: PRESET[s.platform], detail: s.detail, partner: 'holver', scroll: s.scroll,
             anim: !prev || !prev.tab || prev.platform !== s.platform };
    }
    var page;
    if(s.platform === 'dynamics') page = C.dynamics({ panel: po });
    else if(s.platform === 'hubspot'){
      if(po) po.scale = 8 / 9;
      page = A.crm.hs.company({ launcher: po ? false : undefined, panel: po ? C.panel(po) : '' });
    } else {
      if(po) po.scale = A.crm.sf.PANEL_SCALE;
      page = A.crm.sf.account({ scroll: s.sfScroll, launcher: po ? false : undefined, panel: po ? C.panel(po) : '' });
    }
    return '<div class="xb">' + page + '</div>';
  }

  /* chooser tiles: the CRM's mark above its name (paths are the page's own logo files; heights even out the marks' optical size) */
  /* CRM logos live in the page's logos/ folder, one level above data-root (demo/): resolve them through data-root so the
     tour also works when data-root is a CDN URL (crossbeam.com Webflow pages, Dec 14 2026) */
  function crm(src, h, name){ var R = (document.body && document.body.getAttribute('data-root')) || ''; if(R && !/^(https?:)?\/\//.test(src)) src = R + '../' + src; return '<i class="demo__crm"><img src="' + src + '" alt="" height="' + h + '"></i><b>' + name + '</b>'; }

  var BW = '<strong>Brindlewood</strong>', HV = '<strong>Holver</strong>';

  /* p: { id, crm, launcher, highlight, addCrm, play, playCopy } */
  function branch(p){
    var out = [
      { id: p.id, kind: 'tip', target: p.launcher, place: 'left', advance: 'click',
        state: { platform: p.id, tab: null, detail: false, scroll: 0, sfScroll: 'top' },
        body: '<p><strong>Copilot on the record</strong></p><p>Brindlewood is a prospect in ' + p.crm + '. Copilot opens beside the record, with Ecosystem Intelligence on this account.</p>' },
      { kind: 'tip', target: 'cp-highlight-holver', place: 'left', advance: 'next', state: { tab: 'account' },
        body: '<p><strong>Account Highlights</strong></p><p>' + p.highlight + '</p>' },
      { kind: 'tip', target: 'cp-tab-partners', place: 'bottom', advance: 'click',
        body: '<p><strong>Partners</strong> lists every partner with data on this account.</p>' },
      { kind: 'tip', target: 'cp-partner-holver', place: 'left', advance: 'click', state: { tab: 'partners' },
        body: '<p><strong>Partner Impact</strong></p><p>High Impact marks the partners most likely to help you create and close deals here.</p>' },
      { kind: 'tip', target: 'cp-high-impact', place: 'left', advance: 'next', state: { detail: true },
        body: '<p><strong>Why ' + HV + ' is High Impact</strong></p><p>With Holver, your win rate is 1.8x higher, your average deal is $30,000 larger, and deals close 50 days faster. Message partner asks Holver for a warm intro.</p>' },
      { kind: 'tip', target: 'cp-tab-contacts', place: 'bottom', advance: 'click',
        body: '<p><strong>Contacts</strong> shows the people your partners share at this account.</p>' },
      { kind: 'tip', target: 'cp-signal-brayden-russo-economic-buyer', place: 'left', advance: 'next', state: { tab: 'contacts', detail: false },
        body: '<p><strong>Enriched Contacts</strong></p><p>Signals like <strong>Economic Buyer</strong> and <strong>Executive Sponsor</strong> point to the stakeholders to reach first.</p>' }
    ];
    if(p.addCrm) out.push(
      { kind: 'tip', target: 'cp-contact-peter-jackson', place: 'left', advance: 'next', state: { scroll: 0 },
        body: '<p><strong>Add to CRM</strong></p><p>Peter Jackson, Executive Sponsor, isn\u2019t in ' + p.crm + ' yet. Add him from the card.</p>' });
    out.push(
      { kind: 'tip', target: 'cp-tab-plays', place: 'bottom', advance: 'click', state: { scroll: 0 },
        body: '<p><strong>Plays</strong> turns these signals into next steps.</p>' },
      { kind: 'tip', target: p.play, place: 'left', advance: 'next', goto: 'end', state: { tab: 'plays' },
        body: '<p><strong>AI Recommended Plays</strong></p><p>' + p.playCopy + '</p>' });
    return out;
  }

  var WON = 'Two partners won deals at Brindlewood in the last 80 days, so the next steps start with an intro from Holver\u2019s account owner, Laura Keene.';
  var STACK = 'Pitch the Stack: next steps for showing Brindlewood how your product works alongside Holver and Bozala, with each partner\u2019s account owner to contact.';

  var steps = [
    { kind: 'modal',
      state: { platform: 'sf', tab: null, detail: false, scroll: 0, sfScroll: 'top' },
      body: '<p><strong>See Copilot in your CRM</strong></p><p>Copilot shows Account Highlights, Partner Impact, Enriched Contacts, and AI Recommended Plays beside the record you already have open. Pick your CRM to start.</p>',
      choices: [
        { label: crm('logos/integrations/salesforce-cloud.svg', 28, 'Salesforce'), goto: 'sf' },
        { label: crm('logos/integrations-color/hubspot-mark.png', 31, 'HubSpot'), goto: 'hubspot' },
        { label: crm('logos/integrations-color/dynamics-mark.svg', 29, 'Microsoft Dynamics'), goto: 'dynamics' }
      ] }
  ].concat(
    branch({ id: 'sf', crm: 'Salesforce', launcher: 'sf-copilot-launcher', addCrm: true, play: 'cp-play-recently-won', playCopy: WON,
      highlight: HV + ' is the best partner to work with on ' + BW + ': they recently won a $25,000 deal there. Brindlewood is also a customer of 2 of your partners.' }),
    branch({ id: 'hubspot', crm: 'HubSpot', launcher: 'hs-copilot-launcher', addCrm: false, play: 'cp-play-pitch-the-stack', playCopy: STACK,
      highlight: HV + ' is the best partner to work with on ' + BW + ' because they can help you pitch the stack. Brindlewood is also a customer of 2 of your partners.' }),
    branch({ id: 'dynamics', crm: 'Microsoft Dynamics', launcher: 'cp-launcher', addCrm: false, play: 'cp-play-pitch-the-stack', playCopy: STACK,
      highlight: HV + ' is the best partner to work with on ' + BW + ' because they can help you pitch the stack. Brindlewood is also a customer of 2 of your partners.' }),
    [ { id: 'end', kind: 'modal',
        state: { platform: 'sf', tab: null, detail: false, scroll: 0, sfScroll: 'top' },
        body: '<p><strong>Crossbeam Copilot</strong></p><p>Copilot works in Salesforce, HubSpot, Microsoft Dynamics, Gong Engage, Outreach, LinkedIn, and any website you open in Chrome.</p>' } ]
  );

  window.AcademyDemo.register('copilot-tour', {
    title: 'Crossbeam Copilot',
    summary: 'Crossbeam Copilot on a prospect in Salesforce, HubSpot, or Microsoft Dynamics: Account Highlights, Partner Impact, Enriched Contacts, and AI Recommended Plays.',
    source: 'Website version of the Academy demo "copilot-demo".',
    render: render,
    steps: steps
  });
})();
