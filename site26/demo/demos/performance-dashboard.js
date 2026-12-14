/* ============================================================
   DEMO: Performance Dashboard, website version (crossbeam.com /platform/measure-and-attribution)
   Built on the Academy demo "performance-dashboard" (same render() and screens from js/xb/measure.js and, for the last step,
   js/xb/crm.js sfCrossbeam()), with copy that only shows what the dashboard does: no lesson voice, no exclamation marks.
   Numbers are the dashboard's sample values (CrowdBlossom demo org): $35M coverage value and 34% engagement (Navattic copy),
   closed-won $80K / $65K, 45 / 60 days, 55% / 20% (measure.js defaults, also on the site's Sales and Platform panels),
   3 missed opportunities worth $315K, Holver first on the Partner Leaderboard. demoembed.py renames the real companies in
   the Missed Opportunities rows (Gromit Co. -> Halbeck Co., Lumavate -> Larchmont).
   Definitions: Help Center 10845010 (Coverage, Engagement, Closed tab Coverage / Engagement views, Missed Opportunities,
   Team tab Engagement Impact, Partner Leaderboard) and 11501777 (the Crossbeam tab in Salesforce).
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp;
  var IMPACT = [
    { name: 'Maria Ferreira', opps: 39, pct: '89.5%', copilot: 25, collab: 23 },
    { name: 'Jordan Mickey', opps: 30, pct: '70%', copilot: 14, collab: 13 },
    { name: 'Bianca Lavine', opps: 24, pct: '68%', copilot: 9, collab: 18 }
  ];
  function render(s, prev){
    var M = A.measure;
    if(s.page === 'sf'){
      return '<div class="xb">' + A.crm.sf.crossbeam({ view: 'measure', embed: M.page({ bare: true, tab: 'open', data: { coverageValue: '$35M', engagement: 34 } }) }) + '</div>';
    }
    var data = s.tab === 'open' ? { coverageValue: '$35M', engagement: 34 } : s.tab === 'team' ? { impact: IMPACT } : null;
    return '<div class="xb">' + M.screen({ tab: s.tab, scroll: s.scroll, data: data, highlightImpact: s.hlImpact, highlightPartner: s.hlPartner }) + '</div>';
  }
  var steps = [
    { kind: 'modal', button: 'Start the tour',
      state: { page: 'measure', tab: 'open', scroll: 0, hlImpact: null, hlPartner: null },
      body: '<p><strong>The Performance Dashboard</strong></p><p>How your ecosystem affects pipeline and revenue, which reps use your ecosystem data, and which partners move deals.</p>' },
    { kind: 'tip', target: 'card-coverage-value', place: 'bottom', advance: 'next',
      body: '<p><strong>Coverage Value</strong></p><p>$35M of open pipeline sits at accounts that are customers of your partners.</p>' },
    { kind: 'tip', target: 'card-current-engagement', place: 'bottom', advance: 'next',
      body: '<p><strong>Current Engagement</strong></p><p>34% of open opportunities have team engagement: accounts researched in Copilot, messages sent, lists created, and more.</p>' },
    { kind: 'tip', target: 'card-avg-opportunity-size', place: 'bottom', advance: 'next', state: { tab: 'closed' },
      body: '<p><strong>Closed-won, with and without partners</strong></p><p>Deals at partner customers average $80K against $65K without ecosystem coverage. Switch to Engagement to compare deals with and without team engagement.</p>' },
    { kind: 'tip', target: 'impact-maria-ferreira', place: 'top', advance: 'next', state: { tab: 'team', scroll: 930, hlImpact: 0 },
      body: '<p><strong>Engagement Impact</strong></p><p>Engagement on each rep\u2019s closed-won opportunities. Maria Ferreira has the most, on 89.5% of her closed-won deals.</p>' },
    { kind: 'tip', target: 'table-missed', place: 'top', advance: 'next', state: { tab: 'closed', scroll: 440, hlImpact: null },
      body: '<p><strong>Missed Opportunities</strong></p><p>Closed-lost deals that had partner coverage and no engagement, with the partners that had the account as a customer.</p>' },
    { kind: 'tip', target: 'partner-holver', place: 'bottom', advance: 'next', state: { tab: 'partners', scroll: 0, hlPartner: 0 },
      body: '<p><strong>Partner Leaderboard</strong></p><p>Partners ranked by Partner Score, with their engagement, coverage, and attribution. Holver leads.</p>' },
    { kind: 'modal', state: { page: 'sf' },
      body: '<p><strong>In Salesforce too</strong></p><p>The Crossbeam tab brings the Performance Dashboard into Salesforce, where your team makes decisions.</p>' }
  ];
  window.AcademyDemo.register('performance-dashboard', {
    title: 'Performance Dashboard',
    summary: 'The Performance Dashboard: open pipeline coverage and engagement, closed-won with and without partners, rep engagement, missed opportunities, and the Partner Leaderboard, also inside Salesforce.',
    source: 'Website version of the Academy demo "performance-dashboard".',
    render: render,
    steps: steps
  });
})();
