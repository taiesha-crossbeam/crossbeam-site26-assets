/* wfpage: built from redesign/site/platform-mcp.html */
/* story reels: scroll-stepped */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = .75;   /* scroll per step, as a share of the screen (a Home day is 76vh) */
  var reels = [];
  [].forEach.call(document.querySelectorAll('.rls'), function(g){ g.classList.add('rls--sc'); });
  [].forEach.call(document.querySelectorAll('.rl'), function(rl){
    /* the panel (copy + frame) moves into a sticky wrapper; the article becomes the scroll track */
    var pin = document.createElement('div'); pin.className = 'rl__pin';
    while(rl.firstChild) pin.appendChild(rl.firstChild);
    rl.appendChild(pin); rl.classList.add('rl--sc');
    var st = rl.querySelector('.st'), steps = [].slice.call(rl.querySelectorAll('.rl__s')), total = +rl.getAttribute('data-total');
    var at = steps.map(function(s){ return +s.getAttribute('data-at'); });
    var evs = [], cur = st.querySelector('.cur'), path = [];
    [].forEach.call(st.querySelectorAll('[data-seq]'), function(el){
      el.getAttribute('data-seq').split(',').forEach(function(x){ var i = x.indexOf(':'); evs.push({el: el, ms: +x.slice(0, i), fx: x.slice(i + 1)}); });
      var lb = el.querySelector('.lbl'); if(lb) lb.dataset.l = lb.textContent;
    });
    if(cur) cur.getAttribute('data-path').split(',').forEach(function(x){ var i = x.indexOf(':'); var s = x.slice(i + 1), h = s.charAt(0) === '~'; path.push({ms: +x.slice(0, i), sel: h ? s.slice(1) : s, hover: h}); });
    var R = {rl: rl, pin: pin, st: st, steps: steps, at: at, total: total, evs: evs, cur: cur, path: path, list: rl.querySelector('.rl__steps'), k: -2, timers: []};
    reels.push(R);
    steps.forEach(function(s, k){
      function go(){ var top = rl.getBoundingClientRect().top + pageYOffset - R.top + R.slice * (k + .1); scrollTo({top: Math.ceil(top), behavior: reduce ? 'auto' : 'smooth'}); }
      s.addEventListener('click', go);
      s.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } });
    });
    rl.__seek = function(ms){ stop(R); state(R, ms, true); var k = 0; at.forEach(function(a, i){ if(ms >= a) k = i; }); bar(R, k, ms, false); };
  });
  if(!reels.length) return;
  function layout(){
    var vh = innerHeight;
    reels.forEach(function(R){
      /* step list never changes height */
      var list = R.list; list.style.minHeight = ''; var max = 0, on = R.steps.findIndex(function(s){ return s.classList.contains('is-on'); });
      R.steps.forEach(function(s, k){ R.steps.forEach(function(x, j){ x.classList.toggle('is-on', j === k); }); max = Math.max(max, list.offsetHeight); });
      R.steps.forEach(function(x, j){ x.classList.toggle('is-on', j === on); }); list.style.minHeight = max + 'px';
      var h = R.pin.offsetHeight;
      /* centred in the screen; a panel taller than the screen pins by its bottom so the frame and steps stay in view */
      R.top = Math.round(h <= vh ? (vh - h) / 2 : vh - h);
      R.rl.style.setProperty('--pin-top', R.top + 'px');
      R.slice = Math.round(vh * STEP);
      R.rl.style.height = (h + R.slice * R.steps.length) + 'px';
    });
    tick();
  }
  function stop(R){ R.timers.forEach(clearTimeout); R.timers = []; }
  function done(el, on){ el.classList.remove('press'); el.classList.toggle('done', on); var lb = el.querySelector('.lbl'); if(lb && el.getAttribute('data-done-text')) lb.textContent = on ? el.getAttribute('data-done-text') : lb.dataset.l; }
  function panTo(el, on){ el.classList.toggle('scroll', on); var t = on && el.querySelector(el.getAttribute('data-scroll-to')); el.style.transform = t ? 'translateY(' + (-t.offsetTop) + 'px)' : ''; }
  function apply(e, on){
    if(e.fx === 'press'){ if(on) done(e.el, true); else done(e.el, false); }
    else if(e.fx === 'scroll') panTo(e.el, on);
    else e.el.classList.toggle(e.fx, on);
  }
  function moveCur(R, p, snap){
    var cur = R.cur, st = R.st; if(!cur) return;
    if(!p){ cur.classList.remove('on', 'click'); cur.style.transform = ''; return; }
    var tg = st.querySelector(p.sel); if(!tg) return;
    var sr = st.getBoundingClientRect(), r = tg.getBoundingClientRect(), k = st.offsetWidth / (sr.width || 1);
    var x = r.left - sr.left + Math.min(r.width * .5, 36), y = r.top - sr.top + r.height * .55;
    if(p.hover){ x = Math.min(r.right - sr.left - 3, sr.width - 26); y = r.top - sr.top + Math.min(r.height * .5, 12); }
    cur.classList.add('on'); cur.classList.remove('click'); cur.style.transform = 'translate(' + (x * k).toFixed(1) + 'px,' + (y * k).toFixed(1) + 'px)';
    if(!snap && !p.hover) R.timers.push(setTimeout(function(){ cur.classList.add('click'); }, 760));
  }
  /* the stage exactly as it stands at ms; snap = no transitions (used when stepping back) */
  function state(R, ms, snap){
    if(snap) R.st.classList.add('snap');
    R.evs.forEach(function(e){ apply(e, e.ms < ms); });
    var last = null; R.path.forEach(function(p){ if(p.ms - 760 <= ms) last = p; });
    moveCur(R, last, true);
    if(snap){ void R.st.offsetWidth; R.st.classList.remove('snap'); }
  }
  /* step k active; its bar fills over what is left of the step */
  function bar(R, k, ms, run){
    var end = k + 1 < R.at.length ? R.at[k + 1] : R.total;
    R.steps.forEach(function(s, j){ s.classList.toggle('is-on', j === k); s.setAttribute('aria-selected', j === k ? 'true' : 'false'); s.classList.add('bar-hold'); s.style.setProperty('--p', 0); });
    if(k < 0) return;
    var s = R.steps[k]; s.style.setProperty('--p', Math.min(1, Math.max(0, (ms - R.at[k]) / ((end - R.at[k]) || 1))));
    if(!run) return;
    R.rl.style.setProperty('--d', Math.max(.3, (end - ms) / 1000) + 's'); void s.offsetWidth;
    s.classList.remove('bar-hold'); s.style.setProperty('--p', 1);
  }
  /* play step k from its start to the next step's start (the last step runs to the end and holds) */
  function playStep(R, k, back){
    stop(R);
    var a = R.at[k], end = k + 1 < R.at.length ? R.at[k + 1] : R.total;
    state(R, a, back);
    bar(R, k, a, !reduce);
    if(reduce){ state(R, end, true); return; }
    R.evs.forEach(function(e){ if(e.ms >= a && e.ms < end) R.timers.push(setTimeout(function(){
      if(e.fx === 'press'){ e.el.classList.add('press'); R.timers.push(setTimeout(function(){ done(e.el, true); }, 200)); } else apply(e, true); }, e.ms - a)); });
    R.path.forEach(function(p){ var t = p.ms - 760; if(t >= a && t < end) R.timers.push(setTimeout(function(){ moveCur(R, p, false); }, t - a)); });
  }
  var raf = 0;
  function tick(){
    raf = 0;
    reels.forEach(function(R){
      var y = -(R.rl.getBoundingClientRect().top - R.top);            /* px scrolled since the panel pinned */
      var n = R.steps.length, k = y < 0 ? -1 : Math.min(n - 1, Math.floor(y / (R.slice || 1)));
      if(k === R.k) return;
      var prev = R.k; R.k = k;
      if(k < 0){ stop(R); state(R, 0, true); bar(R, 0, 0, false); return; }   /* above the reel: back to its first frame */
      playStep(R, k, prev > k);
    });
  }
  addEventListener('scroll', function(){ if(!raf) raf = requestAnimationFrame(tick); }, {passive: true});
  addEventListener('resize', function(){ reels.forEach(function(R){ R.k = -2; }); layout(); });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  addEventListener('load', layout);
  layout();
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
(function(){
  /* sort views: the Customers featured-story switcher (sliding tab, pane fade, fabric crossfade, arrow keys); the chosen pane's panel replays */
  [].forEach.call(document.querySelectorAll('.fx'), function(fx){
    var tabs = [].slice.call(fx.querySelectorAll('.fx__tab')), panes = [].slice.call(fx.querySelectorAll('.fx__pane')), bgs = [].slice.call(fx.querySelectorAll('.fx__bg')), pill = fx.querySelector('.fx__pill');
    var place = function(t, instant){
      if(instant) pill.style.transition = 'none';
      pill.style.width = t.offsetWidth + 'px'; pill.style.transform = 'translateX(' + t.offsetLeft + 'px)';
      if(instant){ void pill.offsetWidth; pill.style.transition = ''; }
    };
    var go = function(k, focus){
      tabs.forEach(function(t, i){ var on = i === k; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
      panes.forEach(function(p, i){ var on = i === k; p.classList.toggle('is-on', on); if(on) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true');
        var fg = p.querySelector('.anim'); if(on && fg && fg.__play) fg.__play(); });
      bgs.forEach(function(b, i){ b.classList.toggle('is-on', i === k); });
      place(tabs[k], false); if(focus) tabs[k].focus();
    };
    tabs.forEach(function(t, i){
      t.addEventListener('click', function(){ go(i, false); });
      t.addEventListener('keydown', function(e){
        if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); go((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true); }
      });
    });
    var cur = function(){ place(fx.querySelector('.fx__tab.is-on'), true); };
    cur(); window.addEventListener('resize', cur); window.addEventListener('load', cur);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(cur);
  });
})();
;
(function(){var b=document.querySelector(".fx--uc");if(!b)return;if(!("IntersectionObserver" in window)){b.classList.add("uc-go");return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){b.classList.add("uc-go");io.disconnect();}});},{threshold:.25});io.observe(b);})();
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
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .fx, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c';
  function ok(el){ return !el.closest('.ap, .st, .cur'); }
  function done(el){ el.addEventListener('transitionend', function f(e){ if(e.target !== el || e.propertyName !== 'opacity') return; el.removeEventListener('transitionend', f); el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); }); }
  var hero = [].filter.call(document.querySelectorAll(HERO), ok);
  hero.forEach(function(el, i){ el.classList.add('rv'); el.style.setProperty('--rvd', (.1 + i * .09).toFixed(2) + 's'); done(el); });
  var items = [].filter.call(document.querySelectorAll(SCROLL), function(el){ return ok(el) && hero.indexOf(el) < 0; });
  items.forEach(function(el){ el.classList.add('rv'); done(el); });
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ hero.forEach(function(el){ el.classList.add('rv-in'); }); }); });
  var io = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add('rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.forEach(function(el){ io.observe(el); });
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
/* time handed back: scroll position picks the story while the block is pinned; a step click scrolls to it */
(function(){
  var sec = document.querySelector('.tsb'); if(!sec) return;
  var figs = [].slice.call(sec.querySelectorAll('.tsb__f')), cards = [].slice.call(sec.querySelectorAll('.tsb__c')),
      steps = [].slice.call(sec.querySelectorAll('.tsb__steps li')), fig = sec.querySelector('.tsb__fig'), n = cards.length, cur = -1, tick = false;
  var mq = window.matchMedia('(max-width:991px)');
  function show(k){ if(k === cur) return; cur = k;
    [figs, cards, steps].forEach(function(list){ list.forEach(function(el, i){ el.classList.toggle('is-on', i === k); }); });
    steps.forEach(function(li, i){ li.querySelector('button').setAttribute('aria-current', i === k ? 'true' : 'false'); }); }
  function run(){ tick = false; if(mq.matches) return;
    var r = sec.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight), p = Math.max(0, Math.min(1, -r.top / span));
    fig.style.setProperty('--tsp', p.toFixed(3));
    show(Math.min(n - 1, Math.floor(p * n * .999 + 0.0001))); }
  steps.forEach(function(li, i){ li.querySelector('button').addEventListener('click', function(){
    if(mq.matches){ var c = cards[i]; c.scrollIntoView({behavior:'smooth', block:'start'}); return; }
    var top = sec.getBoundingClientRect().top + pageYOffset, span = sec.offsetHeight - innerHeight;
    scrollTo({top: top + span * (i + .5) / n, behavior: 'smooth'}); }); });
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, {passive:true});
  addEventListener('resize', run); run(); if(cur < 0) show(0);
})();
