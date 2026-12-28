/* Simulador de pagamento.
   Aqua Finance: fatores de parcela oficiais (tabela de 14/02/2024). PCI: amortização padrão, até 96 meses.
   Custo de dealer e faixa de crédito ficam fora daqui de propósito: a tabela é só para uso interno. */
const PRAZO_A = [60, 72, 84, 120, 144, 180];
const FATOR = {
  std: { 8.99: [.020757, .018024, .016088, .012666, .011379, .010141], 9.99: [.021246, .018525, .0166, .013214, .01195, .010745], 10.99: [.021742, .019034, .017122, .013774, .012535, .011365], 11.99: [.022244, .01955, .017653, .014347, .013134, .012001], 12.49: [.022497, .01981, .01792, .014637, .013437, .012324], 12.99: [.022753, .020075, .018192, .014931, .013746, .012652], 13.99: [.023269, .020607, .018741, .015527, .014372, .013318], 14.49: [.023528, .020874, .019017, .015828, .014688, .013655], 14.99: [.023791, .021146, .019298, .016135, .01501, .013997], 15.99: [.02432, .021694, .019864, .016753, .01566, .014689], 16.99: [.024855, .022248, .020438, .017382, .016321, .015392], 17.99: [.025396, .022811, .021021, .018021, .016994, .016107] },
  d3: { 8.99: [.021069, .018295, .016329, .012855, .011548, .010291], 9.99: [.021596, .01883, .016873, .01343, .012144, .010918], 10.99: [.02213, .01938, .01743, .014021, .012758, .011565], 11.99: [.02269, .01994, .018, .01463, .01339, .012229], 12.49: [.022959, .020216, .018286, .014933, .013707, .012567], 12.99: [.023238, .02051, .01858, .01525, .014032, .01291], 13.99: [.02381, .02108, .01917, .01589, .0147, .013606], 14.49: [.024084, .021366, .019463, .016194, .015023, .013959], 14.99: [.024372, .02166, .019765, .016519, .015362, .014315], 15.99: [.024953, .022256, .020375, .017176, .016048, .015038], 16.99: [.02554, .022858, .020995, .017844, .016745, .015774], 17.99: [.026135, .02347, .021624, .018524, .017455, .016521] },
  n6: { 8.99: [.020606, .017893, .015971, .012574, .011296, .010067], 9.99: [.02107, .018372, .016463, .013104, .011851, .010656], 10.99: [.02154, .01886, .01697, .013649, .012421, .011262], 11.99: [.02203, .01936, .01748, .0142, .013, .011882], 12.49: [.022268, .019609, .017738, .014488, .013301, .012197], 12.99: [.022509, .01986, .018, .01477, .013599, .012517], 13.99: [.023, .02037, .01852, .01534, .0142, .013165], 14.49: [.023251, .020629, .018793, .015642, .014515, .013494], 14.99: [.023498, .020885, .01906, .015936, .014825, .013824], 15.99: [.02401, .02141, .0196, .01653, .01545, .014499], 16.99: [.024514, .021944, .020158, .017144, .016098, .015182], 17.99: [.02502, .02247, .02071, .01775, .01674, .015869] }
};
const FINS = {
  aqua: { nome: 'Aqua Finance', apr: Object.keys(FATOR.std).map(Number).sort((a, b) => a - b), tipos: ['std', 'd3', 'n6', 'zero'] },
  pci: { nome: 'PCI', apr: [9.99, 10.99, 11.99, 12.99, 13.99], tipos: ['std'] }
};
const TIPOS = { std: 'Padrão', d3: 'Pagar após 3 meses', n6: '6 meses sem juros', zero: '0% de juros' };
const ESPERA = { std: 0, zero: 0, d3: 3, n6: 6 };
const usd = (v, c = 2) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: c, maximumFractionDigits: c });
const perto = (l, v) => l.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
const prazos = F => F.fin === 'pci' ? [36, 48, 60, 72, 84, 96] : F.tipo === 'zero' ? [36, 48, 60] : PRAZO_A.filter(n => F.v >= (n === 180 ? 5000 : n >= 120 ? 3500 : 0));
/* deixa a combinação sempre dentro do que a financeira oferece */
function ajusta(F) { if (!FINS[F.fin]) F.fin = 'aqua'; if (!FINS[F.fin].tipos.includes(F.tipo)) F.tipo = 'std'; F.apr = perto(FINS[F.fin].apr, F.apr); F.n = perto(prazos(F), F.n); return F; }
const taxa = F => F.tipo === 'zero' ? 0 : F.apr;
const amort = (P, r, n) => r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n;
const parcela = F => { ajusta(F); return Math.round(100 * (F.tipo === 'zero' ? F.v / F.n : F.fin === 'aqua' ? F.v * FATOR[F.tipo][F.apr][PRAZO_A.indexOf(F.n)] : amort(F.v, F.apr / 1200, F.n))) / 100; };
/* taxa mensal que fecha a conta com a parcela oficial, para a curva terminar exatamente no prazo */
function base(F) { const p = parcela(F), D = ESPERA[F.tipo], P0 = F.tipo === 'd3' ? F.v * Math.pow(1 + F.apr / 1200, D) : F.v; let a = 0, b = .03; if (p * F.n <= P0) return { p, D, P0, r: 0 }; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; amort(P0, m, F.n) < p ? a = m : b = m; } return { p, D, P0, r: a }; }
function plano(F, adianta) {
  const { p, D, P0, r } = base(F), ex = adianta ? F.extra : 0, un = adianta ? F.unico : 0, mu = Math.max(D + 1, F.mesU || 12); let b = P0, pago = 0, m = 0; const s = [F.v];
  for (let i = 1; i <= D; i++) { m++; s.push(F.v + (P0 - F.v) * i / D); }
  while (b > .5 && m < D + F.n) { m++; b *= 1 + r; let x = Math.min(b, p + ex); if (m === mu) x = Math.min(b, x + un); b -= x; pago += x; s.push(b); }
  if (!ex && !un) pago = p * F.n; s[s.length - 1] = 0;
  return { p, m, D, j: Math.max(0, pago - F.v), total: Math.max(pago, F.v), s };
}
const meses = m => { const a = Math.floor(m / 12), r = m % 12; return [a && a + ' ' + t(a > 1 ? 'anos' : 'ano'), r && r + ' ' + t(r > 1 ? 'meses' : 'mês')].filter(Boolean).join(' ' + t('e') + ' '); };
let nSim = 0;
function simulador(el, S, salva, aoMudar, publico) {
  const k = 's' + ++nSim, q = i => el.querySelector('#' + k + i), F = S.fin;
  el.innerHTML = `<div class="sim"><div class="ctl">
    <label>Valor do programa<span class="din" style="display:block"><input type="number" id="${k}v" inputmode="decimal" min="1000" max="30000" step="10"></span></label>
    ${publico ? '' : `<div><b>Financeira</b><div class="seg" id="${k}f"></div></div><div id="${k}tw"><b>Tipo de plano</b><div class="seg duplo" id="${k}k"></div></div>`}
    <div><b>Prazo do plano</b><div class="seg tres" id="${k}n"></div></div>
    <div id="${k}aw"><div class="lr"><label for="${k}a">Taxa anual (APR)</label><output id="${k}ao"></output></div><input type="range" id="${k}a" min="0" step="1"></div>
    <div><div class="lr"><label for="${k}e">Adiantar por mês</label><output id="${k}eo"></output></div><input type="range" id="${k}e" min="0" max="900" step="5"></div>
    <div><b>Quero quitar em</b><div class="seg" id="${k}g"></div></div>
    <div class="dois"><label>Pagamento único<span class="din" style="display:block"><input type="number" id="${k}u" inputmode="decimal" min="0" step="50" placeholder="0"></span></label><label>No mês<input type="number" id="${k}m" inputmode="numeric" min="1" max="180" placeholder="12"></label></div>
  </div><div class="ctl"><div class="conta"><div class="num" id="${k}p"></div><p id="${k}pd"></p></div><p class="ganho" id="${k}pr" hidden></p>
    <div class="poco"><svg class="graf" id="${k}s" role="img" aria-label="Saldo devedor ao longo do tempo"></svg></div>
    <table class="tab"><tbody id="${k}t"></tbody></table><div id="${k}r" aria-live="polite"></div>
    <p class="aviso">Simulação. Não é oferta de crédito. Taxa, prazo e aprovação são definidos pela financeira, podem mudar por estado, e valem os números do contrato.</p></div></div>`;
  const ini = () => { q('v').value = F.v; q('e').value = F.extra; q('u').value = F.unico || ''; q('m').value = F.mesU || ''; };
  const botoes = (l, at, atual, tx) => l.map(x => `<button type="button" data-${at}="${x}" aria-pressed="${x === atual}">${tx(x)}</button>`).join('');
  function up() {
    ajusta(F); const L = FINS[F.fin], b = plano(F), x = plano(F, 1), tem = F.extra > 0 || F.unico > 0, fim = b.D + F.n, a = taxa(F);
    if (!publico) { q('f').innerHTML = botoes(Object.keys(FINS), 'f', F.fin, i => FINS[i].nome); q('k').innerHTML = botoes(L.tipos, 'k', F.tipo, i => t(TIPOS[i])); q('tw').hidden = L.tipos.length < 2; }
    q('n').innerHTML = botoes(prazos(F), 'n', F.n, n => t`${n} meses`);
    q('g').innerHTML = botoes([12, 24, 36, 60].filter(g => g < fim), 'g', tem && !F.unico ? x.m : 0, g => meses(g));
    q('aw').hidden = F.tipo === 'zero'; q('a').max = L.apr.length - 1; q('a').value = L.apr.indexOf(F.apr); q('ao').textContent = a.toFixed(2) + '%'; q('a').setAttribute('aria-valuetext', a.toFixed(2) + '%'); q('eo').textContent = usd(F.extra, 0);
    q('p').textContent = t`${usd(b.p)} por mês`; q('pd').textContent = t`Cerca de ${usd(b.p * 12 / 365)} por dia, em ${F.n} meses a ${a.toFixed(2)}% APR. Total ${usd(b.total, 0)}.`;
    const nota = { d3: 'A primeira parcela vem depois de 3 meses. Os juros contam desde o início.', n6: 'Seis meses sem parcela e sem juros. Depois começam as parcelas e os juros.', zero: 'Parcelas iguais, sem juros, até o fim do prazo.' }[F.tipo] || (F.fin === 'pci' && !publico ? 'Na PCI o prazo máximo é de 96 meses. Confirme no contrato a regra para quitar antes.' : ''); q('pr').hidden = !nota; q('pr').textContent = nota && t(nota);
    q('t').innerHTML = [['Valor do programa', usd(F.v, 0)], ['Juros se for até o fim', usd(b.j, 0)], ...(tem ? [['Pagando por mês', usd(b.p + F.extra)], ['Juros adiantando', usd(x.j, 0)], ['Quita em', meses(x.m)]] : [])].map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('');
    q('r').innerHTML = tem ? `<p class="ganho">${fim > x.m ? t`Adiantando, vocês economizam ${usd(b.j - x.j, 0)} em juros e terminam ${meses(fim - x.m)} antes.` : t`Adiantando, vocês economizam ${usd(b.j - x.j, 0)} em juros.`}</p>` : '<p class="ganho">Arraste “Adiantar por mês” para ver o plano encolher.</p>';
    const w = q('s').clientWidth || 320, h = 220, topo = Math.max(...b.s), X = m => 44 + m / fim * (w - 56), Y = v => 14 + (1 - v / topo) * (h - 48), pt = s => s.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(''), cur = tem ? x : b;
    q('s').setAttribute('viewBox', `0 0 ${w} ${h}`);
    q('s').innerHTML = [0, .5, 1].map(c => `<line x1="44" x2="${w - 12}" y1="${Y(topo * c)}" y2="${Y(topo * c)}" stroke="#c3ced8"/><text x="38" y="${Y(topo * c) + 4}" text-anchor="end">${c ? '$' + (topo * c / 1000).toFixed(1) + 'k' : '$0'}</text>`).join('') + [0, .5, 1].map(c => `<text x="${X(fim * c)}" y="${h - 10}" text-anchor="${c === 1 ? 'end' : c ? 'middle' : 'start'}">${c ? String(Math.round(fim * c / 1.2) / 10) + ' ' + t('anos') : t('Hoje')}</text>`).join('') +
      (tem ? `<path d="${pt(b.s)}" fill="none" stroke="#7f8b9b" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>` : '') + `<path d="${pt(cur.s)}L${X(0)} ${Y(0)}Z" fill="#2f319222"/><path d="${pt(cur.s)}" fill="none" stroke="#3a3da8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${X(cur.m)}" cy="${Y(0)}" r="8" fill="#2f3192" stroke="#e4eaef" stroke-width="3"/>`;
    trilho(el); salva(); aoMudar && aoMudar(b, x);
  }
  const num = (i, f) => q(i).addEventListener('input', e => { f(+e.target.value || 0); up(); });
  num('v', v => { if (v >= 500) F.v = Math.min(v, 60000); }); num('a', v => F.apr = FINS[F.fin].apr[v]); num('e', v => F.extra = v); num('u', v => F.unico = Math.max(0, v)); num('m', v => F.mesU = v);
  el.addEventListener('click', e => {
    const d = e.target.closest('button')?.dataset; if (!d) return; const [c, v] = Object.entries(d)[0] || []; if (!'fkng'.includes(c)) return;
    if (c === 'f') F.fin = v; if (c === 'k') F.tipo = v; if (c === 'n') F.n = +v;
    if (c === 'g') { const o = base(F); F.unico = 0; F.extra = Math.max(0, Math.ceil((amort(o.P0, o.r, +v - o.D) - o.p) * 100) / 100); }
    if (c !== 'g' && F.extra && !F.unico) { /* mantém o adiantamento escolhido */ }
    ini(); up(); el.querySelector(`[data-${c}="${v}"]`)?.focus({ preventScroll: true });
  });
  ini(); up(); let lw = 0; const ro = new ResizeObserver(() => { const w = q('s').clientWidth; if (w && w !== lw) { lw = w; up(); } }); ro.observe(q('s')); return { up() { ini(); up(); } };
}
/* parte preenchida do controle deslizante */
function trilho(r = document) { r.querySelectorAll('input[type=range]').forEach(i => i.style.setProperty('--p', (i.max > i.min ? (i.value - i.min) / (i.max - i.min) * 100 : 0) + '%')); }
addEventListener('input', e => { if (e.target.type === 'range') trilho(e.target.parentNode); });
