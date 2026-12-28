/* Treino da University: oito jogos curtos. Cada um tem três níveis. */
window.Jogos = (() => {
  const E = window.Estudo, LISTA = [['memoria', 'cards-three'], ['forca', 'drop'], ['caca', 'magnifying-glass'], ['letras', 'text-aa'], ['bancada', 'flask'], ['casos', 'house-line'], ['verdade', 'scales'], ['objecoes', 'chats-circle']];
  const mistura = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const limpa = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, ''), nota = (e, a, b, c) => e <= a ? 3 : e <= b ? 2 : e <= c ? 1 : 0;
  function roda(el, jogo, niv, o) {
    const { t, L, esc, ic, fim } = o, W = E.W.map(w => ({ p: w[0][L], d: w[1][L], n: limpa(w[0][L]) })), $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)];
    let vivo = 1; const espera = (f, ms) => setTimeout(() => vivo && el.isConnected && f(), ms), fecha = (est, x) => { if (!vivo) return; vivo = 0; fim(est, x); };
    const topo = (h, x = '') => `<div class="jgT"><p>${h}</p><b id="jS" aria-live="polite">${x}</b></div>`, placar = x => { const e = $('#jS'); if (e) e.textContent = x; };
    ({
      memoria() {
        const n = [4, 6, 8][niv - 1], l = mistura(W).slice(0, n), C = mistura(l.flatMap((w, i) => [{ i, x: w.p, k: 'p' }, { i, x: w.d, k: 'd' }])); let a = null, ok = 0, er = 0, trava = 0;
        el.innerHTML = topo(t('jMem'), `0 / ${n}`) + `<div class="jgM">${C.map((c, i) => `<button type="button" class="k-${c.k}" data-cd="${i}" aria-label="${t('jCart', i + 1)}"><i>${ic('drop')}</i><span>${esc(c.x)}</span></button>`).join('')}</div>`;
        const abre = (b, v) => { b.classList.toggle('vira', v); b.setAttribute('aria-label', v ? C[+b.dataset.cd].x : t('jCart', +b.dataset.cd + 1)); };
        $$("[data-cd]").forEach(b => b.onclick = () => { if (trava || b.classList.contains('vira')) return; abre(b, true); if (!a) { a = b; return; } const x = a, c1 = C[+a.dataset.cd], c2 = C[+b.dataset.cd]; a = null; if (c1.i === c2.i) { x.classList.add('ok'); b.classList.add('ok'); placar(`${++ok} / ${n}`); if (ok === n) espera(() => fecha(nota(er, n, n * 2, 999), er), 700); } else { er++; trava = 1; espera(() => { abre(x, false); abre(b, false); trava = 0; }, 1500); } });
      },
      forca() {
        const n = [3, 4, 5][niv - 1], l = mistura(W.filter(w => w.n.length >= 4)).slice(0, n); let i = 0, er = 0, perd = 0;
        const jogo1 = () => { const w = l[i], V = niv === 3 ? 5 : 6, us = new Set(); let e = 0, pronto = 0;
          const pinta = () => { const cheio = 1 - e / V, ganhou = [...w.n].every(c => us.has(c)); el.innerHTML = topo(t('jFor'), `${i + 1} / ${n}`) + `<section class="vd jgF"><svg viewBox="0 0 120 120" role="img" aria-label="${t('jAgua', V - e, V)}"><defs><clipPath id="jgc"><path d="M22 14H98L90 110H30Z"/></clipPath></defs><path d="M22 14H98L90 110H30Z" fill="#fff" stroke="#6f8296" stroke-width="4"/><g clip-path="url(#jgc)"><rect class="agua" x="10" y="${110 - 88 * cheio}" width="100" height="100" fill="#2f8fe8"/><ellipse cx="60" cy="${110 - 88 * cheio}" rx="42" ry="5" fill="#8fd2ff"/></g></svg><div><small>${t('jDica')}</small><p>${esc(w.d)}</p></div></section><div class="jgP" aria-label="${t('jPal', w.n.length)}">${[...w.n].map(c => `<i class="${us.has(c) ? 'on' : e >= V ? 'fa' : ''}">${us.has(c) || e >= V ? c : ''}</i>`).join('')}</div>${ganhou || e >= V ? `<p class="jgR ${ganhou ? 'b' : 'm'}" role="status">${t(ganhou ? 'jIsso' : 'jEra', w.p)}</p>` : `<div class="jgA">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => `<button type="button" data-l="${c}" ${us.has(c) ? 'disabled' : ''} class="${us.has(c) ? w.n.includes(c) ? 'b' : 'm' : ''}">${c}</button>`).join('')}</div>`}`;
            if ((ganhou || e >= V) && !pronto) { pronto = 1; if (!ganhou) perd++; espera(() => { i++; i < n ? jogo1() : fecha(perd > 1 ? 0 : perd ? 1 : er <= n * 2 ? 3 : 2, er); }, 1900); return; }
            $$('[data-l]').forEach(b => b.onclick = () => { const c = b.dataset.l; us.add(c); if (!w.n.includes(c)) { e++; er++; } pinta(); }); }; pinta(); };
        jogo1();
      },
      caca() {
        const N = [8, 9, 10][niv - 1], n = [4, 6, 8][niv - 1], D = niv === 1 ? [[0, 1], [1, 0]] : niv === 2 ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0], [1, 1], [-1, 1]]; let G, P;
        for (let k = 0; k < 80; k++) { G = Array.from({ length: N }, () => Array(N).fill('')); P = []; for (const w of mistura(W.filter(w => w.n.length >= 4 && w.n.length <= N))) { if (P.length === n) break; if (P.some(p => p.n === w.n)) continue; for (let q = 0; q < 60; q++) { const [dy, dx] = D[Math.floor(Math.random() * D.length)], m = w.n.length - 1, y = dy < 0 ? m + Math.floor(Math.random() * (N - m)) : Math.floor(Math.random() * (N - dy * m)), x = Math.floor(Math.random() * (N - dx * m)), cs = [...w.n].map((c, i) => [y + dy * i, x + dx * i, c]); if (cs.every(([a, b, c]) => !G[a][b] || G[a][b] === c)) { cs.forEach(([a, b, c]) => G[a][b] = c); P.push({ ...w, cs }); break; } } } if (P.length === n) break; }
        G = G.map(r => r.map(c => c || 'ABCDEFGHILMNOPRSTUV'[Math.floor(Math.random() * 19)])); const M = P.length; let ach = 0, dicas = 0, ini = null, pend = null;
        el.innerHTML = topo(t('jCac'), `0 / ${M}`) + `<div class="jgC" style="--n:${N}">${G.map((r, y) => r.map((c, x) => `<button type="button" data-y="${y}" data-x="${x}">${c}</button>`).join('')).join('')}</div><ul class="jgL">${P.map((p, i) => `<li data-w="${i}"><b>${esc(p.p)}</b><small>${esc(p.d)}</small></li>`).join('')}</ul><button type="button" class="bt s cheio" id="jD">${ic('lightbulb')} ${t('jDicaB')}</button>`;
        const cel = (y, x) => $(`[data-y="${y}"][data-x="${x}"]`), linha = (a, b) => { const dy = b[0] - a[0], dx = b[1] - a[1], m = Math.max(Math.abs(dy), Math.abs(dx)); if (dy && dx && Math.abs(dy) !== Math.abs(dx)) return []; return Array.from({ length: m + 1 }, (_, i) => [a[0] + Math.sign(dy) * i, a[1] + Math.sign(dx) * i]); }, tira = () => $$('.mira').forEach(c => c.classList.remove('mira')), pos = b => b && [+b.dataset.y, +b.dataset.x];
        const tenta = (a, b) => { const l = linha(a, b), s = l.map(([y, x]) => G[y][x]).join(''), r = [...s].reverse().join(''), i = P.findIndex(p => !p.ok && (p.n === s || p.n === r)); tira(); if (i < 0) return false; P[i].ok = 1; l.forEach(([y, x]) => cel(y, x).classList.add('ok')); $(`[data-w="${i}"]`).classList.add('ok'); placar(`${++ach} / ${M}`); if (ach === M) espera(() => fecha(nota(dicas, 0, 2, 999), dicas), 800); return true; };
        const g = $('.jgC'), alvo = e => { const r = g.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - 9) / (r.width - 18) * N), y = Math.floor((e.clientY - r.top - 9) / (r.height - 18) * N); return x >= 0 && y >= 0 && x < N && y < N ? cel(y, x) : null; };
        g.onpointerdown = e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); b.focus({ preventScroll: true }); ini = pos(b); tira(); b.classList.add('mira'); try { g.setPointerCapture(e.pointerId); } catch (x) {} };
        g.onpointermove = e => { if (!ini) return; const b = pos(alvo(e)); if (!b) return; tira(); linha(ini, b).forEach(([y, x]) => cel(y, x).classList.add('mira')); };
        const toca = p => { if (pend) { const a = pend; pend = null; if (!tenta(a, p)) { pend = p; cel(...p).classList.add('mira'); } } else { pend = p; cel(...p).classList.add('mira'); } };
        g.onpointerup = e => { if (!ini) return; const b = pos(alvo(e)) || ini, a = ini; ini = null; if (a[0] === b[0] && a[1] === b[1]) toca(a); else { pend = null; tenta(a, b); } }; g.onpointercancel = () => { ini = null; tira(); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toca(pos(e.target)); } };
        $('#jD').onclick = () => { const p = P.find(p => !p.ok); if (!p) return; dicas++; const [y, x] = p.cs[0]; cel(y, x).classList.add('dica'); espera(() => cel(y, x).classList.remove('dica'), 2200); };
      },
      letras() {
        const n = [4, 6, 8][niv - 1], l = mistura(W.filter(w => w.n.length >= 4 && w.n.length <= [7, 9, 11][niv - 1])).slice(0, n); let i = 0, er = 0;
        const um = () => { const w = l[i]; let B; do B = mistura([...w.n]); while (B.join('') === w.n); const R = [], pinta = m => { el.innerHTML = topo(t('jLet'), `${i + 1} / ${n}`) + `<section class="vd jgD"><small>${t('jDica')}</small><p>${esc(w.d)}</p></section><div class="jgP ${m || ''}">${[...w.n].map((_, k) => `<button type="button" data-t="${k}" ${R[k] === undefined ? 'disabled' : ''}>${R[k] === undefined ? '' : B[R[k]]}</button>`).join('')}</div><div class="jgA g">${B.map((c, k) => `<button type="button" data-b="${k}" ${R.includes(k) ? 'disabled' : ''}>${c}</button>`).join('')}</div><button type="button" class="lk" id="jZ">${t('jLimpa')}</button>`;
            $$('[data-b]').forEach(b => b.onclick = () => { R.push(+b.dataset.b); if (R.length < w.n.length) return pinta(); const s = R.map(k => B[k]).join(''); if (s === w.n) { pinta('b'); vivo && espera(() => { i++; i < n ? um() : fecha(nota(er, 1, n, 999), er); }, 900); } else { er++; pinta('m'); espera(() => { R.length = 0; pinta(); }, 900); } }); $$('[data-t]').forEach(b => b.onclick = () => { if (R.length === w.n.length) return; R.splice(+b.dataset.t); pinta(); }); $('#jZ').onclick = () => { R.length = 0; pinta(); }; }; pinta(); };
        um();
      },
      bancada() {
        const X = mistura(E.B[niv - 1])[0], N = X.p.length, O = mistura(X.p.map((p, i) => i)); let k = 0, er = 0;
        el.innerHTML = topo(`${t(X.t)}. ${t('jBan')}`, `0 / ${N}`) + `<div class="ord jgO">${O.map(i => `<button type="button" data-i="${i}"><i></i><span>${t(X.p[i])}</span></button>`).join('')}</div>`;
        $$('[data-i]').forEach(b => b.onclick = () => { if (b.classList.contains('ok')) return; if (+b.dataset.i === k) { k++; b.classList.add('ok'); b.firstElementChild.textContent = k; placar(`${k} / ${N}`); if (k === N) espera(() => fecha(nota(er, 1, 3, 999), er), 900); } else { er++; b.classList.add('nao'); espera(() => b.classList.remove('nao'), 600); } });
      },
      casos() { escolhe(E.C.slice(niv * 3 - 3, niv * 3), 'jCas', 'house-line'); }, objecoes() { escolhe(E.O.slice(niv * 4 - 4, niv * 4), 'jObj', 'user'); },
      verdade() {
        const n = [6, 8, 10][niv - 1], sim = mistura(E.V.filter(v => v[0])), nao = mistura(E.V.filter(v => !v[0])), m = Math.floor(n / 2), l = mistura([...sim.slice(0, m), ...nao.slice(0, n - m)]); let i = 0, er = 0;
        const um = () => { const v = l[i]; el.innerHTML = topo(t('jVer'), `${i + 1} / ${n}`) + `<section class="vd jgQ"><h2>“${esc(v[1][L])}”</h2></section><div class="du2 jgV"><button type="button" class="b" data-v="1">${ic('check')} ${t('jPode')}</button><button type="button" class="m" data-v="0">${ic('x')} ${t('jNunca')}</button></div><div id="jE"></div>`;
          $$('[data-v]').forEach(b => b.onclick = () => { const bom = +b.dataset.v === v[0]; if (!bom) er++; $$('[data-v]').forEach(x => { x.disabled = true; x.classList.toggle('foi', x === b); }); segue(bom, v[2][L], () => { i++; i < n ? um() : fecha(nota(er, 0, 1, 2), er); }); }); };
        um();
      }
    })[jogo]();
    function segue(bom, txt, f) { $('#jE').innerHTML = `<section class="vd rv ${bom ? 'certa' : 'er'}"><h2>${ic(bom ? 'check-circle' : 'arrow-clockwise')} ${t(bom ? 'jBom' : 'jRuim')}</h2><p class="bem">${esc(txt)}</p></section><button type="button" class="bt cheio" id="jN">${t('seguir')}</button>`; const b = $('#jN'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); b.onclick = f; }
    function escolhe(l, h, i0) { l = mistura(l); const n = l.length; let i = 0, er = 0;
      const um = () => { const c = l[i], O = mistura([0, 1, 2]); el.innerHTML = topo(t(h), `${i + 1} / ${n}`) + `<section class="vd jgQ">${ic(i0)}<h2>${esc(c[0][L])}</h2></section><div class="ord">${O.map((k, j) => `<button type="button" data-k="${k}"><i>${'ABC'[j]}</i><span>${esc(c[1][k][L])}</span></button>`).join('')}</div><div id="jE"></div>`;
        $$('[data-k]').forEach(b => b.onclick = () => { const bom = b.dataset.k === '0'; if (!bom) er++; $$('[data-k]').forEach(x => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('ok'); else if (x === b) x.classList.add('nao'); }); segue(bom, c[2][L], () => { i++; i < n ? um() : fecha(nota(er, 0, 1, 2), er); }); }); }; um(); }
    return () => { vivo = 0; };
  }
  return { LISTA, roda };
})();
