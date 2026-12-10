/* ============================================================
   CROSSBEAM ACADEMY: DEMO PLAYER (demo-player.js)
   A Navattic-style guided tour over an HTML recreation of the app.

   Usage in a lesson:
     <figure class="demo" data-demo="populations-customers"></figure>
     <script src="../js/demo-icons.js"></script>
     <script src="../js/demo-player.js"></script>
     <script src="../demos/populations-customers.js"></script>

   A demo file registers itself with AcademyDemo.register(id, def):
     def.title    string, used for the accessible label
     def.render   function(state) -> HTML string for the 1280x800 app canvas
     def.steps    array of steps:
       { state:   object passed to render (merged over the previous step's state)
         kind:    'modal' | 'tip'
         target:  value of a data-t attribute in the rendered app (tips)
         place:   'bottom' | 'top' | 'right' | 'left' (preferred tip side)
         advance: 'next' (button) | 'click' (learner clicks the target)
         body:    HTML for the tooltip / card
         button:  label for the Next button (default "Next")
         quiz:    { options:[{label, correct, why}] } for a knowledge check
         id:      optional name other steps can jump to
         choices: [{label, goto}] branch buttons; goto is a step id (or 0-based index)
         goto:    step id the Next button jumps to instead of the following step }
   Back retraces the path the learner took, so branches step back correctly.
   Fires a "demo:complete" event on the figure when the last step is reached.
   ============================================================ */
