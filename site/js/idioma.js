/* Idiomas. O português é a chave; js/traducoes.js guarda [espanhol, inglês].
   Texto solto no HTML é traduzido sozinho; frases com valores usam t`...${x}...`. */
const Idioma = (() => {
  let l = 'pt'; const orig = new WeakMap(), oAt = new WeakMap(), ATR = ['placeholder', 'aria-label', 'alt'];
  const busca = k => l === 'pt' ? k : (TRAD[k]?.[l === 'es' ? 0 : 1] ?? (window.__falta && /[A-Za-zÀ-ú]{3}/.test(k) && window.__falta.add(k), k));
  const limpo = s => s.trim().replace(/\s+/g, ' ');
  function no(n) { const o = orig.get(n) ?? n.data, k = limpo(o); if (!k || !(TRAD[k] || window.__falta)) return; orig.set(n, o); n.data = l === 'pt' ? o : o.match(/^\s*/)[0] + busca(k) + o.match(/\s*$/)[0]; }
  function at(e) { for (const a of ATR) if (e.hasAttribute(a)) { let m = oAt.get(e); if (!m) oAt.set(e, m = {}); m[a] ??= e.getAttribute(a); e.setAttribute(a, busca(m[a])); } }
  function anda(r) { if (r.nodeType === 3) { if (!/^(SCRIPT|STYLE)$/.test(r.parentNode?.nodeName)) no(r); return; } if (r.nodeType !== 1) return; const w = document.createTreeWalker(r, 5); let n = r; do { if (n.nodeType === 3) { if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) no(n); } else at(n); } while (n = w.nextNode()); }
  new MutationObserver(ms => { if (l !== 'pt') ms.forEach(m => m.addedNodes.forEach(anda)); }).observe(document.body, { childList: true, subtree: true });
  return { get atual() { return l; }, muda(x) { l = ['pt', 'es', 'en'].includes(x) ? x : 'pt'; document.documentElement.lang = { pt: 'pt-BR', es: 'es-US', en: 'en-US' }[l]; anda(document.body); }, busca };
})();
function t(s, ...v) { if (typeof s === 'string') return Idioma.busca(s); return Idioma.busca(s.reduce((a, p, i) => a + '{' + (i - 1) + '}' + p)).replace(/\{(\d)\}/g, (_, i) => v[i]); }
const localD = () => ({ pt: 'pt-BR', es: 'es-US', en: 'en-US' })[Idioma.atual];
