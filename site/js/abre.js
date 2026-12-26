/* abertura: dois filmes reais e a rolagem que leva da superfície para baixo da água */
(() => {
  const el = document.getElementById('inicio'), [a, b] = el.querySelectorAll('video'), bt = document.getElementById('abreP'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, larga = matchMedia('(min-aspect-ratio:1/1)');
  let parado = calmo, p = -1, tq = 0;
  const poe = v => { const n = 'video/' + v.dataset.v + (larga.matches ? '-g' : ''); if (v.dataset.n === n) return; v.dataset.n = n; v.style.backgroundImage = `url(${n}.webp)`; if (!calmo) { v.src = n + '.mp4'; } };
  const toca = (v, sim) => { if (sim && !parado && !document.hidden) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
  const rege = () => { tq = 0; const r = el.getBoundingClientRect(), H = innerHeight, x = Math.min(1, Math.max(0, -r.top / (r.height - H))), k = x * x * (3 - 2 * x), ve = r.bottom > 0 && !el.closest('[hidden]'); if (Math.abs(k - p) > .0005) { p = k; el.style.setProperty('--p', k.toFixed(4)); el.querySelector('.abreT').inert = k > .4; } if (k > .01) poe(b); toca(a, ve && k < .98); toca(b, ve && k > .02); };
  const pede = () => { if (!tq) tq = requestAnimationFrame(rege); };
  const icone = () => { bt.innerHTML = `<i class="ph-bold ph-${parado ? 'play' : 'pause'}"></i>`; bt.setAttribute('aria-label', t(parado ? 'Tocar o vídeo' : 'Pausar o vídeo')); };
  poe(a); icone(); rege(); addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede); document.addEventListener('visibilitychange', pede); larga.addEventListener('change', () => { poe(a); if (b.dataset.n) poe(b); pede(); });
  bt.onclick = () => { parado = !parado; if (!parado && !a.src) [a, b].forEach(v => { if (v.dataset.n) v.src = v.dataset.n + '.mp4'; }); icone(); rege(); };
  /* no modo de pouca energia o celular só libera o vídeo depois de um toque */
  addEventListener('touchend', pede, { passive: true, once: true }); setTimeout(() => { poe(b); b.preload = 'auto'; }, 3500);
})();
