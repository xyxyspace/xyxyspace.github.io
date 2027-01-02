/* A project's own page. Everything is already in the HTML; this only adds dragging, the page-turning books and the loops. */
(function(){
  var rail = document.querySelector('.rail'), bar = document.querySelector('.progress'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function progress(){ bar.hidden = rail.scrollWidth - rail.clientWidth < 4; bar.firstChild.style.width = 100 * (rail.scrollLeft + rail.clientWidth) / rail.scrollWidth + '%'; }
  rail.addEventListener('scroll', progress, { passive:true }); addEventListener('resize', progress); addEventListener('load', progress); progress();

  if (!still){
    // a loop plays while you can see it, and starts again from the beginning the next time
    var inView = new IntersectionObserver(function(es){ es.forEach(function(e){ var v = e.target; if (e.isIntersecting) v.play().catch(function(){ v.controls = true; }); else { v.pause(); if (v.currentTime) v.currentTime = 0; } }); }, { threshold:.3 });
    rail.querySelectorAll('[data-loop]').forEach(function(v){ v.controls = false; v.muted = true; inView.observe(v); });
    rail.querySelectorAll('[data-flip]').forEach(function(img){
      var list = img.dataset.flip.split(' '), n = 0, ready = list.map(function(src){ var i = new Image(); i.src = src; return i; });
      setInterval(function(){ var next = (n + 1) % list.length; if (!document.hidden && ready[next].complete) img.src = list[n = next]; }, +img.dataset.ms);
    });
  }

  // films on YouTube: our own picture first, the player on the click
  rail.querySelectorAll('[data-youtube]').forEach(function(a){ a.addEventListener('click', function(e){
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); var f = document.createElement('iframe');
    f.title = a.getAttribute('aria-label').replace('Play: ', ''); f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.youtube + '?rel=0&playsinline=1&autoplay=1'; a.parentNode.style.background = '#000'; setTimeout(function(){ a.replaceWith(f); f.focus(); });
  }); });

  // opened from the homepage, then refreshed: Back only changes the address, so load what belongs there
  var here = location.pathname; addEventListener('popstate', function(){ if (location.pathname !== here) location.reload(); });

  // a mouse drags; touch and trackpads scroll by themselves
  var down = null;
  rail.addEventListener('pointerdown', function(e){ if (e.button || e.pointerType !== 'mouse' || e.target.closest('.film')) return; e.preventDefault(); rail.focus({ preventScroll:true }); down = { x:e.clientX, last:e.clientX, img:e.target.closest('.item>img'), moved:false }; rail.setPointerCapture(e.pointerId); });
  rail.addEventListener('pointermove', function(e){ if (!down) return; if (Math.abs(e.clientX - down.x) > 5) down.moved = true; if (down.moved){ rail.classList.add('drag'); rail.scrollLeft += down.last - e.clientX; } down.last = e.clientX; });
  rail.addEventListener('pointerup', function(){ var d = down; down = null; rail.classList.remove('drag'); if (d && !d.moved && d.img) zoom(d.img); });
  rail.addEventListener('pointercancel', function(){ down = null; rail.classList.remove('drag'); });
  rail.addEventListener('keydown', function(e){ if (e.target !== rail || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return; e.preventDefault(); rail.scrollBy({ left:(e.key === 'ArrowLeft' ? -.6 : .6) * rail.clientWidth, behavior:still ? 'auto' : 'smooth' }); });
  rail.addEventListener('click', function(e){ var i = e.target.closest('.item>img'); if (i && matchMedia('(hover: none)').matches) zoom(i); });

  function zoom(from){
    var z = document.createElement('div'), img = new Image(), x = document.createElement('button'), w = from.naturalWidth || from.width;
    z.className = 'zoom'; x.type = 'button'; x.textContent = 'Back ×'; img.src = from.src; img.alt = from.alt; img.style.cssText = 'height:auto;width:' + Math.max(w, Math.min(innerWidth, w * 1.4)) + 'px';
    z.append(img, x); document.body.append(z); document.body.style.overflow = 'hidden'; z.scrollLeft = (z.scrollWidth - z.clientWidth) / 2; z.scrollTop = Math.max(0, (z.scrollHeight - z.clientHeight) / 3); x.focus();
    function key(e){ if (e.key === 'Escape') close(); }
    function close(){ z.remove(); document.body.style.overflow = ''; removeEventListener('keydown', key); rail.focus({ preventScroll:true }); }
    z.onclick = close; addEventListener('keydown', key);
  }
})();
