(function(){
  var ALL = window.XY_PROJECTS, $ = function(id){ return document.getElementById(id); };
  var grid = $('grid'), line = $('line'), X = $('xy-x'), Y = $('xy-y'), pin = $('xy-pin'), sort = $('sort'), options = $('options');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(hover: none)');
  var saved = (function(){ try { return JSON.parse(sessionStorage.getItem('xy-sort-by')) || {}; } catch(e){ return {}; } })();
  var type = saved.type || '', where = saved.where || '', byYear = !!saved.byYear, rows = [], shown = null, held = false, swapping = 0;
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }

  // ---- cards: built once, then only re-ordered
  function picture(c, i){
    var n;
    if (c.video){ n = el('video'); n.muted = n.loop = n.playsInline = true; n.preload = 'none'; n.poster = c.poster; n.dataset.src = c.video; n.setAttribute('role', 'img'); n.setAttribute('aria-label', c.alt); n.width = c.w; n.height = c.h; }
    else { n = new Image(c.w, c.h); if (i > 1) n.loading = 'lazy'; n.alt = c.alt; n.src = c.src; }
    if (c.crop) n.style.aspectRatio = c.crop; if (c.pos) n.style.objectPosition = c.pos;
    return n;
  }
  ALL.forEach(function(p, i){
    var a = p.card = el('a', 'card'), art = el('span', 'art'), cap = el('span', 'cap'), moving = p.cover.filter(function(c){ return c.motion; })[0];
    a.href = p.url; a.id = 'card-' + p.id; a.dataset.k = p.id; a.setAttribute('aria-haspopup', 'dialog');
    ['row', 'col', 'span', 'drop'].forEach(function(k, n){ a.style.setProperty('--' + k, p.place[n] + (k === 'col' ? 1 : 0)); });
    if (p.half) a.classList.add('half'); else if (p.place[2] < 36) a.classList.add('small'); if (p.place[1] > 30) a.classList.add('right');
    p.cover.forEach(function(c){ art.append(picture(c, i)); });
    cap.append(el('span', 'name', p.title), el('span', 'year', p.when || p.year || ''));
    if (p.client) cap.append(el('span', 'sub', p.client)); if (p.note) cap.append(el('span', 'sub note', p.note));
    a.append(art, cap);
    a.addEventListener('click', function(e){ if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); viewer.open(p); });
    function enter(){ if (viewerOpen()) return; held = true; show(p, true); if (moving && !reduce.matches) art.firstChild.src = moving.motion; }
    function leave(){ held = false; if (moving) art.firstChild.src = moving.src; }
    if (!touch.matches){ a.addEventListener('mouseenter', enter); a.addEventListener('mouseleave', leave); }
    a.addEventListener('focus', function(){ if (a.matches(':focus-visible')) enter(); }); a.addEventListener('blur', leave);
  });
  // silent loops play only while you can see them
  var watch = new IntersectionObserver(function(es){ es.forEach(function(e){ var v = e.target; v.seen = e.isIntersecting; play(v); }); }, { threshold:.25 });
  function play(v){ if (v.seen && !reduce.matches && !viewerOpen()){ if (!v.src) v.src = v.dataset.src; v.play().catch(function(){}); } else v.pause(); }
  var loops = []; ALL.forEach(function(p){ p.card.querySelectorAll('video').forEach(function(v){ loops.push(v); watch.observe(v); }); });

  // ---- the sentence
  function set(p){ X.textContent = p.pair[0]; Y.textContent = p.pair[1]; line.classList.remove('swap'); }
  function show(p, quick){
    if (!p || p === shown) return; shown = p; clearTimeout(swapping);
    if (quick || reduce.matches) return set(p);
    line.classList.add('swap'); swapping = setTimeout(function(){ set(p); }, 200);
  }
  function reserve(){   // room for the longest sentence, so the work below never jumps
    var ghost = line.cloneNode(true), max = 0; ghost.style.cssText = 'position:absolute;visibility:hidden;min-height:0;width:' + line.clientWidth + 'px';
    [].forEach.call(ghost.querySelectorAll('[id]'), function(n){ n.dataset.g = n.id; n.removeAttribute('id'); }); ghost.removeAttribute('id'); ghost.setAttribute('aria-hidden', 'true');
    line.parentNode.append(ghost);
    ALL.forEach(function(p){ ghost.querySelector('[data-g=xy-x]').textContent = p.pair[0]; ghost.querySelector('[data-g=xy-y]').textContent = p.pair[1]; max = Math.max(max, ghost.offsetHeight); });
    ghost.remove(); line.style.minHeight = max + 'px';
  }
  function follow(){   // phones: the project passing just under the sentence
    if (!touch.matches || viewerOpen()) return;
    var y = pin.getBoundingClientRect().bottom + 40, best = null, bd = 1e9;
    rows.forEach(function(p){ var r = p.card.getBoundingClientRect(), d = Math.abs(r.top - y); if (r.bottom > y && d < bd){ bd = d; best = p; } });
    if (scrollY > 60 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) best = rows[rows.length - 1];   // the last one may never reach the line
    if (best) show(best);
  }
  var raf = 0; addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(function(){ raf = 0; follow(); }); }, { passive:true });
  setInterval(function(){
    if (held || touch.matches || reduce.matches || document.hidden || viewerOpen() || rows.length < 2) return;
    show(rows[(rows.indexOf(shown) + 1) % rows.length]);
  }, 4500);

  // ---- sort by: one choice in each column
  function fits(p, t, w){ return (!t || p.type.indexOf(t) > -1) && (!w || p.where === w); }
  function any(t, w){ return ALL.some(function(p){ return fits(p, t, w); }); }
  function unique(list){ return list.filter(function(x, i){ return x && list.indexOf(x) === i; }); }
  var KINDS = ['Film & TVC', 'Campaigns & outdoor', 'Interactive', 'Branding & graphics', 'Books & zines'], PLACES = ['United States', 'Australia', 'China', 'Everywhere else'];
  // anything new in projects.js still shows up here, at the end
  KINDS = unique(KINDS.concat([].concat.apply([], ALL.map(function(p){ return p.type; })))); PLACES = unique(PLACES.concat(ALL.map(function(p){ return p.where; })));
  if (KINDS.indexOf(type) < 0) type = ''; if (PLACES.indexOf(where) < 0) where = '';
  var buttons = [];
  function column(title, list, isOn, usable, pick){
    var box = el('div', 'col'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', title); box.append(el('span', 'head', title));
    list.forEach(function(o){ var b = el('button', '', o[1]); b.type = 'button'; b.onclick = function(){ pick(o[0]); arrange(); scrollTo(0, 0); };
      buttons.push(function(){ b.setAttribute('aria-pressed', isOn(o[0])); b.disabled = !usable(o[0]); }); box.append(b); });
    options.append(box);
  }
  function named(x){ return [x, x]; }
  column('What it is', [['', 'All']].concat(KINDS.map(named)), function(x){ return type === x; }, function(x){ return any(x, where); }, function(x){ type = x; });
  column('Where it went', [['', 'All']].concat(PLACES.map(named)), function(x){ return where === x; }, function(x){ return any(type, x); }, function(x){ where = x; });
  column('Order', [['', 'My favourites first'], ['new', 'Newest first']], function(x){ return byYear === !!x; }, function(){ return true; }, function(x){ byYear = !!x; });
  function arrange(){
    rows = ALL.filter(function(p){ return fits(p, type, where); });
    if (byYear) rows.sort(function(a, b){ return (b.year || 0) - (a.year || 0); });
    var plain = !type && !where && !byYear;
    grid.classList.toggle('sorted', !plain); held = false;
    grid.replaceChildren.apply(grid, rows.map(function(p){ return p.card; }));
    show(rows[0], true); buttons.forEach(function(f){ f(); });
    sort.firstChild.textContent = plain ? 'Sort by ' : [type, where, byYear && 'Newest'].filter(Boolean).join(', ') + ' ';
    $('status').textContent = plain ? '' : rows.length + (rows.length === 1 ? ' project' : ' projects');
    try { sessionStorage.setItem('xy-sort-by', JSON.stringify({ type:type, where:where, byYear:byYear })); } catch(e){}
  }
  sort.onclick = function(){ options.hidden = !options.hidden; sort.setAttribute('aria-expanded', !options.hidden); sort.lastChild.textContent = options.hidden ? '+' : '–'; };

  // ---- dialogs
  var prizes = $('prizes');
  function viewerOpen(){ return $('viewer').open || prizes.open; }
  $('awards').onclick = function(){ prizes.showModal(); };
  prizes.querySelector('.close').onclick = function(){ prizes.close(); };
  prizes.onclick = function(e){ if (e.target === prizes) prizes.close(); };
  prizes.addEventListener('close', function(){ if (location.hash === '#awards') history.replaceState(null, '', location.pathname + location.search); });
  if (location.hash === '#awards') prizes.showModal();
  document.querySelectorAll('[href="#top"]').forEach(function(a){ a.onclick = function(e){ e.preventDefault(); scrollTo({ top:0, behavior:reduce.matches ? 'auto' : 'smooth' }); }; });

  var icon = document.querySelector('link[rel=icon]'); if (icon) icon.href = icon.href;   // a full path, so it survives the address changing
  arrange(); reserve();
  var w = innerWidth; addEventListener('resize', function(){ if (innerWidth !== w){ w = innerWidth; reserve(); follow(); } });
  var viewer = window.XYViewer(ALL, {
    opened:function(p){ held = false; loops.forEach(play); show(p, true); },
    closed:function(p){ loops.forEach(play); if (p && p.card.isConnected){ var r = p.card.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) p.card.scrollIntoView({ block:'center' }); p.card.focus({ preventScroll:true }); } }
  });

  // the little (x, y) that follows the mouse
  if (!touch.matches){ var m = $('Mouse'); addEventListener('mousemove', function(e){
    m.textContent = '(' + Math.round(e.clientX) + ', ' + Math.round(e.clientY) + ')'; m.style.display = 'block';
    m.style.top = e.clientY + (e.clientY > innerHeight - 40 ? -26 : 14) + 'px';
    m.style.left = e.clientX + (e.clientX > innerWidth - 120 ? -m.offsetWidth - 12 : 16) + 'px'; }); }
})();
