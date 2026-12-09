/* wfpage: built from redesign/site/use-cases-hyperscalers.html */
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
  /* ---- workflow loop: 13 frames, each beat timed on its own (~10s per loop) ---- */
  var flow = document.querySelector('[data-hsh-flow]');
  if (flow) {
    var CO = [
      {n:'Halden', aws:1, co:1, p:3},
      {n:'Pinemark', aws:0, co:0, p:0},
      {n:'Ostrava', aws:1, co:1, p:2},
      {n:'Corvid', aws:0, co:0, p:0},
      {n:'Lumen', aws:1, co:0, p:0},
      {n:'Kestrel', aws:1, co:1, p:1}
    ];
    var cols = flow.querySelectorAll('.hsh-flow__col');
    var chips = [];
    Array.prototype.forEach.call(cols, function(col, n){
      var box = col.querySelector('[data-chips]');
      CO.forEach(function(t){
        /* col 1 (hyperscaler) marks whether it matched the account; later cols mark co-sell fit */
        if (n === 2 && !t.aws) return;
        if (n === 3 && !t.co) return;
        var yes = n === 1 ? t.aws : t.co;
        var el = document.createElement('span');
        el.className = 'hsh-chip';
        el.innerHTML = '<span class="phi hsh-chip__aws" title="On a hyperscaler"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M160,42A86.11,86.11,0,0,0,82.43,90.88,62,62,0,1,0,72,214h88a86,86,0,0,0,0-172Zm0,160H72a50,50,0,0,1,0-100,50.67,50.67,0,0,1,5.91.35A85.61,85.61,0,0,0,74,128a6,6,0,0,0,12,0,74,74,0,1,1,74,74Z"/></svg></span>' +
          '<span class="hsh-chip__name">' + t.n + '</span>' +
          '<span class="hsh-chip__ck ' + (yes ? 'is-yes' : 'is-no') + '">' + (yes ? '&#10003;' : '&#10005;') + '</span>' +
          (t.p ? '<span class="hsh-chip__pd" title="Partners in the account"><span class="phi"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M112.6,158.43a58,58,0,1,0-57.2,0A93.83,93.83,0,0,0,5.21,196.72a6,6,0,0,0,10.05,6.56,82,82,0,0,1,137.48,0,6,6,0,0,0,10-6.56A93.83,93.83,0,0,0,112.6,158.43ZM38,108a46,46,0,1,1,46,46A46.06,46.06,0,0,1,38,108Zm211,97a6,6,0,0,1-8.3-1.74A81.8,81.8,0,0,0,172,166a6,6,0,0,1,0-12,46,46,0,1,0-17.08-88.73,6,6,0,1,1-4.46-11.14,58,58,0,0,1,50.14,104.3,93.83,93.83,0,0,1,50.19,38.29A6,6,0,0,1,249,205Z"/></svg></span>' + t.p + '</span>' : '');
        box.appendChild(el);
        chips.push({el:el, n:n, t:t, aw:el.querySelector('.hsh-chip__aws'), ck:el.querySelector('.hsh-chip__ck'), pd:el.querySelector('.hsh-chip__pd')});
      });
    });
    var nodes = flow.querySelectorAll('[data-node]');
    var steps = flow.querySelectorAll('[data-step]');
    var conns = flow.querySelectorAll('[data-conn]');

    function render(f){
      var live = f < 12;
      var st = f >= 12 ? 0 : f >= 9 ? 4 : f >= 6 ? 3 : f >= 3 ? 2 : 1;
      chips.forEach(function(c){
        var t = c.t, n = c.n, o = 0;
        if (n === 0) o = !live ? 0 : 1;
        if (n === 1) o = live && f >= 3 ? (!t.aws && f >= 4 ? .4 : 1) : 0;
        if (n === 2) o = live && f >= 6 ? (t.aws && !t.co && f >= 7 ? .35 : 1) : 0;
        if (n === 3) o = live && f >= 9 ? 1 : 0;
        c.el.style.opacity = o;
        c.aw.style.opacity = t.aws && f >= 1 && live ? 1 : 0;
        c.ck.style.opacity = n === 0 ? 0 : (n === 1 ? (f >= 4 && live ? 1 : 0) : 1);
        if (c.pd) c.pd.style.opacity = (n === 3 || (n === 2 && f >= 7)) ? 1 : 0;
      });
      for (var i = 0; i < 4; i++) {
        var on = st === i + 1, past = st > i + 1;
        nodes[i].classList.toggle('is-on', on);
        nodes[i].classList.toggle('is-past', past);
        steps[i].classList.toggle('is-on', on);
        steps[i].classList.toggle('is-past', past);
        steps[i].classList.toggle('is-dim', st < i + 1);
      }
      for (var k = 0; k < conns.length; k++) conns[k].classList.toggle('is-lit', live && f >= 3 * (k + 1));
    }

    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    /* per frame: three beats per step (show, mark, settle), a longer hold on the co-sell result, a short reset */
    var D = [900, 700, 500, 900, 700, 500, 900, 700, 500, 900, 900, 1400, 450];
    var f = reduce ? 10 : 0, timer = null;
    render(f);
    function tick(){ f = (f + 1) % 13; render(f); timer = setTimeout(tick, D[f]); }
    function play(){ if (!timer && !reduce) timer = setTimeout(tick, D[f]); }
    function stop(){ clearTimeout(timer); timer = null; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function(es){ es[0].isIntersecting ? play() : stop(); }, {threshold:.25}).observe(flow);
    } else { play(); }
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


