/* Legendas que explicam, fotos ampliadas, onda ao toque, telefone formatado */
(() => {
  const doc = document, F = window.FOTOS || {}, img = k => `img/est/${F[k].f}.webp`;
  /* ---------- cartão de explicação ---------- */
  const inf = doc.createElement('aside'); inf.id = 'info'; inf.hidden = true; inf.setAttribute('aria-live', 'polite'); doc.body.appendChild(inf); let preso = null;
  const fecha = () => { if (inf.hidden) return; inf.classList.remove('ab'); Cena.foca(null); preso?.classList.remove('sel'); preso = null; setTimeout(() => { if (!inf.classList.contains('ab')) inf.hidden = true; }, 260); };
  function abre(r, el) {
    const k = el.dataset.pt, d = INFO[k]; if (!d) return; preso?.classList.remove('sel'); preso = el; el.classList.add('sel'); Cena.foca(r);
    inf.innerHTML = `<button class="fecha" type="button" aria-label="${t('Fechar')}">${ic('x')}</button>${d[1] && F[d[1]] ? `<button type="button" class="mini" data-lupa="${d[1]}"><img src="${img(d[1])}" alt=""><span>${ic('magnifying-glass-plus')} ${t('Ver a foto real')}</span></button>` : ''}<h3>${t(k)}</h3><p>${t(d[0])}</p>`; inf.hidden = false; void inf.offsetWidth; inf.classList.add('ab');
  }
  inf.onclick = e => { if (e.target.closest('.fecha')) fecha(); };
  /* ---------- foto ampliada ---------- */
  const lu = doc.createElement('dialog'); lu.id = 'lupa'; lu.setAttribute('aria-labelledby', 'luT'); doc.body.appendChild(lu); let L = [], n = 0, z = 1, x = 0, y = 0; const P = new Map(); let d0 = 0;
  const poe = () => { const i = lu.querySelector('.fo img'); if (i) i.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`; }, limita = () => { const b = lu.querySelector('.fo').getBoundingClientRect(), mx = b.width * (z - 1) / 2, my = b.height * (z - 1) / 2; x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); };
  function mostra(k) { const f = F[k]; z = 1; x = y = 0; lu.querySelector('.fo').innerHTML = `<img src="${img(k)}" alt="${t(f.t)}" draggable="false">`; lu.querySelector('.le').innerHTML = `<h2 id="luT">${t(f.t)}</h2><p>${t(f.d)}</p><small>${t('Foto')}: <a href="${f.u}" target="_blank" rel="noopener">${esc(f.c)}</a>, ${esc(f.l)}</small>`; lu.querySelector('.ct').textContent = `${n + 1} / ${L.length}`; }
  function lupa(k, px, py, lista) {
    if (!F[k]) return; L = lista && lista.length ? lista : ORDEM; if (!L.includes(k)) L = [k, ...L]; n = L.indexOf(k);
    lu.innerHTML = `<div class="fo"></div><div class="le"></div><button class="vb fe" type="button" autofocus aria-label="${t('Fechar')}">${ic('x')}</button><div class="na"><button class="vb" type="button" data-n="-1" aria-label="${t('Foto anterior')}">${ic('arrow-left')}</button><span class="ct num"></span><button class="vb" type="button" data-n="1" aria-label="${t('Próxima foto')}">${ic('arrow-right')}</button><button class="vb" type="button" data-z="1.6" aria-label="${t('Aproximar')}">${ic('magnifying-glass-plus')}</button></div>`;
    lu.style.setProperty('--x', px + 'px'); lu.style.setProperty('--y', py + 'px'); mostra(k); if (!lu.open) lu.showModal();
  }
  const ORDEM = Object.keys(F).filter(k => F[k].v !== 0);
  lu.addEventListener('click', e => { const b = e.target.closest('[data-n]'), q = e.target.closest('[data-z]'); if (e.target.closest('.fe')) lu.close(); if (b) { n = (n + +b.dataset.n + L.length) % L.length; mostra(L[n]); } if (q) { z = z > 3 ? 1 : z * 1.6; limita(); poe(); } });
  lu.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { n = (n + (e.key === 'ArrowRight' ? 1 : -1) + L.length) % L.length; mostra(L[n]); } });
  lu.addEventListener('wheel', e => { e.preventDefault(); z = Math.max(1, Math.min(5, z * (e.deltaY < 0 ? 1.12 : .89))); limita(); poe(); }, { passive: false });
  lu.addEventListener('pointerdown', e => { if (e.target.closest('.fo')) { P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; e.target.closest('.fo').setPointerCapture(e.pointerId); } });
  lu.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1 && z > 1) { x += e.clientX - p[0]; y += e.clientY - p[1]; } P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) z = Math.max(1, Math.min(5, z * d / d0)); d0 = d; } limita(); poe(); });
  for (const k of ['pointerup', 'pointercancel']) lu.addEventListener(k, e => { P.delete(e.pointerId); d0 = 0; });
  /* ---------- toque nas legendas e na imagem ---------- */
  const acha = (a, b) => doc.elementsFromPoint(a, b).find(e => e.classList?.contains('rot')), livre = e => e.target.closest('.palco') && !e.target.closest('.papel,button,a,input,select,label');
  const onda = (a, b) => { const o = doc.createElement('i'); o.className = 'onda'; o.style.left = a + 'px'; o.style.top = b + 'px'; doc.body.appendChild(o); setTimeout(() => o.remove(), 900); };
  doc.addEventListener('click', e => {
    const m = e.target.closest('[data-lupa]'); if (m) { e.preventDefault(); const g = m.closest('.fts'); lupa(m.dataset.lupa, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, g ? [...g.querySelectorAll('[data-lupa]')].map(q => q.dataset.lupa) : null); return; }
    if (e.target.closest('#info,#lupa')) return; const r = acha(e.clientX, e.clientY); if (!r && !livre(e)) { if (!e.target.closest('.papel')) return fecha(); return; }
    if (e.target.closest('#corpo') && !r) return; onda(e.clientX, e.clientY); Cena.toque(e.clientX, e.clientY); if (!r) return fecha();
    if (r.dataset.lupa) return lupa(r.dataset.lupa, e.clientX, e.clientY); if (r.dataset.org) { oSel = r.dataset.org; corpoUI(1); return; } const q = Cena.rotuloDe(r); if (q) abre(q, r);
  });
  let mv = 0; doc.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || mv) return; mv = requestAnimationFrame(() => { mv = 0; const r = acha(e.clientX, e.clientY); doc.documentElement.classList.toggle('mao', !!r); doc.querySelectorAll('.rot.ho').forEach(q => q !== r && q.classList.remove('ho')); r?.classList.add('ho'); }); }, { passive: true });
  addEventListener('scroll', () => { if (!inf.hidden && !modo) fecha(); }, { passive: true }); addEventListener('hashchange', fecha); addEventListener('keydown', e => { if (e.key === 'Escape') fecha(); });
  /* ---------- telefone: (215) 555-1234 na tela, só números guardados ---------- */
  const fmt = v => { const d = v.replace(/\D/g, '').replace(/^1(?=\d{10})/, '').slice(0, 10); return d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d ? '(' + d : ''; }, eh = i => i.matches?.('input[type=tel],#cfg-tel');
  doc.addEventListener('input', e => { const i = e.target; if (!eh(i)) return; const c = i.value.slice(0, i.selectionStart ?? 99).replace(/\D/g, '').length, fim = (i.selectionStart ?? 99) >= i.value.length; i.value = fmt(i.value); if (!fim) { let p = 0, k = 0; while (p < i.value.length && k < c) if (/\d/.test(i.value[p++])) k++; try { i.setSelectionRange(p, p); } catch (x) {} } }, true);
  const pinta = r => { if (r.nodeType !== 1) return; [r, ...r.querySelectorAll('input')].forEach(i => { if (eh(i) && i.value) i.value = fmt(i.value); }); }; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(pinta))).observe(doc.body, { childList: true, subtree: true }); pinta(doc.body);
  /* ---------- prepara as cenas enquanto a abertura toca ---------- */
  const fila = ['ciclo', 'cano', 'raiox', 'cozinha', 'filtros', 'corpo', 'panela', 'tanque', 'prat'], aquece = () => { const c = fila.shift(); if (!c) return; try { Cena.esquenta(c); } catch (e) {} setTimeout(() => (window.requestIdleCallback || setTimeout)(aquece, { timeout: 1500 }), 260); }; if (!window.__manual && !doc.documentElement.classList.contains('sem3d')) setTimeout(aquece, 500);
})();
