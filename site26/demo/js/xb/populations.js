/* ============================================================
   APP AREA: POPULATIONS (js/xb/populations.js)
   Create Population modal (Details / Filters + record preview) and the
   Edit Sharing Settings modal. Recreated from the live app
   (reference: populations, create, sharing screens, Oct 2026).
   Styles: css/demo.css (populations section). Pure functions: each takes
   a plain options object and returns an HTML string.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;

  var LEVELS = [
    { id: 'all', title: 'All Accounts', badge: 'Recommended for pipe gen', desc: 'Partners can see every account in this population, including those that do not overlap' },
    { id: 'overlap', title: 'Overlapping Accounts', badge: 'Required for mapping', desc: 'Partners can see the list of accounts you both share' },
    { id: 'counts', title: 'Counts Only', desc: 'Partners only see how many accounts you have in common' },
    { id: 'hidden', title: 'Hidden', desc: 'Population remains fully private' }
  ];

  var DATA_SOURCES = [
    { label: 'HubSpot', logo: 'hubspot', on: true },
    { label: 'Microsoft Dynamics', logo: 'dynamics' },
    { label: 'Salesforce', logo: 'salesforce', t: 'ds-salesforce' },
    { label: 'CSV Upload', logo: 'csv' },
    { label: 'Add New Data Source', add: true }
  ];

  /* Create Population modal.
     o.type        'Customers' | 'Prospects' | 'Open Opportunities' (title)
     o.tab         'details' | 'filters'
     o.mode        'crm' (Data Source + Object) | 'csv' (Select file, offline partners)
     o.ds          null | 'salesforce'        o.obj   null | 'Account'
     o.file        null | file name (csv mode) o.files  [file names] (csv menu)
     o.menu        null | 'ds' | 'obj' | 'file' (details dropdowns) | 'field' | 'values' (filter row menus, filters tab)
     o.fieldOptions field names for the 'field' menu (with its "Search for anything" box)
     o.valueOptions values for the 'values' menu        o.active  highlighted option in either (default none)
     filters.field  null = empty filter row ("Select field" placeholder)
     data-t of the filter menus: 'field-menu', 'field-<slug>', 'value-menu', 'value-<slug>'
     o.filters     { alert: bool, object: 'Account', field, op, values: [], more: n } | null (empty filters tab)
     o.preview     [[col1, col2, col3], ...] rows for the record preview
     o.previewCols column names (default Account Name / Account Type / Active; CSV: Company Name / Company Website / Country)
     csv mode, filters tab: o.filters = { object: file name, field, op, values } (file group with AND / OR)
     o.anim        animate in (first render of the modal) */
  /* filter row pieces: the field box (empty = "Select field" placeholder) and the open field / values menu */
  function fieldBox(f){
    return '<div class="xb-fsel xb-fsel--a"'+t('filter-field')+'>' + (f.field ? '<span>'+f.field+'</span>' : '<span class="is-ph">Select field</span>') + I('chevron-down') + '</div>';
  }
  function filterMenu(o){
    var slug = function(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
    if(o.menu === 'field'){
      var fl = o.fieldOptions || [], fa = o.active !== undefined ? o.active : -1;
      return '<div class="xb-fmenu xb-anim-fade"'+t('field-menu')+'><div class="xb-fmenu__s">'+I('search')+'<span>Search for anything</span></div>' +
        fl.map(function(x, i){ return '<div class="xb-fmenu__o'+(i === fa ? ' is-on' : '')+'"'+t('field-' + slug(x))+'>'+x+'</div>'; }).join('') + '</div>';
    }
    if(o.menu === 'values'){
      var vl = o.valueOptions || [], va = o.active !== undefined ? o.active : -1;
      return '<div class="xb-fmenu xb-fmenu--v xb-anim-fade"'+t('value-menu')+'>' +
        vl.map(function(x, i){ return '<div class="xb-fmenu__o'+(i === va ? ' is-on' : '')+'"'+t('value-' + slug(x))+'>'+x+'</div>'; }).join('') + '</div>';
    }
    return '';
  }

  function createModal(o){
    var details = o.tab !== 'filters';
    var left;
    if(details && o.mode === 'csv'){
      left = '<div class="xb-fields">' +
          '<div class="xb-field"><label class="xb-label">Select file '+I('information-circle')+'</label>' +
            '<div class="xb-field__ctl">' + A.select({ value: o.file, ph: 'Select Field', focus: o.menu === 'file', t: 'file-select' }) +
            (o.menu === 'file' ? A.menu((o.files || []).map(function(f, i){ return { label: f, on: i === 0, t: 'file-' + i }; }), { t: 'file-menu' }) : '') + '</div>' +
          '</div>' +
          '<div class="xb-field"><label class="xb-label">Description (optional)</label><div class="xb-textarea">Enter description</div></div>' +
        '</div>' +
        '<div class="xb-actions">'+A.btn('Continue', { off: !o.file, t: 'continue' })+'</div>';
    } else if(details){
      var ds = o.ds === 'salesforce' ? { value: 'Salesforce', logo: 'salesforce' } : {};
      var obj = o.obj ? { value: o.obj } : (o.ds ? { ph: 'Account' } : { ph: 'Select Field', off: true });
      left = '<div class="xb-fields">' +
          '<div class="xb-field"><label class="xb-label">Data Source</label>' +
            '<div class="xb-field__ctl">' + A.select({ value: ds.value, logo: ds.logo, focus: o.menu === 'ds', t: 'ds-select' }) +
            (o.menu === 'ds' ? A.menu(DATA_SOURCES, { t: 'ds-menu' }) : '') + '</div>' +
          '</div>' +
          '<div class="xb-field"><label class="xb-label'+(o.ds ? '' : ' is-off')+'">Object '+I('information-circle')+'</label>' +
            '<div class="xb-field__ctl">' + A.select({ value: obj.value, ph: obj.ph, off: obj.off, focus: o.menu === 'obj', t: 'obj-select' }) +
            (o.menu === 'obj' ? A.menu([{ label: 'Account', on: true, check: true, t: 'obj-account' }, { label: 'Lead' }]) : '') + '</div>' +
          '</div>' +
          '<div class="xb-field"><label class="xb-label">Description (optional)</label><div class="xb-textarea">Enter description</div></div>' +
        '</div>' +
        '<div class="xb-actions">'+A.btn('Continue', { off: !o.obj, t: 'continue' })+'</div>';
    } else if(o.mode === 'csv'){
      /* CSV (offline partner) filters: from the Navattic capture of the current modal (offline-partners shot 9) */
      var cf = o.filters;
      left = '<div class="xb-alert">'+I('information-circle')+'<div><b>Define your '+o.type+'</b><p>Apply filters to include only accounts that are actual '+o.type.toLowerCase()+'. This ensures your overlaps and insights are meaningful. Then click Preview to confirm the right accounts are included.</p></div></div>' +
        (cf ? '<div class="xb-group"'+t('filter-group')+'>' +
          '<div class="xb-group__head"><span class="xb-group__t xb-group__t--file">'+(cf.object || o.file)+'</span><span class="xb-trash">'+I('delete')+'</span></div>' +
          '<div class="xb-frow"><div class="xb-fbox">' + filterMenu(o) +
            fieldBox(cf) +
            '<div class="xb-fsel xb-fsel--b"><span>'+(cf.op || 'is')+'</span>'+I('chevron-down')+'</div>' +
            '<div class="xb-fsel xb-fsel--c"'+t('filter-values')+'>' + (cf.values || []).map(function(v){ return '<span class="xb-chip"><span class="xb-chip__t">'+v+'</span>'+I('x')+'</span>'; }).join('') + '</div>' +
          '</div><span class="xb-trash">'+I('delete')+'</span></div>' +
          '<div class="xb-andor"><span>AND</span><span>OR</span></div>' +
        '</div>' : '') +
        '<div class="xb-actions">'+A.btn('Apply filters', { kind: 'outline', t: 'apply-filters' })+'</div>';
    } else {
      var f = o.filters;
      left = (f && f.alert ? '<div class="xb-alert">'+I('information-circle')+'<div><b>Recommended filters for your CRM</b><p>We\u2019ve pre-filled filters to define your <strong>'+o.type+'</strong>, based on CRM and ecosystem best practices for accurate overlaps. Editable anytime.</p></div></div>' : '') +
        (f ? '<div class="xb-group"'+t('filter-group')+'>' +
          '<span class="xb-group__t">'+(f.object || 'Account')+'</span>' +
          '<div class="xb-frow"><span class="xb-where">Where</span>' +
            '<div class="xb-fbox">' + filterMenu(o) +
              fieldBox(f) +
              '<div class="xb-fsel xb-fsel--b"><span>'+(f.op || 'is')+'</span>'+I('chevron-down')+'</div>' +
              '<div class="xb-fsel xb-fsel--c"'+t('filter-values')+'>' + (f.values || []).map(function(v){ return '<span class="xb-chip"><span class="xb-chip__t">'+v+'</span>'+I('x')+'</span>'; }).join('') +
                (f.more ? '<span class="xb-chip xb-chip--more">+'+f.more+'</span>' : '') + I('chevron-down')+'</div>' +
            '</div>' +
            '<span class="xb-trash">'+I('delete')+'</span>' +
          '</div>' +
          '<div class="xb-gactions">'+A.btn('Add filter', { size: 'sm', kind: 'ghost', icon: 'plus' })+A.btn('Add group', { size: 'sm', kind: 'ghost', icon: 'plus' })+A.btn('Delete object', { size: 'sm', kind: 'ghost' })+'</div>' +
        '</div>' : '') +
        '<div class="xb-newobj">'+A.btn('New object filter', { size: 'sm', kind: 'ghost', icon: 'plus', t: 'new-object' })+'</div>' +
        '<div class="xb-actions">'+A.btn('Apply filters', { kind: 'outline', t: 'apply-filters' })+'</div>';
    }
    var rows = o.preview || [];
    var right = details
      ? '<div class="xb-empty">'+I('search')+'<b>We\u2019ll show your records here</b><span>Complete this step to preview your data</span></div>'
      : '<div class="xb-pv">' +
          '<div class="xb-pv__head"><b'+t('preview-count')+' style="display:flex;align-items:center;gap:8px">Preview Records <span class="xb-count xb-count--sm">'+(o.previewCount || rows.length)+'</span></b>' +
            A.btn('Refresh', { kind: 'outline' }) + '<span class="xb-sq">'+I('expand')+'</span></div>' +
          '<div class="xb-grid"'+t('preview-grid')+'>' +
            '<div class="xb-grid__r xb-grid__h">' + (o.previewCols || ['Account Name', 'Account Type', 'Active']).map(function(c, i){ return '<span>'+c+(i === 0 ? ' '+I('arrow-up') : '')+'</span>'; }).join('') + '</div>' +
            rows.map(function(r){ return '<div class="xb-grid__r"><span>'+r[0]+'</span><span>'+r[1]+'</span><span>'+r[2]+'</span></div>'; }).join('') +
            '<div class="xb-grid__f"><span class="xb-pager"><i>'+I('chevron-left')+'</i><em>Page 1 of 1</em><i>'+I('chevron-right')+'</i></span><span>1 to '+rows.length+' of '+(o.previewCount || rows.length)+'</span></div>' +
          '</div>' +
          '<p class="xb-note">'+I('information-circle')+'Preview is limited to 100 records</p>' +
        '</div>';
    var tabs = '<div class="xb-tabs"><span class="'+(details ? 'is-on' : '')+'">Details</span><span class="'+(details ? '' : 'is-on')+'">Filters</span></div>';
    var ready = details ? (o.mode === 'csv' ? !!o.file : !!o.obj) : true;
    return A.modal({
      size: 'wide', anim: o.anim,
      title: 'Create '+o.type+' Population',
      body: '<div class="xb-split"><div class="xb-split__l">'+tabs+left+'</div><div class="xb-split__r">'+right+'</div></div>',
      foot: A.btn('Cancel', { size: 'lg', kind: 'outline' }) + A.btn('Create population', { size: 'lg', off: !ready, t: 'create-population' })
    });
  }

  /* Edit Sharing Settings modal.
     o.population  name in the title (e.g. 'Customers')
     o.level       'all' | 'overlap' | 'counts' | 'hidden' (selected)
     o.changed     enables Save
     o.preset      field preset shown (e.g. 'Crossbeam Default') */
  function sharingModal(o){
    var opts = LEVELS.map(function(l){
      return '<div class="xb-opt'+(l.id === o.level ? ' is-on' : '')+'"'+t('level-'+l.id)+'><span class="xb-radio"></span><div>' +
        '<span class="xb-opt__t"><b>'+l.title+'</b>'+(l.badge ? '<span class="xb-tag xb-tag--info">'+l.badge+'</span>' : '')+'</span>' +
        '<span class="xb-opt__d">'+l.desc+'</span></div></div>';
    }).join('');
    return A.modal({
      size: 'share', anim: o.anim,
      title: 'Edit Sharing Settings for Selected Population - '+o.population,
      body: '<div class="xb-share">' +
        '<div class="xb-panel"><div class="xb-panel__l"><h3>Sharing level</h3><p>Choose how much of this population\u2019s data you want to share with partners.</p></div><div class="xb-panel__r">'+opts+'</div></div>' +
        '<div class="xb-panel"><div class="xb-panel__l"><h3>Field Presets for Selected Population</h3><p>Fields are configured per data source. Choose a field preset for the population.</p></div>' +
          '<div class="xb-panel__r" style="gap:0"><div class="xb-preset"><img src="'+A.LOGO.salesforce+'" alt=""><span>'+o.population+'</span><span class="xb-tag xb-tag--info">Standard</span></div>' +
          A.select({ value: o.preset || 'Crossbeam Default' }) + '</div></div>' +
      '</div>',
      foot: A.btn('Cancel', { size: 'lg', kind: 'neutral' }) + A.btn('Save', { size: 'lg', off: !o.changed, t: 'save' })
    });
  }

  A.populations = { createModal: createModal, sharingModal: sharingModal, LEVELS: LEVELS };

  /* gallery entries */
  var SAMPLE = [['Burlington Textiles Corp of America', 'Customer - Direct', '--'], ['Dickenson plc', 'Customer - Channel', 'Yes'], ['Edge Communications', 'Customer - Direct', 'Yes']];
  A.gallery('Populations', 'Create Population: Details, Data Source menu open', function(){ return createModal({ type: 'Customers', menu: 'ds' }); }, { modal: true });
  A.gallery('Populations', 'Create Population: Filters with preview', function(){ return createModal({ type: 'Customers', tab: 'filters', ds: 'salesforce', obj: 'Account', filters: { alert: true, field: 'Account Type', values: ['Customer', 'Customer - Direct'], more: 1 }, preview: SAMPLE }); }, { modal: true });
  A.gallery('Populations', 'Create Population: offline partner CSV file menu', function(){ return createModal({ type: 'Prospects', mode: 'csv', menu: 'file', files: ['Acmecoprospects', 'Offlinepartneracmecocustomers2', 'Offlinepartneracmecoopptys2'] }); }, { modal: true });
  A.gallery('Populations', 'Create Population: offline partner CSV filters with preview', function(){ return createModal({ type: 'Prospects', mode: 'csv', tab: 'filters', file: 'Acmecoprospects', filters: { object: 'AcmeCoProspects', field: 'Status', values: ['Prospect'] }, previewCols: ['Company Name', 'Company Website', 'Country'], preview: [['AdTheorent', 'adtheorent.com', 'Singapore'], ['Akero', 'akerolabs.com', 'Spain'], ['Algolia', 'algolia.com', 'Australia']], previewCount: 100 }); }, { modal: true });
  A.gallery('Populations', 'Edit Sharing Settings', function(){ return sharingModal({ population: 'Customers', level: 'overlap' }); }, { modal: true });
})();
