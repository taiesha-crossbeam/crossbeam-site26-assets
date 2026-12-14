/* ============================================================
   DEMO: Attribution, website version (crossbeam.com /platform/measure-and-attribution)
   Built on the Academy demo "attribution-hub" (same render() and screens from js/xb/attribution.js and, for the Salesforce
   step, js/xb/crm.js), with copy that only shows what Attribution does: no lesson voice, no exclamation marks.
   demoembed.py renames the real companies in the shared screens (SmartBug Media -> Halcyon Grove Media, Open Data Partners ->
   Frostmere, Northgale, Tidewell) and sets the metric tiles to the totals the site's other Attribution panels show
   ($1,893,200 / $2,657,500 / $5,504,100), so Total Sourced reads $1,918,200 after Halcyon Grove Media's $25,000.
   Every number and name in the copy is on the screen it points at. Feature names and behaviour: Help Center 11553885
   (Attribute workspace, Total Sourced / Influenced / Unattributed, accounts table, side panel, Activity Timeline),
   8042999 (Salesforce Attribution Push: a custom object, synced twice a day), 8365716 (Gong partner mentions).
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp;
  var AT = A.attribution;
  var D = AT.DEMO;
  var DONE = { id: D.id, partners: ['Surfzer'], sourced: 'Surfzer', influenced: [] };
  var SURFZER = { name: 'Surfzer', pops: 'Customers', popsMore: 1 };

  function render(s, prev){
    if(s.screen === 'salesforce'){
      return '<div class="xb">' + A.crm.sf.account({
        account: D.name, launcher: false,
        attributions: [['a02Dn000003ioVb', 'Surfzer', 'Sourced', '10/14/2026, 9:12 AM']]
      }) + '</div>';
    }
    var drawer = '';
    if(s.drawer){
      drawer = AT.drawer({
        data: D, tab: s.tab,
        partners: s.role === undefined ? [] : [Object.assign({}, SURFZER, { role: s.role })],
        partnerMenu: s.menu, menuActive: s.menu ? 'Surfzer' : undefined,
        anim: !prev || !prev.drawer
      });
    }
    var page = AT.page({
      scroll: s.scroll,
      metrics: s.saved ? AT.metricsWith(DONE) : undefined,
      rows: s.saved ? AT.rowsWith(DONE) : undefined,
      drawer: drawer
    });
    return '<div class="xb">' + A.sidebar({ active: 'Attribution' }) + page + '</div>';
  }

  var HG = 'Halcyon Grove Media';
  var steps = [
    { kind: 'modal', button: 'Start the tour',
      state: { screen: 'app', scroll: 0, drawer: false, tab: 'opportunity', menu: false, role: undefined, saved: false },
      body: '<p><strong>Attribution in Crossbeam</strong></p><p>Credit partners with the opportunities they sourced or influenced, check the activity behind each one, and report the totals.</p>' },
    { kind: 'tip', target: 'at-recommendations', place: 'bottom', advance: 'next',
      body: '<p><strong>Recommendations</strong></p><p>The opportunities that close in the next 30 days, so partner credit is in place before they do.</p>' },
    { kind: 'tip', target: 'at-metrics', place: 'bottom', advance: 'next', state: { scroll: 430 },
      body: '<p><strong>Roll-Up Metrics</strong></p><p>Total Sourced, Total Influenced, Total Unattributed, and time to close with partners. Pick the metrics and the date range for a QBR or MBR.</p>' },
    { kind: 'tip', target: 'at-row-halcyon-grove-media', place: 'bottom', advance: 'click', state: { scroll: 600 },
      body: '<p><strong>' + HG + '</strong> has no partner credit yet. Open it.</p>' },
    { kind: 'tip', target: 'at-empty', place: 'left', advance: 'next', state: { drawer: true },
      body: '<p><strong>Recommended partners</strong></p><p>Crossbeam suggests the partners that overlap with ' + HG + '. Any other partner can be added from <strong>Select Partner</strong>.</p>' },
    { kind: 'tip', target: 'at-tab-activity', place: 'bottom', advance: 'click',
      body: '<p><strong>Activity</strong> shows the partner interactions behind the deal.</p>' },
    { kind: 'tip', target: 'at-event-0', place: 'left', advance: 'next', state: { tab: 'activity' },
      body: '<p><strong>Activity Timeline</strong></p><p>Surfzer was mentioned on a call with ' + HG + ' 2 days ago, and helped with the account 6 days ago.</p>' },
    { kind: 'tip', target: 'at-partner-select', place: 'left', advance: 'click', state: { tab: 'opportunity' },
      body: '<p><strong>Select Partner</strong> adds the partner to credit.</p>' },
    { kind: 'tip', target: 'at-opt-surfzer', place: 'left', advance: 'click', state: { menu: true },
      body: '<p><strong>Surfzer</strong></p>' },
    { kind: 'tip', target: 'at-surfzer-sourced', place: 'bottom', advance: 'click', state: { menu: false, role: null },
      body: '<p><strong>Sourced or Influenced</strong></p><p>One partner can be Sourced and any number Influenced.</p>' },
    { kind: 'tip', target: 'at-save', place: 'top', advance: 'click', state: { role: 'sourced' },
      body: '<p><strong>Save</strong> the attribution.</p>' },
    { kind: 'tip', target: 'at-metric-sourced', place: 'bottom', advance: 'next', state: { drawer: false, saved: true, scroll: 430 },
      body: '<p><strong>Total Sourced</strong> now includes ' + HG + '\u2019s $25,000.</p>' },
    { kind: 'tip', target: 'sf-rl-attributions', place: 'left', advance: 'next', state: { screen: 'salesforce' },
      body: '<p><strong>Attribution in Salesforce</strong></p><p>With Salesforce Attribution Push installed, each attribution syncs to a custom object on the account, ready for reports and dashboards.</p>' },
    { kind: 'modal', state: { screen: 'app', scroll: 0 },
      body: '<p><strong>Attribution</strong></p><p>Sourced and influenced revenue for every partner, with the activity behind it, in Crossbeam and in Salesforce.</p>' }
  ];

  window.AcademyDemo.register('attribution-hub', {
    title: 'Attribution',
    summary: 'Credit a partner with an opportunity in Crossbeam Attribution, check the Activity Timeline behind it, and see the totals and Salesforce update.',
    source: 'Website version of the Academy demo "attribution-hub".',
    render: render,
    steps: steps
  });
})();
