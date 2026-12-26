/* abertura: água em tempo real, nítida em 4K, e a rolagem que leva da superfície para a água funda */
(() => {
  const el = document.getElementById('inicio'), cx = el.querySelector('.abreF'), [a, b] = el.querySelectorAll('video'), bt = document.getElementById('abreP'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, larga = matchMedia('(min-aspect-ratio:1/1)');
  const cv = document.createElement('canvas'); cv.className = 'mar'; cv.setAttribute('aria-hidden', 'true'); cx.prepend(cv); let O = null; try { O = window.Ondas && Ondas(cv); } catch (e) {} if (O) el.classList.add('viva'); else cv.remove();
  let parado = calmo, p = -1, tq = 0, ult = 0, laco = 0, visivel = true;
  /* se o aparelho não abrir a água em tempo real, entram os filmes */
  const poe = v => { if (O) return; const n = 'video/' + v.dataset.v + (larga.matches ? '-g' : ''); if (v.dataset.n === n) return; v.dataset.n = n; v.style.backgroundImage = `url(${n}.webp)`; if (!calmo) v.src = n + '.mp4'; };
  const toca = (v, sim) => { if (O) return; if (sim && !parado && !document.hidden) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
  const anda = T => { laco = 0; if (!O) return; O.quadro(ult ? (T - ult) / 1000 : .016); ult = T; if (visivel && !parado && !document.hidden) laco = requestAnimationFrame(anda); else ult = 0; };
  const rege = () => { tq = 0; const r = el.getBoundingClientRect(), H = innerHeight, x = Math.min(1, Math.max(0, -r.top / (r.height - H))), k = x * x * (3 - 2 * x), ve = r.bottom > 0 && !el.closest('[hidden]'); if (Math.abs(k - p) > .0005) { p = k; el.style.setProperty('--p', k.toFixed(4)); el.querySelector('.abreT').inert = k > .4; if (O) { O.p = k; if (parado && !laco) laco = requestAnimationFrame(anda); } } if (k > .01) poe(b); toca(a, ve && k < .98); toca(b, ve && k > .02); visivel = ve; if (O && ve && !parado && !laco) { ult = 0; laco = requestAnimationFrame(anda); } };
  const pede = () => { if (!tq) tq = requestAnimationFrame(rege); };
  const icone = () => { bt.innerHTML = `<i class="ph-bold ph-${parado ? 'play' : 'pause'}"></i>`; bt.setAttribute('aria-label', t(parado ? 'Tocar o vídeo' : 'Pausar o vídeo')); };
  poe(a); icone(); if (O) O.quadro(0); rege(); addEventListener('scroll', pede, { passive: true }); addEventListener('resize', () => { if (O && parado) O.quadro(0); pede(); }); addEventListener('hashchange', () => setTimeout(pede, 60)); document.addEventListener('visibilitychange', pede); larga.addEventListener('change', () => { poe(a); if (b.dataset.n) poe(b); pede(); });
  bt.onclick = () => { parado = !parado; if (!O && !parado && !a.src) [a, b].forEach(v => { if (v.dataset.n) v.src = v.dataset.n + '.mp4'; }); icone(); rege(); };
  if (O) { let ux = 0, uy = 0, ut = 0; cx.addEventListener('pointermove', e => { O.mouse(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); if (e.pointerType === 'mouse' && e.timeStamp - ut > 170 && Math.hypot(e.clientX - ux, e.clientY - uy) > 70) { ut = e.timeStamp; ux = e.clientX; uy = e.clientY; O.gota(ux, uy, .42); } }, { passive: true }); cx.addEventListener('pointerdown', e => { if (!e.target.closest('button,a')) O.gota(e.clientX, e.clientY, 1.35); }, { passive: true }); }
  else { addEventListener('touchend', pede, { passive: true, once: true }); setTimeout(() => { poe(b); b.preload = 'auto'; }, 3500); }
})();