(function(){ /* hyperscaler workflow: accounts move node to node; steps follow on the reel rail; click a step to jump */
  var root = document.querySelector('[data-hfl]'); if (!root) return;
  var CO = [
      {n:'Halden', aws:1, co:1, p:3},
      {n:'Pinemark', aws:0, co:0, p:0},
      {n:'Ostrava', aws:1, co:1, p:2},
      {n:'Corvid', aws:0, co:0, p:0},
      {n:'Lumen', aws:1, co:0, p:0},
      {n:'Kestrel', aws:1, co:1, p:1}
    ];
  var nodes = root.querySelectorAll('.hfl__n'), conns = root.querySelectorAll('.hfl__k'), steps = root.querySelectorAll('.hfl__s');
  var tr = root.querySelector('.hfl__tr'), fr = root.querySelector('.hfl__f');
  var chips = [];
  [].forEach.call(nodes, function(nd, n){
    var box = nd.querySelector('.hfl__ch');
    CO.forEach(function(t){
      if (n === 2 && !t.aws) return;
      if (n === 3 && !t.co) return;
      var yes = n === 1 ? t.aws : t.co, el = document.createElement('span');
      el.className = 'hfl__c w';
      el.innerHTML = '<span class="phi hfl__aw" title="On a hyperscaler"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M160,42A86.11,86.11,0,0,0,82.43,90.88,62,62,0,1,0,72,214h88a86,86,0,0,0,0-172Zm0,160H72a50,50,0,0,1,0-100,50.67,50.67,0,0,1,5.91.35A85.61,85.61,0,0,0,74,128a6,6,0,0,0,12,0,74,74,0,1,1,74,74Z"/></svg></span><span class="hfl__cn">' + t.n + '</span>' +
        (n ? '<span class="hfl__ck ' + (yes ? 'y">&#10003;' : 'n">&#10005;') + '</span>' : '') +
        (t.p && n >= 2 ? '<span class="hfl__pd" title="Partners in the account"><span class="phi"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M112.6,158.43a58,58,0,1,0-57.2,0A93.83,93.83,0,0,0,5.21,196.72a6,6,0,0,0,10.05,6.56,82,82,0,0,1,137.48,0,6,6,0,0,0,10-6.56A93.83,93.83,0,0,0,112.6,158.43ZM38,108a46,46,0,1,1,46,46A46.06,46.06,0,0,1,38,108Zm211,97a6,6,0,0,1-8.3-1.74A81.8,81.8,0,0,0,172,166a6,6,0,0,1,0-12,46,46,0,1,0-17.08-88.73,6,6,0,1,1-4.46-11.14,58,58,0,0,1,50.14,104.3,93.83,93.83,0,0,1,50.19,38.29A6,6,0,0,1,249,205Z"/></svg></span>' + t.p + '</span>' : '');
      el.style.setProperty('--dl', (box.children.length * .07) + 's');
      box.appendChild(el); chips.push({el: el, n: n, t: t});
    });
  });
  /* beats per step: arrive, mark, settle; a long hold on the co-sell shortlist, then a quiet reset */
  var D = [1100, 800, 800, 1100, 900, 800, 1100, 900, 800, 1100, 900, 1900, 600], N = D.length;
  var f = 0, timer = null, seen = false, reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function stepOf(g){ return g >= 12 ? -1 : Math.floor(g / 3); }
  function render(g){
    var st = stepOf(g), live = st >= 0;
    chips.forEach(function(c){
      var t = c.t, n = c.n, at = 3 * n, el = c.el.classList;
      var here = live && g >= at;
      el.toggle('w', !here);
      el.toggle('aw', here && t.aws && (n > 0 || g >= 1));
      el.toggle('ck', here && n > 0 && g >= at + 1);
      el.toggle('pd', here && n >= 2 && g >= at + 1);
      el.toggle('d', here && ((n === 1 && !t.aws && g >= at + 2) || (n === 2 && !t.co && g >= at + 2)));
    });
    [].forEach.call(nodes, function(nd, i){ nd.classList.toggle('is-on', st === i); nd.classList.toggle('is-past', live && st > i); });
    [].forEach.call(conns, function(k, i){
      var on = live && g >= 3 * (i + 1);
      if (on && g === 3 * (i + 1)) { k.classList.remove('go'); void k.offsetWidth; k.classList.add('go'); }
      k.classList.toggle('on', on); if (!on) k.classList.remove('go');
    });
    [].forEach.call(steps, function(s, i){
      var on = st === i, past = live && st > i;
      s.classList.toggle('is-on', on); s.classList.toggle('is-past', past);
      s.setAttribute('aria-current', on ? 'step' : 'false');
      if (on && g === 3 * i) {   /* fill the rail over this step's three beats */
        var d = (D[3*i] + D[3*i+1] + D[3*i+2]) / 1000;
        s.style.transition = 'none'; s.style.setProperty('--p', 0); void s.offsetWidth; s.style.transition = '';
        s.style.setProperty('--d', (i === 3 ? d + D[11] / 1000 - .9 : d) + 's'); s.style.setProperty('--p', reduce ? 1 : 1);
      } else if (!on) { s.style.setProperty('--p', past ? 1 : 0); }
    });
    centre(live ? st : 0);
  }
  function centre(i){   /* tablet and phone: slide the active node to the middle of the frame */
    if (window.innerWidth > 991) { tr.style.transform = ''; return; }
    var nd = nodes[i], x = fr.clientWidth / 2 - (nd.offsetLeft + nd.offsetWidth / 2);
    tr.style.transform = 'translateX(' + x + 'px)';
  }
  function tick(){ f = (f + 1) % N; render(f); timer = setTimeout(tick, D[f]); }
  function play(){ if (!timer && !reduce) timer = setTimeout(tick, D[f]); }
  function stop(){ clearTimeout(timer); timer = null; }
  function jump(i){ stop(); f = reduce ? 3 * i + 2 : 3 * i; render(f); if (seen) play(); }
  [].forEach.call(steps, function(s, i){
    s.addEventListener('click', function(){ jump(i); });
    s.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(i); } });
  });
  if (reduce) f = 11;
  render(f);
  window.addEventListener('resize', function(){ centre(Math.max(0, stepOf(f))); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ seen = es[0].isIntersecting; seen ? play() : stop(); }, {threshold: .3}).observe(root);
  else { seen = true; play(); }
})();

(function(){ /* benefit cards: reveal each beat in order while the card is in view; replay every 7.5s */
  var vz = document.querySelectorAll('.hsh-ben__viz'); if (!vz.length) return;
  var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  [].forEach.call(vz, function(v){
    var bs = v.querySelectorAll('[data-b]'), ts = [], loop = null;
    function run(){
      ts.forEach(clearTimeout); ts = [];
      [].forEach.call(bs, function(b){ b.classList.remove('in'); ts.push(setTimeout(function(){ b.classList.add('in'); }, +b.getAttribute('data-b') + 350)); });
      ts.push(setTimeout(function(){ [].forEach.call(bs, function(b){ b.classList.remove('in'); }); }, 6900));
    }
    if (reduce || !('IntersectionObserver' in window)) { [].forEach.call(bs, function(b){ b.classList.add('in'); }); return; }
    new IntersectionObserver(function(es){
      if (es[0].isIntersecting) { if (!loop) { run(); loop = setInterval(run, 7500); } }
      else { clearInterval(loop); loop = null; ts.forEach(clearTimeout); [].forEach.call(bs, function(b){ b.classList.add('in'); }); }
    }, {threshold: .45}).observe(v);
  });
})();