(function(){
  'use strict';
  var registry = {};
  var CANVAS_W = 1280, CANVAS_H = 800;
  var NARROW = 600;        /* below this frame width the tip moves under the viewport */
  var ZOOM_REGION = 680;   /* on narrow frames, show this many canvas px around the target */

  function icon(name, cls){
    var d = (window.XB_ICONS || {})[name];
    if(!d) return '';
    var paths = Array.isArray(d[2])
      ? '<path opacity=".4" d="'+d[2][0]+'"/><path d="'+d[2][1]+'"/>'
      : '<path d="'+d[2]+'"/>';
    return '<svg class="xi'+(cls ? ' '+cls : '')+'" viewBox="0 0 '+d[0]+' '+d[1]+'" aria-hidden="true">'+paths+'</svg>';
  }

  var UI = {
    back:    '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z"/></svg>',
    restart: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M222,128a94,94,0,0,1-93.33,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L45.49,94H72a6,6,0,0,1,0,12H32a6,6,0,0,1-6-6V60a6,6,0,0,1,12,0V86.11L61.51,62.79A94,94,0,0,1,222,128Z"/></svg>',
    close:   '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"/></svg>',
    full:    '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M214,48V96a6,6,0,0,1-12,0V62.48l-45.76,45.76a6,6,0,0,1-8.48-8.48L193.52,54H160a6,6,0,0,1,0-12h48A6,6,0,0,1,214,48ZM99.76,147.76,54,193.52V160a6,6,0,0,0-12,0v48a6,6,0,0,0,6,6H96a6,6,0,0,0,0-12H62.48l45.76-45.76a6,6,0,0,0-8.48-8.48Z"/></svg>',
    check:   '<svg viewBox="0 0 256 256" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"/></svg>'
  };

  function el(tag, cls, html){
    var e = document.createElement(tag);
    if(cls) e.className = cls;
    if(html != null) e.innerHTML = html;
    return e;
  }
  function merge(a, b){
    var o = {}, k;
    for(k in a) o[k] = a[k];
    for(k in b) o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && o[k] && typeof o[k] === 'object') ? merge(o[k], b[k]) : b[k];
    return o;
  }
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function Player(fig, def){
    this.fig = fig;
    this.def = def;
    this.i = -1;
    this.hist = [];
    this.renderedKey = null;
    /* resolve each step's full state once */
    var s = {};
    this.states = def.steps.map(function(st){ s = merge(s, st.state || {}); return s; });
    this.build();
    /* ?step=N opens a demo at step N (1-based), for QA and deep links */
    var q = parseInt(new URLSearchParams(location.search).get('step'), 10);
    this.go(q > 0 && q <= def.steps.length ? q - 1 : 0, true);
  }

  Player.prototype.build = function(){
    var f = this.fig, self = this;
    f.setAttribute('aria-label', (this.def.title || 'Product demo') + ', interactive walkthrough');
    f.innerHTML = '';
    this.frame = el('div', 'demo__frame');
    this.viewport = el('div', 'demo__viewport');
    this.canvas = el('div', 'demo__canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    this.layer = el('div', 'demo__layer');
    this.scrim = el('div', 'demo__scrim');
    this.ring = el('div', 'demo__ring');
    this.beacon = el('div', 'demo__beacon');
    this.tip = el('div', 'demo__tip');
    this.card = el('div', 'demo__card');
    this.tip.setAttribute('role', 'dialog');
    this.card.setAttribute('role', 'dialog');
    this.layer.append(this.scrim, this.ring, this.beacon, this.tip, this.card);
    this.viewport.append(this.canvas, this.layer);

    this.caption = el('div', 'demo__caption');
    this.caption.setAttribute('aria-live', 'polite');

    var bar = el('div', 'demo__bar');
    this.count = el('span', 'demo__count');
    var prog = el('div', 'demo__progress');
    this.progress = el('i');
    prog.appendChild(this.progress);
    var tools = el('div', 'demo__tools');
    this.bBack = el('button', 'demo__tool', UI.back);
    this.bBack.type = 'button'; this.bBack.setAttribute('aria-label', 'Previous step');
    this.bRestart = el('button', 'demo__tool', UI.restart);
    this.bRestart.type = 'button'; this.bRestart.setAttribute('aria-label', 'Start over');
    this.bFull = el('button', 'demo__tool', UI.full);
    this.bFull.type = 'button'; this.bFull.setAttribute('aria-label', 'Expand demo');
    tools.append(this.bBack, this.bRestart, this.bFull);
    bar.append(this.count, prog, tools);

    this.live = el('p', 'demo__sr');
    this.live.setAttribute('aria-live', 'polite');

    this.frame.append(this.viewport, this.caption, bar);
    f.append(this.frame, this.live);

    this.bBack.addEventListener('click', function(){ self.back(); });
    this.bRestart.addEventListener('click', function(){ self.go(0); });
    this.bFull.addEventListener('click', function(){ self.toggleExpand(); });

    /* clicks inside the app: only the current target advances. Next steps advance on it too,
       so a learner who clicks the highlighted element instead of Next is never stuck */
    this.canvas.addEventListener('click', function(e){
      var st = self.def.steps[self.i];
      if(!st || !st.target || st.kind !== 'tip' || st.quiz || st.choices) return;
      if(e.target.closest('[data-t="'+st.target+'"]')) self.forward(st.goto != null ? st.goto : self.i + 1);
    });
    /* the ring sits above the canvas but lets clicks through; keyboard users get Enter on the tip */
    f.addEventListener('keydown', function(e){
      if(e.target.closest('input,textarea')) return;
      if(e.key === 'ArrowRight'){ e.preventDefault(); self.next(); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); self.back(); }
    });
    f.tabIndex = -1;

    if('ResizeObserver' in window){
      new ResizeObserver(function(){ self.layout(); }).observe(this.viewport);
    } else {
      window.addEventListener('resize', function(){ self.layout(); });
    }
    document.addEventListener('fullscreenchange', function(){ self.layout(); });
    document.addEventListener('webkitfullscreenchange', function(){ self.layout(); });
    /* late fonts and images move the app's content: re-measure the hotspot when they land */
    if(document.fonts){
      if(document.fonts.ready) document.fonts.ready.then(function(){ self.layout(); });
      if(document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function(){ self.layout(); });
    }
    this.canvas.addEventListener('load', function(){ self.layout(); }, true);
    /* screens that animate in (drawers, modals, menus) move the target while they settle:
       re-measure when an animation ends so the hotspot sits on the final position */
    this.canvas.addEventListener('animationend', function(){ self.layout(); }, true);
    this.canvas.addEventListener('transitionend', function(){ self.layout(); }, true);
  };

  /* follow the target for a few frames after a step change, so the ring tracks any entrance animation */
  Player.prototype.track = function(){
    var self = this, until = Date.now() + 450;
    cancelAnimationFrame(this.raf);
    (function tick(){ self.layout(); if(Date.now() < until) self.raf = requestAnimationFrame(tick); })();
  };

  /* expanded view: the figure lifts into a centred overlay over a dimmed page; a placeholder keeps
     the lesson from jumping. Close with the X, Esc, or a click on the backdrop. */
  Player.prototype.toggleExpand = function(){
    var f = this.fig, self = this;
    if(f.classList.contains('is-expanded')){
      f.classList.remove('is-expanded');
      if(this.backdrop) this.backdrop.remove();
      if(this.placeholder) this.placeholder.remove();
      document.removeEventListener('keydown', this.onEsc);
      document.documentElement.classList.remove('demo-expanded');
      this.bFull.innerHTML = UI.full; this.bFull.setAttribute('aria-label', 'Expand demo');
      this.layout();
      this.bFull.focus({ preventScroll: true });
      /* back to exactly where the learner was on the page */
      window.scrollTo(this.scrollAt.x, this.scrollAt.y);
      return;
    }
    this.scrollAt = { x: window.scrollX, y: window.scrollY };
    this.placeholder = el('div', 'demo__placeholder');
    this.placeholder.style.height = f.offsetHeight + 'px';
    f.parentNode.insertBefore(this.placeholder, f);
    this.backdrop = el('div', 'demo__backdrop');
    this.backdrop.addEventListener('click', function(){ self.toggleExpand(); });
    document.body.appendChild(this.backdrop);
    f.classList.add('is-expanded');
    document.documentElement.classList.add('demo-expanded');
    this.onEsc = this.onEsc || function(e){ if(e.key === 'Escape') self.toggleExpand(); };
    document.addEventListener('keydown', this.onEsc);
    this.bFull.innerHTML = UI.close; this.bFull.setAttribute('aria-label', 'Close expanded demo');
    this.layout();
    this.focusAction();
    window.scrollTo(this.scrollAt.x, this.scrollAt.y);
  };

  Player.prototype.toggleFull = function(){
    var f = this.fig;
    var cur = document.fullscreenElement || document.webkitFullscreenElement;
    if(cur){ (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
    else { (f.requestFullscreen || f.webkitRequestFullscreen).call(f); }
  };

  /* "next" from a click step: let keyboard users advance too */
  Player.prototype.next = function(){
    var st = this.def.steps[this.i];
    if(st && (st.quiz || st.choices)) return;
    this.forward(st && st.goto != null ? st.goto : this.i + 1);
  };

  /* step id or index -> index */
  Player.prototype.find = function(ref){
    if(typeof ref === 'number') return ref;
    var steps = this.def.steps;
    for(var j = 0; j < steps.length; j++) if(steps[j].id === ref) return j;
    return -1;
  };
  Player.prototype.forward = function(ref){
    var n = this.find(ref);
    if(n < 0 || n >= this.def.steps.length) return;
    this.hist.push(this.i);
    this.go(n, false, true);
  };
  Player.prototype.back = function(){
    if(this.hist.length) this.go(this.hist.pop(), false, true);
    else if(this.i > 0) this.go(this.i - 1, false, true);
  };
  /* a step ends the demo when nothing follows it on the learner's path */
  Player.prototype.isEnd = function(n){
    var st = this.def.steps[n];
    return !st.choices && st.goto == null && n === this.def.steps.length - 1;
  };

  /* index of the first step that points at something in the sidebar (Infinity if none). Before it the
     sidebar is drawn at rest, so a demo doesn't open on a group the learner never chose */
  Player.prototype.firstNavStep = function(){
    if(this._firstNav != null) return this._firstNav;
    var steps = this.def.steps, box = document.createElement('div');
    this._firstNav = Infinity;
    for(var i = 0; i < steps.length; i++){
      if(!steps[i].target) continue;
      box.innerHTML = this.def.render(this.states[i], null, icon);
      var t = box.querySelector('[data-t="' + steps[i].target + '"]');
      if(t && t.closest('.xb-side, .xb-nv-rail, .xb-nv-fly')){ this._firstNav = i; break; }
    }
    return this._firstNav;
  };

  Player.prototype.pathLen = function(n, depth){
    var steps = this.def.steps, c = 0, guard = 0;
    while(n >= 0 && n < steps.length && guard++ < 400){
      var st = steps[n]; c++;
      if(st.choices){
        if((depth || 0) > 4) return c;
        var self = this, best = 0;
        st.choices.forEach(function(o){ var k = self.find(o.goto); if(k >= 0) best = Math.max(best, self.pathLen(k, (depth || 0) + 1)); });
        return c + best;
      }
      if(st.goto == null && n === steps.length - 1) return c;
      n = st.goto != null ? this.find(st.goto) : n + 1;
    }
    return c;
  };

  Player.prototype.go = function(n, first, keepHist){
    var steps = this.def.steps;
    if(n < 0 || n >= steps.length) return;
    if(!keepHist) this.hist = [];
    this.i = n;
    var st = steps[n], state = this.states[n];
    var plain = n < this.firstNavStep();
    var key = JSON.stringify(state) + (plain ? '|plain' : '');
    if(key !== this.renderedKey){
      var prev = this.renderedState;
      window.AcademyDemo.plainNav = plain;
      this.canvas.innerHTML = this.def.render(state, prev || null, icon);
      window.AcademyDemo.plainNav = false;
      this.renderedKey = key;
      this.renderedState = state;
    }
    var f = this.fig;
    f.classList.toggle('is-modal', st.kind === 'modal');
    f.classList.toggle('is-click', st.advance === 'click');
    f.classList.toggle('has-target', !!st.target);

    var prevT = this.canvas.querySelector('.is-target');
    if(prevT) prevT.classList.remove('is-target');
    this.targetEl = st.target ? this.canvas.querySelector('[data-t="'+st.target+'"]') : null;
    if(this.targetEl) this.targetEl.classList.add('is-target');

    this.fill(st);
    var at = this.hist.length + 1, of = this.hist.length + this.pathLen(n);
    this.count.textContent = 'Step ' + at + ' of ' + of;
    this.progress.style.width = (at / of * 100) + '%';
    this.bBack.disabled = n === 0 && !this.hist.length;
    this.live.textContent = 'Step ' + at + ' of ' + of + '. ' + this.textOf(st.body);

    this.track();
    if(this.isEnd(n)){
      f.dispatchEvent(new CustomEvent('demo:complete', { bubbles: true, detail: { id: f.getAttribute('data-demo') } }));
    }
    if(!first) this.focusAction();
  };

  Player.prototype.textOf = function(html){
    var d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent.replace(/\s+/g, ' ').trim();
  };

  /* builds the tip/card body; the caption mirrors it for narrow frames */
  Player.prototype.fill = function(st){
    var self = this;
    var make = function(){
      var wrap = el('div');
      wrap.appendChild(el('div', 'demo__body', st.body || ''));
      if(st.quiz){
        var opts = el('div', 'demo__opts');
        var fb = el('p', 'demo__feedback');
        fb.setAttribute('aria-live', 'polite');
        st.quiz.options.forEach(function(o){
          var b = el('button', 'demo__opt', '<span>'+o.label+'</span>');
          b.type = 'button';
          b.addEventListener('click', function(){
            if(o.correct){
              b.classList.add('is-right');
              b.insertAdjacentHTML('beforeend', UI.check);
              setTimeout(function(){ self.forward(st.goto != null ? st.goto : self.i + 1); }, reduced ? 0 : 450);
            } else {
              b.classList.add('is-wrong');
              fb.textContent = o.why || 'Not quite. Try again.';
            }
          });
          opts.appendChild(b);
        });
        wrap.append(opts, fb);
      } else if(st.choices){
        var ch = el('div', 'demo__opts');
        st.choices.forEach(function(o){
          var b = el('button', 'demo__opt', '<span>'+o.label+'</span>');
          b.type = 'button';
          b.addEventListener('click', function(){ self.forward(o.goto); });
          ch.appendChild(b);
        });
        wrap.appendChild(ch);
      } else {
        var foot = el('div', 'demo__foot');
        if(st.advance === 'click'){
          foot.appendChild(el('span', 'demo__hint', 'Click the highlighted spot'));
        } else {
          foot.appendChild(el('span'));
          var isLast = self.isEnd(self.i);
          var b = el('button', 'demo__btn', st.button || (isLast ? 'Start over' : 'Next'));
          b.type = 'button';
          b.addEventListener('click', function(){ isLast ? self.go(0) : self.forward(st.goto != null ? st.goto : self.i + 1); });
          foot.appendChild(b);
        }
        wrap.appendChild(foot);
      }
      return wrap;
    };
    var box = st.kind === 'modal' ? this.card : this.tip;
    var other = st.kind === 'modal' ? this.tip : this.card;
    other.classList.remove('is-in');
    other.innerHTML = '';
    box.classList.remove('is-in');
    box.innerHTML = '';
    box.appendChild(make());
    this.caption.innerHTML = '';
    this.caption.appendChild(make());
    /* in on the next frame so the transition plays; skip it if the learner has already moved on,
       or a stale card would fade back in over the next step and swallow its clicks */
    var self2 = this, shown = this.shown = (this.shown || 0) + 1;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(self2.shown === shown) box.classList.add('is-in'); }); });
  };

  Player.prototype.focusAction = function(){
    var scope = this.fig.classList.contains('is-narrow') ? this.caption : (this.def.steps[this.i].kind === 'modal' ? this.card : this.tip);
    var b = scope.querySelector('.demo__btn, .demo__opt');
    if(b) b.focus({ preventScroll: true });
    else this.fig.focus({ preventScroll: true });
  };

  Player.prototype.layout = function(){
    var vw = this.viewport.clientWidth, vh = this.viewport.clientHeight;
    if(!vw) return;
    var narrow = this.frame.clientWidth < NARROW;
    this.fig.classList.toggle('is-narrow', narrow);
    this.fig.classList.toggle('is-compact', !narrow && vw < 900);
    var base = vw / CANVAS_W;
    var s = base, tx = 0, ty = 0;
    var t = this.targetEl;
    var tr = null;
    if(t){
      /* target box in canvas px (unscaled). Measured from the rendered boxes, so CSS transforms
         inside the app (e.g. modals centred with translate) count; dividing by the canvas's
         rendered scale makes it independent of the canvas transform, even mid-transition. */
      var cR = this.canvas.getBoundingClientRect(), tR = t.getBoundingClientRect();
      var k = cR.width ? CANVAS_W / cR.width : 1;
      tr = { x: (tR.left - cR.left) * k, y: (tR.top - cR.top) * k, w: tR.width * k, h: tR.height * k };
    }
    if(narrow && tr){
      s = vw / ZOOM_REGION;
      var cx = tr.x + tr.w / 2, cy = tr.y + tr.h / 2;
      tx = Math.min(0, Math.max(vw - CANVAS_W * s, vw / 2 - cx * s));
      ty = Math.min(0, Math.max(vh - CANVAS_H * s, vh / 2 - cy * s));
    }
    this.canvas.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';

    if(tr){
      var pad = 4;
      var R = { x: tx + tr.x * s - pad, y: ty + tr.y * s - pad, w: tr.w * s + pad * 2, h: tr.h * s + pad * 2 };
      this.ring.style.left = R.x + 'px';
      this.ring.style.top = R.y + 'px';
      this.ring.style.width = R.w + 'px';
      this.ring.style.height = R.h + 'px';
      /* on small targets (an arrow, a checkbox) the dot would hide the target: sit it just outside the corner */
      /* on small targets (an arrow, a checkbox) a dot would hide the target or its neighbours:
         drop it and let the ring itself pulse */
      this.fig.classList.toggle('is-small-target', Math.min(R.w, R.h) < 40);
      this.beacon.style.left = (R.x + R.w - 2) + 'px';
      this.beacon.style.top = (R.y + 2) + 'px';
      if(!narrow) this.placeTip(this.clearBox(t, R, tx, ty, s, cR, k, pad), vw, vh);
    }
  };

  /* the box the tip must keep clear of: the target plus the row it sits in (an arrow's label,
     a checkbox's text), so the tip never covers what the copy tells the learner to look at */
  Player.prototype.clearBox = function(t, R, tx, ty, s, cR, k, pad){
    var tR = t.getBoundingClientRect(), best = null;
    var maxH = Math.max(tR.height + 16 / k, 48 / k), maxW = 640 / k;
    for(var a = t.parentElement; a && a !== this.canvas; a = a.parentElement){
      var r = a.getBoundingClientRect();
      if(r.height > maxH || r.width > maxW) break;
      best = r;
    }
    if(!best) return R;
    var x0 = Math.min(tR.left, best.left), y0 = Math.min(tR.top, best.top);
    var x1 = Math.max(tR.right, best.right), y1 = Math.max(tR.bottom, best.bottom);
    var c = { x: (x0 - cR.left) * k, y: (y0 - cR.top) * k, w: (x1 - x0) * k, h: (y1 - y0) * k };
    return { x: tx + c.x * s - pad, y: ty + c.y * s - pad, w: c.w * s + pad * 2, h: c.h * s + pad * 2 };
  };

  Player.prototype.placeTip = function(R, vw, vh){
    var st = this.def.steps[this.i];
    if(st.kind === 'modal') return;
    var tip = this.tip, gap = 14, m = 10;
    /* tips scale with the frame: 300px on a wide demo, down to 230px in a lesson column (~740px) */
    var tw = Math.min(Math.round(Math.max(230, Math.min(300, vw * 0.31))), vw - m * 2);
    tip.style.width = tw + 'px';
    var th = tip.offsetHeight;
    var spots = {
      bottom: { x: R.x + R.w / 2 - tw / 2, y: R.y + R.h + gap, fit: R.y + R.h + gap + th <= vh - m },
      top:    { x: R.x + R.w / 2 - tw / 2, y: R.y - gap - th, fit: R.y - gap - th >= m },
      right:  { x: R.x + R.w + gap, y: R.y + R.h / 2 - th / 2, fit: R.x + R.w + gap + tw <= vw - m },
      left:   { x: R.x - gap - tw, y: R.y + R.h / 2 - th / 2, fit: R.x - gap - tw >= m }
    };
    var order = [st.place || 'bottom', 'bottom', 'top', 'right', 'left'];
    var pick = null;
    for(var k = 0; k < order.length; k++){ if(spots[order[k]].fit){ pick = spots[order[k]]; break; } }
    if(!pick){
      /* nothing fits fully beside the target (tall tip, big target, small frame): of the four sides
         and four corners, clamped into the frame, take the spot that covers the least of the target */
      var cl = function(p){ return { x: Math.max(m, Math.min(vw - tw - m, p.x)), y: Math.max(m, Math.min(vh - th - m, p.y)) }; };
      var cands = [spots[st.place || 'bottom'], spots.bottom, spots.top, spots.right, spots.left,
        { x: m, y: m }, { x: vw - tw - m, y: m }, { x: m, y: vh - th - m }, { x: vw - tw - m, y: vh - th - m }];
      /* a wide target (a table row) reads from the left (names, labels): if it must be covered,
         cover its right-hand end, so right-aligned spots are tried first and win ties */
      if(R.w > vw * 0.5) cands = [{ x: vw - tw - m, y: R.y + R.h / 2 - th / 2 }, { x: vw - tw - m, y: m }, { x: vw - tw - m, y: vh - th - m }].concat(cands);
      var bestA = Infinity, wide = R.w > vw * 0.5;
      /* on a wide target the start (names, labels) matters most: covering it costs far more */
      var L = { x: R.x, y: R.y, w: Math.min(R.w, 320), h: R.h };
      var over = function(q, B){
        return Math.max(0, Math.min(q.x + tw, B.x + B.w) - Math.max(q.x, B.x)) * Math.max(0, Math.min(q.y + th, B.y + B.h) - Math.max(q.y, B.y));
      };
      cands.forEach(function(c){
        var q = cl(c), a = over(q, R) + (wide ? over(q, L) * 50 : 0);
        if(a < bestA - 1){ bestA = a; pick = q; }
      });
    }
    tip.style.left = Math.max(m, Math.min(vw - tw - m, pick.x)) + 'px';
    tip.style.top = Math.max(m, Math.min(vh - th - m, pick.y)) + 'px';
  };

  window.AcademyDemo = {
    icon: icon,
    registry: registry,
    /* mount a registered demo into a figure on demand (demo browser page) */
    mount: function(fig, id){
      if(!registry[id]) return null;
      fig.setAttribute('data-demo', id);
      fig.__demo = new Player(fig, registry[id]);
      return fig.__demo;
    },
    register: function(id, def){
      registry[id] = def;
      document.querySelectorAll('.demo[data-demo="'+id+'"]').forEach(function(f){
        if(!f.__demo) f.__demo = new Player(f, def);
      });
    }
  };
})();
