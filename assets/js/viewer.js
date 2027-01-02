/* Every project opens here, on top of the homepage: the picture grows out of its place,
   and you drag, scroll or swipe sideways through the rest. The address becomes /work/<slug>/, a real page of its own.
   Old links like #outdoors still open here. */
window.XYViewer = function(projects, hooks){
  var dlg = document.getElementById('viewer'), $ = function(s){ return dlg.querySelector(s); }, rail = $('.rail'), panel = $('.panel');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), EASE = 'cubic-bezier(.2,.8,.2,1)';
  var project = null, zoomed = null, pushed = false, closing = false, leavingPage = false, queued = null, raf = 0, turning = [];
  function make(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  var HOME = location.pathname + location.search, TITLE = document.title;
  function find(){ var id = decodeURIComponent(location.hash.slice(1)), here = location.href.split(/[?#]/)[0]; return projects.filter(function(p){ return p.id === id || p.url === here; })[0] || null; }

  // ---- what goes on the rail
  // a loop plays while you can see it, and starts again from the beginning the next time
  var inView = new IntersectionObserver(function(es){ es.forEach(function(e){ var v = e.target; if (e.isIntersecting) v.play().catch(function(){ v.controls = true; }); else { v.pause(); if (v.currentTime) v.currentTime = 0; } }); }, { threshold:.3 });
  function stopTurning(){ turning.forEach(clearInterval); turning = []; }
  function turn(img, list, ms){   // a book turning its own pages, once every page has loaded
    var n = 0, ready = list.map(function(src){ var i = new Image(); i.src = src; return i; });
    if (!reduce.matches) turning.push(setInterval(function(){ var next = (n + 1) % list.length; if (document.hidden || zoomed || !ready[next].complete) return; img.src = list[n = next]; }, ms || 1300));
  }
  function item(m, i, clicked){
    var box = make('figure', 'item'), el, c = m.crop && m.crop.split('/');
    box.style.setProperty('--r', m.stack ? 1 / m.stack.length : c ? c[0] / c[1] : m.w / m.h); if (m.size) box.style.setProperty('--k', m.size);
    if (m.stack){
      el = make('div', 'stack'); m.stack.forEach(function(s){ var img = new Image(s.w, s.h); img.alt = s.alt; img.draggable = false; img.loading = 'lazy'; img.src = s.src; el.append(img); });
    } else if (m.flip){
      el = new Image(m.w, m.h); el.alt = m.alt; el.draggable = false; el.src = m.flip[0]; box.dataset.zoom = i; turn(el, m.flip, m.ms);
    } else if (m.youtube){
      el = make('iframe'); el.title = m.alt; el.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; el.allowFullscreen = true; el.referrerPolicy = 'strict-origin-when-cross-origin';
      el.src = 'https://www.youtube-nocookie.com/embed/' + m.youtube + '?rel=0&playsinline=1' + (clicked ? '&autoplay=1' : ''); box.classList.add('film'); box.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + m.youtube + '/hqdefault.jpg)';
    } else if (m.video){
      el = make('video'); el.src = m.video; el.playsInline = true; el.setAttribute('aria-label', m.alt); if (m.poster) el.poster = m.poster;
      if (m.loop){ el.muted = el.loop = true; el.controls = reduce.matches; el.preload = m.poster ? 'none' : 'metadata'; if (!reduce.matches) inView.observe(el); }
      else { el.controls = true; el.preload = i ? 'metadata' : 'auto'; if (!i && clicked) el.autoplay = true; box.classList.add('film'); }
      if (m.loop) box.style.setProperty('--nh', m.h + 'px');
    } else {
      el = new Image(m.w, m.h); el.alt = m.alt; el.draggable = false; if (i > 2) el.loading = 'lazy'; el.src = m.src;
      if (m.pos) el.style.objectPosition = m.pos; box.style.setProperty('--nh', m.h + 'px'); box.dataset.zoom = i;
    }
    box.append(el); if (m.cap) box.append(make('figcaption', '', m.cap)); return box;
  }
  function fill(p, clicked){
    stopTurning(); inView.disconnect();
    rail.replaceChildren.apply(rail, p.media.map(function(m, i){ return item(m, i, clicked); }));
    rail.classList.toggle('one', p.media.length === 1); rail.classList.toggle('little', !!p.small); rail.classList.toggle('caps', p.media.some(function(m){ return m.cap; })); rail.scrollLeft = 0;
    $('h2').textContent = p.title; $('.what').textContent = [p.client, p.city, p.when || p.year].filter(Boolean).join(', ');
    $('.about').textContent = p.about || ''; $('.about').hidden = !p.about;
    $('.result b').textContent = p.resultTitle || 'What happened'; $('.result span').textContent = p.result || ''; $('.result').hidden = !p.result;
    $('.award').textContent = p.note || ''; $('.award').hidden = !p.note;
    $('.did span').textContent = p.did || ''; $('.did').hidden = !p.did; $('.by').textContent = p.by || ''; $('.by').hidden = !p.by; $('.tip').textContent = p.tip || ''; $('.tip').hidden = !p.tip;
    var links = (p.links || []).concat(p.media.filter(function(m){ return m.youtube; }).map(function(m){ return ['Watch on YouTube', 'https://www.youtube.com/watch?v=' + m.youtube]; }));
    $('.links').replaceChildren.apply($('.links'), links.map(function(l){ var a = make('a', '', l[0]); a.href = l[1];
      if (/^https/.test(l[1])){ a.target = '_blank'; a.rel = 'noopener'; a.append(' ↗'); }
      var other = l[1][0] === '#' && projects.filter(function(x){ return x.id === l[1].slice(1); })[0];
      if (other){ a.href = other.url; a.onclick = function(e){ if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); history.replaceState(history.state, '', other.url); sync(); }; }
      return a; }));
    progress();
  }
  function progress(){ var over = rail.scrollWidth - rail.clientWidth; $('.progress').hidden = over < 4; $('.progress i').style.width = 100 * (rail.scrollLeft + rail.clientWidth) / rail.scrollWidth + '%'; }
  panel.addEventListener('scroll', function(){ panel.classList.toggle('scrolled', panel.scrollTop > 14); }, { passive:true });
  rail.addEventListener('scroll', progress, { passive:true }); addEventListener('resize', function(){ if (dlg.open) progress(); });

  // ---- growing out of the page, and back into it
  function art(){ return project && project.card.isConnected && project.card.querySelector('.art > *'); }
  function fly(src, from, to, ms, done, fade){
    var g = new Image(); g.src = src.currentSrc && src.tagName === 'IMG' ? src.currentSrc : (src.poster || src.src); g.alt = ''; g.className = 'ghost';
    g.style.objectPosition = getComputedStyle(src).objectPosition; dlg.append(g);
    function at(r){ return { left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px' }; }
    var end = at(to); if (fade) end.opacity = 0;
    var a = g.animate([at(from), end], { duration:ms, easing:EASE, fill:'both' });
    a.onfinish = a.oncancel = function(){ g.remove(); done(); };
  }
  function seen(r){ return r.bottom > 0 && r.top < innerHeight && r.width; }
  function grow(){
    var src = art(), first = rail.firstElementChild; if (reduce.matches || !src) return;
    var from = src.getBoundingClientRect(), to = first.getBoundingClientRect();
    [].slice.call(rail.children, 1, 6).forEach(function(n, i){ n.animate([{ opacity:0, transform:'translateX(' + (90 + i * 50) + 'px) scale(.94)' }, { opacity:1, transform:'none' }], { duration:480, delay:90 + i * 45, easing:EASE, fill:'backwards' }); });
    [$('.head'), $('.info'), $('.progress')].forEach(function(n){ n.animate([{ opacity:0, transform:'translateY(10px)' }, { opacity:1, transform:'none' }], { duration:320, delay:170, easing:'ease-out', fill:'backwards' }); });
    if (!seen(from)) return;
    first.style.visibility = 'hidden'; project.card.classList.add('away');
    fly(src, from, to, 460, function(){ first.style.visibility = ''; });
  }
  function close(){
    if (!dlg.open || closing) return; cancelAnimationFrame(raf); unzoom();
    // a picture that is also on the cover goes back to its own spot; any other shrinks away towards it
    var src = art(), best = null, bd = 1e9, home = false;
    if (src) [].forEach.call(project.card.querySelectorAll('.art > *'), function(c, j){
      if (home) return; var n = j ? [].filter.call(rail.children, function(x){ var i = x.querySelector('img'); return i && i.src === c.src; })[0] : rail.firstElementChild;
      var r = n && n.getBoundingClientRect(); if (r && r.right > 40 && r.left < innerWidth - 40){ best = n; src = c; home = true; } });
    if (!home) [].forEach.call(rail.children, function(n){ var r = n.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - innerWidth / 2); if (d < bd){ bd = d; best = n; } });
    var to = src && src.getBoundingClientRect();
    if (reduce.matches || !src || !seen(to) || !best) return shut();
    if (src !== art() || !home) project.card.classList.remove('away');
    closing = true; var img = best.querySelector('img');
    rail.querySelectorAll('video').forEach(function(v){ v.pause(); });
    dlg.classList.add('leaving'); panel.animate([{ opacity:1 }, { opacity:0 }], { duration:200, fill:'forwards' });
    fly(img || src, best.getBoundingClientRect(), to, 340, function(){ closing = false; shut(); }, !home);
  }
  function shut(){   // tidy up right away: the browser's own `close` event can arrive after the next click
    dlg.close(); stopTurning(); document.title = TITLE;
    var p = project; dlg.classList.remove('leaving'); panel.getAnimations().forEach(function(a){ a.cancel(); }); rail.replaceChildren(); project = null;
    projects.forEach(function(x){ x.card.classList.remove('away'); });
    if (find()){ if (pushed){ leavingPage = true; history.back(); } else history.replaceState(null, '', HOME); }
    pushed = false; hooks.closed(p);
    if (queued && !leavingPage){ var q = queued; queued = null; open(q); }
  }

  function hint(){   // the first time only: a small nudge, to show the row can be dragged
    var seen; try { seen = sessionStorage.getItem('xy-dragged'); sessionStorage.setItem('xy-dragged', '1'); } catch(e){}
    if (seen || reduce.matches) return; if (rail.scrollWidth - rail.clientWidth < 60){ try { sessionStorage.removeItem('xy-dragged'); } catch(e){} return; }
    [].forEach.call(rail.children, function(n){ n.animate([{ transform:'none' }, { transform:'translateX(-64px)', offset:.45 }, { transform:'none' }], { duration:1000, delay:800, easing:'ease-in-out' }); });
  }
  function sync(clicked){
    var p = find();
    if (!p){ if (project) close(); return; }
    if (p === project) return;
    var fresh = !dlg.open; if (project) project.card.classList.remove('away'); project = p; fill(p, clicked === true); document.title = p.title + ' · Xiangyi Xu (xyxy)';
    if (location.hash && p.url[0] !== '#') history.replaceState(history.state, '', p.url);   // an old #link: show the new address
    if (fresh) dlg.showModal(); rail.scrollLeft = 0; rail.focus({ preventScroll:true }); panel.scrollTop = 0; progress(); hooks.opened(p);
    if (clicked === true && fresh) grow();
    hint();
  }
  function open(p){
    if (leavingPage || closing){ queued = p; return; }   // still going back from the last one: wait for it
    history.pushState({ viewer:true }, '', p.url); pushed = true; sync(true); }

  // ---- enlarge one picture
  function zoom(box){
    var m = project.media[box.dataset.zoom], z = make('div', 'zoom'), img = new Image(m.w, m.h), x = make('button', '', 'Back ×');
    img.src = box.querySelector('img').src; img.alt = m.alt; img.style.cssText = 'height:auto;width:' + Math.max(m.w, Math.min(innerWidth, m.w * 1.4)) + 'px';
    x.type = 'button'; z.append(img, x); dlg.append(z); z.scrollLeft = (z.scrollWidth - z.clientWidth) / 2; z.scrollTop = Math.max(0, (z.scrollHeight - z.clientHeight) / 3);
    zoomed = z; z.onclick = unzoom; x.focus();
    if (!reduce.matches) img.animate([{ transform:'scale(.82)', opacity:0 }, { transform:'none', opacity:1 }], { duration:260, easing:EASE });
  }
  function unzoom(){ if (!zoomed) return; zoomed.remove(); zoomed = null; rail.focus({ preventScroll:true }); }

  // ---- drag with a mouse, wheel, keys (touch and trackpad scroll by themselves)
  var down = null, v = 0;
  rail.addEventListener('pointerdown', function(e){
    cancelAnimationFrame(raf); v = 0; down = null;
    if (e.button || e.target.closest('.film')) return;
    down = { x:e.clientX, last:e.clientX, t:e.timeStamp, moved:false, mouse:e.pointerType === 'mouse', box:e.target.closest('[data-zoom]'), onItem:!!e.target.closest('.item') };
    if (down.mouse) rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener('pointermove', function(e){
    if (!down) return; if (Math.abs(e.clientX - down.x) > 5) down.moved = true; if (!down.mouse) return;
    var d = down.last - e.clientX; if (down.moved){ rail.classList.add('drag'); rail.scrollLeft += d; }
    v = .5 * v + .5 * d * 16 / Math.max(6, e.timeStamp - down.t); down.last = e.clientX; down.t = e.timeStamp;
  });
  rail.addEventListener('pointerup', function(e){
    var d = down; down = null; rail.classList.remove('drag'); if (!d) return;
    if (!d.moved){ if (d.box) zoom(d.box); else if (d.mouse && !d.onItem) close(); return; }
    if (!d.mouse || reduce.matches || e.timeStamp - d.t > 90) return;
    (function glide(){ rail.scrollLeft += v; v *= .93; if (Math.abs(v) > .4) raf = requestAnimationFrame(glide); })();
  });
  rail.addEventListener('pointercancel', function(){ down = null; rail.classList.remove('drag'); });
  rail.addEventListener('wheel', function(e){
    if (e.ctrlKey || rail.scrollWidth <= rail.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); cancelAnimationFrame(raf); rail.scrollLeft += e.deltaY * (e.deltaMode ? 25 : 1);
  }, { passive:false });
  function step(dir){
    var mid = rail.scrollLeft + rail.clientWidth / 2, L = rail.getBoundingClientRect().left, c = [].map.call(rail.children, function(n){ var r = n.getBoundingClientRect(); return r.left - L + rail.scrollLeft + r.width / 2; });
    var next = dir > 0 ? c.filter(function(x){ return x > mid + 8; })[0] : c.filter(function(x){ return x < mid - 8; }).pop();
    if (next !== undefined) rail.scrollTo({ left:next - rail.clientWidth / 2, behavior:reduce.matches ? 'auto' : 'smooth' });
  }
  dlg.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ e.preventDefault(); if (zoomed) unzoom(); else close(); }
    if (zoomed || e.target.tagName === 'VIDEO') return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight'){ e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
  });
  dlg.addEventListener('cancel', function(e){ e.preventDefault(); if (zoomed) unzoom(); else close(); });
  dlg.addEventListener('click', function(e){ if (e.target === dlg || e.target === panel) close(); });
  $('.close').onclick = close;
  addEventListener('popstate', function(){ leavingPage = false; if (queued && !find()){ var p = queued; queued = null; open(p); } else sync(); }); sync();
  return { open:open };
};
