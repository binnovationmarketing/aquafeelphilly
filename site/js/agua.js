/* Água por ZIP: junta o relatório de 2025 das companhias com as amostras oficiais da EPA (epa.js). */
Object.assign(CORPO, {
 cromo6: ['Cromo-6', 0, 'ppb', '#5f8f5a', ['estomago', 'figado'], 'Vem do solo e da indústria. Parte dele muda de forma no estômago, e o resto segue pelo sangue.', 'Estudos em animais ligam a dose alta a tumores no estômago e no intestino. Não há limite federal só para ele: os 100 ppb valem para o cromo total.', 'cancer', 0],
 manganes: ['Manganês', 0, 'ppb', '#6b5a78', ['cerebro'], 'O corpo precisa de um pouco, que já vem na comida. Em excesso, chega ao cérebro.', 'Em nível alto e por muito tempo, pode afetar memória, atenção e movimento. Bebês merecem mais cuidado.', 'orgaos', 300],
 estroncio: ['Estrôncio', 0, 'ppb', '#b8a07a', ['ossos'], 'O corpo confunde com cálcio e guarda nos ossos.', 'Em nível alto, pode atrapalhar o crescimento dos ossos das crianças.', 'orgaos', 1500],
 clorato: ['Clorato', 0, 'ppb', '#cfae3a', ['tireoide', 'sangue'], 'Aparece quando o cloro líquido usado no tratamento envelhece.', 'Em nível alto, atrapalha a tireoide de usar o iodo.', 'orgaos', 210],
 dioxano: ['1,4-dioxano', 0, 'ppb', '#2b8f9e', ['figado', 'rins'], 'Solvente da indústria e resíduo de alguns produtos de limpeza. Dissolve na água e é difícil de tirar.', 'A EPA classifica como provável causador de câncer. A referência é de exposição pela vida toda.', 'cancer', .35],
 litio: ['Lítio', 0, 'ppb', '#8aa0b5', ['tireoide', 'rins'], 'Sai de rochas e da indústria. Também existe como remédio, em dose muito maior.', 'Em nível alto, pode afetar tireoide e rins.', 'orgaos', 10],
 pfas: ['Outros PFAS, químicos eternos', 0, 'ppt', '#a06bc4', ['figado', 'imunidade', 'tireoide'], 'São da mesma família do PFOA. Vêm de panelas, tecidos, embalagens e espuma de incêndio.', 'Estudos ligam alguns deles a mudanças no fígado, na defesa do corpo e na tireoide. Nem todos têm limite federal.', 'cancer', 0]
});
ORGAO.ossos = 'Ossos';
const GRUPOS = [
 ['Químicos eternos (PFAS)', 'infinity', ['pfoa', 'pfos', 'pfas'], 'O corpo quase não consegue eliminar. Vão se somando com os anos.', 'Mais ligados ao fígado, aos rins, à tireoide e ao colesterol.', 'Podem enfraquecer a resposta às vacinas e passar da mãe para o bebê.'],
 ['Subprodutos do cloro', 'drop-half-bottom', ['tthm', 'haa', 'clorato', 'cloro'], 'O cloro mata as bactérias, e isso é bom. Quando encontra folhas e terra do rio, forma outros químicos.', 'Entram pelo copo e também pelo vapor do banho quente.', 'Criança bebe mais água por quilo do que um adulto e toma banho longo.'],
 ['Metais', 'atom', ['chumbo', 'cobre', 'cromo6', 'cromo', 'manganes', 'arsenio', 'litio', 'estroncio', 'selenio'], 'Vêm da rocha, da indústria e dos canos entre a estação e a sua torneira.', 'Pressão, rins e nervos são os pontos mais sensíveis.', 'O cérebro e os ossos ainda estão crescendo. Para o chumbo, não existe nível seguro conhecido.'],
 ['Solventes e indústria', 'factory', ['dioxano', 'pce'], 'Sobra de fábrica, lavanderia e produto de limpeza que chegou ao rio ou ao poço.', 'O fígado é quem trabalha para quebrar.', 'O corpo pequeno recebe uma dose maior por quilo.'],
 ['Adubo e esgoto', 'plant', ['nitrato'], 'A chuva leva adubo e fossa para o rio.', 'Atenção maior na gravidez.', 'Em bebês com menos de 6 meses, pode atrapalhar o sangue de levar oxigênio.']
];
const PWS = { PA1510001: 'pwd', PA1460073: 'aqua', NJ0327001: 'njaw', DE0000663: 'wilm', MD0150005: 'wssc', MD0300002: 'balt', VA6059501: 'fair' };
const Agua = (() => {
  const doZip = z => (EPA_Z[z] || []).map(i => EPA_S[i]), cache = {};
  /* d = { chave: [média, maior, ano, fonte] } */
  function sistema(e) { if (cache[e[0]]) return cache[e[0]]; const d = {}; for (const k in e[3]) if (e[3][k][1] > 0) d[k] = [e[3][k][0], e[3][k][1], e[3][k][2], k === 'chumbo' ? 'p90' : 'epa', e[3][k][3]]; const c = PWS[e[0]], C = c && COMPANHIA[c]; if (C) for (const k in C[2]) d[k] = [C[2][k], C[2][k], 2025, 'rel']; return cache[e[0]] = { id: e[0], nome: C ? C[0] : e[1], uf: e[2], link: C ? C[1] : '', d }; }
  const lista = z => doZip(z).map(sistema), acha = (z, id) => { if (id === 'x') return null; const l = lista(z); return l.find(s => s.id === id) || l[0] || null; };
  const ref = k => CORPO[k][1] || CORPO[k][8] || 0, peso = (k, v) => ref(k) ? v[k === 'haa' || k === 'tthm' ? 0 : 1] / ref(k) : .08, valor = (k, v) => v[3] === 'epa' && (k === 'haa' || k === 'pfas') ? v[k === 'pfas' ? 1 : 0] : v[1];
  return { lista, acha, ref, valor, razao: (k, v) => ref(k) ? valor(k, v) / ref(k) : null, ordem: d => Object.keys(d).filter(k => CORPO[k]).sort((a, b) => peso(b, d[b]) - peso(a, d[a])), ewg: z => /^\d{5}$/.test(z || '') ? `https://www.ewg.org/tapwater/search-results.php?zip5=${z}&searchtype=zip` : 'https://www.ewg.org/tapwater/' };
})();
