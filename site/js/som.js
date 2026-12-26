/* sons do aplicativo: tudo gerado na hora, sem baixar arquivo. Só toca depois do primeiro toque da pessoa. */
window.Som = (() => {
  let c, m, rv, ruido, liga = true, ult = {}; try { liga = localStorage.getItem('af-som') !== '0'; } catch (e) {}
  const pronto = () => { if (!liga) return false; if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; c = new A(); m = c.createGain(); m.gain.value = .34; const k = c.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 5; m.connect(k).connect(c.destination); const n = c.sampleRate * .9 | 0, b = c.createBuffer(2, n, c.sampleRate); for (let q = 0; q < 2; q++) { const d = b.getChannelData(q); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.4); } rv = c.createConvolver(); rv.buffer = b; const g = c.createGain(); g.gain.value = .22; rv.connect(g).connect(m); ruido = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (c.state === 'suspended') c.resume(); return true; };
  const nota = (f, t0, dur, v, o = {}) => { const t = c.currentTime + t0, s = c.createOscillator(), g = c.createGain(); s.type = o.tipo || 'sine'; s.frequency.setValueAtTime(f, t); if (o.ate) s.frequency.exponentialRampToValueAtTime(o.ate, t + (o.em || dur * .5)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.sobe || .004)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(g); g.connect(m); if (o.eco !== 0) g.connect(rv); s.start(t); s.stop(t + dur + .03); };
  const sopro = (t0, dur, v, F, q = 1) => { const t = c.currentTime + t0, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = ruido; s.loop = true; f.type = 'bandpass'; f.Q.value = q; F.forEach(([k, h], i) => i ? f.frequency.exponentialRampToValueAtTime(h, t + k * dur) : f.frequency.setValueAtTime(h, t)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * .32); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f).connect(g).connect(m); g.connect(rv); s.start(t, Math.random() * .5); s.stop(t + dur + .03); };
  const r = (a = .05) => 1 + (Math.random() - .5) * a, S = {
    toque() { const k = r(.1); nota(620 * k, 0, .13, .34, { ate: 1180 * k, em: .05 }); sopro(0, .03, .10, [[0, 3800]], .8); },
    marca() { nota(659 * r(.01), 0, .34, .24); nota(988, .055, .42, .20); nota(2636, 0, .07, .05); },
    mais() { nota(700 * r(.03), 0, .11, .24, { ate: 940, em: .06 }); }, menos() { nota(700 * r(.03), 0, .12, .24, { ate: 500, em: .07 }); },
    volta() { nota(880, 0, .16, .18, { ate: 520, em: .11 }); sopro(0, .22, .06, [[0, 1500], [1, 420]], .9); },
    passa() { sopro(0, .62, .17, [[0, 260], [.42, 1700], [1, 380]], .75); nota(150, .02, .4, .10, { ate: 78 }); },
    abre() { nota(2093, 0, .5, .07); nota(3136, .03, .6, .05); nota(4699, .05, .5, .025); sopro(0, .18, .05, [[0, 2400], [1, 5200]], 1); }, fecha() { nota(1568, 0, .28, .06, { ate: 1175 }); },
    digito(i = 0) { const f = 523.25 * Math.pow(2, [0, 2, 4, 7, 9, 12][i % 6] / 12); nota(f, 0, .16, .26); nota(f * 3.98, 0, .05, .06); },
    certo() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { nota(f, i * .075, .62, .2); nota(f * 2, i * .075, .3, .045); }); sopro(.2, .5, .035, [[0, 5200], [1, 8200]], 2); },
    erro() { nota(196, 0, .2, .3, { ate: 147, tipo: 'triangle' }); nota(185, .13, .26, .28, { ate: 123, tipo: 'triangle' }); },
    moeda() { const k = r(.12); [2489, 3951, 5274, 6645].forEach((f, i) => nota(f * k, i * .004, .42 - i * .07, .085 / (i + 1))); },
    moedas() { for (let i = 0; i < 9; i++) setTimeout(() => toca('moeda', 0), i * 78 + Math.random() * 50); },
    cai() { nota(150 * r(.12), 0, .16, .42, { ate: 62, em: .09 }); [830, 1270, 1910].forEach((f, i) => nota(f * r(.1), .015 + i * .012, .2, .05)); sopro(.01, .1, .10, [[0, 2600]], 1.4); },
    agua() { for (let i = 0; i < 4; i++) { const f = 480 + Math.random() * 520; nota(f, i * .07 + Math.random() * .03, .11, .11, { ate: f * 1.9, em: .05 }); } }
  };
  const toca = (n, pausa = 45, ...a) => { const t = performance.now(); if (t - (ult[n] || -1e9) < pausa) return; ult[n] = t; try { if (S[n] && pronto()) S[n](...a); } catch (e) {} };
  return { toca, get ligado() { return liga; }, liga(v) { liga = v; try { localStorage.setItem('af-som', v ? '1' : '0'); } catch (e) {} if (v) toca('certo'); } };
})();
