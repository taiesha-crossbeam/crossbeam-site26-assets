/* ============================================================
   APP AREA: SETTINGS & DATA (js/xb/settings.js)
   Integrations page, Record Exports modal, HubSpot Custom Object
   settings drawer, Slack's OAuth screen, Organization Settings
   (with the audit-log date range picker), Data Sources page and the
   data source Settings modal (General / Field Sync / Field Mapping) with the
   Customize Fields and Review Fields modals, and Crossbeam for Sales'
   Co-Selling Templates editor (avatar menu, questions, Add a new question, context).
   Recreated from the live app (reference snapshots: integrations,
   integrations-exports-learnmore, hubspot-export-settings, org-settings,
   org-settings-auditlog-picker, data-sources, sf-settings-*, Oct 2026)
   and, for Slack's own screen, the Navattic capture install-slack-app-3.
   Styles: css/xb/settings.css. Pure functions: each takes a plain
   options object and returns an HTML string.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');
  var L = function(f){ return ROOT + 'assets/app/logos/' + f; };

  /* Icons not in the app's custom kit: Font Awesome regular paths from reference/app-data/regular.js
     (xmark: modal close, buildings: logo fallback; comment, grid-2, caret-right, arrow-down,
     chevron-down: closest FA glyphs for Slack's own permission screen). */
  window.XB_ICONS['xmark'] = window.XB_ICONS['xmark'] || [384, 512, 'M345 137c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-119 119L73 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l119 119L39 375c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l119-119L311 409c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-119-119L345 137z'];
  window.XB_ICONS['buildings'] = window.XB_ICONS['buildings'] || [512, 512, 'M448 48c8.8 0 16 7.2 16 16l0 384c0 8.8-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16l0-384c0-8.8 7.2-16 16-16l160 0zM288 0c-35.3 0-64 28.7-64 64l0 384c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L288 0zM192 128L72 128c-39.8 0-72 32.2-72 72L0 440c0 39.8 32.2 72 72 72l144.4 0c-11.8-13.2-20.1-29.7-23.1-48L72 464c-13.3 0-24-10.7-24-24l0-240c0-13.3 10.7-24 24-24l120 0 0-48zM112 320c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm224 16c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16l0 32zM112 224c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM336 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm16 144l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16z'];
  window.XB_ICONS['comment'] = window.XB_ICONS['comment'] || [512, 512, 'M123.6 391.3c12.9-9.4 29.6-11.8 44.6-6.4c26.5 9.6 56.2 15.1 87.8 15.1c124.7 0 208-80.5 208-160s-83.3-160-208-160S48 160.5 48 240c0 32 12.4 62.8 35.7 89.2c8.6 9.7 12.8 22.5 11.8 35.5c-1.4 18.1-5.7 34.7-11.3 49.4c17-7.9 31.1-16.7 39.4-22.7zM21.2 431.9c1.8-2.7 3.5-5.4 5.1-8.1c10-16.6 19.5-38.4 21.4-62.9C17.7 326.8 0 285.1 0 240C0 125.1 114.6 32 256 32s256 93.1 256 208s-114.6 208-256 208c-37.1 0-72.3-6.4-104.1-17.9c-11.9 8.7-31.3 20.6-54.3 30.6c-15.1 6.6-32.3 12.6-50.1 16.1c-.8 .2-1.6 .3-2.4 .5c-4.4 .8-8.7 1.5-13.2 1.9c-.2 0-.5 .1-.7 .1c-5.1 .5-10.2 .8-15.3 .8c-6.5 0-12.3-3.9-14.8-9.9c-2.5-6-1.1-12.8 3.4-17.4c4.1-4.2 7.8-8.7 11.3-13.5c1.7-2.3 3.3-4.6 4.8-6.9l.3-.5z'];
  window.XB_ICONS['grid-2'] = window.XB_ICONS['grid-2'] || [512, 512, 'M80 80l0 96 96 0 0-96L80 80zM32 80c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96zM80 336l0 96 96 0 0-96-96 0zm-48 0c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96zM432 80l-96 0 0 96 96 0 0-96zM336 32l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96c0-26.5 21.5-48 48-48zm0 304l0 96 96 0 0-96-96 0zm-48 0c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96z'];
  window.XB_ICONS['caret-right'] = window.XB_ICONS['caret-right'] || [256, 512, 'M201.4 256L112 166.6l0 178.7L201.4 256zm45.3-22.6c12.5 12.5 12.5 32.8 0 45.3l-128 128c-9.2 9.2-22.9 11.9-34.9 6.9s-19.8-16.6-19.8-29.6l0-256c0-12.9 7.8-24.6 19.8-29.6s25.7-2.2 34.9 6.9l128 128z'];
  window.XB_ICONS['far-arrow-down'] = window.XB_ICONS['far-arrow-down'] || [384, 512, 'M174.6 472.6c4.5 4.7 10.8 7.4 17.4 7.4s12.8-2.7 17.4-7.4l168-176c9.2-9.6 8.8-24.8-.8-33.9s-24.8-8.8-33.9 .8L216 396.1 216 56c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 340.1L41.4 263.4c-9.2-9.6-24.3-9.9-33.9-.8s-9.9 24.3-.8 33.9l168 176z'];
  window.XB_ICONS['far-chevron-down'] = window.XB_ICONS['far-chevron-down'] || [512, 512, 'M239 401c9.4 9.4 24.6 9.4 33.9 0L465 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-175 175L81 175c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9L239 401z'];
  /* Crossbeam for Sales (cosell-automation): Font Awesome 6 Free SVGs from cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/ */
  window.XB_ICONS['fa-regular-circle-question'] = window.XB_ICONS['fa-regular-circle-question'] || [512, 512, 'M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3h58.3c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24V250.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1H222.6c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z'];
  window.XB_ICONS['fa-regular-trash-can'] = window.XB_ICONS['fa-regular-trash-can'] || [448, 512, 'M170.5 51.6L151.5 80h145l-19-28.4c-1.5-2.2-4-3.6-6.7-3.6H177.1c-2.7 0-5.2 1.3-6.7 3.6zm147-26.6L354.2 80H368h48 8c13.3 0 24 10.7 24 24s-10.7 24-24 24h-8V432c0 44.2-35.8 80-80 80H112c-44.2 0-80-35.8-80-80V128H24c-13.3 0-24-10.7-24-24S10.7 80 24 80h8H80 93.8l36.7-55.1C140.9 9.4 158.4 0 177.1 0h93.7c18.7 0 36.2 9.4 46.6 24.9zM80 128V432c0 17.7 14.3 32 32 32H336c17.7 0 32-14.3 32-32V128H80zm80 64V400c0 8.8-7.2 16-16 16s-16-7.2-16-16V192c0-8.8 7.2-16 16-16s16 7.2 16 16zm80 0V400c0 8.8-7.2 16-16 16s-16-7.2-16-16V192c0-8.8 7.2-16 16-16s16 7.2 16 16zm80 0V400c0 8.8-7.2 16-16 16s-16-7.2-16-16V192c0-8.8 7.2-16 16-16s16 7.2 16 16z'];
  window.XB_ICONS['fa-solid-arrow-down'] = window.XB_ICONS['fa-solid-arrow-down'] || [384, 512, 'M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z'];
  window.XB_ICONS['fa-solid-arrow-right-from-bracket'] = window.XB_ICONS['fa-solid-arrow-right-from-bracket'] || [512, 512, 'M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 192 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l210.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128zM160 96c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 32C43 32 0 75 0 128L0 384c0 53 43 96 96 96l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l64 0z'];
  window.XB_ICONS['fa-solid-book'] = window.XB_ICONS['fa-solid-book'] || [448, 512, 'M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16zm16 48H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16s7.2-16 16-16z'];
  window.XB_ICONS['fa-solid-circle-info'] = window.XB_ICONS['fa-solid-circle-info'] || [512, 512, 'M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'];
  window.XB_ICONS['fa-solid-gear'] = window.XB_ICONS['fa-solid-gear'] || [512, 512, 'M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z'];
  window.XB_ICONS['fa-solid-list'] = window.XB_ICONS['fa-solid-list'] || [512, 512, 'M40 48C26.7 48 16 58.7 16 72v48c0 13.3 10.7 24 24 24H88c13.3 0 24-10.7 24-24V72c0-13.3-10.7-24-24-24H40zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H192zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H192zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H192zM16 232v48c0 13.3 10.7 24 24 24H88c13.3 0 24-10.7 24-24V232c0-13.3-10.7-24-24-24H40c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24H88c13.3 0 24-10.7 24-24V392c0-13.3-10.7-24-24-24H40z'];
  window.XB_ICONS['fa-solid-plus'] = window.XB_ICONS['fa-solid-plus'] || [448, 512, 'M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z'];
  window.XB_ICONS['fa-solid-rotate'] = window.XB_ICONS['fa-solid-rotate'] || [512, 512, 'M142.9 142.9c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5c0 0 0 0 0 0H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5c7.7-21.8 20.2-42.3 37.8-59.8zM16 312v7.6 .7V440c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l41.6-41.6c87.6 86.5 228.7 86.2 315.8-1c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.2 62.2-162.7 62.5-225.3 1L185 329c6.9-6.9 8.9-17.2 5.2-26.2s-12.5-14.8-22.2-14.8H48.4h-.7H40c-13.3 0-24 10.7-24 24z'];
  window.XB_ICONS['fa-solid-trash'] = window.XB_ICONS['fa-solid-trash'] || [448, 512, 'M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z'];
  window.XB_ICONS['fa-solid-users'] = window.XB_ICONS['fa-solid-users'] || [640, 512, 'M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z'];
  window.XB_ICONS['fa-solid-xmark'] = window.XB_ICONS['fa-solid-xmark'] || [384, 512, 'M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z'];

  /* Crossbeam mark (same data URI as the app sidebar, js/demo-app.js) */
  var MARK = 'data:image/svg+xml,%3csvg%20width=%2732%27%20height=%2732%27%20viewBox=%270%200%2032%2032%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3e%3cpath%20d=%27M12.4209%2022.0655H0V32H32V22.0655H19.5791L15.9875%2016L12.4209%2022.0655Z%27%20fill=%27%23F53251%27/%3e%3cpath%20d=%27M0%200V9.93448H12.4209L15.9875%2016L19.5791%209.93448H32V0H0Z%27%20fill=%27%2377D9E2%27/%3e%3c/svg%3e';

  /* integration logos: from the snapshot's embedded images (int-*.png), the app's own build images
     (gong, partnerstack, databricks), the Navattic capture (chrome, snowflake) or the core CRM icons.
     null = the app's fallback (buildings icon), which the app itself shows for the REST API card. */
  var LOGOS = {
    mcp: L('int-mcp.png'), hubspot: A.LOGO.hubspot, salesforce: L('int-salesforce.png'), dynamics: L('int-dynamics.png'),
    slack: L('int-slack.png'), chrome: L('int-chrome.png'), outreach: L('int-outreach.png'), snowflake: L('int-snowflake.png'),
    gong: L('int-gong.png'), partnerstack: L('int-partnerstack.png'), rest: null, databricks: L('int-databricks.png'),
    /* Available Integrations (snapshot integrations-r3, embedded or app-hosted images) */
    marketo: L('int-adobe-marketo-engage.png'), clay: L('int-clay.png'), impartner: L('int-impartner.png'), leandata: L('int-leandata.png'),
    make: L('int-make.png'), superglue: L('int-superglue.png'), torchlite: L('int-torchlite.png'), tray: L('int-tray-io.png')
  };
  function logoSrc(k){ return k in LOGOS ? LOGOS[k] : k; }
  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function attr(o, key, def){ return (o.t && o.t[key]) || def; }

  /* ---------- small atoms ---------- */
  /* Bitts button. size: xs (24) | sm (32) | md (38) | lg (46).
     kind: primary (fill) | outline (primary outline: navy gradient text, #2c61a3 icons) |
           n-outline (neutral outline) | n-fill (neutral fill) | ghost (neutral ghost) | danger (danger ghost). */
  function B(label, o){
    o = o || {};
    var k = o.kind || 'primary', s = o.size || 'sm';
    var inner = (o.icon ? I(o.icon, 'xb-st-b__l') : '') + (label ? '<span>' + label + '</span>' : '') + (o.iconR ? I(o.iconR, 'xb-st-b__r') : '');
    return '<button class="xb-st-b xb-st-b--' + s + ' xb-st-b--' + k + (label ? '' : ' xb-st-b--icon') + (o.off ? ' is-off' : '') + (o.cls ? ' ' + o.cls : '') + '"' + t(o.t) + '>' + inner + '</button>';
  }
  /* ant badge with status dot (integration cards, drawer) */
  function badge(status){
    var m = { active: ['Active', 'ok'], notsyncing: ['Not Syncing', 'warn'], action: ['Action needed', 'err'] }[status];
    return m ? '<span class="xb-st-badge xb-st-badge--' + m[1] + '"><i></i><span>' + m[0] + '</span></span>' : '';
  }
  function tagExports(){ return '<span class="xb-st-xtag">' + I('file-export') + '<span>Record Exports</span></span>'; }
  function link(text){ return '<a class="xb-st-link">' + text + I('open-link') + '</a>'; }
  /* Bitts switch (52x26). The app renders ON/OFF labels at these offsets. */
  function sw(on, tid){
    return '<span class="xb-st-sw' + (on ? ' is-on' : '') + '"' + t(tid) + '><span class="xb-st-sw__in"><b>ON</b><b>OFF</b></span><i></i></span>';
  }
  /* ant checkbox. o.boxed: bordered checkbox-group row (org settings) */
  function cb(label, on, tid){
    return '<label class="xb-st-cb' + (on ? ' is-on' : '') + '"' + t(tid) + '><span class="xb-st-cb__box"></span><span class="xb-st-cb__l">' + label + '</span></label>';
  }
  function avatar(k, cls){
    var src = logoSrc(k);
    return '<span class="xb-st-av' + (cls ? ' ' + cls : '') + '">' + (src ? '<img src="' + src + '" alt="">' : I('buildings')) + '</span>';
  }
  /* page scroll: the app scrolls the whole page; o.scroll (px) shifts the content up */
  function scrolled(html, px){ return '<div class="xb-st-scroll"' + (px ? ' style="transform:translateY(-' + px + 'px)"' : '') + '>' + html + '</div>'; }

  /* ============================================================
     1. INTEGRATIONS PAGE
     ============================================================ */
  var INSTALLED = [
    { id: 'copilot-hubspot', name: 'Crossbeam Copilot for HubSpot', logo: 'hubspot', desc: 'Make partner data available directly in HubSpot', status: 'notsyncing',
      alert: { title: 'Your HubSpot data source needs attention', text: 'Copilot in HubSpot reads from this data source. Until it is syncing, partner data in HubSpot will be out of date.', button: 'View data source' } },
    { id: 'copilot-salesforce', name: 'Crossbeam Copilot for Salesforce', logo: 'salesforce', desc: 'Make partner data available directly in Salesforce', status: 'active' },
    { id: 'gong', name: 'Gong', logo: 'gong', desc: 'Add Crossbeam Copilot to Gong Engage and uncover partner mentions within calls in the Crossbeam Activity Timeline.', status: 'active' },
    { id: 'hubspot-custom-object', name: 'HubSpot Custom Object', logo: 'hubspot', exports: true, desc: 'Send Crossbeam partner data into HubSpot to target accounts in co-marketing campaigns', status: 'active' },
    { id: 'dynamics-custom-object', name: 'Microsoft Dynamics Custom Object', logo: 'dynamics', exports: true, desc: 'Push Crossbeam partner data directly into Microsoft Dynamics', status: 'active' },
    { id: 'partnerstack', name: 'PartnerStack', logo: 'partnerstack', exports: true, desc: 'Refer leads directly from Crossbeam and track deals in PartnerStack', status: 'active', action: 'View App', menu: true },
    { id: 'rest-api', name: 'REST API Demo', logo: 'rest', exports: true, desc: 'Access the Crossbeam REST API endpoints' },
    { id: 'salesforce-attribution', name: 'Salesforce Attribution Push', logo: 'salesforce', desc: 'Connect any Salesforce IDs you have to record attribution in Crossbeam for Sales', status: 'active' },
    { id: 'salesforce-custom-object', name: 'Salesforce Custom Object', logo: 'salesforce', exports: true, desc: 'Push insights from Crossbeam into Salesforce reports and dashboards with the custom object', status: 'active' },
    { id: 'slack', name: 'Slack', logo: 'slack', desc: 'Query Crossbeam partner data with the /crossbeam Slack command and alert on new overlaps via public, private, or Slack Connect channels', status: 'active', action: 'View App', menu: true }
  ];
  var WEBHOOKS = [
    { id: 'wh-sam-test', name: 'Sam test' }, { id: 'wh-deal-opened', name: 'Deal Opened by Partner -> Slack' }, { id: 'wh-dfhadf', name: 'dfhadf' }
  ];
  var RECOMMENDED = [
    { id: 'chrome', name: 'Crossbeam Copilot for Chrome', logo: 'chrome', gear: true, desc: 'See existing & new Crossbeam partner overlaps while in your Chrome browser' },
    { id: 'outreach', name: 'Crossbeam Copilot for Outreach', logo: 'outreach', gear: true, desc: 'Access proprietary Ecosystem Intelligence and insights in the tools you work from every day to close bigger deals, faster.' },
    { id: 'databricks', name: 'Databricks Custom Object', logo: 'databricks', desc: 'Push partner data into Databricks to create dashboards & augment your CRM' },
    { id: 'snowflake', name: 'Snowflake Custom Object', logo: 'snowflake', action: 'Contact Us', desc: 'Push partner data into Snowflake to create dashboards & augment your CRM' }
  ];
  var SLACK_REC = { id: 'slack', name: 'Slack', logo: 'slack', desc: 'Query Crossbeam partner data with the /crossbeam Slack command and alert on new overlaps via public, private, or Slack Connect channels' };
  /* Available Integrations section (live snapshot integrations-r3, Oct 2026) */
  var AVAILABLE = [
    { id: 'marketo', name: 'Adobe Marketo Engage', logo: 'marketo', desc: 'Use partner data to create co-marketing campaigns in Adobe Marketo Engage' },
    { id: 'clay', name: 'Clay', logo: 'clay', action: 'Contact Us', desc: 'The Clay + Crossbeam integration allows you to seamlessly import accounts based on overlaps with key partners, automatically crafting tailored outreach and syncing it to your sales engagement tools' },
    { id: 'impartner', name: 'Impartner', logo: 'impartner', action: 'Contact Us', desc: 'Connect your partners\' data in Crossbeam via Impartner\'s API connector tools for an enhanced deal registration process' },
    { id: 'leandata', name: 'LeanData', logo: 'leandata', action: 'Contact Us', desc: 'Put partner data in front of your revenue team and guide the right actions at every step of the buyer journey' },
    { id: 'make', name: 'Make', logo: 'make', action: 'Contact Us', desc: 'Build automated multi-step workflows between all your sales automation tools' },
    { id: 'superglue', name: 'Superglue', logo: 'superglue', action: 'Contact Us', desc: 'Generate more co-selling revenue, faster' },
    { id: 'torchlite', name: 'Torchlite', logo: 'torchlite', action: 'Contact Us', desc: 'Pipe your partner data into Torchlite for centralized partner collaboration' },
    { id: 'tray', name: 'Tray.io', logo: 'tray', action: 'Contact Us', desc: 'Integrate with Tray.io for automated marketing, sales, &amp; customer success workflows' }
  ];
  /* Marketo once installed (not in the live org: card copy reuses the Available card's description) */
  var MARKETO_INSTALLED = { id: 'marketo', name: 'Adobe Marketo Engage', logo: 'marketo', desc: 'Use partner data to create co-marketing campaigns in Adobe Marketo Engage', status: 'active' };

  function installedCard(c, o){
    var id = c.id || slug(c.name);
    var right = badge(c.status) +
      B(c.action || 'Settings', { size: 'xs', kind: 'n-fill', t: attr(o, id + '-settings', 'int-' + id + '-settings') }) +
      (c.menu ? '<span class="xb-st-dots">' + I('menu') + '</span>' : '');
    var alert = c.alert ? '<div class="xb-st-intalert">' + I('information-circle') + '<div><b>' + c.alert.title + '</b><p>' + c.alert.text + '</p></div>' +
      B(c.alert.button, { size: 'xs', kind: 'primary', cls: 'xb-st-b--px10' }) + '</div>' : '';
    return '<div class="xb-st-card xb-st-int"' + t(attr(o, id, 'int-' + id)) + '>' +
      '<div class="xb-st-int__row">' +
        '<div class="xb-st-int__l">' + avatar(c.logo, 'xb-st-av--plain') + '<div><div class="xb-st-int__t"><span>' + c.name + '</span>' + (c.exports ? tagExports() : '') + '</div>' +
          '<div class="xb-st-int__d">' + c.desc + '</div></div></div>' +
        '<div class="xb-st-int__r"><div class="xb-st-int__hr">' + right + '</div></div>' +
      '</div>' + alert + '</div>';
  }
  function webhookCard(c, o){
    var id = c.id || slug(c.name);
    return '<div class="xb-st-card xb-st-int xb-st-int--wh"' + t(attr(o, id, 'int-' + id)) + '><div class="xb-st-int__row">' +
      '<div class="xb-st-int__l"><span class="xb-st-av xb-st-av--wh">' + I('data-source') + '</span><div><div class="xb-st-int__t"><span>' + c.name + '</span></div><div class="xb-st-int__d">Send Crossbeam data to external systems</div></div></div>' +
      '<div class="xb-st-int__hr">' + badge('action') + B('Settings', { size: 'xs', kind: 'n-fill' }) + '</div></div></div>';
  }
  function recCard(c, o, pre){
    var id = c.id || slug(c.name), cid = (pre || 'rec-') + id;
    return '<div class="xb-st-card xb-st-rec"' + t(attr(o, cid, cid)) + '>' +
      '<div class="xb-st-rec__top">' + avatar(c.logo, 'xb-st-av--rec') + '<div class="xb-st-rec__btns">' +
        (c.gear ? B('', { size: 'sm', kind: 'n-fill', icon: 'settings' }) : '') +
        B(c.action || 'Install', { size: 'sm', kind: 'primary', t: attr(o, 'install-' + id, 'install-' + id) }) + '</div></div>' +
      '<h2 class="xb-st-rec__t">' + c.name + '</h2><div class="xb-st-rec__sp"></div>' +
      '<p class="xb-st-rec__d">' + c.desc + ' ' + link('Learn more') + '</p></div>';
  }

  /* Integrations page (Data > Integrations).
     o.exportPct    '0.1%' (record export callout)
     o.mcp          show the Crossbeam MCP Server card (default true)
     o.installed    [card] installed integrations (default INSTALLED). card: { id, name, logo, desc,
                    status: 'active'|'notsyncing'|null, exports: Record Exports tag, action: 'Settings'|'View App',
                    menu: overflow dots, alert: { title, text, button } }
     o.slack        'installed' (default, Slack in the installed list) | 'available' (Slack moves to
                    Recommended Integrations with an Install button, as before the Install Slack demo)
     o.webhooks     [ { id, name } ] (default WEBHOOKS); [] hides the section
     o.recommended  [card] (default RECOMMENDED, Slack added when o.slack = 'available')
     o.gong         'installed' (default, Gong card in Installed Integrations, Settings = 'int-gong-settings') |
                    'available' (Gong moves to the top of Available Integrations with Install = 'install-gong'; not in the
                    live org, position is a guess)
     o.marketo      'available' (default, Adobe Marketo Engage card in Available Integrations: card 'int-marketo',
                    Install 'install-marketo') | 'installed' (Active card at the end of Installed Integrations,
                    Settings 'int-marketo-settings')
     o.available    [card] Available Integrations (default AVAILABLE, live order); [] hides the section.
                    Available cards get 'int-<id>' (card) and 'install-<id>' (button)
     o.scroll       px the page is scrolled down (see A.settings.INT_SCROLL: hubspotCustomObject 813 puts the
                    HubSpot Custom Object card at the top; slackAvailable 1667 shows Slack's Install card; slackInstalled 1475;
                    gong 684 puts the Gong card at the top; available / marketo 2527 bring Available Integrations up;
                    gongAvailable 2398 for o.gong 'available'; marketoInstalled 1604 for o.marketo 'installed')
     o.t            map of custom data-t ids. Defaults: 'create-new', 'export-learn-more',
                    'int-<id>' (card), 'int-<id>-settings' (its Settings / View App button), 'install-<id>' */
  /* o.scroll presets for the default data, measured on the 1280x800 canvas (card top at y 24) */
  var INT_SCROLL = { top: 0, hubspotCustomObject: 813, slackInstalled: 1475, slackAvailable: 1667, gong: 684, available: 2527, marketo: 2527, marketoInstalled: 1604, gongAvailable: 2398 };
  function integrationsPage(o){
    o = o || {};
    var avail = o.slack === 'available', gongAvail = o.gong === 'available', mkIn = o.marketo === 'installed';
    var installed = (o.installed || INSTALLED).filter(function(c){ return !(avail && c.id === 'slack') && !(gongAvail && c.id === 'gong'); });
    if(mkIn && !o.installed) installed = installed.concat([MARKETO_INSTALLED]);
    var rec = (o.recommended || RECOMMENDED).slice();
    if(avail && !o.recommended) rec.splice(3, 0, SLACK_REC);
    var availList = (o.available || AVAILABLE).filter(function(c){ return !(mkIn && c.id === 'marketo'); });
    if(gongAvail && !o.available){
      var g = INSTALLED.filter(function(c){ return c.id === 'gong'; })[0];
      availList = [{ id: 'gong', name: g.name, logo: 'gong', desc: g.desc }].concat(availList);
    }
    var webhooks = o.webhooks || WEBHOOKS;
    var mcp = o.mcp === false ? '' :
      '<section class="xb-st-sec"><div class="xb-st-card xb-st-int"' + t(attr(o, 'mcp', 'int-mcp')) + '>' +
        '<div class="xb-st-int__row"><div class="xb-st-int__l">' + avatar('mcp', 'xb-st-av--plain') +
          '<div><div class="xb-st-int__t"><span>Crossbeam MCP Server</span></div><div class="xb-st-int__d">Give AI tools like Claude, ChatGPT, and Glean natural-language access to your partner ecosystem data - overlaps, signals, and partner performance.</div></div></div>' +
          '<div class="xb-st-int__r"><div class="xb-st-int__hr">' + B('See usage', { size: 'xs', kind: 'n-outline' }) + '</div><span class="xb-st-mcp__last">Last active 3 hours ago</span></div></div>' +
        '<div class="xb-st-mcp__conn"><div class="xb-st-mcp__url"><span>https://mcp.crossbeam.com/mcp</span>' + B('Copy', { size: 'xs', kind: 'n-outline' }) + '</div>' + link('Learn more about the MCP') + '</div>' +
      '</div></section>';
    var body =
      '<div class="xb-st-ph"><h1 class="xb-st-h1">Integrations</h1>' + B('Create New', { size: 'md', kind: 'outline', icon: 'add', iconR: 'chevron-down', t: attr(o, 'create-new', 'create-new') }) + '</div>' +
      '<div class="xb-st-callout">' + I('file-export') + '<p>You\u2019ve used ' + (o.exportPct || '0.1%') + ' of your record export limit</p>' + B('Learn more', { size: 'xs', kind: 'outline', cls: 'xb-st-b--clear', t: attr(o, 'export-learn-more', 'export-learn-more') }) + '</div>' +
      mcp +
      '<section class="xb-st-sec"><h2 class="xb-st-h2">Installed Integrations</h2>' + installed.map(function(c){ return installedCard(c, o); }).join('') + '</section>' +
      (webhooks.length ? '<section class="xb-st-sec"><h2 class="xb-st-h2">Webhook Integrations</h2>' + webhooks.map(function(c){ return webhookCard(c, o); }).join('') + '</section>' : '') +
      '<section class="xb-st-sec"><h2 class="xb-st-h2">Recommended Integrations</h2><div class="xb-st-recgrid">' + rec.map(function(c){ return recCard(c, o); }).join('') + '</div></section>' +
      (availList.length ? '<section class="xb-st-sec"' + t(attr(o, 'available', 'int-available')) + '><h2 class="xb-st-h2">Available Integrations</h2><div class="xb-st-recgrid">' + availList.map(function(c){ return recCard(c, o, 'int-'); }).join('') + '</div></section>' : '');
    return '<main class="xb-main xb-st-main">' + scrolled(body, o.scroll) + '</main>';
  }

  /* ============================================================
     2. RECORD EXPORTS MODAL
     ============================================================ */
  var DESTINATIONS = [
    { name: 'Hubspot Custom Object', logo: 'hubspot', unique: 133, total: 557 },
    { name: 'Salesforce Standard Object Fields Push', logo: 'salesforce', unique: 295, total: 355 },
    { name: 'Microsoft Dynamics Custom Object', logo: 'dynamics', unique: 267, total: 267 },
    { name: 'Hubspot Standard Object Fields Push', logo: 'hubspot', unique: 157, total: 235 },
    { name: 'Salesforce Custom Object', logo: 'salesforce', unique: 76, total: 176 }
  ];
  var POP_COUNTS = [
    ['Test CSV pop', 3811], ['Teset', 1000], ['SaaS Las Vegas Conference Attendees \'26', 532], ['ABM List', 413], ['name', 413],
    ['Source: MSD - Customers', 402], ['Leads - MQLs for partners test', 330], ['Source: Hubspot - Prospects', 271],
    ['Whitespace Opportunities', 265], ['Prospects', 264], ['Source: Hubspot - Customers', 128], ['Customers', 124],
    ['Target Accounts - EMEA', 99], ['LATAM Customers', 89], ['APAC Customers', 86], ['AMER Prospects', 73]
  ];
  function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function bar(pct, cls){ return '<div class="xb-st-pb ' + (cls || '') + '"><i style="width:' + pct + '%"></i></div>'; }

  /* Record Exports modal (Integrations > Learn more).
     o.pct '0.1%'  o.used 928  o.limit 1000000  o.renews '21 Mar 2027'
     o.destinations [{ name, logo, unique, total }]  o.populations [[name, total]]  o.popTotal 6561
     o.recent [[date, exported]]  o.anim  o.t { close } */
  function recordExportsModal(o){
    o = o || {};
    var dest = o.destinations || DESTINATIONS, pops = o.populations || POP_COUNTS;
    var used = o.used != null ? o.used : 928, limit = o.limit || 1000000;
    var popTotal = o.popTotal || 6561;
    var recent = o.recent || [['Oct 04', ''], ['Oct 03', ''], ['Oct 02', '']];
    var left =
      '<section class="xb-st-rx__l">' +
        '<div><div class="xb-st-info">' + I('information-circle') + '<div><b>We\'re improving how matching works</b><p>Your export numbers may change as new fields and data points are added for greater accuracy. ' + link('Learn more') + '</p></div></div>' +
        '<div class="xb-st-rx__sum"><div class="xb-st-rx__bt"><h3>Records Exported</h3><h3 class="is-pct">' + (o.pct || '0.1%') + '</h3></div>' +
          '<div class="xb-st-pb xb-st-pb--8"><i style="width:' + Math.max(0.2, used / limit * 100) + '%"></i></div>' +
          '<div class="xb-st-rx__desc"><span>Your plan renews ' + (o.renews || '21 Mar 2027') + '</span><div><strong>' + fmt(used) + '</strong> / ' + fmt(limit) + '</div></div></div>' +
        dest.map(function(d){
          var src = logoSrc(d.logo);
          return '<div class="xb-st-bk"><div class="xb-st-bk__t"><div class="xb-st-bk__n">' + (src ? '<img src="' + src + '" alt="">' : '') + '<span>' + d.name + '</span>' + I('open-link') + '</div>' +
            '<div class="xb-st-bk__v"><span><b>' + fmt(d.unique) + '</b> unique</span> | ' + fmt(d.total) + ' total</div></div>' + bar(d.total ? d.unique / d.total * 100 : 0, '') + '</div>';
        }).join('') +
        '<p class="xb-st-rx__note">Unique records are counted when the record leaves Crossbeam for the first time</p></div>' +
        '<div><div class="xb-st-rx__bt xb-st-rx__bt--pop"><h3 class="is-dash">Current population unique record count</h3><h3>' + fmt(popTotal) + '</h3></div>' +
        pops.map(function(p){
          return '<div class="xb-st-bk"><div class="xb-st-bk__t"><div class="xb-st-bk__n">' + I('population') + '<span>' + p[0] + '</span>' + I('open-link') + '</div>' +
            '<div class="xb-st-bk__v">' + fmt(p[1]) + ' total</div></div>' + bar(p[1] / popTotal * 100, 'xb-st-pb--n') + '</div>';
        }).join('') + '</div>' +
      '</section>';
    var right =
      '<section class="xb-st-rx__r"><h3 class="xb-st-rx__rh">Recent exports</h3>' +
        '<div class="xb-st-tbl"><div class="xb-st-tbl__h"><span class="is-sort">Date' + I('arrow-down') + '</span><span>Exported' + I('arrow-down') + '</span></div>' +
          '<div class="xb-st-tbl__b">' + recent.map(function(r){ return '<div class="xb-st-tbl__r"><span>' + r[0] + '</span><span>' + (r[1] === '' ? '' : fmt(r[1])) + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="xb-st-tbl__sp"></div>' +
        '<div class="xb-st-collapse"' + t(attr(o, 'learn-more', 'exports-learn-more')) + '><h6>Learn more about record exports</h6><p>Expand</p>' + I('chevron-down') + '</div>' +
      '</section>';
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-modal xb-st-modal--rx' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'modal', 'record-exports')) + '>' +
        '<div class="xb-st-modal__head"><h3>Record Exports</h3></div>' +
        '<span class="xb-st-modal__x"' + t(attr(o, 'close', 'modal-close')) + '>' + I('xmark') + '</span>' +
        '<div class="xb-st-rx">' + left + right + '</div>' +
      '</div>';
  }

  /* ============================================================
     3. HUBSPOT CUSTOM OBJECT SETTINGS DRAWER
     ============================================================ */
  /* [name, tag, checkbox] as in the live org: 'on' all populations pushed, 'some' indeterminate */
  var PARTNERS = [['AcmeCo', 'offline', 'some'], ['AWS', 'odp', 'on'], ['Bozala', '', 'some'], ['Holver', '', 'some'], ['Microsoft', 'odp', 'on'], ['Salesforce', 'odp', 'on'], ['Surfzer', '', 'some'], ['Yaarde', '', 'some']];

  /* HubSpot Custom Object drawer (Integrations > HubSpot Custom Object > Settings), rendered fully open
     over the Integrations page (pass that page in o.page, or render the drawer after it).
     o.title        'HubSpot Custom Object'
     o.myPops       [[label, checked]] (default Source: Hubspot - Customers / Prospects, both checked)
     o.partnerPops  [[label, checked]] Default settings (default Customers, Open Opportunities checked,
                    Prospects / Custom Populations unchecked, as in the live org)
     o.prospects    shortcut: true/false sets the partner Prospects checkbox
     o.changed      enables Save General Settings
     o.scroll       px the drawer body is scrolled (about 120 brings Prospects above the footer)
     o.anim         slide in
     o.t            { prospects: 'hs-prospects', save: 'hs-save', close: 'hs-close' } */
  function hubspotDrawer(o){
    o = o || {};
    var my = o.myPops || [['Source: Hubspot - Customers', true], ['Source: Hubspot - Prospects', true]];
    var pp = (o.partnerPops || [['Customers', true], ['Open Opportunities', true], ['Prospects', false], ['Custom Populations', false]]).map(function(p){
      return p[0] === 'Prospects' && o.prospects != null ? [p[0], o.prospects] : p;
    });
    var status = function(l){ return '<div class="xb-st-dr__st"><span>' + l + '</span>' + badge('active') + '</div>'; };
    var col = function(title, inner){
      return '<div class="xb-st-col"><div class="xb-st-col__h"><h6>' + title + '</h6><p>Collapse</p>' + I('chevron-down') + '</div>' + inner + '</div>';
    };
    var body =
      '<div class="xb-st-dr__gen">' +
        '<div class="xb-st-dr__wf"><div><div class="xb-st-dr__wt">' + I('mapping') + '<h3>Enable Data Push</h3></div>' +
          '<p>Push partner overlap data into HubSpot, making it available for your revenue team in HubSpot workflows, reports, dashboards and more.</p></div>' + sw(true) + '</div>' +
        status('Company Object Push Status') + status('Custom Object Push Status') + status('HubSpot Lists Push Status') + status('Partner Fields Push Status') +
        '<div class="xb-st-dr__acts">' + B('Re-authorize', { size: 'sm', kind: 'n-outline', icon: 'cycle' }) + B('Advanced settings', { size: 'sm', kind: 'ghost', iconR: 'external-link' }) + '</div>' +
      '</div>' +
      '<div class="xb-st-dr__cus">' +
        '<div class="xb-st-dr__ct">' + I('mapping') + '<p>Customize Data in Push</p></div>' +
        '<p class="xb-st-dr__cd">Amplify and activate your ecosystem insights by pushing overlapping partner data into the Crossbeam overlaps custom object in HubSpot. ' + link('Learn more about this') + '</p>' +
        col('My Populations', '<div class="xb-st-col__c xb-st-cbs">' + my.map(function(p, i){ return cb(p[0], p[1], 'hs-my-' + i); }).join('') + '</div>') +
        col('Partner Populations', '<div class="xb-st-col__c">' +
          '<h6 class="xb-st-dr__h6">Default settings</h6><p class="xb-st-dr__p">Editing this setting will affect the partners below</p>' +
          '<div class="xb-st-cbs xb-st-cbs--pp">' + pp.map(function(p){ return cb(p[0], p[1], p[0] === 'Prospects' ? attr(o, 'prospects', 'hs-prospects') : 'hs-pp-' + slug(p[0])); }).join('') + '</div>' +
          '<div class="xb-st-dr__auto"><div><h6>Add new partnerships automatically</h6><p>New partners will be added to this integration using the default settings</p></div>' + sw(true) + '</div>' +
          '<h6 class="xb-st-dr__h6 xb-st-dr__h6--mt">Partner-specific settings</h6>' +
          '<div class="xb-st-search xb-st-search--dr">' + I('search') + '<span>Search partners</span></div><div class="xb-st-dr__plist">' + PARTNERS.map(function(p){
            var tag = p[1] === 'offline' ? '<span class="xb-st-tag xb-st-tag--n xb-st-tag--ic">' + I('offline-partner') + 'Offline Partner</span>'
              : p[1] === 'odp' ? '<span class="xb-st-tag xb-st-tag--i xb-st-tag--ic">' + I('managed-offline-partner') + 'Open Data Partner</span>' : '';
            return '<div class="xb-st-dr__prow">' + I('chevron-right') + '<span class="xb-st-cb__box' + (p[2] === 'on' ? ' is-on' : ' is-some') + '"></span><b>' + p[0] + '</b>' + tag + '</div>';
          }).join('') + '</div>' +
        '</div>') +
      '</div>';
    return '<div class="xb-st-mask' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<aside class="xb-st-drawer' + (o.anim ? ' xb-st-slide' : '') + '"' + t(attr(o, 'drawer', 'hs-drawer')) + '>' +
        '<header class="xb-st-dr__h">' + avatar('hubspot', 'xb-st-av--plain') + '<h2>' + (o.title || 'HubSpot Custom Object') + '</h2><span class="xb-st-dr__x"' + t(attr(o, 'close', 'hs-close')) + '>' + I('x') + '</span></header>' +
        '<div class="xb-st-dr__tabs"><span class="is-on">' + I('settings') + '<b>General Settings</b></span><span>' + I('wrench') + '<b>Crossbeam Custom Object</b></span><span>' + I('integration') + '<b>Company Object</b></span></div>' +
        '<div class="xb-st-dr__body"><div class="xb-st-dr__in"' + (o.scroll ? ' style="transform:translateY(-' + o.scroll + 'px)"' : '') + '>' + body + '</div></div>' +
        '<footer class="xb-st-dr__f">' + B('Remove integration', { size: 'md', kind: 'danger', icon: 'delete' }) + B('Save General Settings', { size: 'md', kind: 'primary', off: !o.changed, t: attr(o, 'save', 'hs-save') }) + '</footer>' +
      '</aside>';
  }

  /* ============================================================
     4. SLACK AUTHORIZATION SCREEN (Slack's UI, not Bitts)
     ============================================================ */
  /* Slack's "Allow the Crossbeam app to access Slack" OAuth screen, full 1280x800 canvas
     (no Crossbeam sidebar). Built from the Navattic capture install-slack-app-3.
     o.workspace 'CrowdBlossom'   o.t { allow: 'slack-allow', cancel: 'slack-cancel' } */
  function slackOAuthPage(o){
    o = o || {};
    var perm = function(icon, text, tid){ return '<div class="xb-sk-perm"' + t(tid) + '>' + I(icon) + '<span>' + text + '</span>' + I('caret-right', 'xb-sk-caret') + '</div>'; };
    return '<div class="xb-sk">' +
      '<header class="xb-sk-top"><img src="' + L('slack-wordmark.png') + '" alt="slack"></header>' +
      '<div class="xb-sk-body"><div class="xb-sk-cols">' +
        '<div class="xb-sk-l"><span class="xb-sk-app"><img src="' + MARK + '" alt=""></span>' +
          '<h1>Allow the Crossbeam app to access Slack</h1><p class="xb-sk-sub">This app was created by a member of your workspace.</p>' +
          '<p class="xb-sk-label">Workspace</p><div class="xb-sk-ws"' + t(attr(o, 'workspace', 'slack-workspace')) + '><img src="' + MARK + '" alt=""><b>' + (o.workspace || 'CrowdBlossom') + '</b>' + I('far-chevron-down') + '</div></div>' +
        '<div class="xb-sk-r"><h2>Review app permissions</h2>' +
          '<div class="xb-sk-perms"><h3>Information that "Crossbeam" can view</h3>' +
            perm('comment', 'Content and info about channels &amp; conversations') + perm('grid-2', 'Content and info about your workspace') +
            '<h3 class="xb-sk-h3b">Actions that "Crossbeam" can take</h3>' +
            perm('comment', 'Perform actions in channels &amp; conversations') +
            '<p class="xb-sk-more">' + I('far-arrow-down') + 'More permissions</p></div>' +
          '<p class="xb-sk-legal">Slack will share your granted permissions with Crossbeam. View Slack\u2019s <a>privacy policy</a>. By agreeing to allow Slack to share your granted permissions, you are also agreeing to Crossbeam\u2019s privacy agreement and terms of service. Please review Crossbeam\u2019s terms before installing.</p>' +
          '<div class="xb-sk-btns"><button class="xb-sk-cancel"' + t(attr(o, 'cancel', 'slack-cancel')) + '>Cancel</button><button class="xb-sk-allow"' + t(attr(o, 'allow', 'slack-allow')) + '>Allow</button></div>' +
        '</div>' +
      '</div></div></div>';
  }

  /* ============================================================
     5. ORGANIZATION SETTINGS PAGE (+ audit-log date range picker)
     ============================================================ */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function ymd(y, m, d){ return y + '-' + pad(m + 1) + '-' + pad(d); }
  /* one month panel of the ant range picker. sel: { start, end, today } as 'YYYY-MM-DD' */
  function monthPanel(y, m, sel, side, tid){
    var first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), prevDays = new Date(y, m, 0).getDate();
    var rows = '';
    for(var r = 0; r < 6; r++){
      rows += '<tr>';
      for(var c = 0; c < 7; c++){
        var i = r * 7 + c - first + 1, dy = y, dm = m, dd = i, inView = true;
        if(i < 1){ dm = m - 1; dd = prevDays + i; inView = false; }
        else if(i > days){ dm = m + 1; dd = i - days; inView = false; }
        if(dm < 0){ dm = 11; dy = y - 1; } if(dm > 11){ dm = 0; dy = y + 1; }
        var key = ymd(dy, dm, dd), cls = ['xb-st-dp__c'];
        if(inView) cls.push('is-in');
        if(sel.today && key > sel.today) cls.push('is-off');
        if(sel.start && sel.end && key > sel.start && key < sel.end) cls.push('is-range');
        if(inView && key === sel.start){ cls.push('is-start'); if(sel.end && sel.end !== sel.start) cls.push('is-range'); }
        if(inView && key === sel.end){ cls.push('is-end'); if(sel.start !== sel.end) cls.push('is-range'); }
        if(inView && key === sel.today) cls.push('is-today');
        rows += '<td class="' + cls.join(' ') + '"' + (inView ? t((tid || 'day-') + key) : '') + '><span>' + dd + '</span></td>';
      }
      rows += '</tr>';
    }
    var nav = side === 'l'
      ? '<span class="xb-st-dp__nav"><i class="is-sp"></i><i class="is-p"></i></span><span class="xb-st-dp__view">' + MONTHS[m] + '<b>' + y + '</b></span><span class="xb-st-dp__nav xb-st-dp__nav--x"></span>'
      : '<span class="xb-st-dp__nav xb-st-dp__nav--x"></span><span class="xb-st-dp__view">' + MONTHS[m] + '<b>' + y + '</b></span><span class="xb-st-dp__nav"><i class="is-n"></i><i class="is-sn"></i></span>';
    return '<div class="xb-st-dp__panel"><div class="xb-st-dp__head">' + nav + '</div><div class="xb-st-dp__body"><table><thead><tr><th>Su</th><th>Mo</th><th>Tu</th><th>We</th><th>Th</th><th>Fr</th><th>Sa</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }
  /* open range picker dropdown. p: { month: 'YYYY-MM' (left panel), start, end, today } */
  function datePicker(p){
    var y = +p.month.slice(0, 4), m = +p.month.slice(5, 7) - 1;
    var y2 = m === 11 ? y + 1 : y, m2 = (m + 1) % 12;
    return '<div class="xb-st-dp xb-anim-fade"' + t(p.t || 'date-picker') + '><span class="xb-st-dp__arrow"></span><div class="xb-st-dp__wrap">' +
      monthPanel(y, m, p, 'l') + monthPanel(y2, m2, p, 'r') + '</div></div>';
  }
  function fmtSlash(d){ return d ? d.replace(/-/g, '/') : ''; }

  var ORG_SECTIONS = ['general', 'revenue', 'sharing', 'audit', 'login'];
  /* Scroll offsets that bring each section's card to the top of the visible area (24px page padding kept),
     measured on the 1280x800 canvas with the default content. The page is 2019px tall, so like the
     browser the scroll stops at 1219: Audit Logs then sits at y 28 and Login Options lower down. */
  var ORG_TOP = { general: 0, revenue: 562, sharing: 1014, audit: 1219, login: 1219 };

  /* Organization Settings page (Settings > Organization Settings).
     o.crm 'Salesforce'  o.fiscal 'February - January'  o.discoverable true  o.usersDiscoverable false
     o.yourPops / o.partnerPops  [[label, checked]] Potential Revenue checkbox lists (defaults: all checked)
     o.revenueChanged   enables Save Settings (after a checkbox changes)
     o.restrictGreenfield false
     o.range    ['2026/09/13', '2026/10/13'] audit log input values ('' for empty)
     o.picker   null | { month: '2026-03', start: '2026-03-01', end: '2026-03-31' | null, today: '2026-10-13' }
                (open date picker; the active input is the end one once a start is chosen)
     o.top      'general' | 'revenue' | 'sharing' | 'audit' | 'login': section scrolled to the top
     o.scroll   px (overrides o.top)
     o.t        custom ids. Defaults: 'rev-your-<slug>' / 'rev-partner-<slug>' checkboxes, 'save-revenue',
                'audit-range', 'audit-calendar', 'export-csv', 'day-YYYY-MM-DD' calendar days */
  function orgSettingsPage(o){
    o = o || {};
    var your = o.yourPops || [['Your Customers', true], ['Your Open Opportunities', true], ['Your Prospects', true], ['All Custom Populations', true]];
    var partner = o.partnerPops || [['Partner Customers', true], ['Partner Open Opportunities', true], ['Partner Prospects', true], ['All Custom Populations', true]];
    var range = o.range || ['2026/09/13', '2026/10/13'];
    var p = o.picker;
    if(p){ range = [fmtSlash(p.start) || range[0], fmtSlash(p.end) || (p.start ? '' : range[1])]; }
    var card = function(id, title, inner, cls){
      return '<div class="xb-st-oc' + (cls ? ' ' + cls : '') + '" id="xb-st-' + id + '"' + t('org-' + id) + '><div class="xb-st-oc__t"><span>' + title + '</span></div><div class="xb-st-oc__div"></div>' + inner + '</div>';
    };
    var group = function(label, items, pre){
      return '<div class="xb-st-cg"><p class="xb-st-flabel">' + label + '</p><div class="xb-st-cg__box">' +
        items.map(function(it){ return cb(it[0], it[1], attr(o, pre + slug(it[0]), pre + slug(it[0]))); }).join('') + '</div></div>';
    };
    var swRow = function(label, desc, on, cls){
      return '<div class="xb-st-swrow' + (cls ? ' ' + cls : '') + '"><div><div class="xb-st-swrow__l">' + label + '</div><div class="xb-st-swrow__d">' + desc + '</div></div>' + sw(on) + '</div>';
    };
    var sel = function(val, logo){
      return '<div class="xb-st-sel">' + (logo ? '<img src="' + A.LOGO[logo] + '" alt="">' : '') + '<span>' + val + '</span>' + I('chevron-down') + '</div>';
    };
    var general = card('general', 'General Settings',
      '<div class="xb-st-oc__c xb-st-gen">' +
        '<div class="xb-st-fld"><p class="xb-st-flabel">What CRM do you use?</p>' + sel(o.crm || 'Salesforce', /salesforce/i.test(o.crm || 'Salesforce') ? 'salesforce' : null) + '</div>' +
        '<div><div class="xb-st-fld"><p class="xb-st-flabel">What is your fiscal year?</p>' + sel(o.fiscal || 'February - January') + '</div><p class="xb-st-note">Note: Changes will apply after the next data sync</p></div>' +
        '<div class="xb-st-disc">' + swRow('Discoverable', 'Allow other companies to see that you\'re on Crossbeam and send partnership requests.', o.discoverable !== false) +
          swRow('Make Users Discoverable', 'Allow users with manage partnership permissions to receive partnership requests directly', !!o.usersDiscoverable, 'xb-st-swrow--user') +
          B('Save Changes', { size: 'sm', off: true, cls: 'xb-st-self' }) + '</div>' +
      '</div>');
    var revenue = card('revenue', 'Potential Revenue Settings',
      '<div class="xb-st-oc__c xb-st-rev"><h3>Potential Revenue Populations</h3>' +
        '<div class="xb-st-rev__txt"><p>For each partnership, we calculate a potential revenue number based on Open Opportunities in your Populations.</p><p>Below you can customize which Populations are used in this calculation. ' + link('Learn more about this feature') + '</p></div>' +
        '<div class="xb-st-rev__set">' + group('Your Populations', your, 'rev-your-') + I('mapping', 'xb-st-rev__ic') + group('Partner Populations', partner, 'rev-partner-') + '</div>' +
        B('Save Settings', { size: 'sm', off: !o.revenueChanged, t: attr(o, 'save-revenue', 'save-revenue') }) +
      '</div>');
    var sharing = card('sharing', 'Sharing Controls',
      '<div class="xb-st-oc__c">' + swRow('Restrict Greenfield sharing access', 'Only admins can share Greenfield', !!o.restrictGreenfield) +
        B('Save Changes', { size: 'sm', off: true, cls: 'xb-st-mt16' }) + '</div>');
    var audit = card('audit', 'Audit Logs',
      '<div class="xb-st-oc__c"><div class="xb-st-al__lbl"><span>Date Range</span>' + I('information-circle') + '</div>' +
        '<div class="xb-st-al__row"><div class="xb-st-al__pick">' +
          '<div class="xb-st-rp' + (p ? ' is-focus' : '') + '"' + t(attr(o, 'audit-range', 'audit-range')) + '>' +
            '<span class="xb-st-rp__in' + (range[0] ? '' : ' is-ph') + '">' + (range[0] || 'Start date') + '</span><span class="xb-st-rp__sep">-</span>' +
            '<span class="xb-st-rp__in' + (range[1] ? '' : ' is-ph') + '">' + (range[1] || 'End date') + '</span>' +
            '<span class="xb-st-rp__cal"' + t(attr(o, 'audit-calendar', 'audit-calendar')) + '>' + I('calendar') + '</span>' +
            (p ? '<i class="xb-st-rp__bar' + (p.start ? ' is-end' : '') + '"></i>' : '') +
          '</div>' + (p ? datePicker(p) : '') + '</div>' +
          B('Export CSV', { size: 'md', kind: 'n-fill', icon: 'download', t: attr(o, 'export-csv', 'export-csv'), cls: 'xb-st-ml16' }) + '</div>' +
        '<p class="xb-st-al__d">Download audit history on your organization including data source changes, data sharing changes, partnership changes, Population changes, team changes, and user role changes.</p></div>');
    var login = card('login', 'Login Options',
      '<div class="xb-st-lo">' +
        '<div class="xb-st-lo__s"><h2>Single Sign-On (SSO)</h2><div class="xb-st-lo__c"><div class="xb-st-lo__item"><div class="xb-st-lo__txt"><div class="xb-st-lo__tt"><b>SSO Configuration</b><span class="xb-st-tag xb-st-tag--n xb-st-tag--md">Not configured</span></div><div>Allow authentication via SAML SSO with an identity provider.</div></div>' +
          B('Configure SAML SSO', { size: 'sm', kind: 'outline', icon: 'settings' }) + '</div></div></div>' +
        '<div class="xb-st-lo__div"></div>' +
        '<div class="xb-st-lo__s"><h2>SCIM Provisioning</h2><div class="xb-st-lo__c">' +
          '<div class="xb-st-warn"><i></i>' + I('warning') + '<span>Configure SSO to use SCIM. SCIM provisioning is only available when SAML SSO is setup and enabled.</span></div>' +
          '<div class="xb-st-lo__item is-off"><div class="xb-st-lo__txt"><div class="xb-st-lo__tt"><b>SCIM Configuration</b><span class="xb-st-tag xb-st-tag--n xb-st-tag--md">Not configured</span></div><div>Automatically provision and deprovision users through your Identity Provider using SCIM.</div></div>' +
          B('Configure SCIM', { size: 'sm', kind: 'outline', icon: 'settings', off: true }) + '</div></div></div>' +
        '<div class="xb-st-lo__div"></div>' +
        B('Save Settings', { size: 'sm', off: true, cls: 'xb-st-selfend' }) +
      '</div>', 'xb-st-oc--login');
    var px = o.scroll != null ? o.scroll : (ORG_TOP[o.top] || 0);
    var body = '<div class="xb-st-ph xb-st-ph--org"><h1 class="xb-st-h1">Organization Settings</h1></div>' + general + revenue + sharing + audit + login + '<div class="xb-st-end"></div>';
    return '<main class="xb-main xb-st-main">' + scrolled(body, px) + '</main>';
  }

  /* ============================================================
     6. DATA SOURCES PAGE + DATA SOURCE SETTINGS MODAL
     ============================================================ */
  var SOURCES = [
    { id: 'hubspot', name: 'HubSpot', logo: 'hubspot', status: 'notsyncing' },
    { id: 'dynamics', name: 'Microsoft Dynamics', logo: 'dynamics', url: 'crossbeam-demo.crm.dynamics.com', status: 'notsyncing' },
    { id: 'salesforce', name: 'Salesforce', logo: 'salesforce', url: 'crossbeam-crowdblossom.my.salesforce.com', edit: true, status: 'active' }
  ];
  /* status: 'active' (green) | 'notsyncing' (yellow) | 'setup' (yellow, "Setting up...": not in the live org,
     label from Navattic connect-dynamics/06, dot colour assumed to be the app's warning accent like Not Syncing) */
  function dsStatus(s, tid){
    var label = { active: 'Active', setup: 'Setting up...' }[s] || 'Not Syncing';
    return '<div class="xb-st-dss"' + t(tid) + '><span class="xb-st-dss__dot' + (s === 'active' ? ' is-ok' : '') + '"></span><span>' + label + '</span></div>';
  }
  /* Add a Data Source tiles (live snapshot data-sources-tiles): the app's own logo files, at their natural size
     (max-width 204). connected: tile disabled (opacity .5) with the green check, as for HubSpot and Dynamics there. */
  var DS_TILES = [
    { id: 'databricks', name: 'Databricks', img: 'ds-databricks.svg', w: 204 },
    { id: 'hubspot', name: 'HubSpot', img: 'ds-hubspot.svg', w: 156 },
    { id: 'dynamics', name: 'Microsoft Dynamics', img: 'ds-dynamics.svg', w: 204 },
    { id: 'salesforce', name: 'Salesforce', img: 'ds-salesforce.svg', w: 156 },
    { id: 'snowflake', name: 'Snowflake', img: 'ds-snowflake.svg', w: 184 },
    { id: 'google-sheets', name: 'Google Sheets', img: 'ds-google-sheets.svg', w: 156 },
    { id: 'pipedrive', name: 'Pipedrive', img: 'ds-pipedrive.svg', w: 204 },
    { id: 'csv', name: 'CSV Upload', img: 'ds-csv.svg', w: 156 }
  ];
  function dsTile(tl, connected, o){
    return '<div class="xb-st-dt"' + t(attr(o, 'ds-tile-' + tl.id, 'ds-tile-' + tl.id)) + '><div class="xb-st-dt__o' + (connected ? ' is-off' : '') + '">' +
      (connected ? '<span class="xb-st-dt__ok">' + I('check-circle') + '</span>' : '') +
      '<img src="' + L(tl.img) + '" alt="' + tl.name + '" style="width:' + tl.w + 'px"></div></div>';
  }
  /* Data Sources page (Data > Data Sources).
     o.sources   [{ id, name, logo: core LOGO key, url, edit, status: 'active'|'notsyncing'|'setup' }] (default HubSpot,
                 Microsoft Dynamics, Salesforce) plus the CSV row. A.settings.SOURCES_DYN_* give the connect-dynamics states.
     o.tiles     [{ id, name, img, w }] Add a Data Source tiles (default DS_TILES, live order); false hides them
     o.connected [tile id] tiles shown connected (default ['hubspot', 'dynamics'] as in the live org)
     o.search    typed text in "Search for data source" (filters the tiles by name, input shows focus)
     o.scroll    px the page is scrolled (A.settings.DS_SCROLL.tiles 85 is the page's full scroll: both tile rows in view)
     o.t         { 'ds-<id>-settings': custom id } settings buttons default to 'ds-<id>-settings', CSV Add to 'ds-csv-add';
                 rows 'ds-<id>', status 'ds-<id>-status', tiles 'ds-tile-<id>', search 'ds-search' */
  function dataSourcesPage(o){
    o = o || {};
    var rows = (o.sources || SOURCES).map(function(s, i){
      return '<div class="xb-st-ds' + (i === 0 ? ' is-first' : '') + '"' + t('ds-' + s.id) + '><div class="xb-st-ds__in">' +
        '<div class="xb-st-ds__l"><img src="' + A.LOGO[s.logo] + '" alt=""><b>' + s.name + '</b>' +
          (s.url ? '<a>' + s.url + I('external-link') + '</a>' : '') + (s.edit ? '<span class="xb-st-ds__ed">' + I('edit') + '</span>' : '') + '</div>' +
        '<div class="xb-st-ds__r">' + dsStatus(s.status, attr(o, 'ds-' + s.id + '-status', 'ds-' + s.id + '-status')) + '<span class="xb-st-sq"' + t(attr(o, 'ds-' + s.id + '-settings', 'ds-' + s.id + '-settings')) + '>' + I('settings') + '</span></div>' +
      '</div></div>';
    }).join('');
    var conn = o.connected || ['hubspot', 'dynamics'];
    var q = (o.search || '').toLowerCase();
    var tiles = o.tiles === false ? '' : '<div class="xb-st-dtgrid">' + (o.tiles || DS_TILES).filter(function(tl){ return !q || tl.name.toLowerCase().indexOf(q) >= 0; })
      .map(function(tl){ return dsTile(tl, conn.indexOf(tl.id) >= 0, o); }).join('') + '</div>';
    var search = '<div class="xb-st-search' + (o.search ? ' is-focus' : '') + '"' + t(attr(o, 'ds-search', 'ds-search')) + '>' + I('search') + '<span' + (o.search ? ' class="is-val"' : '') + '>' + (o.search || 'Search for data source') + '</span></div>';
    var csv = '<div class="xb-st-ds is-last"' + t('ds-csv') + '><div class="xb-st-ds__in xb-st-ds__in--csv"><span class="xb-st-ds__exp">' + I('chevron-right') + '</span>' +
      '<div class="xb-st-ds__l xb-st-ds__l--csv"><img src="' + A.LOGO.csv + '" alt=""><b>CSV</b></div>' +
      '<div class="xb-st-ds__r">' + dsStatus('active') + B('Add', { size: 'xs', kind: 'n-outline', t: attr(o, 'ds-csv-add', 'ds-csv-add') }) + '</div></div></div>';
    var body = '<div class="xb-st-ph xb-st-ph--ds"><div><h1 class="xb-st-h1">Data Sources</h1><p class="xb-st-sub">Connect the most data sources to enable your team to get the best insights out of data your partners already share with you</p></div></div>' +
      '<h3 class="xb-st-h2 xb-st-h2--ds">Data Sources</h3><div class="xb-st-dslist">' + rows + csv + '</div>' +
      '<div class="xb-st-board"><h3 class="xb-st-h2">Add a Data Source</h3>' + search + '</div>' + tiles;
    return '<main class="xb-main xb-st-main">' + scrolled(body, o.scroll) + '</main>';
  }
  var DS_SCROLL = { top: 0, tiles: 85 };
  /* the connect-dynamics tour's Data Sources rows (Dynamics just connected: setting up, then active) */
  var SOURCES_DYN_SETUP = [SOURCES[0], { id: 'dynamics', name: 'Microsoft Dynamics', logo: 'dynamics', url: 'crossbeam-demo.crm.dynamics.com', status: 'setup' }, SOURCES[2]];
  var SOURCES_DYN_ACTIVE = [SOURCES[0], { id: 'dynamics', name: 'Microsoft Dynamics', logo: 'dynamics', url: 'crossbeam-demo.crm.dynamics.com', status: 'active' }, SOURCES[2]];
  /* before connecting: no Dynamics row, its tile is available */
  var SOURCES_NO_DYN = [SOURCES[0], SOURCES[2]];

  var NAV = [['general', 'General', 'settings'], ['field-sync', 'Field Sync', 'refresh'], ['field-presets', 'Field Presets', 'slider'], ['field-mapping', 'Field Mapping', 'mapping'], ['partner-mapping', 'Partner Mapping', 'partner-mapping']];
  var AMOUNT_OPTIONS = [{ label: 'Amount', def: true }, { label: 'Currency' }];

  function fmSelect(value, def, o2){
    o2 = o2 || {};
    return '<div class="xb-st-fsel' + (o2.focus ? ' is-focus' : '') + '"' + t(o2.t) + '><span class="xb-st-fsel__v' + (o2.focus ? ' is-ph' : '') + '">' + value + '</span>' +
      (def ? '<span class="xb-st-fsel__tag"><span class="xb-st-tag xb-st-tag--i">Default</span></span>' : '') + I(o2.focus ? 'chevron-up' : 'chevron-down') + '</div>';
  }

  /* Data source Settings modal (Data Sources > settings button), over the Data Sources page.
     o.source     'salesforce' (logo in the sidebar header; name in "Sync Data from ...")
     o.tab        'general' | 'field-sync' (no footer, as in the app; see fieldSyncTab for its options) | 'field-mapping'
     o.menu       null | 'amount' (Opportunity Amount Field menu open)
     o.amount     'Amount' selected value; o.amountOptions [{ label, def }]
     o.connected  { on: 'October 12, 2026 at 3:32 PM', name: 'Matt Brewer', email: 'matt.brewer@crowdblossom.com' }
     o.saveOff    disable Save (default: off on Field Mapping until a change, on for General)
     General tab (live snapshots sf-settings-general, dyn-settings-general, dyn-frequency-dd):
     o.status     'active' (default) | 'notsyncing' (yellow pill, as dyn-settings-general) | 'setup' (Setting up..., guess)
     o.syncOn     Sync Data from ... switch (default true; false for 'notsyncing')
     o.frequency  '6 Hours' (selected Update Frequency)
     o.frequencies ['6 Hours', '12 Hours', '24 Hours', '1 Week'] (the live options; the Navattic capture's
                  30 Minutes / 1 Hour are gone from the current app)
     o.freqOpen   true: the Update Frequency dropdown is open
     o.anim
     o.t          defaults: 'nav-<tab id>' sidebar links, 'amount-select', 'amount-menu', 'amount-<slug>', 'ds-save', 'ds-cancel',
                  '<p>-frequency' (select), '<p>-freq-menu', '<p>-freq-<slug>' (options, e.g. 'dyn-freq-24-hours'),
                  '<p>-sync' (switch), '<p>-status' (pill), 'map-fields', '<p>-reauthorize', where <p> is 'dyn' for
                  Microsoft Dynamics and 'ds' otherwise.
     Microsoft Dynamics has no Partner Mapping tab (live). Field Sync for Dynamics defaults to its five objects
     collapsed (A.settings.DYN_FIELD_SYNC, object names from Navattic connect-dynamics/08); pass o.objects for fields. */
  var FREQUENCIES = ['6 Hours', '12 Hours', '24 Hours', '1 Week'];
  function dataSourceSettingsModal(o){
    o = o || {};
    var tab = o.tab || 'general', src = o.source || 'salesforce';
    var srcName = { salesforce: 'Salesforce', hubspot: 'HubSpot', dynamics: 'Microsoft Dynamics' }[src] || 'Salesforce';
    var P = src === 'dynamics' ? 'dyn' : 'ds';
    var nav = NAV.filter(function(n){ return !(src === 'dynamics' && n[0] === 'partner-mapping'); }).map(function(n){
      return '<div class="xb-st-sn' + (n[0] === tab ? ' is-on' : '') + '"' + t(attr(o, 'nav-' + n[0], 'nav-' + n[0])) + '>' + I(n[2]) + '<span>' + n[1] + '</span></div>';
    }).join('');
    var c = o.connected || { on: 'October 12, 2026 at 3:32 PM', name: 'Matt Brewer', email: 'matt.brewer@crowdblossom.com' };
    var content, title;
    if(tab === 'field-sync'){
      title = 'Field Sync';
      content = fieldSyncTab(src === 'dynamics' && !o.objects ? Object.assign({}, o, { objects: DYN_FIELD_SYNC }) : o);
    } else if(tab === 'field-mapping'){
      title = 'Field Mapping';
      var opts = o.amountOptions || AMOUNT_OPTIONS, amount = o.amount || 'Amount';
      var amountDef = opts.some(function(x){ return x.label === amount && x.def; });
      var menu = o.menu === 'amount' ? '<div class="xb-st-dd xb-anim-fade"' + t(attr(o, 'amount-menu', 'amount-menu')) + '>' + opts.map(function(x){
        var on = x.label === amount;
        return '<div class="xb-st-dd__o' + (on ? ' is-on' : '') + '"' + t(attr(o, 'amount-' + slug(x.label), 'amount-' + slug(x.label))) + '><span class="xb-st-dd__l">' + x.label + '</span>' +
          (x.def ? '<span class="xb-st-tag xb-st-tag--i">Default</span>' : '') + (on ? I('check', 'xb-st-dd__ck') : '') + '</div>';
      }).join('') + '</div>' : '';
      var chip = function(l){ return '<span class="xb-st-chip">' + l + I('x') + '</span>'; };
      var bizRow = function(label, chips, w){
        return '<div class="xb-st-biz"><span class="xb-st-biz__a">' + label + '</span><span class="xb-st-biz__b"><span>is</span>' + I('chevron-down') + '</span>' +
          '<span class="xb-st-biz__c" style="width:' + w + 'px"><span class="xb-st-biz__chips">' + chips.map(chip).join('') + '</span>' + I('chevron-down') + '</span></div>';
      };
      content = '<div class="xb-st-fm">' +
        '<div class="xb-st-fm__crm"><div class="xb-st-swrow"><div><div class="xb-st-swrow__l">Use this CRM for field mapping</div><div class="xb-st-swrow__d">Map CRM fields from this data source to Crossbeam fields</div></div>' + sw(true, 'use-crm') + '</div></div>' +
        '<div class="xb-st-fm__div"></div>' +
        '<div class="xb-st-fm__sec">' +
          '<div class="xb-st-fm__row xb-st-fm__row--amt"><div class="xb-st-fm__txt"><h3>Opportunity Amount Field</h3><span>This is the field used to pull the amount associated with individual opportunities for ' + link('Potential Revenue') + ' and ' + link('Attribution') + '</span></div>' +
            '<div class="xb-st-fm__ctl">' + fmSelect(amount, amountDef, { focus: o.menu === 'amount', t: attr(o, 'amount-select', 'amount-select') }) + menu + '</div></div>' +
          '<div class="xb-st-fm__row"><div class="xb-st-fm__txt"><h3>Opportunity Owner Field</h3><p>Define what field in your CRM defines the opportunity owner</p></div><div class="xb-st-fm__ctl">' + fmSelect('Owner ID', true, { t: 'owner-select' }) + '</div></div>' +
          '<div><div class="xb-st-fm__row"><div class="xb-st-fm__txt"><h3 class="is-strong">Opportunity Type Field</h3><p>Define what field in your CRM captures whether the opportunity is new or recurring business</p></div><div class="xb-st-fm__ctl">' + fmSelect('Opportunity Type', false, { t: 'type-select' }) + '</div></div>' +
            '<div class="xb-st-fm__biz"><div class="xb-st-fm__bizbox">' + bizRow('New Business', ['New Customer'], 300) + bizRow('Existing Business', ['Existing Customer - Replacement', 'Existing Customer - Upgrade'], 454) + '</div></div></div>' +
          '<div class="xb-st-fm__div xb-st-fm__div--0"></div>' +
          '<div class="xb-st-fm__row"><div class="xb-st-fm__txt"><h3>Product Line Type Field</h3><p>Define what field in your CRM represents the product line</p></div><div class="xb-st-fm__ctl">' + fmSelect('Product Name', true, { t: 'product-select' }) + '</div></div>' +
        '</div></div>';
    } else {
      title = 'General';
      var sec = function(h, right, cls){ return '<div class="xb-st-gt' + (cls ? ' ' + cls : '') + '"><h3>' + h + '</h3>' + right + '</div>'; };
      var st = o.status || 'active', syncOn = o.syncOn != null ? o.syncOn : st !== 'notsyncing';
      var pill = st === 'active' ? '<span class="xb-st-okpill"' + t(attr(o, P + '-status', P + '-status')) + '>Active</span>'
        : '<span class="xb-st-okpill xb-st-okpill--warn"' + t(attr(o, P + '-status', P + '-status')) + '>' + (st === 'setup' ? 'Setting up...' : 'Not Syncing') + '</span>';
      var freq = o.frequency || '6 Hours', freqs = o.frequencies || FREQUENCIES;
      var fmenu = o.freqOpen ? '<div class="xb-st-fdd xb-anim-fade"' + t(attr(o, P + '-freq-menu', P + '-freq-menu')) + '>' + freqs.map(function(f){
        var on = f === freq;
        return '<div class="xb-st-fdd__o' + (on ? ' is-on' : '') + '"' + t(attr(o, P + '-freq-' + slug(f), P + '-freq-' + slug(f))) + '><span>' + f + '</span>' + (on ? I('check') : '') + '</div>';
      }).join('') + '</div>' : '';
      content = '<div class="xb-st-gtab">' +
        sec('Integration Status', pill, 'is-first') +
        sec('Sync Data from ' + srcName, sw(syncOn, attr(o, P + '-sync', src === 'dynamics' ? 'dyn-sync' : 'sync-data'))) +
        sec('Update Frequency', '<div class="xb-st-fwrap"><div class="xb-st-sel xb-st-sel--sm' + (o.freqOpen ? ' is-focus' : '') + '"' + t(attr(o, P + '-frequency', P + '-frequency')) + '><span>' + freq + '</span>' + I('chevron-down') + '</div>' + fmenu + '</div>') +
        sec('Field Mapping', B('Map Fields', { size: 'sm', kind: 'outline', t: attr(o, 'map-fields', 'map-fields') })) +
        '<div class="xb-st-gt is-last"><div><h3 class="xb-st-gt__h">Connection Details</h3><p class="xb-st-gt__d">Connected on ' + c.on + ' by ' + c.name + ' (' + c.email + ')</p></div>' + B('Reauthorize', { size: 'sm', kind: 'outline', t: attr(o, P + '-reauthorize', P + '-reauthorize') }) + '</div>' +
      '</div>';
    }
    var saveOff = o.saveOff != null ? o.saveOff : tab !== 'general';
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-modal xb-st-modal--ds' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'modal', 'ds-settings')) + '>' +
        '<div class="xb-st-sb"><div class="xb-st-sb__h"><img src="' + A.LOGO[src] + '" alt=""><h3>Settings</h3></div><div class="xb-st-sb__nav">' + nav + '</div>' +
          '<div class="xb-st-sb__f">' + B('Remove data source', { size: 'md', kind: 'danger', icon: 'delete' }) + '</div></div>' +
        '<div class="xb-st-mw"><div class="xb-st-modal__head xb-st-modal__head--ds"><h3>' + title + '</h3></div>' +
          '<span class="xb-st-modal__x"' + t(attr(o, 'close', 'modal-close')) + '>' + I('xmark') + '</span>' +
          '<div class="xb-st-mw__c' + (tab === 'field-sync' ? ' xb-st-mw__c--fs' : '') + '">' + content + '</div>' +
          (tab === 'field-sync' ? '' : '<div class="xb-st-mw__f">' + B('Cancel', { size: 'lg', kind: 'n-fill', t: attr(o, 'cancel', 'ds-cancel') }) + B('Save', { size: 'lg', kind: 'primary', off: saveOff, t: attr(o, 'save', 'ds-save') }) + '</div>') + '</div>' +
      '</div>';
  }

  /* ============================================================
     7. FIELD SYNC TAB, CUSTOMIZE FIELDS MODAL, REVIEW FIELDS MODAL
     (Data Sources > Salesforce settings > Field Sync > Edit). Live snapshots
     sf-settings-fieldsync2 and sf-customize-fields; the Review modal (Sync Now)
     is not in the live org capture, so it follows Navattic attribution-setup/07
     with the live Bitts modal and field-tree styles.
     ============================================================ */
  /* [object, [[field, required for object]]] as synced in the live org (112 of 125 fields) */
  var FIELD_SYNC = [
    ['Account', [['# of Users'], ['(Crossbeam) Bozala Spend'], ['(Crossbeam) Customer of'], ['Account Created At'], ['Account Description'], ['Account ID', 1], ['Account Name', 1], ['Account Type'], ['Account Type'], ['Account Website', 1], ['Active'], ['Annual Revenue'], ['Approved Intro'], ['Billing Country'], ['Bozala Integration'], ['CSM'], ['CSM Email'], ['CSM Name'], ['CSM Phone'], ['Country'], ['Deleted'], ['Employees'], ['Health Score'], ['Industry'], ['Installed Integrations'], ['Integration'], ['Master Record ID'], ['NDA'], ['OptIn'], ['Owner ID', 1], ['Parent Account ID'], ['Partner Attached'], ['Product Utilization'], ['ProductType'], ['Region'], ['Revenue Bands'], ['Source'], ['SubRegion'], ['Tenure'], ['Tier'], ['Tradestyle'], ['Web CTA']]],
    ['Opportunity', [['Account ID', 1], ['Amount'], ['Close Date'], ['Closed'], ['Currency'], ['Days In Pipeline'], ['Days to Close'], ['Forecast Category'], ['Forecast Category'], ['Intent Data Competition'], ['Intent Data InMarket'], ['Last Activity'], ['Last Stage Change Date'], ['Lead Source'], ['Name'], ['Next Step'], ['Open Date'], ['Opportunity ID', 1], ['Opportunity Type'], ['Owner ID'], ['Sales Stage'], ['Web CTA'], ['Won']]],
    ['User', [['Account Owner Email', 1], ['Account Owner Name'], ['Account Owner Phone'], ['Active'], ['Phone'], ['Title'], ['User ID', 1], ['User Type']]],
    ['Contact', [['Account ID', 1], ['Contact Created At'], ['Contact Description'], ['Contact Email', 1], ['Contact ID', 1], ['Contact Last Activity At'], ['Contact Name'], ['Contact Phone'], ['Contact Title']]],
    ['Lead', [['City'], ['Company'], ['Country'], ['Days Since Distribution'], ['Industry'], ['Lead Created At'], ['Lead Email', 1], ['Lead ID', 1], ['Lead Name'], ['Lead Phone'], ['Lead Source'], ['Lead Title'], ['Owner ID', 1], ['Region'], ['State/Province'], ['Status'], ['Web CTA']]],
    ['Opportunity Contact Role', [['Contact ID', 1], ['Contact Role ID', 1], ['Opportunity ID', 1], ['Primary', 1], ['Role', 1]]],
    ['Product 2', [['Active', 1], ['Product ID', 1], ['Product Name', 1]]],
    ['Opportunity Line Item', [['Line Item ID', 1], ['Opportunity ID', 1], ['Opportunity Product Name'], ['Product Code'], ['Product ID', 1]]]
  ];
  /* Customize Fields: Data Presets (live counts and copy) */
  var PRESETS = [
    { id: 'account-map', name: 'Account Map', fields: 28, unlocks: 'Unlocks Account Mapping', desc: 'Compare your data with partners to identify overlapping prospects, opportunities, and customers' },
    { id: 'co-market', name: 'Co-Market', fields: 29, unlocks: 'Unlocks Opportunity Reporting', desc: 'Target overlapping prospects, opportunities, and customers for your better together stories and integration outreach' },
    { id: 'pipeline-map', name: 'Pipeline Map', fields: 26, unlocks: 'Unlocks Potential Revenue', desc: 'Accelerate opportunities and forecast revenue more accurately with more visibility into your partner\u2019s pipeline' },
    { id: 'co-sell', name: 'Co-Sell', fields: 51, unlocks: 'Unlocks Potential Revenue, Opportunity Reporting, and Attribution', desc: 'Use your partner ecosystem to surface pre-vetted overlapping accounts that can shorten sales cycles and increase opportunity sizes' },
    { id: 'refer', name: 'Refer', fields: 47, desc: 'Give and get warm introductions into your target accounts with insights into partner overlaps' }
  ];
  /* Customize Fields: All Data objects [name, field count, switch editable]. Locked switches render
     disabled (opacity .65) in the live org; only Opportunity Contact Role is editable there. */
  var SYNC_OBJECTS = [['Account', 42], ['Opportunity', 23], ['User', 8], ['Contact', 9], ['Lead', 17], ['Opportunity Contact Role', 5, true], ['Product 2', 3], ['Opportunity Line Item', 5]];

  function tagSel(sel, lim){ return '<span class="xb-st-tag xb-st-tag--md xb-st-tag--sec">' + sel + '<span class="xb-st-sl">/</span>' + lim + ' fields selected</span>'; }
  /* read-only field tree (Field Sync tab and the Review modal). o.objects [[name, [[field, req]]]] */
  function fieldTree(objects, cls){
    return '<div class="xb-st-rt' + (cls ? ' ' + cls : '') + '">' + objects.map(function(ob){
      /* ob[1] null: object collapsed (chevron right, no field list) */
      if(!ob[1]) return '<div class="xb-st-rt__br is-closed"' + t('fs-obj-' + slug(ob[0])) + '><div class="xb-st-rt__obj">' + I('chevron-right') + '<span>' + ob[0] + '</span></div></div>';
      return '<div class="xb-st-rt__br"><div class="xb-st-rt__obj">' + I('chevron-right') + '<span>' + ob[0] + '</span></div><div class="xb-st-rt__fields">' +
        ob[1].map(function(f){ return '<div class="xb-st-rt__f' + (f[1] ? ' is-req' : '') + '"><span>' + f[0] + '</span>' + (f[1] ? '<span class="xb-st-tag xb-st-tag--n xb-st-tag--md">Required for object</span>' : '') + '</div>'; }).join('') +
      '</div></div>';
    }).join('') + '</div>';
  }
  /* Field Sync tab body. o.selected 112, o.limit 125, o.objects (default FIELD_SYNC), o.fsScroll px, o.t { 'fs-edit' } */
  function fieldSyncTab(o){
    o = o || {};
    return '<div class="xb-st-fs"' + (o.fsScroll ? ' style="transform:translateY(-' + o.fsScroll + 'px)"' : '') + '>' +
      '<div class="xb-st-fs__h">' + B('Edit', { size: 'md', kind: 'outline', icon: 'edit', t: attr(o, 'fs-edit', 'fs-edit') }) + tagSel(o.selected || 112, o.limit || 125) + '</div>' +
      fieldTree(o.objects || FIELD_SYNC) +
      '<p class="xb-st-fs__note">Changes to your data sync may take up to an hour to take effect</p></div>';
  }

  /* Customize Fields modal (Field Sync > Edit), rendered over the data source Settings modal
     (pass dataSourceSettingsModal({ tab: 'field-sync' }) first).
     o.added     [preset id] presets added (default none; ['co-sell'] = the Co-Sell preset added: tinted card + check)
     o.presets   [{ id, name, fields, unlocks, desc }] (default PRESETS)
     o.objects   [[name, fieldCount, editable]] (default SYNC_OBJECTS)
     o.selected 112  o.limit 125  o.search '' (typed search text)
     o.presetScroll px the Data Presets column is scrolled (about 140 shows Co-Sell and Refer in full)
     o.objects   [[name, fieldCount (null hides it), switch editable]] (A.settings.DP_OBJECTS / DP_OBJECTS_USER_OFF for the
                 data-presets tour: a new connection's five objects as in the Navattic capture)
     o.off       [object name] switches turned OFF (e.g. ['User'])
     o.expanded  { name: 'Account', fields: [[field, 'on'|'off'|'req', requiredTag, presetsCount, [preset names]]], scroll }
                 opens that object's field checklist (default fields A.settings.DP_ACCOUNT_FIELDS, data-presets/14)
     o.fieldTip  field name whose "N Presets" tag shows its preset list tooltip (e.g. 'Account Name')
     o.presetTip preset id (or { id, groups: [[object, [fields]]], top }) whose field-list tooltip is open
                 (default groups: the Co-Market list from data-presets/11)
     o.anim
     o.t defaults: 'cf-modal', 'cf-close', 'cf-preset-<id>' (each preset card), 'cf-add-<id>' (its + / check),
                   'cf-search', 'cf-obj-<slug>', 'cf-obj-<slug>-switch', 'cf-field-<slug>', 'cf-field-<slug>-presets',
                   'cf-field-tip', 'cf-preset-tip', 'cf-back', 'cf-review' */
  function customizeFieldsModal(o){
    o = o || {};
    var added = o.added || [], off = o.off || [], ex = o.expanded || null;
    var tipFor = o.presetTip ? (typeof o.presetTip === 'string' ? { id: o.presetTip } : o.presetTip) : null;
    var plist = o.presets || PRESETS, tipHtml = '';
    var presets = plist.map(function(p){
      var on = added.indexOf(p.id) >= 0;
      return '<button class="xb-st-tp' + (on ? ' is-on' : '') + '"' + t(attr(o, 'cf-preset-' + p.id, 'cf-preset-' + p.id)) + '><div class="xb-st-tp__in"><div class="xb-st-tp__main">' +
        '<div class="xb-st-tp__h"><h3>' + p.name + '</h3><span class="xb-st-tag xb-st-tag--n">' + p.fields + ' fields</span></div>' +
        (p.unlocks ? '<div class="xb-st-tp__un">' + I('unlock') + '<p><i>' + p.unlocks + '</i></p></div>' : '') +
        '<p class="xb-st-tp__d">' + p.desc + '</p></div>' +
        '<span class="xb-st-tp__ind"' + t(attr(o, 'cf-add-' + p.id, 'cf-add-' + p.id)) + '>' + I(on ? 'check' : 'add') + '</span></div></button>';
    }).join('');
    if(tipFor){
      /* the column clips its list, so the tooltip is drawn on the column itself at the card's centre line */
      var top = tipFor.top != null ? tipFor.top : (PRESET_TIP_TOP[tipFor.id] || 0) - (o.presetScroll || 0);
      tipHtml = '<div class="xb-st-tipwrap xb-st-tipwrap--cf" style="top:' + top + 'px">' + fieldsTip(tipFor.groups || DP_PRESET_TIP[tipFor.id] || DP_PRESET_TIP['co-market'], 'xb-st-tip--r', attr(o, 'cf-preset-tip', 'cf-preset-tip')) + '</div>';
    }
    var leaf = function(f){
      var st = f[1] || 'off', id = 'cf-field-' + slug(f[0]);
      var tags = (f[2] ? '<span class="xb-st-tag xb-st-tag--n">Required for object</span>' : '') +
        (f[3] ? '<span class="xb-st-tag xb-st-tag--i xb-st-tag--pre"' + t(attr(o, id + '-presets', id + '-presets')) + '>' + I('slider') + f[3] + ' Presets' +
          (o.fieldTip === f[0] ? '<span class="xb-st-tip xb-st-tip--t"' + t(attr(o, 'cf-field-tip', 'cf-field-tip')) + '>' + (f[4] || ['Account Map', 'Co-Market', 'Co-Sell', 'Pipeline Map', 'Refer']).map(function(n){ return '<span>\u2022 ' + n + '</span>'; }).join('') + '</span>' : '') +
          '</span>' : '');
      return '<div class="xb-st-lf"' + t(attr(o, id, id)) + '><span class="xb-st-cb__box' + (st === 'on' ? ' is-on' : st === 'req' ? ' is-lock' : '') + '"></span><span class="xb-st-lf__l">' + f[0] + '</span>' +
        (tags ? '<span class="xb-st-lf__tags">' + tags + '</span>' : '') + '</div>';
    };
    var objs = (o.objects || SYNC_OBJECTS).map(function(ob){
      var isEx = ex && ex.name === ob[0], isOff = off.indexOf(ob[0]) >= 0;
      return '<div class="xb-st-sb2' + (isEx ? ' is-open' : '') + '"' + t(attr(o, 'cf-obj-' + slug(ob[0]), 'cf-obj-' + slug(ob[0]))) + '><div class="xb-st-sb2__row"><span class="xb-st-sb2__t">' + I('chevron-right') + '<h2>' + ob[0] + '</h2></span>' +
        (ob[1] != null && !isOff ? '<span class="xb-st-sb2__n">' + ob[1] + (ob[1] === 1 ? ' field' : ' fields') + '</span>' : '') +
        '<span class="xb-st-sb2__sw' + (ob[2] ? '' : ' is-locked') + '"' + t(attr(o, 'cf-obj-' + slug(ob[0]) + '-switch', 'cf-obj-' + slug(ob[0]) + '-switch')) + '>' + sw(!isOff) + '</span></div>' +
        (isEx ? '<div class="xb-st-sb2__leafs">' + (ex.fields || DP_ACCOUNT_FIELDS).map(leaf).join('') + '</div>' : '') + '</div>';
    }).join('');
    var brs = '<div class="xb-st-cf__brs"' + (ex && ex.scroll ? ' style="transform:translateY(-' + ex.scroll + 'px)"' : '') + '>' + objs + '</div>';
    return '<div class="xb-overlay xb-st-ov2' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-bm xb-st-bm--cf' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'cf-modal', 'cf-modal')) + '>' +
        '<span class="xb-st-bm__x"' + t(attr(o, 'cf-close', 'cf-close')) + '>' + I('xmark') + '</span>' +
        '<div class="xb-st-bm__h xb-st-bm__h--row"><h3>Customize Fields</h3></div>' +
        '<div class="xb-st-cf">' +
          '<div class="xb-st-cf__tpl"><div class="xb-st-cf__clip"><div' + (o.presetScroll ? ' style="transform:translateY(-' + o.presetScroll + 'px)"' : '') + '>' +
            '<h2>Data Presets</h2><p>Quickly add data that corresponds to direct use cases and Crossbeam functionality.</p>' +
            '<div class="xb-st-cf__list">' + presets + '</div></div></div>' + tipHtml + '</div>' +
          '<div class="xb-st-cf__tree"><div class="xb-st-cf__th">' +
            '<div class="xb-st-cf__tt"><h2>All Data</h2><span>' + (o.selected || 112) + '<span class="xb-st-sl">/</span>' + (o.limit || 125) + ' fields selected</span></div>' +
            '<p>Unsyncing fields may affect existing reports or filters.</p>' +
            '<div class="xb-st-in"' + t(attr(o, 'cf-search', 'cf-search')) + '>' + I('search') + (o.search ? '<span>' + o.search + '</span>' : '<span class="is-ph">Search</span>') + '</div></div>' +
            brs + '</div>' +
        '</div>' +
        '<div class="xb-st-cf__f">' + B('Go Back', { size: 'lg', kind: 'n-fill', icon: 'arrow-left', t: attr(o, 'cf-back', 'cf-back') }) + B('Review Fields', { size: 'lg', kind: 'primary', t: attr(o, 'cf-review', 'cf-review') }) + '</div>' +
      '</div>';
  }

  /* Review Fields modal: opens from Review Fields; its Sync Now button is the "Sync Now" step of the
     attribution-setup tour. Not in the live capture: layout and copy from Navattic attribution-setup/07,
     Bitts modal + field tree styles from the live app.
     o.count 112 (title "Review 112 Fields")  o.objects (default FIELD_SYNC)  o.anim
     o.t defaults: 'rf-modal', 'rf-close', 'rf-customize', 'rf-sync-now' */
  function reviewFieldsModal(o){
    o = o || {};
    return '<div class="xb-overlay xb-st-ov2' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-bm xb-st-bm--rf' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'rf-modal', 'rf-modal')) + '>' +
        '<span class="xb-st-bm__x"' + t(attr(o, 'rf-close', 'rf-close')) + '>' + I('xmark') + '</span>' +
        '<div class="xb-st-bm__h"><h3>Review ' + (o.count || 112) + ' Fields</h3></div>' +
        '<div class="xb-st-rf"><p>These are the fields we\'d like to sync into Crossbeam.<br>If you want to edit this further you can customize below.</p>' +
          '<div class="xb-st-rf__box">' + fieldTree(o.objects || FIELD_SYNC, 'xb-st-rt--bare') + '</div></div>' +
        '<div class="xb-st-rf__f">' + B('Customize', { size: 'lg', kind: 'n-fill', t: attr(o, 'rf-customize', 'rf-customize') }) + B('Sync Now', { size: 'lg', kind: 'primary', t: attr(o, 'rf-sync-now', 'rf-sync-now') }) + '</div>' +
      '</div>';
  }

  /* ============================================================
     8. CROSSBEAM FOR SALES: CO-SELLING TEMPLATES (PAM side)
     Crossbeam for Sales is not in the live org capture (the /co-sell snapshots
     came back empty), so these screens are built from the Navattic images
     cosell-automation/02-08 (1160x861 at pixel ratio 1). Full 1280x800 canvas,
     no Crossbeam sidebar. Colours that have no Bitts token are literal in
     css/xb/settings.css with a comment naming the image.
     ============================================================ */
  var CFS_QUESTIONS = [
    { text: 'Who is/was your champion?' }, { text: 'Who is/was your economic buyer?' },
    { text: 'Do you know if they\'re looking into vendors in our space?' },
    { text: 'Can you share info about the procurement process? Blockers?' },
    { text: 'Can we help you with anything as we progress our deal?' }
  ];
  /* Context step copy: 'fill' = image 07 (before adding), 'questions' = image 08 (after adding) */
  var CFS_CONTEXT = {
    fill: { hint: '* We suggest adding 2-4 steps that your sales team should provide context for.', head: 'Fill in the blank about your account:',
      items: ['My main point of contact is:', 'We are currently at this stage:', 'The additional context I\'d like to share:'] },
    questions: { hint: '* We suggest adding 2-4 questions that your sales team should provide context for.', head: 'Give our partners some context. You should write about:',
      items: ['Who are your main points of contact?', 'How far along are you in your deal?', 'Any other context on your deal you\u2019d like to share?'] }
  };
  var CFS_PARTNERS = ['AcmeCo', 'AWS', 'Bozala', 'Holver', 'Microsoft', 'Salesforce', 'Surfzer', 'Yaarde'];
  var CFS_USER = { name: 'Matt Brewer', initials: 'MB', email: 'matt.brewer@crowdblossom.com' };

  /* Crossbeam for Sales top bar (logo, avatar, Crossbeam app button). o.user { initials }, o.t { 'cfs-avatar' } */
  function cfsHeader(o){
    o = o || {};
    var u = o.user || CFS_USER;
    return '<header class="xb-cfs-top"><div class="xb-cfs-logo"><img src="' + MARK + '" alt=""><span><b>Crossbeam</b><em>for Sales</em></span></div>' +
      '<div class="xb-cfs-top__r"><span class="xb-cfs-av"' + t(attr(o, 'cfs-avatar', 'cfs-avatar')) + '><span>' + u.initials + '</span><img src="' + L('crowdblossom.svg') + '" alt=""></span>' +
        '<i class="xb-cfs-top__div"></i><span class="xb-cfs-app"><img src="' + MARK + '" alt=""></span></div></header>';
  }
  /* Avatar menu (image 02), positioned under the header avatar on the 1280x800 canvas; lay it over any
     Crossbeam for Sales page. o.user { name, initials, email }  o.org 'CrowdBlossom'
     o.t defaults: 'cfs-menu', 'cfs-menu-<slug>' per item (e.g. 'cfs-menu-co-selling-templates') */
  function cfsAvatarMenu(o){
    o = o || {};
    var u = o.user || CFS_USER;
    var item = function(icon, label){ return '<div class="xb-cfs-mi"' + t(attr(o, 'cfs-menu-' + slug(label), 'cfs-menu-' + slug(label))) + '>' + I(icon) + '<span>' + label + '</span></div>'; };
    return '<div class="xb-cfs-menu' + (o.anim ? ' xb-anim-fade' : '') + '"' + t(attr(o, 'cfs-menu', 'cfs-menu')) + '>' +
      '<div class="xb-cfs-menu__me"><span class="xb-cfs-menu__av">' + u.initials + '</span><div><b>' + u.name + '</b><p>' + u.email + '</p><span class="xb-cfs-btn xb-cfs-btn--sm">View or Edit Profile</span></div></div>' +
      '<i class="xb-cfs-menu__div"></i>' +
      '<div class="xb-cfs-menu__org"><img src="' + L('crowdblossom.svg') + '" alt=""><div><b>' + (o.org || 'CrowdBlossom') + '</b><p>Switch Organizations</p></div>' + I('fa-solid-rotate') + '</div>' +
      item('fa-solid-gear', 'Settings') + item('fa-solid-book', 'Co-Selling Templates') + item('fa-solid-list', 'My Saved Lists') + item('fa-solid-users', 'Manage Users') +
      '<i class="xb-cfs-menu__div"></i>' + item('fa-solid-arrow-down', 'Get Chrome Extension') +
      '<i class="xb-cfs-menu__div"></i>' + item('fa-solid-arrow-right-from-bracket', 'Logout') +
    '</div>';
  }
  function cfsToggle(on){ return '<span class="xb-cfs-tg' + (on ? ' is-on' : '') + '"><i></i></span>'; }

  /* Co-Selling Templates editor (Crossbeam for Sales > avatar > Co-Selling Templates), full canvas.
     o.step       'questions' (default) | 'context'
     o.questions  [{ text, sub }] (default CFS_QUESTIONS; sub defaults to 'Default Question allowed for All Partners')
     o.added      { text, sub } extra question appended (e.g. after Add a new question: see A.settings.CFS_ADDED)
     o.allowCustom true (Allow custom questions toggle)
     o.context    'fill' (image 07, default) | 'questions' (image 08) | { hint, head, items }
     o.contextAdded  string appended to the context items (e.g. 'What is their buying timeline?')
     o.scroll     px the page is scrolled (the canvas shows about 4 question cards; 120 reveals a 6th)
     o.modal      null | addQuestionModal options object (renders the Add a new question modal over the page)
     o.menu       true (or a cfsAvatarMenu options object) renders the avatar menu open
     o.t defaults: 'cfs-step-questions', 'cfs-step-context', 'cfs-add-question', 'cfs-allow-custom',
                   'cfs-q-<n>' (card, 0-based), 'cfs-q-<n>-edit', 'cfs-q-<n>-delete', 'cfs-ctx-<n>', 'cfs-ctx-add',
                   'cfs-continue', 'cfs-go-back', 'cfs-save' */
  function coSellingTemplatesPage(o){
    o = o || {};
    var step = o.step || 'questions';
    var steps = '<div class="xb-cfs-steps">' +
      '<div class="xb-cfs-step' + (step === 'questions' ? ' is-on' : '') + '"' + t(attr(o, 'cfs-step-questions', 'cfs-step-questions')) + '><i>1</i><span>Add questions to ask partners</span></div>' +
      '<div class="xb-cfs-step' + (step === 'context' ? ' is-on' : '') + '"' + t(attr(o, 'cfs-step-context', 'cfs-step-context')) + '><i>2</i><span>Add context to provide to partners</span></div></div>';
    var body, foot;
    if(step === 'context'){
      var c = typeof o.context === 'object' && o.context ? o.context : CFS_CONTEXT[o.context || 'fill'];
      var items = c.items.concat(o.contextAdded ? [o.contextAdded] : []);
      body = '<div class="xb-cfs-ctx"><h2 class="xb-cfs-h2">What should your sales team inform the partner about?</h2><p class="xb-cfs-hint">' + c.hint + '</p>' +
        '<div class="xb-cfs-ctx__box"><h3>' + c.head + '</h3>' + items.map(function(it, i){
          return '<div class="xb-cfs-ctx__it"' + t(attr(o, 'cfs-ctx-' + i, 'cfs-ctx-' + i)) + '><span>' + it + '</span>' + I('fa-regular-trash-can') + '</div>';
        }).join('') + '<span class="xb-cfs-btn xb-cfs-btn--add"' + t(attr(o, 'cfs-ctx-add', 'cfs-ctx-add')) + '>' + I('fa-solid-plus') + 'Add</span></div></div>';
      foot = '<span class="xb-cfs-btn xb-cfs-btn--ft"' + t(attr(o, 'cfs-go-back', 'cfs-go-back')) + '>Go back</span><span class="xb-cfs-pbtn"' + t(attr(o, 'cfs-save', 'cfs-save')) + '>Save Changes</span>';
    } else {
      var qs = (o.questions || CFS_QUESTIONS).concat(o.added ? [o.added] : []);
      body = '<div class="xb-cfs-qh"><h2 class="xb-cfs-h2">What should your sales team ask partners?</h2><span class="xb-cfs-btn xb-cfs-btn--q"' + t(attr(o, 'cfs-add-question', 'cfs-add-question')) + '>' + I('fa-solid-plus') + 'Add a question</span></div>' +
        '<div class="xb-cfs-allow"' + t(attr(o, 'cfs-allow-custom', 'cfs-allow-custom')) + '>' + cfsToggle(o.allowCustom !== false) + '<span>Allow custom questions</span>' + I('fa-regular-circle-question') + '</div>' +
        qs.map(function(q, i){
          return '<div class="xb-cfs-q"' + t(attr(o, 'cfs-q-' + i, 'cfs-q-' + i)) + '><div class="xb-cfs-q__t"><b>' + q.text + '</b><p>' + (q.sub || 'Default Question allowed for All Partners') + '</p></div>' +
            '<span class="xb-cfs-btn xb-cfs-btn--edit"' + t(attr(o, 'cfs-q-' + i + '-edit', 'cfs-q-' + i + '-edit')) + '>Edit</span><span class="xb-cfs-del"' + t(attr(o, 'cfs-q-' + i + '-delete', 'cfs-q-' + i + '-delete')) + '>' + I('fa-solid-trash') + '</span></div>';
        }).join('');
      foot = '<span></span><span class="xb-cfs-pbtn"' + t(attr(o, 'cfs-continue', 'cfs-continue')) + '>Continue</span>';
    }
    return '<div class="xb-cfs">' + cfsHeader(o) +
      '<div class="xb-cfs-body"><div class="xb-cfs-col"' + (o.scroll ? ' style="transform:translateY(-' + o.scroll + 'px)"' : '') + '>' +
        '<p class="xb-cfs-kicker">Help your sales team effectively co-sell with partners</p><h1 class="xb-cfs-title">Create your sales team\'s Co-Selling Templates</h1>' +
        steps + body + '</div></div>' +
      '<footer class="xb-cfs-foot"><div>' + foot + '</div></footer>' +
      (o.menu ? cfsAvatarMenu(o.menu === true ? o : o.menu) : '') +
      (o.modal ? addQuestionModal(o.modal) : '') +
    '</div>';
  }

  /* Add a new question modal (images 04, 05). Rendered by coSellingTemplatesPage({ modal: {...} }).
     o.text      '' | typed question (characters left = 110 - length; image 04 shows 71 left for a 39-character question)
     o.partners  [] chosen partner names (e.g. ['Holver'])
     o.open      true: the partner select is open (list of o.options, default CFS_PARTNERS; chosen ones ticked).
                 Not shown in the Navattic capture: built to match the select's own styling.
     o.t defaults: 'aq-modal', 'aq-close', 'aq-text', 'aq-partners', 'aq-opt-<slug>', 'aq-clear', 'aq-reset', 'aq-add' */
  function addQuestionModal(o){
    o = o || {};
    var text = o.text || '', chosen = o.partners || [];
    var left = 110 - text.length;
    var sel = chosen.length
      ? chosen.map(function(p){ return '<span class="xb-cfs-chip">' + p + '<i>\u00d7</i></span>'; }).join('') + '<span class="xb-cfs-sel__x"' + t(attr(o, 'aq-clear', 'aq-clear')) + '>' + I('fa-solid-xmark') + '</span>'
      : '<span class="xb-cfs-sel__ph">Select Partners...</span>';
    var list = o.open ? '<div class="xb-cfs-dd' + (o.anim ? ' xb-anim-fade' : '') + '"' + t(attr(o, 'aq-options', 'aq-options')) + '>' + (o.options || CFS_PARTNERS).map(function(p){
      return '<div class="xb-cfs-dd__o' + (chosen.indexOf(p) >= 0 ? ' is-on' : '') + '"' + t(attr(o, 'aq-opt-' + slug(p), 'aq-opt-' + slug(p))) + '>' + p + '</div>';
    }).join('') + '</div>' : '';
    return '<div class="xb-cfs-mask' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-cfs-modal' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'aq-modal', 'aq-modal')) + '>' +
        '<div class="xb-cfs-modal__h"><h3>Add a new question</h3><span' + t(attr(o, 'aq-close', 'aq-close')) + '>' + I('fa-solid-xmark') + '</span></div>' +
        '<div class="xb-cfs-modal__b">' +
          '<label class="xb-cfs-lbl">Write the question<small>' + left + ' characters left</small></label>' +
          '<div class="xb-cfs-in' + (o.focus === 'text' ? ' is-focus' : '') + '"' + t(attr(o, 'aq-text', 'aq-text')) + '>' + text + '</div>' +
          '<label class="xb-cfs-lbl xb-cfs-lbl--2">Limit to specific partners<small>Optional</small></label>' +
          '<div class="xb-cfs-selwrap"><div class="xb-cfs-sel' + (o.open ? ' is-focus' : '') + '"' + t(attr(o, 'aq-partners', 'aq-partners')) + '>' + sel + '</div>' + list + '</div>' +
          '<p class="xb-cfs-info">' + I('fa-solid-circle-info') + 'No partners selected means the questions will be shown to your sales team for all partners.</p>' +
        '</div>' +
        '<div class="xb-cfs-modal__f"><span class="xb-cfs-btn xb-cfs-btn--reset"' + t(attr(o, 'aq-reset', 'aq-reset')) + '>Reset</span><span class="xb-cfs-pbtn xb-cfs-pbtn--add"' + t(attr(o, 'aq-add', 'aq-add')) + '>Add</span></div>' +
      '</div>';
  }
  /* the question the cosell-automation tour adds (image 04/05). sub: inferred from the default
     questions' wording, the Navattic capture does not show the list after Add. */
  var CFS_ADDED = { text: 'Are there any gaps in their tech stack?', sub: 'Question allowed for Holver' };

  /* ============================================================
     9. CONNECT A DATA SOURCE: DATA PRESETS WIZARD + MICROSOFT DYNAMICS
     The connection wizard is only reachable by starting a real CRM connection, so these
     screens follow the Navattic captures data-presets/03-07 and connect-dynamics/04-05
     (layout, copy, sizes measured from the full-res PNGs at pixel ratio 2), drawn with the
     live app's Bitts modal, radio-card, checkbox, tag, tooltip and button styles and tokens.
     Microsoft's own sign-in / consent page is not part of this module: the demo renders
     that screen (another area) between connectModal({ step: 'intro' }) and step 'done'.
     ============================================================ */
  /* Font Awesome 6 Free solid (cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/solid/):
     the trust screen's filled status glyphs and its building + shield illustration */
  window.XB_ICONS['fa-solid-circle-check'] = window.XB_ICONS['fa-solid-circle-check'] || [512, 512, 'M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z'];
  window.XB_ICONS['fa-solid-circle-xmark'] = window.XB_ICONS['fa-solid-circle-xmark'] || [512, 512, 'M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z'];
  window.XB_ICONS['fa-solid-clock'] = window.XB_ICONS['fa-solid-clock'] || [512, 512, 'M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z'];
  window.XB_ICONS['fa-solid-building-shield'] = window.XB_ICONS['fa-solid-building-shield'] || [576, 512, 'M0 48C0 21.5 21.5 0 48 0H336c26.5 0 48 21.5 48 48V207l-42.4 17H304 272c-8.8 0-16 7.2-16 16v32 24.2V304c0 .9 .1 1.7 .2 2.6c2.3 58.1 24.1 144.8 98.7 201.5c-5.8 2.5-12.2 3.9-18.9 3.9H240V432c0-26.5-21.5-48-48-48s-48 21.5-48 48v80H48c-26.5 0-48-21.5-48-48V48zM80 224c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V240c0-8.8-7.2-16-16-16H80zm80 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V240c0-8.8-7.2-16-16-16H176c-8.8 0-16 7.2-16 16zM64 112v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H80c-8.8 0-16 7.2-16 16zM176 96c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H176zm80 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H272c-8.8 0-16 7.2-16 16zM423.1 225.7c5.7-2.3 12.1-2.3 17.8 0l120 48C570 277.4 576 286.2 576 296c0 63.3-25.9 168.8-134.8 214.2c-5.9 2.5-12.6 2.5-18.5 0C313.9 464.8 288 359.3 288 296c0-9.8 6-18.6 15.1-22.3l120-48zM527.4 312L432 273.8V461.7c68.2-33 91.5-99 95.4-149.7z'];

  var SRC_NAMES = { salesforce: 'Salesforce', hubspot: 'HubSpot', dynamics: 'Microsoft Dynamics' };
  /* trust screen copy (Navattic data-presets/03) */
  var TRUST = [
    ['ok', 'fa-solid-circle-check', 'What we\'ll do', ['Sync only the data you choose', 'Find matches with your partners']],
    ['no', 'fa-solid-circle-xmark', 'What we\'ll never do', ['Manipulate or change your data', 'Automatically share data with partners', 'Sell your data to 3rd party services']],
    ['later', 'fa-solid-clock', 'What you\'ll do later', ['Define your segments (like Customers)', 'Analyze matches &amp; build tactical reports']]
  ];
  function xClose(tid){ return '<span class="xb-st-bm__x"' + t(tid) + '>' + I('xmark') + '</span>'; }

  /* Connect modal over the Data Sources page.
     o.source  'salesforce' (default) | 'hubspot' | 'dynamics'
     o.step    'trust'  "Trust is our business": what we will / won't do, sandbox checkbox, Connect <Source> (data-presets/03)
               'intro'  Dynamics "To begin, you'll need to connect..." with Connect Microsoft Dynamics (connect-dynamics/04)
               'done'   "You're all set" after authorizing, with Close (connect-dynamics/05)
     o.sandbox true: "I am connecting to a sandbox environment" ticked
     o.anim
     o.t defaults: 'dp-modal', 'dp-close', 'dp-sandbox', 'dp-connect' (trust); 'ds-<source>-connect' (intro);
                   'ds-<source>-done' (Close button on done) */
  function connectModal(o){
    o = o || {};
    var src = o.source || 'salesforce', name = SRC_NAMES[src] || 'Salesforce', step = o.step || 'trust';
    var head, body = '', foot, cls;
    if(step === 'trust'){
      cls = 'xb-st-cm--trust';
      head = '<div class="xb-st-cm__ill">' + I('fa-solid-building-shield') + '</div><h3>Trust is our business</h3>' +
        '<p class="xb-st-cm__d xb-st-cm__d--l">You have full control over what data we have access to, and you can change this at any time.</p>';
      body = '<div class="xb-st-trust">' + TRUST.map(function(b){
        return '<div class="xb-st-trust__b is-' + b[0] + '"><h4>' + I(b[1]) + '<span>' + b[2] + '</span></h4><ul>' + b[3].map(function(li){ return '<li>' + li + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' +
        '<label class="xb-st-cb xb-st-cm__sb' + (o.sandbox ? ' is-on' : '') + '"' + t(attr(o, 'dp-sandbox', 'dp-sandbox')) + '><span class="xb-st-cb__box"></span><span class="xb-st-cb__l">I am connecting to a sandbox environment</span></label>';
      foot = B('Connect ' + name, { size: 'lg', kind: 'primary', cls: 'xb-st-b--block', t: attr(o, 'dp-connect', 'dp-connect') });
    } else if(step === 'intro'){
      cls = 'xb-st-cm--logo';
      head = '<img class="xb-st-cm__logo" src="' + L('ds-' + src + '.svg') + '" alt="' + name + '">' +
        '<p class="xb-st-cm__d">To begin, you\u2019ll need to connect to ' + name + ' and choose the instance you\u2019d like to use. Don\'t worry, you can always update these settings later.</p>';
      foot = B('Connect ' + name, { size: 'lg', kind: 'primary', cls: 'xb-st-b--block', t: attr(o, 'ds-' + src + '-connect', 'ds-' + src + '-connect') });
    } else {
      cls = 'xb-st-cm--logo';
      head = '<img class="xb-st-cm__logo" src="' + L('ds-' + src + '.svg') + '" alt="' + name + '"><h3 class="xb-st-cm__h4">You\'re all set</h3>' +
        '<p class="xb-st-cm__d xb-st-cm__d--s">Your ' + name + ' connection has been established and we\'re kicking off your first data sync. We\'ll let you know via email when the data is ready or if we encounter any issues.</p>';
      foot = B('Close', { size: 'lg', kind: 'n-outline', cls: 'xb-st-b--block', t: attr(o, 'ds-' + src + '-done', 'ds-' + src + '-done') });
    }
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-bm xb-st-cm ' + cls + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'dp-modal', step === 'trust' ? 'dp-modal' : 'ds-' + src + '-modal')) + '>' +
        xClose(attr(o, 'dp-close', step === 'trust' ? 'dp-close' : 'ds-' + src + '-close')) +
        '<div class="xb-st-cm__h">' + head + '</div>' + body + '<div class="xb-st-cm__f">' + foot + '</div>' +
      '</div>';
  }

  /* "Let's get syncing" sync choice (Navattic data-presets/04-06). Field lists for the hover tooltips:
     Recommended from the capture (05); Required's two fields are not shown in any capture (a guess:
     the Account fields tagged Required for object). Counts and lists are options. */
  var SYNC_CHOICES = [
    { id: 'required', label: 'Required', tag: ['warn', 'Limited Functionality'], count: '2 fields', desc: 'We can\'t match you with any partners without this data',
      fields: [['Account', ['Account Name', 'Account Website']]] },
    { id: 'recommended', label: 'Recommended', tag: ['info', 'Most Popular'], count: '19 fields', desc: 'The best option for unlocking value from our full range of features',
      fields: [['Account', ['Account Name', 'Account Type', 'Billing Country', 'Account Website', 'Industry', 'Employees', 'Owner ID', 'Created Date', 'D-U-N-S Number']],
        ['Opportunity', ['Stage', 'Amount', 'Close Date', 'Closed', 'Won', 'Created Date']], ['User', ['Full Name', 'Email']], ['Contact', ['Full Name', 'Email']]] },
    { id: 'custom', label: 'Custom', count: 'up to 125 fields', desc: 'Define a custom selection of your data' }
  ];
  /* Bitts tooltip listing fields by object (preset / sync-choice hovers) */
  function fieldsTip(groups, cls, tid){
    return '<div class="xb-st-tip ' + (cls || '') + '"' + t(tid) + '>' + groups.map(function(g){
      return '<b>' + g[0] + '</b>' + g[1].map(function(f){ return '<span>\u2022 ' + f + '</span>'; }).join('');
    }).join('') + '</div>';
  }
  /* o.source 'salesforce'  o.choice 'recommended' (selected radio; null = none)  o.hover null | 'required' | 'recommended'
     (fields tooltip open beside the modal)  o.choices (default SYNC_CHOICES; Custom's count uses the org limit, 125 in
     the live app; the Navattic capture said "up to 100 fields")  o.anim
     o.t defaults: 'dp-modal', 'dp-close', 'dp-opt-<id>' (row), 'dp-opt-<id>-fields' (count tag, the hover target),
                   'dp-tip' (tooltip), 'dp-continue' */
  var SYNC_TOP = 138;
  function syncChoiceModal(o){
    o = o || {};
    var src = o.source || 'salesforce', choice = o.choice === undefined ? 'recommended' : o.choice;
    var ch = o.choices || SYNC_CHOICES;
    var rows = ch.map(function(c, i){
      var on = c.id === choice;
      return '<div class="xb-st-rc' + (on ? ' is-on' : '') + (i === 0 ? ' is-first' : '') + (i === ch.length - 1 ? ' is-last' : '') + '"' + t(attr(o, 'dp-opt-' + c.id, 'dp-opt-' + c.id)) + '>' +
        '<span class="xb-st-rc__r"></span><div class="xb-st-rc__m"><div class="xb-st-rc__l"><span>' + c.label + '</span>' +
          (c.tag ? '<span class="xb-st-tag xb-st-tag--sm xb-st-tag--' + c.tag[0] + '">' + c.tag[1] + '</span>' : '') +
          '<span class="xb-st-rc__n' + (c.fields ? ' xb-st-tag xb-st-tag--sm xb-st-tag--n' : '') + '"' + t(attr(o, 'dp-opt-' + c.id + '-fields', 'dp-opt-' + c.id + '-fields')) + '>' + c.count + '</span></div>' +
          '<p>' + c.desc + '</p></div></div>';
    }).join('');
    var hov = o.hover && ch.filter(function(c){ return c.id === o.hover && c.fields; })[0];
    var tip = '';
    if(hov){
      /* beside the modal's right edge (modal 490 wide at left 395, top SYNC_TOP), centred on the hovered row
         (rows start 273px below the modal top, 59px each, as in data-presets/05) */
      var idx = ch.indexOf(hov), mid = SYNC_TOP + 273 + idx * 59 + 29;
      tip = '<div class="xb-st-tipwrap" style="left:893px;top:' + mid + 'px">' + fieldsTip(hov.fields, 'xb-st-tip--r', attr(o, 'dp-tip', 'dp-tip')) + '</div>';
    }
    return '<div class="xb-overlay' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<div class="xb-st-bm xb-st-cm xb-st-cm--sync' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'dp-modal', 'dp-modal')) + '>' +
        xClose(attr(o, 'dp-close', 'dp-close')) +
        '<div class="xb-st-cm__h"><span class="xb-st-cm__src"><img src="' + ROOT + 'assets/app/salesforce-cloud.svg" alt="">' + '<i>' + I('check') + '</i></span>' +
          '<h3>Let\'s get syncing</h3><p class="xb-st-cm__d">We\'ll let you review the selected data before we sync anything. Don\'t worry, you can always change this later.</p></div>' +
        '<div class="xb-st-cm__q">What do you want to sync in?</div><div class="xb-st-rcg">' + rows + '</div>' +
        '<div class="xb-st-cm__f">' + B('Continue', { size: 'lg', kind: 'primary', cls: 'xb-st-b--block', off: !choice, t: attr(o, 'dp-continue', 'dp-continue') }) + '</div>' +
      '</div>' + tip;
  }
  /* the Recommended preset's 19 fields as the Review modal shows them (data-presets/07, 18) */
  var PRESET_REVIEW = [
    ['Account', [['Account Name', 1], ['Account Type'], ['Account Website', 1], ['Billing Country'], ['Created Date'], ['D-U-N-S Number'], ['Employees'], ['Industry'], ['Owner ID']]],
    ['Contact', [['Email', 1], ['Full Name']]],
    ['Opportunity', [['Amount'], ['Close Date'], ['Closed'], ['Created Date'], ['Stage'], ['Won']]],
    ['User', [['Email', 1], ['Full Name']]]
  ];
  /* Microsoft Dynamics Field Sync objects (Navattic connect-dynamics/08 shows them collapsed; fields not captured) */
  var DYN_FIELD_SYNC = [['accounts', null], ['contacts', null], ['leads', null], ['opportunities', null], ['systemusers', null]];

  /* Customize Fields for a new connection (data-presets/09-17): five objects, 23 / 100 in the capture.
     The live org shows eight objects (SYNC_OBJECTS) and a 125-field limit; use these for the presets tour. */
  var DP_OBJECTS = [['Account', 9, true], ['Contact', 2, true], ['Lead', 4, true], ['Opportunity', 6, true], ['User', 2, true]];
  /* after switching User off (data-presets/17): Account and Opportunity locked by the remaining presets */
  var DP_OBJECTS_USER_OFF = [['Account', 9], ['Contact', 1, true], ['Lead', 1, true], ['Opportunity', 7], ['User', null, true]];
  /* Account expanded (data-presets/14): [field, state 'on'|'off'|'req' (ticked, locked), required tag, presets count] */
  var DP_ACCOUNT_FIELDS = [['# of Users'], ['Account Description'], ['Account Fax'], ['Account ID'], ['Account Name', 'req', 1, 5], ['Account Number'],
    ['Account Phone'], ['Account Rating'], ['Account Site'], ['Account Source'], ['Account Type'], ['Account Type', 'on', 0, 5], ['Account Website', 'req', 1, 5], ['Active'], ['Annual Revenue']];
  /* Co-Market preset hover (data-presets/11) */
  var DP_PRESET_TIP = { 'co-market': [['Account', ['Account Name', 'Account Type', 'D-U-N-S Number', 'Account Website', 'Billing Country', 'Industry', 'Employees', 'Created Date']],
    ['Opportunity', ['Amount', 'Stage', 'Closed', 'Won', 'Created Date', 'Close Date']]] };
  /* tooltip top (px from the Data Presets column top) per default preset card, measured on the gallery render */
  var PRESET_TIP_TOP = { 'account-map': 142, 'co-market': 254, 'pipeline-map': 375, 'co-sell': 505, 'refer': 617 };

  /* ============================================================
     10. CROSSBEAM COPILOT FOR GONG SETTINGS DRAWER
     (Integrations > Gong > Settings). Live snapshot gong-settings, Oct 2026.
     ============================================================ */
  var GONG_MY_POPS = [['Customers', true], ['Open Opportunities', true], ['Prospects', true], ['ABM List', true], ['AMER Customers', true], ['AMER Prospects', true],
    ['APAC Customers', true], ['EMEA Customers', true], ['Enterprise Accounts', false], ['Event List - Test', false], ['Expansion Opportunities', true], ['LATAM Customers', true],
    ['Leads - MQLs for partners test', false], ['New Business Open Opps - EMEA', false], ['Open Opps - EMEA', false], ['Product Test - onboarding services', false],
    ['SaaS Las Vegas Conference Attendees \'26', true], ['Source: Hubspot - Customers', true], ['Source: Hubspot - Prospects', true], ['Source: MSD - Customers', true],
    ['Target Accounts - EMEA', false], ['Target Open Opps - EMEA', false], ['Teset', false], ['Test', false], ['Test CSV pop', false], ['Tier A accounts', false],
    ['Whitespace Opportunities', false], ['name', false]];
  /* [name, tag, checkbox 'on'|'some'|'off', Reset to default shown] */
  var GONG_PARTNERS = [['AcmeCo', 'offline', 'on'], ['AWS', 'odp', 'on'], ['Bozala', '', 'some', 1], ['Holver', '', 'on', 1], ['Microsoft', 'odp', 'on'],
    ['Salesforce', 'odp', 'on'], ['Surfzer', '', 'on', 1], ['Yaarde', '', 'on', 1]];
  /* o.ingestion   Gong Activity ingestion switch (default true)
     o.lastPushed  'Oct 14, 2026 at 2:13 PM'   o.status 'active' | 'notsyncing'
     o.myPops      [[label, checked]] My Populations (default GONG_MY_POPS, live)
     o.partnerPops [[label, checked]] Partner Populations default settings (default all four checked, live)
     o.partners    [[name, tag 'offline'|'odp'|'', 'on'|'some'|'off', resetShown]] (default GONG_PARTNERS, live)
     o.autoAdd     Add new partnerships automatically (default true)
     o.scroll      px the drawer body is scrolled (A.settings.GONG_SCROLL: partners 1000 shows Partner Populations)
     o.anim        slide in
     o.t defaults: 'gong-drawer', 'gong-close', 'gong-status', 'gong-reauthorize', 'gong-advanced', 'gong-ingestion',
                   'gong-my-<slug>', 'gong-pp-<slug>', 'gong-auto-add', 'gong-search', 'gong-partner-<slug>',
                   'gong-partner-<slug>-reset', 'gong-delete', 'gong-save' */
  var GONG_SCROLL = { top: 0, populations: 200, partners: 1000 };
  function gongDrawer(o){
    o = o || {};
    var my = o.myPops || GONG_MY_POPS;
    var pp = o.partnerPops || [['Customers', true], ['Open Opportunities', true], ['Prospects', true], ['Custom Populations', true]];
    var col = function(title, inner, tid){
      return '<div class="xb-st-col"' + t(tid) + '><div class="xb-st-col__h"><h6>' + title + '</h6><p>Collapse</p>' + I('chevron-down') + '</div>' + inner + '</div>';
    };
    var prow = function(p){
      var id = 'gong-partner-' + slug(p[0]);
      var tag = p[1] === 'offline' ? '<span class="xb-st-tag xb-st-tag--n xb-st-tag--ic">' + I('offline-partner') + 'Offline Partner</span>'
        : p[1] === 'odp' ? '<span class="xb-st-tag xb-st-tag--i xb-st-tag--ic">' + I('managed-offline-partner') + 'Open Data Partner</span>' : '';
      return '<div class="xb-st-dr__prow"' + t(attr(o, id, id)) + '>' + I('chevron-right') + '<span class="xb-st-cb__box' + (p[2] === 'on' ? ' is-on' : p[2] === 'some' ? ' is-some' : '') + '"></span><b>' + p[0] + '</b>' + tag +
        (p[3] ? B('Reset to default', { size: 'xs', kind: 'ghost', icon: 'cycle', cls: 'xb-st-b--reset', t: attr(o, id + '-reset', id + '-reset') }) : '') + '</div>';
    };
    var st = o.status || 'active';
    var body =
      '<section class="xb-st-gd__sec"><div class="xb-st-gd__hd">' +
        '<div class="xb-st-gd__row"><span>Status</span><span' + t(attr(o, 'gong-status', 'gong-status')) + '>' + badge(st) + '</span></div>' +
        '<div class="xb-st-gd__row"><span>Last pushed</span><b>' + (o.lastPushed || 'Oct 14, 2026 at 2:13 PM') + '</b></div>' +
        B('Re-authorize', { size: 'sm', kind: 'n-outline', icon: 'cycle', t: attr(o, 'gong-reauthorize', 'gong-reauthorize') }) +
        B('Advanced settings', { size: 'sm', kind: 'ghost', iconR: 'external-link', t: attr(o, 'gong-advanced', 'gong-advanced') }) +
      '</div></section>' +
      '<section class="xb-st-gd__sec"><div class="xb-st-swrow"' + t(attr(o, 'gong-ingestion-row', 'gong-ingestion-row')) + '><div><div class="xb-st-swrow__l">Gong Activity ingestion</div>' +
        '<div class="xb-st-swrow__d">Syncs partner mentions from Gong call transcripts to the Crossbeam Activity Timeline.</div></div>' + sw(o.ingestion !== false, attr(o, 'gong-ingestion', 'gong-ingestion')) + '</div></section>' +
      '<div class="xb-st-gd__cp"><h4>Control what data shows in Copilot</h4><p>This will affect all instances of Copilot and not count towards your record export limit</p>' +
        col('My Populations', '<div class="xb-st-col__c xb-st-cbs">' + my.map(function(p){ return cb(p[0], p[1], attr(o, 'gong-my-' + slug(p[0]), 'gong-my-' + slug(p[0]))); }).join('') + '</div>', attr(o, 'gong-my-pops', 'gong-my-pops')) +
        col('Partner Populations', '<div class="xb-st-col__c">' +
          '<h6 class="xb-st-dr__h6">Default settings</h6><p class="xb-st-dr__p">Editing this setting will affect the partners below</p>' +
          '<div class="xb-st-cbs xb-st-cbs--pp">' + pp.map(function(p){ return cb(p[0], p[1], attr(o, 'gong-pp-' + slug(p[0]), 'gong-pp-' + slug(p[0]))); }).join('') + '</div>' +
          '<div class="xb-st-dr__auto"><div><h6>Add new partnerships automatically</h6><p>New partners will be added to this integration using the default settings</p></div>' + sw(o.autoAdd !== false, attr(o, 'gong-auto-add', 'gong-auto-add')) + '</div>' +
          '<h6 class="xb-st-dr__h6 xb-st-dr__h6--mt">Partner-specific settings</h6>' +
          '<div class="xb-st-search xb-st-search--dr"' + t(attr(o, 'gong-search', 'gong-search')) + '>' + I('search') + '<span>Search partners</span></div>' +
          '<div class="xb-st-dr__plist">' + (o.partners || GONG_PARTNERS).map(prow).join('') + '</div>' +
        '</div>', attr(o, 'gong-partner-pops', 'gong-partner-pops')) +
      '</div>';
    return '<div class="xb-st-mask' + (o.anim ? ' xb-anim-fade' : '') + '"></div>' +
      '<aside class="xb-st-drawer xb-st-drawer--600' + (o.anim ? ' xb-st-slide' : '') + '"' + t(attr(o, 'gong-drawer', 'gong-drawer')) + '>' +
        '<header class="xb-st-gd__h"><img src="' + LOGOS.gong + '" alt=""><h2>Crossbeam Copilot for Gong</h2><span class="xb-st-dr__x"' + t(attr(o, 'gong-close', 'gong-close')) + '>' + I('x') + '</span></header>' +
        '<div class="xb-st-dr__body"><div class="xb-st-dr__in"' + (o.scroll ? ' style="transform:translateY(-' + o.scroll + 'px)"' : '') + '>' + body + '</div></div>' +
        '<footer class="xb-st-dr__f xb-st-gd__f">' + B('Delete integration', { size: 'md', kind: 'danger', icon: 'delete', t: attr(o, 'gong-delete', 'gong-delete') }) +
          B('Save changes', { size: 'md', kind: 'primary', t: attr(o, 'gong-save', 'gong-save') }) + '</footer>' +
      '</aside>';
  }

  /* ============================================================
     11. ADOBE MARKETO ENGAGE: OVERLAP CONFIGURATION WINDOW
     The integration's configuration popup (crossbeam.integration-configuration.com, a hosted
     Tray.io config wizard) opened from Integrations > Adobe Marketo Engage > Install, over the
     Integrations page. Not Bitts: built from Navattic marketo-integration/06 (2872px PNG, pixel
     ratio 2), literal colours in css/xb/settings.css noted with the image. Marketo's own UI
     (Smart Lists, programs) is another area.
     ============================================================ */
  var MKT_ROWS = [['CrowdBlossom', 'Co-Sell to Win', 'Co-Selling to Win Program'], ['CrowdBlossom', 'Drive EQLs - All', 'Driving EQLs Program'],
    ['CrowdBlossom', 'CrowdBlossom + Yaarde Active Accounts', 'CrowdBlossom + Yaarde Program']];
  /* o.rows [[organization, report, program]] (default MKT_ROWS from the capture; '' renders an empty select)
     o.step 3 (active stepper dot, of 5)  o.anim
     o.t defaults: 'mkt-window', 'mkt-row-<n>' (0-based), 'mkt-row-<n>-org' / '-report' / '-program', 'mkt-add',
                   'mkt-previous', 'mkt-next' */
  function marketoConfigWindow(o){
    o = o || {};
    var rows = o.rows || MKT_ROWS, step = o.step || 3;
    var sel = function(v, tid){ return '<div class="xb-mk-sel"' + t(tid) + '><span>' + (v || '') + '</span>' + I('far-chevron-down') + '</div>'; };
    var dots = ''; for(var i = 1; i <= 5; i++) dots += '<i' + (i === step ? ' class="is-on"' : '') + '></i>';
    return '<div class="xb-mk-win' + (o.anim ? ' xb-anim' : '') + '"' + t(attr(o, 'mkt-window', 'mkt-window')) + '>' +
      '<div class="xb-mk-bar"><span class="xb-mk-lights"><i></i><i></i><i></i></span><span class="xb-mk-url">https://crossbeam.integration-configuration.com/external/solutions/crossbeam/configure/406641da-9be0-40ee-b500-5b6c63d42667?code=9154ad553b354147a0c1</span></div>' +
      '<div class="xb-mk-addr">' + I('lock') + '<span><b>crossbeam.integration-configuration.com</b>/external/solutions/crossbeam/configure/406641da-9be0-40ee-b500-5b6c63d42667?code=9154ad553b354147a0c1</span></div>' +
      '<div class="xb-mk-body"><h1>Please Configure Overlaps</h1>' +
        '<p class="xb-mk-lbl">Configuration<em>*</em></p>' +
        '<div class="xb-mk-grid"><b>Organization</b><b>Crossbeam Report</b><b>Marketo Program</b>' +
          rows.map(function(r, n){
            var id = 'mkt-row-' + n;
            return sel(r[0], attr(o, id + '-org', id + '-org')) + sel(r[1], attr(o, id + '-report', id + '-report')) + sel(r[2], attr(o, id + '-program', id + '-program'));
          }).join('') + '</div>' +
        '<div class="xb-mk-add"' + t(attr(o, 'mkt-add', 'mkt-add')) + '>Add to Configuration</div></div>' +
      '<div class="xb-mk-foot"><span class="xb-mk-dots">' + dots + '</span><span class="xb-mk-prev"' + t(attr(o, 'mkt-previous', 'mkt-previous')) + '>Previous</span>' +
        '<span class="xb-mk-next"' + t(attr(o, 'mkt-next', 'mkt-next')) + '>Next</span></div>' +
    '</div>';
  }


  A.settings = {
    integrationsPage: integrationsPage, recordExportsModal: recordExportsModal, hubspotDrawer: hubspotDrawer,
    slackOAuthPage: slackOAuthPage, orgSettingsPage: orgSettingsPage, datePicker: datePicker,
    dataSourcesPage: dataSourcesPage, dataSourceSettingsModal: dataSourceSettingsModal,
    fieldSyncTab: fieldSyncTab, customizeFieldsModal: customizeFieldsModal, reviewFieldsModal: reviewFieldsModal,
    cfsHeader: cfsHeader, cfsAvatarMenu: cfsAvatarMenu, coSellingTemplatesPage: coSellingTemplatesPage, addQuestionModal: addQuestionModal,
    FIELD_SYNC: FIELD_SYNC, PRESETS: PRESETS, SYNC_OBJECTS: SYNC_OBJECTS, CFS_QUESTIONS: CFS_QUESTIONS, CFS_CONTEXT: CFS_CONTEXT, CFS_PARTNERS: CFS_PARTNERS, CFS_ADDED: CFS_ADDED,
    INSTALLED: INSTALLED, RECOMMENDED: RECOMMENDED, WEBHOOKS: WEBHOOKS, DESTINATIONS: DESTINATIONS, SOURCES: SOURCES, ORG_TOP: ORG_TOP, INT_SCROLL: INT_SCROLL,
    /* round 3 */
    connectModal: connectModal, syncChoiceModal: syncChoiceModal, gongDrawer: gongDrawer, marketoConfigWindow: marketoConfigWindow,
    AVAILABLE: AVAILABLE, DS_TILES: DS_TILES, DS_SCROLL: DS_SCROLL, FREQUENCIES: FREQUENCIES,
    SOURCES_NO_DYN: SOURCES_NO_DYN, SOURCES_DYN_SETUP: SOURCES_DYN_SETUP, SOURCES_DYN_ACTIVE: SOURCES_DYN_ACTIVE, DYN_FIELD_SYNC: DYN_FIELD_SYNC,
    SYNC_CHOICES: SYNC_CHOICES, PRESET_REVIEW: PRESET_REVIEW, DP_OBJECTS: DP_OBJECTS, DP_OBJECTS_USER_OFF: DP_OBJECTS_USER_OFF,
    DP_ACCOUNT_FIELDS: DP_ACCOUNT_FIELDS, DP_PRESET_TIP: DP_PRESET_TIP, GONG_MY_POPS: GONG_MY_POPS, GONG_PARTNERS: GONG_PARTNERS, GONG_SCROLL: GONG_SCROLL, MKT_ROWS: MKT_ROWS
  };

  /* ---------- gallery ---------- */
  var G = function(name, fn, o){ A.gallery('Settings & Data', name, fn, o || { modal: true }); };
  var shell = function(group, active, main, over){ return A.sidebar({ group: group, active: active }) + main + (over || ''); };
  G('Integrations page: top (Slack installed)', function(){ return shell('data', 'Integrations', integrationsPage({})); });
  G('Integrations page: scrolled to HubSpot Custom Object (record-exports demo)', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.hubspotCustomObject })); });
  G('Integrations page: Slack not installed, Recommended Integrations with Install', function(){ return shell('data', 'Integrations', integrationsPage({ slack: 'available', scroll: INT_SCROLL.slackAvailable })); });
  G('Integrations page: after install, Slack card Active', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.slackInstalled })); });
  G('Record Exports modal', function(){ return shell('data', 'Integrations', integrationsPage({}), recordExportsModal({})); });
  G('HubSpot Custom Object drawer: Prospects checked (as opened)', function(){ return shell('data', 'Integrations', integrationsPage({}), hubspotDrawer({ prospects: true, scroll: 120 })); });
  G('HubSpot Custom Object drawer: Prospects unchecked, Save enabled', function(){ return shell('data', 'Integrations', integrationsPage({}), hubspotDrawer({ prospects: false, changed: true, scroll: 120 })); });
  G('HubSpot Custom Object drawer: top of the General tab', function(){ return shell('data', 'Integrations', integrationsPage({}), hubspotDrawer({})); });
  G('Slack authorization screen (Slack UI)', function(){ return slackOAuthPage({}); });
  G('Organization Settings: top', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({})); });
  G('Organization Settings: Potential Revenue at top, Your Customers unchecked (forecasting demo)', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'revenue', yourPops: [['Your Customers', false], ['Your Open Opportunities', true], ['Your Prospects', true], ['All Custom Populations', true]] })); });
  G('Organization Settings: Your Customers ticked, Save Settings enabled', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'revenue', revenueChanged: true })); });
  G('Organization Settings: Audit Logs at top', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit' })); });
  G('Organization Settings: date picker open on March 2026', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit', picker: { month: '2026-03', start: null, end: null, today: '2026-10-13' } })); });
  G('Organization Settings: date picker, 1 March selected', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit', picker: { month: '2026-03', start: '2026-03-01', end: null, today: '2026-10-13' } })); });
  G('Organization Settings: date picker, 1 to 31 March selected', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit', picker: { month: '2026-03', start: '2026-03-01', end: '2026-03-31', today: '2026-10-13' } })); });
  G('Organization Settings: March range set, ready to Export CSV', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit', range: ['2026/03/01', '2026/03/31'] })); });
  G('Organization Settings: date picker as captured (Sep/Oct 2026)', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'audit', picker: { month: '2026-09', start: '2026-09-13', end: '2026-10-13', today: '2026-10-13' } })); });
  G('Organization Settings: Login Options at top', function(){ return shell('settings', 'Organization Settings', orgSettingsPage({ top: 'login' })); });
  G('Data Sources page', function(){ return shell('data', 'Data Sources', dataSourcesPage({})); });
  G('Data source Settings: General', function(){ return shell('data', 'Data Sources', dataSourcesPage({}), dataSourceSettingsModal({ tab: 'general' })); });
  G('Data source Settings: Field Mapping', function(){ return shell('data', 'Data Sources', dataSourcesPage({}), dataSourceSettingsModal({ tab: 'field-mapping' })); });
  G('Data source Settings: Field Mapping, Opportunity Amount menu open', function(){ return shell('data', 'Data Sources', dataSourcesPage({}), dataSourceSettingsModal({ tab: 'field-mapping', menu: 'amount' })); });
  var fs = function(over){ return shell('data', 'Data Sources', dataSourcesPage({}), dataSourceSettingsModal({ tab: 'field-sync' }) + (over || '')); };
  G('Data source Settings: Field Sync (Edit, 112 / 125 fields selected)', function(){ return fs(); });
  G('Customize Fields modal: default (no preset added)', function(){ return fs(customizeFieldsModal({})); });
  G('Customize Fields modal: Co-Sell preset added', function(){ return fs(customizeFieldsModal({ added: ['co-sell'], presetScroll: 140 })); });
  G('Review Fields modal (Sync Now)', function(){ return fs(reviewFieldsModal({})); });
  G('Crossbeam for Sales: avatar menu open (Co-Selling Templates)', function(){ return coSellingTemplatesPage({ menu: true }); });
  G('Crossbeam for Sales: Co-Selling Templates, questions', function(){ return coSellingTemplatesPage({}); });
  G('Crossbeam for Sales: Add a new question, empty', function(){ return coSellingTemplatesPage({ modal: {} }); });
  G('Crossbeam for Sales: Add a new question, question typed', function(){ return coSellingTemplatesPage({ modal: { text: CFS_ADDED.text } }); });
  G('Crossbeam for Sales: Add a new question, partner select open', function(){ return coSellingTemplatesPage({ modal: { text: CFS_ADDED.text, open: true } }); });
  G('Crossbeam for Sales: Add a new question, Holver chosen', function(){ return coSellingTemplatesPage({ modal: { text: CFS_ADDED.text, partners: ['Holver'] } }); });
  G('Crossbeam for Sales: question added to the list (scrolled)', function(){ return coSellingTemplatesPage({ added: CFS_ADDED, scroll: 140 }); });
  G('Crossbeam for Sales: Context step (fill in the blank, image 07)', function(){ return coSellingTemplatesPage({ step: 'context' }); });
  G('Crossbeam for Sales: Context step, questions copy before adding', function(){ return coSellingTemplatesPage({ step: 'context', context: 'questions' }); });
  G('Crossbeam for Sales: Context item added, What is their buying timeline? (image 08)', function(){ return coSellingTemplatesPage({ step: 'context', context: 'questions', contextAdded: 'What is their buying timeline?' }); });

  /* ---------- round 3: data presets wizard, Microsoft Dynamics, Gong, Marketo ---------- */
  var dsp = function(po, over){ return shell('data', 'Data Sources', dataSourcesPage(po || {}), over || ''); };
  G('Data Sources: Add a Data Source tiles (scrolled, HubSpot + Dynamics connected)', function(){ return dsp({ scroll: DS_SCROLL.tiles }); });
  G('Data Sources: tiles, Dynamics not connected yet (connect-dynamics start)', function(){ return dsp({ sources: SOURCES_NO_DYN, connected: ['hubspot'], scroll: DS_SCROLL.tiles }); });
  G('Data Sources: search typed "dyn"', function(){ return dsp({ search: 'dyn', scroll: DS_SCROLL.tiles }); });
  G('Data presets: trust screen (Connect Salesforce)', function(){ return dsp({}, connectModal({ source: 'salesforce', step: 'trust' })); });
  G('Data presets: Let\'s get syncing, Recommended selected', function(){ return dsp({}, syncChoiceModal({})); });
  G('Data presets: Let\'s get syncing, Recommended fields hover', function(){ return dsp({}, syncChoiceModal({ hover: 'recommended' })); });
  G('Data presets: Let\'s get syncing, Required fields hover', function(){ return dsp({}, syncChoiceModal({ choice: 'required', hover: 'required' })); });
  G('Data presets: Review 19 Fields (Sync Now / Customize)', function(){ return dsp({}, reviewFieldsModal({ count: 19, objects: PRESET_REVIEW })); });
  var dpc = function(co){ return dsp({}, customizeFieldsModal(Object.assign({ objects: DP_OBJECTS, selected: 28, added: ['account-map', 'co-market', 'pipeline-map', 'co-sell', 'refer'] }, co))); };
  G('Data presets: Customize Fields, all presets added, objects collapsed', function(){ return dpc({}); });
  G('Data presets: Customize Fields, Co-Market preset hover', function(){ return dpc({ presetTip: 'co-market' }); });
  G('Data presets: Customize Fields, Account expanded, Account Name presets hover', function(){ return dpc({ expanded: { name: 'Account' }, fieldTip: 'Account Name' }); });
  G('Data presets: Customize Fields, User switched off', function(){ return dpc({ off: ['User'], selected: 26, added: ['account-map', 'co-market'], expanded: { name: 'User', fields: [['About Me'], ['Account ID'], ['Active'], ['ActivityRemindersPopup'], ['Admin Info Emails'], ['Alias'], ['Allow Forecasting']] } }); });
  G('Data presets: Customize Fields, User off, Account / Opportunity locked', function(){ return dpc({ objects: DP_OBJECTS_USER_OFF, off: ['User'], selected: 23, added: ['account-map', 'co-market'] }); });
  G('Data presets: Data Sources after Sync Now (toast)', function(){ return dsp({}, A.toast('Settings saved')); });
  G('Dynamics: connect modal (Connect Microsoft Dynamics)', function(){ return dsp({ sources: SOURCES_NO_DYN, connected: ['hubspot'] }, connectModal({ source: 'dynamics', step: 'intro' })); });
  G('Dynamics: You\'re all set', function(){ return dsp({ sources: SOURCES_DYN_SETUP }, connectModal({ source: 'dynamics', step: 'done' })); });
  G('Dynamics: Data Sources, Setting up...', function(){ return dsp({ sources: SOURCES_DYN_SETUP }); });
  G('Dynamics: Data Sources, Active', function(){ return dsp({ sources: SOURCES_DYN_ACTIVE }); });
  G('Dynamics: Settings General, Not Syncing (live capture)', function(){ return dsp({}, dataSourceSettingsModal({ source: 'dynamics', status: 'notsyncing' })); });
  G('Dynamics: Settings General, Active', function(){ return dsp({ sources: SOURCES_DYN_ACTIVE }, dataSourceSettingsModal({ source: 'dynamics' })); });
  G('Dynamics: Update Frequency dropdown open', function(){ return dsp({ sources: SOURCES_DYN_ACTIVE }, dataSourceSettingsModal({ source: 'dynamics', freqOpen: true })); });
  G('Dynamics: Update Frequency set to 24 Hours', function(){ return dsp({ sources: SOURCES_DYN_ACTIVE }, dataSourceSettingsModal({ source: 'dynamics', frequency: '24 Hours' })); });
  G('Dynamics: Field Sync (objects collapsed)', function(){ return dsp({ sources: SOURCES_DYN_ACTIVE }, dataSourceSettingsModal({ source: 'dynamics', tab: 'field-sync', selected: 23, limit: 125 })); });
  G('Integrations: Gong at the top (Settings)', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.gong })); });
  G('Integrations: Gong not installed (Install in Available Integrations)', function(){ return shell('data', 'Integrations', integrationsPage({ gong: 'available', scroll: INT_SCROLL.gongAvailable })); });
  G('Copilot for Gong drawer: top (Gong Activity ingestion on)', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.gong }), gongDrawer({})); });
  G('Copilot for Gong drawer: ingestion off', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.gong }), gongDrawer({ ingestion: false })); });
  G('Copilot for Gong drawer: scrolled to partners', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.gong }), gongDrawer({ scroll: GONG_SCROLL.partners })); });
  G('Integrations: Available Integrations, Adobe Marketo Engage Install', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.marketo })); });
  G('Integrations: Adobe Marketo Engage installed (Active)', function(){ return shell('data', 'Integrations', integrationsPage({ marketo: 'installed', scroll: INT_SCROLL.marketoInstalled })); });
  G('Marketo: Please Configure Overlaps window', function(){ return shell('data', 'Integrations', integrationsPage({ scroll: INT_SCROLL.marketo }), '<div class="xb-overlay"></div>' + marketoConfigWindow({})); });
})();
