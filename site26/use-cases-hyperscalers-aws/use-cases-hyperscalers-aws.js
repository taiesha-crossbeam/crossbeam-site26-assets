/* wfpage: built from redesign/site/use-cases-hyperscalers-aws.html */
/* animated panels: each plays its own timeline while in view */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.anim'), function(fg){
    var total = +fg.getAttribute('data-total'), evs = [], path = [], timers = [], cur = fg.querySelector('.cur'), visible = false;
    [].forEach.call(fg.querySelectorAll('[data-seq]'), function(el){
      el.getAttribute('data-seq').split(',').forEach(function(x){ var i = x.indexOf(':'); evs.push({el: el, ms: +x.slice(0, i), fx: x.slice(i + 1)}); });
      var lb = el.querySelector('.lbl'); if(lb) lb.dataset.l = lb.textContent;
    });
    if(cur) cur.getAttribute('data-path').split(',').forEach(function(x){ var i = x.indexOf(':'), s = x.slice(i + 1), h = s.charAt(0) === '~'; path.push({ms: +x.slice(0, i), sel: h ? s.slice(1) : s, hover: h}); });
    fg.classList.add('js');
    function done(el){ el.classList.remove('press'); el.classList.add('done'); var lb = el.querySelector('.lbl'); if(lb && el.getAttribute('data-done-text')) lb.textContent = el.getAttribute('data-done-text'); }
    function apply(e){ if(e.fx === 'press'){ e.el.classList.add('press'); timers.push(setTimeout(function(){ done(e.el); }, 200)); } else e.el.classList.add(e.fx); }
    function moveCur(p){
      var tg = fg.querySelector(p.sel); if(!tg || !cur) return;
      var fr = fg.getBoundingClientRect(), r = tg.getBoundingClientRect(), k = fg.offsetWidth / (fr.width || 1);
      cur.classList.add('on'); cur.classList.remove('click');
      cur.style.transform = 'translate(' + ((r.left - fr.left + Math.min(r.width * .5, 36)) * k).toFixed(1) + 'px,' + ((r.top - fr.top + r.height * .55) * k).toFixed(1) + 'px)';
      if(!p.hover) timers.push(setTimeout(function(){ cur.classList.add('click'); }, 760));
    }
    function stop(){ timers.forEach(clearTimeout); timers = []; }
    function reset(){
      fg.classList.add('snap');
      evs.forEach(function(e){ e.el.classList.remove(e.fx, 'press', 'done'); var lb = e.el.querySelector('.lbl'); if(lb && lb.dataset.l) lb.textContent = lb.dataset.l; });
      if(cur){ cur.classList.remove('on', 'click'); cur.style.transform = ''; }
      void fg.offsetWidth; fg.classList.remove('snap');
    }
    function play(){
      stop(); reset();
      evs.forEach(function(e){ timers.push(setTimeout(function(){ apply(e); }, e.ms)); });
      path.forEach(function(p){ timers.push(setTimeout(function(){ moveCur(p); }, Math.max(0, p.ms - 760))); });
      timers.push(setTimeout(function(){ if(visible) play(); }, total));
    }
    fg.__seek = function(ms){ stop(); reset(); fg.classList.add('snap'); evs.forEach(function(e){ if(e.ms < ms){ if(e.fx === 'press') done(e.el); else e.el.classList.add(e.fx); } });
      var last = null; path.forEach(function(p){ if(p.ms <= ms) last = p; }); if(last){ moveCur(last); stop(); } void fg.offsetWidth; fg.classList.remove('snap'); };
    if(reduce){ evs.forEach(function(e){ if(e.fx === 'press') done(e.el); else e.el.classList.add(e.fx); }); return; }
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){
      var was = visible; visible = e.isIntersecting;
      if(visible && !was) play();
      if(!visible && was) stop();
    }); }, {threshold:.4}).observe(fg);
    else evs.forEach(function(e){ e.el.classList.add(e.fx); });
  });
})();
;
(function(){  /* FAQ: one open at a time; the list reserves the tallest single-open height */
  var list = document.getElementById('faqList');
  var items = Array.prototype.slice.call(list.querySelectorAll('.faq__item'));
  function setOpen(item){
    items.forEach(function(it){
      var on = it === item;
      it.classList.toggle('is-open', on);
      it.querySelector('.faq__q').setAttribute('aria-expanded', on);
    });
  }
  function reserve(){
    var clone = list.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;min-height:0;width:' + list.offsetWidth + 'px';
    Array.prototype.forEach.call(clone.querySelectorAll('[id]'), function(n){ n.removeAttribute('id'); });
    Array.prototype.forEach.call(clone.querySelectorAll('.faq__a'), function(a){ a.style.transition = 'none'; });
    list.parentNode.appendChild(clone);
    var cItems = clone.querySelectorAll('.faq__item'), max = 0;
    Array.prototype.forEach.call(cItems, function(ci){
      Array.prototype.forEach.call(cItems, function(o){ o.classList.toggle('is-open', o === ci); });
      max = Math.max(max, clone.offsetHeight);
    });
    clone.remove();
    list.style.minHeight = max + 'px';
  }
  items.forEach(function(it){
    it.querySelector('.faq__q').addEventListener('click', function(){ setOpen(it.classList.contains('is-open') ? null : it); });
  });
  reserve();
  window.addEventListener('resize', reserve);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);

})();
;
(function(){var v=document.querySelector('.whero__bg');if(!v)return;var m=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
function set(){if(m&&m.matches){v.pause();v.removeAttribute('autoplay');}else{var p=v.play();if(p&&p.catch)p.catch(function(){});}}set();if(m&&m.addEventListener)m.addEventListener('change',set);})();
;
/* soft parallax: texture backgrounds */
(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = [], tick = false;
  function size(it){
    var w = it.el.clientWidth, h = it.el.clientHeight; if(!w || !h) return;
    var e = h * .08, H = h + 2 * e, bw, bh;
    if(w / H > it.r){ bw = w; bh = w / it.r; } else { bh = H; bw = H * it.r; }
    it.e = Math.min(e, (bh - h) / 2); it.bx = (w - bw) / 2; it.by = (h - bh) / 2;
    it.el.style.backgroundSize = bw.toFixed(1) + 'px ' + bh.toFixed(1) + 'px';
  }
  function run(){
    var vh = innerHeight;
    items.forEach(function(it){
      if(it.e === undefined) return;
      var r = it.el.getBoundingClientRect(); if(r.bottom < 0 || r.top > vh) return;
      var c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      it.el.style.backgroundPosition = it.bx.toFixed(1) + 'px ' + (it.by - c * it.e).toFixed(1) + 'px';
    });
    tick = false;
  }
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l, .ipanel'), function(el){
    var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(el).backgroundImage); if(!m) return;
    var it = { el: el }, im = new Image();
    im.onload = function(){ it.r = im.naturalWidth / im.naturalHeight; items.push(it); size(it); run(); };
    im.src = m[1];
  });
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', function(){ items.forEach(size); run(); });
})();
;
/* load-in: hero on load, everything else on scroll */
(function(){
  var root = document.documentElement; if(!root.classList.contains('rv-on')) return;
  var HERO = '.whero__copy > *';
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .fx, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c, .ev, .ip, .oh';
  // every section title and lede too (Oct 29: pages built later wrap their headings in their own header and card classes, so the list
  // above missed most of them); skipped inside the hero and inside anything already rising, so nothing animates twice
  var TITLES = 'main h2, main h3, main .lede';
  // h1 and h2 rise word by word from behind a mask (classes namespaced rv-*: product-updates has its own .wr rows), exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.rv-rise .rv-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.rv-rise .rv-w>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.rv-rise.in .rv-w>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise, .vh, .sr-only'); }   // .vh: visually hidden headings for screen readers
  function ok(el){ return !app(el) && !(first && first.contains(el)); }
  function split(h){
    var tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), nodes = [], i = 0;
    while(tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(function(t){
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/([ \t\n\r]+)/).forEach(function(p){   // no-break spaces stay inside a word, so no-widow joins hold
        if(!p) return;
        if(/^[ \t\n\r]+$/.test(p)){ frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'), x = document.createElement('span');
        w.className = 'rv-w'; w.style.setProperty('--i', i++); x.textContent = p; w.appendChild(x); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.classList.add('rv-rise');
  }
  // clean up only after the reveal: the hide below can still fire a transitionend, which used to strip .rv before the element was ever shown
  function done(el){ el.addEventListener('transitionend', function f(e){ if(e.target !== el || e.propertyName !== 'opacity' || !el.classList.contains('rv-in')) return; el.removeEventListener('transitionend', f); el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); }); }
  // hide instantly: the page may already be painted when this runs, and a transition here faded everything out (Oct 29 fix)
  function hide(list){ list.forEach(function(el){ el.style.transition = 'none'; el.classList.add('rv'); done(el); }); void document.body.offsetWidth; list.forEach(function(el){ el.style.transition = ''; }); }
  // CTA bands keep the soft fade, not the word rise (Taiesha, Oct 29)
  var risers = [].filter.call(document.querySelectorAll('main h1, main h2'), function(el){ return !app(el) && !el.closest('.pcta, .dmo'); });
  risers.forEach(split);
  var heroRise = risers.filter(function(el){ return first && first.contains(el); });
  var hero = [].filter.call(document.querySelectorAll(HERO), function(el){ return !app(el) && risers.indexOf(el) < 0; });
  hero.forEach(function(el, i){ el.style.setProperty('--rvd', (.35 + i * .09).toFixed(2) + 's'); });
  var items = [].filter.call(document.querySelectorAll(SCROLL + ', ' + TITLES), function(el){ return ok(el) && hero.indexOf(el) < 0; });
  items = items.filter(function(el){ return !items.some(function(o){ return o !== el && o.contains(el); }); });
  items = items.filter(function(el){ return risers.indexOf(el) < 0; });
  hide(hero.concat(items));
  var later = risers.filter(function(el){ return heroRise.indexOf(el) < 0; });
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    heroRise.forEach(function(el){ el.style.setProperty('--rvd', '.1s'); el.classList.add('in'); });
    hero.forEach(function(el){ el.classList.add('rv-in'); });
  }); });
  var io = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add(el.classList.contains('rv-rise') ? 'in' : 'rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.concat(later).forEach(function(el){ io.observe(el); });
})();
;
/* cta + footer rollout: how far the panel has risen over the pinned band, 0 to 1 */
(function(){
  var foot = document.querySelector('.foot--dl'), wrap = foot && foot.querySelector(':scope > .frame'); if(!wrap || !document.documentElement.classList.contains('rv-on')) return;
  var tick = false, last = -1;
  function run(){
    tick = false;
    var vh = innerHeight, r = wrap.getBoundingClientRect(), ci = foot.querySelector('.pcta__in'), c = ci && ci.getBoundingClientRect();
    var z = Math.max(c ? c.top : vh * .45, vh - r.height + 1), a = Math.min(vh, (c ? c.bottom : vh * .6) + vh * .12);
    if(a - z < 120) a = z + 120;
    var p = Math.max(0, Math.min(1, (a - r.top) / (a - z)));
    if(Math.abs(p - last) > .004){ last = p; foot.style.setProperty('--fb', p.toFixed(3)); }
  }
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();
;
/* second-party card: the violet shadow follows the cursor around the card */
(function(){
  var card = document.querySelector('.ctx__c--on'), zone = card && card.closest('.ctx'); if(!zone) return;
  if(window.matchMedia && (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
  /* offset range is symmetric around the card, so the glow can reach the top edge as well as the bottom */
  var MX = 40, MY = 40, raf = 0, px = 0, py = 0;
  function run(){
    raf = 0;
    var r = card.getBoundingClientRect();
    var dx = (px - (r.left + r.width / 2)) / (r.width / 2), dy = (py - (r.top + r.height / 2)) / (r.height / 2);
    dx = Math.max(-1, Math.min(1, dx)); dy = Math.max(-1, Math.min(1, dy));
    card.style.setProperty('--sx', (dx * MX).toFixed(1) + 'px');
    card.style.setProperty('--sy', (dy * MY).toFixed(1) + 'px');
  }
  zone.addEventListener('pointermove', function(e){ px = e.clientX; py = e.clientY; zone.classList.add('is-tracking'); if(!raf) raf = requestAnimationFrame(run); });
  zone.addEventListener('pointerleave', function(){ zone.classList.remove('is-tracking'); card.style.removeProperty('--sx'); card.style.removeProperty('--sy'); });
})();
;
/* staging section scripts (workflow loop, Account Mapping spotlight, quotes, MCP chat) */

(function(){
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function whenSeen(el, fn){
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(function(es){ fn(es[0].isIntersecting); }, {threshold:.25}).observe(el);
  }

  /* ---- Account Mapping: four value props spotlight the table (design's 480ms beat).
         Map (default): rows go from Pending to AWS's values one by one, then hold.
         Partners / programs / planning: the matching columns pop row by row, then settle. ---- */
  var am = document.querySelector('[data-am]');
  if (am) {
    var tbl = am.querySelector('[data-am-tbl]'), fit = am.querySelector('[data-am-fit]');
    var vps = am.querySelectorAll('[data-am-vp]'), caps = am.querySelectorAll('[data-am-cap]');
    var send = am.querySelector('[data-am-send]');
    var pops = tbl.querySelectorAll('[data-am-c]'), cells = tbl.querySelectorAll('.am-cell');
    var vi = 4, amF = reduce ? 99 : 0, amTimer = null, amSeen = false, LOOP = 14;
    function inR(c){ return vi === 1 ? (c >= 1 && c <= 2) : vi === 2 ? (c >= 2 && c <= 4) : vi === 3 ? c === 5 : false; }
    /* the table is drawn at 900px and scaled to fit; on phones it stops at 55% and scrolls sideways */
    function fitTable(){
      var s = Math.max(fit.clientWidth / 900, 0.55);
      tbl.style.transform = 'scale(' + s + ')';
      fit.classList.toggle('is-scroll', fit.clientWidth < 900 * s - 1);
      fit.style.height = Math.ceil(tbl.offsetHeight * s) + 'px';
    }
    function renderAm(){
      for (var i = 0; i < pops.length; i++) {
        var el = pops[i], c = +el.getAttribute('data-am-c'), r = +el.getAttribute('data-am-r');
        if (r === 0) { el.classList.toggle('is-hl', inR(c)); continue; }
        var on = vi !== 4 && inR(c);
        el.classList.toggle('is-pop', on && (amF === r || amF === r + 1));
        el.classList.toggle('is-set', on && amF > r + 1);
      }
      for (var k = 0; k < cells.length; k++) {
        var rr = +cells[k].getAttribute('data-am-r');
        cells[k].classList.toggle('is-ready', vi !== 4 || amF >= rr + 1);
        cells[k].classList.toggle('is-ask', vi === 3 && amF >= rr && !!cells[k].querySelector('.am-req'));
      }
      send.classList.toggle('is-up', vi === 4);
      for (var v = 0; v < vps.length; v++) {
        var me = +vps[v].getAttribute('data-am-vp') === vi;
        vps[v].classList.toggle('is-on', me);
        vps[v].setAttribute('aria-pressed', me ? 'true' : 'false');
      }
      for (var p = 0; p < caps.length; p++) caps[p].classList.toggle('is-on', +caps[p].getAttribute('data-am-cap') === vi);
    }
    function amPlay(){ if (!amTimer && !reduce) amTimer = setInterval(function(){ amF = (amF + 1) % LOOP; renderAm(); }, 480); }
    function amStop(){ clearInterval(amTimer); amTimer = null; }
    Array.prototype.forEach.call(vps, function(b){
      b.addEventListener('click', function(){
        vi = +b.getAttribute('data-am-vp');
        amF = reduce ? 99 : 0;
        renderAm();
        if (amSeen) { amStop(); amPlay(); }
      });
    });
    fitTable();
    renderAm();
    window.addEventListener('resize', fitTable);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTable);
    whenSeen(am, function(on){ amSeen = on; on ? amPlay() : amStop(); });
  }

  /* ---- alliance quotes: arrows slide one card at a time ---- */
  var qt = document.querySelector('[data-qt]');
  if (qt) {
    var track = qt.querySelector('[data-qt-track]'), prev = qt.querySelector('[data-qt-prev]'), next = qt.querySelector('[data-qt-next]');
    var qcards = track.children, qi = 0;
    function qStep(){ return qcards[0].getBoundingClientRect().width + 20; }
    function qMax(){
      var vis = Math.max(1, Math.floor((track.parentNode.clientWidth + 20) / qStep()));
      return Math.max(0, qcards.length - vis);
    }
    function renderQt(){
      var mx = qMax();
      qi = Math.min(qi, mx);
      track.style.transform = 'translateX(' + (-qi * qStep()) + 'px)';
      prev.disabled = qi === 0;
      next.disabled = qi >= mx;
    }
    prev.addEventListener('click', function(){ qi = Math.max(0, qi - 1); renderQt(); });
    next.addEventListener('click', function(){ qi = Math.min(qMax(), qi + 1); renderQt(); });
    renderQt();
    window.addEventListener('resize', renderQt);
  }

  /* ---- MCP chat: messages arrive one by one, once, when it scrolls into view ---- */
  var chat = document.querySelector('[data-hsa-chat]');
  if (chat) {
    var msgs = chat.querySelectorAll('.hsa-msg');
    if (reduce) {
      for (var m = 0; m < msgs.length; m++) msgs[m].classList.add('is-in');
    } else {
      var started = false;
      whenSeen(chat, function(on){
        if (!on || started) return;
        started = true;
        var n = 0;
        var t = setInterval(function(){
          if (n < msgs.length) msgs[n++].classList.add('is-in');
          else clearInterval(t);
        }, 1400);
      });
    }
  }

  /* ---- FAQ: one open at a time; list min-height reserves the tallest
         single-open state so the panel never resizes ---- */
  var list = document.querySelector('[data-hsh-faq]');
  if (list) {
    var items = list.querySelectorAll('.faq-item');
    function setOpen(item, open){
      var a = item.querySelector('.faq-a');
      item.classList.toggle('open', open);
      item.querySelector('.faq-q').setAttribute('aria-expanded', open ? 'true' : 'false');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
    }
    function reserve(){
      list.style.minHeight = '';
      var closed = 0, tallest = 0;
      Array.prototype.forEach.call(items, function(it){
        closed += it.querySelector('.faq-q').offsetHeight + 1;
        tallest = Math.max(tallest, it.querySelector('.faq-a-inner').offsetHeight);
      });
      list.style.minHeight = (closed + tallest + 1) + 'px';
      Array.prototype.forEach.call(items, function(it){ if (it.classList.contains('open')) setOpen(it, true); });
    }
    Array.prototype.forEach.call(items, function(it){
      it.querySelector('.faq-q').addEventListener('click', function(){
        var willOpen = !it.classList.contains('open');
        Array.prototype.forEach.call(items, function(o){ setOpen(o, false); });
        if (willOpen) setOpen(it, true);
      });
    });
    reserve();
    window.addEventListener('resize', reserve);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);
  }
})();

/* alliance quotes: file tabs (gliding open tab, pane fade, background crossfade, arrow keys), as on Home */
(function(){
  var fx=document.querySelector('.fx'); if(!fx)return;
  var tabs=[].slice.call(fx.querySelectorAll('.fx__tab')), panes=[].slice.call(fx.querySelectorAll('.fx__pane')), bgs=[].slice.call(fx.querySelectorAll('.fx__bg')), pill=fx.querySelector('.fx__pill');
  function place(t,instant){ if(instant){pill.style.transition='none';} pill.style.width=t.offsetWidth+'px'; pill.style.transform='translateX('+t.offsetLeft+'px)'; if(instant){pill.offsetWidth;pill.style.transition='';} }
  function go(k,focus){
    tabs.forEach(function(t,i){var on=i===k;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;});
    panes.forEach(function(p,i){var on=i===k;p.classList.toggle('is-on',on);if(on){p.removeAttribute('aria-hidden');}else{p.setAttribute('aria-hidden','true');}});
    bgs.forEach(function(b,i){b.classList.toggle('is-on',i===k);}); place(tabs[k],false); if(focus){tabs[k].focus();}
  }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){go(i,false);});
    t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go((i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true);} }); });
  place(tabs[0],true);
  window.addEventListener('resize',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
  window.addEventListener('load',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){place(fx.querySelector('.fx__tab.is-on'),true);});}
})();
