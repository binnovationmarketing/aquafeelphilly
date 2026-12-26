/* Conteúdo. Mude textos, limites e fontes aqui. */
/* Telefone público da filial, só números com DDD (ex.: '2155550100'). Vazio = o card não mostra os botões de ligar e WhatsApp. */
const CONTATO = '2407806473';
const FONTE = {
 cidade: ['Água da cidade', 'buildings', [['O que costuma aparecer', 'Cloro, dureza, subprodutos da desinfecção e o que os canos antigos soltam no caminho.'], ['O que verificamos', 'Sólidos dissolvidos, dureza e cloro. Para chumbo e PFAS, indicamos laboratório certificado.'], ['O que faz sentido', 'Sistema na entrada da casa para banho, roupa e canos, com osmose reversa para beber e cozinhar.']]],
 poco: ['Água de poço', 'plant', [['O que costuma aparecer', 'Ferro, manganês, dureza, cheiro de ovo podre e, em algumas áreas, arsênico, nitrato e bactérias.'], ['O que verificamos', 'As mesmas provas da casa. Poço pede também laboratório uma vez por ano para bactérias e nitrato.'], ['O que faz sentido', 'O sistema é definido depois do resultado do laboratório. Poço nunca deve ser tratado no escuro.']]],
 beber: ['Só para beber', 'cooking-pot', [['O que costuma aparecer', 'Gosto e cheiro de cloro, sais e metais dissolvidos.'], ['O que verificamos', 'Sólidos dissolvidos e cloro na torneira da cozinha.'], ['O que faz sentido', 'Osmose reversa alcalina embaixo da pia. Banho, roupa e canos continuam com a água de hoje.']]]
};
const IDADE = [['Cano novo', 'Parede lisa. A água passa inteira e chega como saiu.'], ['Primeiras manchas', 'O ferro reage com a água e o oxigênio. A ferrugem aparece em pontos.'], ['A crosta cresce', 'Os pontos viram nódulos. Cálcio e magnésio grudam por cima e endurecem.'], ['Décadas depois', 'A passagem aperta, a pressão cai e pedaços da crosta vão junto com a água.']];
const GUARDA = { 'Mãe': 'Você sabe o que cada um come, toma e sente. A água está em tudo isso: no copo, na sopa, na mamadeira, no banho.', 'Pai': 'Proteger a casa também é olhar o que entra pelo cano. É a parte que quase ninguém confere.', 'Esposa': 'Vocês dividem a mesma mesa e a mesma água. Decidir junto é uma forma de cuidado.', 'Marido': 'Vocês dividem a mesma mesa e a mesma água. Decidir junto é uma forma de cuidado.', 'Avó': 'Os netos bebem da sua torneira e tomam banho na sua casa. O seu cuidado chega neles também.', 'Avô': 'Os netos bebem da sua torneira e tomam banho na sua casa. O seu cuidado chega neles também.' };
const COMPROMISSO = ['Testar a água da nossa torneira', 'Deixar a água fria correr antes de beber, quando ficou parada por horas', 'Usar só água fria para beber, cozinhar e preparar mamadeira', 'Descobrir se o cano que liga a rua à nossa casa é de chumbo', 'Ler o relatório anual da companhia de água'];
/* Contaminantes: limite, órgãos (EPA, National Primary Drinking Water Regulations) e o que fazem no corpo */
const CORPO = {
 tthm: ['Subprodutos do cloro (TTHM)', 80, 'ppb', '#e6c527', ['figado', 'rins', 'cerebro', 'bexiga'], 'Entram pela boca, pelo vapor do banho e pela pele. O fígado trabalha para quebrar e os rins para eliminar.', 'Problemas de fígado, rins ou sistema nervoso e maior risco de câncer. Estudos ligam a exposição longa ao câncer de bexiga.', 'cancer'],
 haa: ['Ácidos haloacéticos (HAA5)', 60, 'ppb', '#d9a02b', ['bexiga', 'figado'], 'Formam-se quando o cloro encontra folhas e terra do rio. Entram quase só pela boca, passam pelo fígado e saem pela urina.', 'Maior risco de câncer. A EPA não aponta um órgão específico.', 'cancer'],
 pfoa: ['PFOA, químico eterno', 4, 'ppt', '#8e4bb0', ['rins', 'figado', 'imunidade', 'tireoide'], 'O corpo quase não consegue eliminar. Fica anos no sangue e se concentra no fígado e nos rins.', 'Associado a câncer de rim, dano no fígado, defesa mais fraca, tireoide e desenvolvimento do bebê.', 'cancer'],
 pfos: ['PFOS, químico eterno', 4, 'ppt', '#6a3fb5', ['figado', 'imunidade', 'tireoide'], 'Também demora anos para sair. Gruda nas proteínas do sangue e circula pelo corpo todo.', 'Associado a dano no fígado, defesa mais fraca, tireoide e desenvolvimento do bebê.', 'cancer'],
 nitrato: ['Nitrato', 10, 'ppm', '#4f93c9', ['sangue', 'coracao'], 'No bebê, atrapalha o sangue de carregar oxigênio. Vem de adubo, fossa e esgoto.', 'Em bebês com menos de 6 meses, falta de ar e síndrome do bebê azul. É grave e pede atendimento médico.', 'sangue'],
 chumbo: ['Chumbo', 15, 'ppb', '#4c545f', ['cerebro', 'rins', 'sangue'], 'O corpo confunde chumbo com cálcio. Ele chega ao cérebro em formação e se guarda nos ossos.', 'Em crianças, atraso no desenvolvimento e na atenção. Em adultos, rins e pressão alta. Não há nível seguro conhecido.', 'orgaos'],
 cloro: ['Cloro', 4, 'ppm', '#d9d043', ['olhos', 'estomago'], 'Mata bactérias, e por isso é necessário. No banho quente, parte dele vira vapor e chega aos olhos e ao nariz.', 'Irritação dos olhos e do nariz e desconforto no estômago.', 'pele'],
 arsenio: ['Arsênico', 10, 'ppb', '#a4481f', ['pele', 'coracao', 'bexiga', 'pulmoes'], 'Não tem gosto nem cheiro. O sangue leva para a pele e para os órgãos.', 'Lesões na pele, problemas de circulação e maior risco de câncer.', 'cancer'],
 cobre: ['Cobre', 1.3, 'ppm', '#c9772f', ['estomago', 'figado', 'rins'], 'Solta do encanamento da casa quando a água fica parada.', 'Em pouco tempo, desconforto no estômago. A longo prazo, fígado ou rins.', 'orgaos'],
 cromo: ['Cromo total', 100, 'ppb', '#7fae6a', ['pele'], 'Vem do solo e da indústria.', 'Dermatite alérgica.', 'pele'],
 pce: ['Tetracloroetileno', 5, 'ppb', '#2b8f9e', ['figado', 'bexiga'], 'Solvente de lavanderia a seco e oficina. O fígado precisa quebrar.', 'Problemas de fígado e maior risco de câncer.', 'cancer'],
 selenio: ['Selênio', 50, 'ppb', '#b0703a', ['cabelo', 'sangue'], 'Em excesso, atrapalha a raiz do cabelo e a circulação.', 'Queda de cabelo ou unhas, dormência nos dedos, má circulação.', 'cabelo'],
 talio: ['Tálio', 2, 'ppb', '#8a6a4c', ['cabelo', 'rins', 'intestino', 'figado'], 'Metal raro na água. Atinge a raiz do cabelo e os órgãos que filtram.', 'Queda de cabelo, alterações no sangue, rins, intestino ou fígado.', 'cabelo'],
 ecoli: ['E. coli', 0, '', '#5a3a1c', ['intestino', 'estomago'], 'Bactéria de fezes. O cloro costuma matar, e ferver também.', 'Diarreia, cólica e náusea. Pior em crianças pequenas e idosos.', 'orgaos']
};
const ORGAO = { cerebro: 'Cérebro', olhos: 'Olhos e nariz', cabelo: 'Cabelo', tireoide: 'Tireoide', imunidade: 'Imunidade', pulmoes: 'Pulmões', coracao: 'Coração', sangue: 'Sangue', figado: 'Fígado', estomago: 'Estômago', rins: 'Rins', intestino: 'Intestino', bexiga: 'Bexiga', pele: 'Pele' };
/* Relatórios oficiais de 2025 das companhias. Resultado mais alto informado em cada tabela. */
const COMPANHIA = {
 pwd: ['Philadelphia Water Department', 'https://water.phila.gov/wqr', { pfoa: 6.1, pfos: 4.6, haa: 41, tthm: 51, cloro: 2.54, nitrato: 5.3, cobre: .21, chumbo: 2, cromo: 2 }],
 aqua: ['Aqua Pennsylvania, Main System', 'https://prod.aquawater.com/WaterQualityReports/2025/PA/PA1460073.pdf', { pfoa: 13, pfos: 7.9, pce: 3.3, nitrato: 4.8, tthm: 29, haa: 20, cloro: 1.25, cobre: .34, arsenio: 2.6, cromo: 1.3 }],
 njaw: ['New Jersey American Water, Western', 'https://amwater.com/_resources/ccr/NJ0327001/2025/delaware_2025.pdf', { pfos: 4.4, pfoa: 4.3, tthm: 37.6, nitrato: 2.6, cloro: .9, haa: 11.5 }],
 wilm: ['City of Wilmington', 'http://ccrwilmingtonde.com/2025_City_of_Wilmington_Water_Quality_Report.pdf', { pfoa: 9.5, pfos: 3.3, tthm: 60, haa: 37, nitrato: 5.8, cloro: 2.05, cobre: .23, chumbo: 2, cromo: 1.9 }],
 wssc: ['WSSC Water', 'https://www.wsscwater.com/wqr', { pfos: 4.2, pfoa: 3.7, tthm: 66, haa: 48, cloro: 1.05 }],
 balt: ['Baltimore City', 'https://www.baltimorecity.gov/publicworks/water-system-in-the-city/water-quality', { tthm: 77, pfos: 3.3, haa: 46, pfoa: 2.9, nitrato: 5.81, chumbo: 2.74, cloro: .52, cobre: .112 }],
 fair: ['Fairfax Water', 'https://www.fairfaxwater.org/waterqualityreport', { tthm: 65, haa: 40, chumbo: 1 }]
};
const ZIPC = { 191: 'pwd', 190: 'aqua', 193: 'aqua', 194: 'aqua', '080': 'njaw', '081': 'njaw', 198: 'wilm', 207: 'wssc', 208: 'wssc', 209: 'wssc', 210: 'balt', 211: 'balt', 212: 'balt', 201: 'fair', 220: 'fair', 221: 'fair', 223: 'fair' };
const NUMEROS = [
 ['60%', 'do Schuylkill pode ser esgoto tratado', 'Em época de seca. É um dos dois rios que abastecem Philadelphia.', 'Philadelphia Water Department', 'https://water.phila.gov/?p=2039'],
 ['22.500', 'ramais de chumbo ainda registrados', 'É o cano que liga a rua à casa. Vale conferir se o de vocês está na lista.', 'Philadelphia Water Department, 2026', 'https://content.govdelivery.com/accounts/PAPHILAWATER/bulletins/432f6f8'],
 ['76 anos', 'é a idade média dos canos da cidade', 'Alguns passam de 100. Um que rompeu no Queen Village tinha 130.', 'CBS Philadelphia', 'https://www.cbsnews.com/philadelphia/news/philadelphia-water-main-break-aging-infrastructure'],
 ['2 por dia', 'canos da rede rompem em Philadelphia', 'Cerca de 750 por ano, em média.', 'Philadelphia Water Department', 'https://water.phila.gov/blog/?p=31'],
 ['45%', 'das torneiras do país podem ter PFAS', 'Os “químicos eternos”. Medido em pias de cozinha, de poço e de cidade.', 'USGS, 2023', 'https://www.usgs.gov/news/national-news-release/tap-water-study-detects-pfas-forever-chemicals-across-us'],
 ['17', 'remédios ou resíduos achados na água da cidade', 'Em traços muito pequenos, em 2008. Foi a cidade com mais achados entre as pesquisadas.', 'Associated Press, número já corrigido', 'https://abc7.com/archive/6077187/'],
 ['40 a 60%', 'do chumbo de um bebê de mamadeira pode vir da água', 'Quando a fórmula é preparada com água que tem chumbo. Não existe nível seguro conhecido para crianças.', 'EPA', 'https://www.epa.gov/ground-water-and-drinking-water/basic-information-about-lead-drinking-water'],
 ['12,7 bilhões', 'de galões de esgoto com chuva nos rios, por ano', 'Média de 2016 a 2024. Sai abaixo da captação da cidade, mas é o nosso rio.', 'PennEnvironment, via WHYY', 'https://whyy.org/articles/philadelphia-waterways-raw-sewage-pollution/']
];
const DECIDIR = [['house-line', 'O que muda na nossa casa?', 'Água tratada no chuveiro, na roupa, na panela e no copo. Não é remédio nem promessa de cura. É tirar da água o que vocês não querem nela.'], ['eye', 'Como sabemos que funciona?', 'A prova é feita com a água de vocês, na frente de vocês. Depois da instalação, repetimos as provas.'], ['clock', 'Quanto tempo leva?', 'O resultado da análise sai na hora. A data da instalação é combinada com vocês e fica escrita no contrato.'], ['hand-heart', 'Quanto trabalho dá?', 'A instalação é por nossa conta. Para vocês, fica cuidar do sal do tanque, e nós avisamos a hora.']];
const PASSOS = [['calendar-check', 'Agendar', 'Escolham um horário em que os donos da casa estejam juntos.'], ['flask', 'Provar', 'O analista faz as seis provas com a água da torneira de vocês.'], ['chart-bar', 'Entender', 'Cada resultado é explicado, inclusive o que a prova não mostra.'], ['handshake', 'Decidir', 'Se quiserem, vocês ouvem as recomendações. Se não, ficam com o resultado.']];
const HIST = [
 ['1801', 'Troncos de madeira', 'Philadelphia monta uma das primeiras redes públicas de água do país. A água corria por troncos furados à mão, enterrados sob as ruas.'],
 ['1822', 'O ferro fundido', 'Com a cidade crescendo, a madeira dá lugar ao ferro, junto com a famosa estação de Fairmount, no rio Schuylkill. Parte da rede antiga das cidades americanas nasceu nessa era do ferro.'],
 ['1908', 'O cloro entra na água', 'Jersey City, em New Jersey, é a primeira cidade dos EUA a clorar a água de forma contínua. O cloro salvou milhões de vidas contra febre tifoide e cólera. Ele continua na água até a sua torneira.'],
 ['1974', 'Nasce a lei da água segura', 'O Congresso aprova o Safe Drinking Water Act. A EPA passa a definir limites para o que pode chegar à torneira. Ela regula mais de 90 contaminantes. Dentro dos canos, a ferrugem de décadas continua se acumulando.'],
 ['1986', 'Chumbo proibido em canos novos', 'A lei proíbe chumbo nas instalações novas. Os canos que já estavam enterrados ficaram. Philadelphia ainda registra 22.500 ramais de chumbo.'],
 ['Hoje', 'O caminho termina na sua casa', 'Em 2024, a EPA criou limites para os PFAS, os “químicos eternos”. A água sai tratada e testada da estação, viaja quilômetros, e o último trecho, o cano da sua casa, quase nunca é testado.']
];
/* A água chega à cozinha */
const RAIOX = [
 ['A água chega na sua porta', 'Ela sai do cano da rua e entra no cobre da casa. O que veio junto entra também.'],
 ['O aquecedor guarda o que a água deixa', 'Água quente solta cálcio e magnésio. Eles viram crosta no fundo do tanque, junto com ferrugem. O aparelho gasta mais energia e dura menos.'],
 ['Cobre, bronze e o ar da casa', 'O encanamento oxida por dentro. Se a casa tem umidificador ligado ao aquecimento ou ao ar-condicionado, ele evapora essa mesma água e a crosta fica na placa.'],
 ['A roupa da família', 'Na lavadora, os minerais seguram o sabão. A roupa sai áspera, o branco fica cinza e o tambor cria crosta.'],
 ['Os copos e os pratos', 'A névoa branca no vidro é mineral que secou. O mesmo que está no copo foi para o prato.'],
 ['A geladeira', 'O tubinho da água e do gelo também é cobre ou plástico. O filtro ajuda, mas precisa ser trocado no prazo.'],
 ['O banho', 'O chuveiro entope de crosta. Pele e cabelo encontram essa água todos os dias, e o vapor vai para o pulmão.'],
 ['E a torneira da cozinha', 'A mesma água que fez tudo isso com metal lava a fruta que seus filhos comem todos os dias.']
];
const COZINHA = [
 ['E a torneira se abre', 'A fruta que você escolheu com cuidado encontra essa água. O que estiver dissolvido nela toca cada morango.'],
 ['Quem cuida lava antes de servir', 'Você lava porque ama. É um gesto de proteção que se repete todos os dias, no café, no almoço e na lancheira.'],
 ['Da sua mão para a mão deles', 'Ninguém nessa casa pergunta se é seguro. Eles olham para você e já sabem a resposta.'],
 ['Eles confiam sem perguntar', 'Criança não lê relatório de água. Ela come, bebe, toma banho e confia em quem preparou.'],
 ['E você, confia nessa água?', 'A cidade entrega a água dentro da lei até a rua. Do cano da casa até o copo, quem confere é a família. Hoje vocês vão ver com os próprios olhos.']
];
const CICLO = [
 ['Tudo começa na sua casa', 'Vaso, banho, pia e máquina de lavar. Vão pelo ralo fezes, urina, sangue, cabelo, sabão e o resto dos remédios e hormônios que o corpo elimina.', 0],
 ['Passa pelo restaurante', 'Gordura, restos de comida e produtos de limpeza entram na mesma tubulação. A gordura gruda na parede do cano e vai fechando a passagem.', 0],
 ['Passa pela oficina', 'Resíduo de óleo, graxa e solvente. Nem tudo o que deveria ser descartado do jeito certo é.', 0],
 ['Passa pelo hospital', 'Sangue, secreções, antibióticos e antidepressivos. Tudo se mistura com o que saiu da sua casa.', 0],
 ['A chuva leva o resto', 'A água da rua arrasta lixo, óleo, fezes de animais e até animais mortos. Em 60% de Philadelphia, chuva e esgoto usam o mesmo cano. Em chuva forte, a mistura transborda para o rio, abaixo do ponto onde a cidade capta a água.', 0],
 ['Primeiro, separar o sólido do líquido', 'Na estação de esgoto, a grade segura o lixo e os sólidos vão para o fundo. Bactérias limpam boa parte do que sobrou. Remédio dissolvido não fica na grade.', 0],
 ['O líquido tratado vai para o rio', 'E o rio é a fonte de água da cidade. Segundo o Departamento de Água de Philadelphia, em época de seca o Schuylkill chega a ter até 60% de esgoto tratado.', 0],
 ['Floculação e precipitação', 'Outra estação capta a água do rio. Um produto faz a sujeira fina grudar em flocos. Os flocos pesam e descem para o fundo.', 0],
 ['Os químicos do tratamento', 'Philadelphia usa pelo menos sete: cloreto férrico, cal, hipoclorito de sódio, permanganato, flúor, amônia e ortofosfato de zinco. São eles que deixam a água dentro da lei e segura contra bactérias.', 0],
 ['Desce para os filtros', 'A água atravessa antracito, areia e cascalho. O que ainda é sólido fica preso nas camadas.', 0],
 ['Passa pelo carvão ativado', 'Muitas estações usam carvão para reduzir gosto, odor e parte dos químicos. O carvão também cansa e precisa ser trocado.', 0],
 ['Volta a receber minerais', 'Cal e outros minerais acertam o pH. Isso deixa a água menos agressiva com os canos.', 0],
 ['A análise final', 'Turbidez, cloro, pH e bactérias são conferidos o dia todo. Aqui a água é potável. É a mesma água do rio, reciclada, e agora ela entra nos canos da rua.', 0],
 ['Mas falta voltar para casa', 'São quilômetros de cano com ferrugem, crosta e corrosão. No caminho, a água pode levar partículas de ferro, chumbo e outros metais até a sua porta.', 0],
 ['E chega de novo à sua torneira', 'É uma água reciclada. A mesma água é usada, tratada e distribuída outra vez, sem parar. O último filtro dessa viagem pode ser a sua casa.', 'cano']
];
const ESTADOS = {
 PA: { n: 'Pennsylvania', sub: 'Philadelphia, relatório de 2025 publicado em 2026', m: [
   ['PFOA, resultado mais alto', 6.1, 4, 'ppt', 'Limite federal passa a valer em 2029, com proposta de prazo até 2031. O limite estadual atual é 14 ppt.'],
   ['PFOS, resultado mais alto', 4.6, 4, 'ppt', 'Mesmo prazo do PFOA. Limite estadual atual: 18 ppt.'],
   ['Subprodutos do cloro (TTHM), média anual', 51, 80, 'ppb', 'Algumas amostras individuais chegaram a 90.'],
   ['Ácidos haloacéticos (HAA5), média anual', 41, 60, 'ppb', 'Também se formam quando o cloro reage com matéria orgânica.'],
   ['Cloro na rede, média mensal mais alta', 2.54, 4, 'ppm', 'Usado para manter a água desinfetada.'],
   ['Chumbo, percentil 90 em casas de risco', 2, 15, 'ppb', 'A meta de saúde da EPA é zero.']],
   f: [['6 a 10 grãos', 'de dureza por galão, dependendo da estação que atende o bairro. Acima de 7 já é água dura.'], ['134 a 808 ppm', 'de sólidos dissolvidos medidos nas três estações.'], ['18%', 'dos 167 poços particulares testados pela Penn State passaram do limite de PFAS.']],
   nota: 'O departamento de água informa que a água de Philadelphia atende a todos os padrões estaduais e federais.', l: 'https://water.phila.gov/wqr' },
 NJ: { n: 'New Jersey', sub: 'Dados estaduais do NJDEP e do USGS', m: [
   ['Poços particulares acima do limite de arsênico', 6, 100, '%', 'Cerca de 6% dos 80.560 poços testados entre 2002 e 2022. O limite do estado, 5 ppb, é metade do federal.']],
   f: [['+150', 'sistemas de água já registraram violação dos limites estaduais de PFAS.'], ['1º estado', 'dos EUA a criar limite para um PFAS na água, em 2018.'], ['2031', 'é o prazo para trocar todos os ramais de chumbo e galvanizados do estado.']],
   nota: 'A situação muda muito de cidade para cidade. Consulte o relatório anual da companhia que atende o endereço.', l: 'https://www.nj.gov/dep/watersupply/' },
 DE: { n: 'Delaware', sub: 'Dados do DNREC e da Divisão de Saúde Pública', m: [
   ['Pontos com PFAS detectado, água antes do tratamento', 55, 100, '%', 'Amostragem de 226 locais em 2021 e 2022. Detectar não é o mesmo que passar do limite.'],
   ['Moradores que bebem água subterrânea', 67, 100, '%', 'Cerca de dois terços. Kent e Sussex dependem só dela.']],
   f: [['Janeiro de 2026', 'lei estadual passou a exigir aviso aos clientes quando o PFAS passa do limite.'], ['Poço próprio', 'não é regulado depois de instalado. Quem testa é o dono.']],
   nota: 'Os resultados por sistema estão no Drinking Water Watch do estado.', l: 'https://drinkingwater.dhss.delaware.gov/' },
 MD: { n: 'Maryland', sub: 'WSSC Water (Montgomery e Prince George’s), relatório de 2025 publicado em 2026', m: [
   ['PFOS, resultado mais alto', 4.2, 4, 'ppt', 'Estação do rio Potomac. Limite federal passa a valer em 2029, com proposta de prazo até 2031.'],
   ['PFOA, resultado mais alto', 3.7, 4, 'ppt', 'Mesma estação e mesmo prazo do PFOS.'],
   ['Subprodutos do cloro (TTHM), média anual', 66, 80, 'ppb', 'Algumas amostras individuais chegaram a 102.'],
   ['Ácidos haloacéticos (HAA5), média anual', 48, 60, 'ppb', 'Algumas amostras individuais chegaram a 79.']],
   f: [['44%', 'das 1.880 amostras de sistemas públicos do estado tinham PFAS, entre 2020 e 2025.'], ['20%', 'dessas amostras passaram do limite federal para PFAS.']],
   nota: 'A WSSC informa que nunca teve violação de qualidade da água. Baltimore e outras cidades têm relatório próprio.', l: 'https://www.wsscwater.com/wqr' },
 VA: { n: 'Virginia', sub: 'Fairfax Water, relatório de 2025 publicado em 2026', m: [
   ['Subprodutos do cloro (TTHM), média anual', 65, 80, 'ppb', 'Algumas amostras individuais chegaram a 113.'],
   ['Ácidos haloacéticos (HAA5), média anual', 40, 60, 'ppb', 'Também se formam quando o cloro reage com matéria orgânica.'],
   ['Chumbo, percentil 90 em casas de risco', 1, 15, 'ppb', 'A meta de saúde da EPA é zero.']],
   f: [['1,7 milhão', 'de moradores usam poço ou nascente, cerca de 22% do estado.'], ['382 de 382', 'poços testados pela Virginia Tech em 10 condados tinham algum PFAS detectável.'], ['35%', 'desses poços tinham bactérias coliformes.']],
   nota: 'A Fairfax Water informa que atende a todos os padrões estaduais e federais. Outras cidades têm relatório próprio.', l: 'https://www.fairfaxwater.org/waterqualityreport' }
};
/* efeito -> pontos no corpo */
const EFEITOS = { cancer: ['Câncer', ['pulmao', 'figado', 'bexiga', 'pele']], tireoide: ['Tireoide', ['tireoide']], pele: ['Pele', ['pele', 'pele2']], cabelo: ['Queda de cabelo', ['cabelo']], nervos: ['Cérebro e nervos', ['cerebro']], orgaos: ['Rins e fígado', ['figado', 'rimE', 'rimD']], bebe: ['Bebês e crianças', ['cerebro', 'sangue']], barriga: ['Estômago e olhos', ['estomago', 'olhos']] };
const CONT = [
 ['Arsênico', '10 ppb', 'Lesões na pele, problemas de circulação e maior risco de câncer.', 'Erosão de depósitos naturais e resíduos agrícolas', ['pele', 'cancer']],
 ['Chumbo', '15 ppb (ação)', 'Atraso no desenvolvimento e na aprendizagem das crianças. Em adultos, rins e pressão alta.', 'Corrosão de canos e soldas', ['bebe', 'nervos', 'orgaos']],
 ['Cianeto', '0,2 ppm', 'Danos ao sistema nervoso ou problemas de tireoide.', 'Fábricas de aço, plástico e fertilizante', ['tireoide', 'nervos']],
 ['Toxafeno', '3 ppb', 'Problemas de rim, fígado ou tireoide e maior risco de câncer.', 'Inseticida antigo de algodão e gado', ['tireoide', 'orgaos', 'cancer']],
 ['Selênio', '50 ppb', 'Queda de cabelo ou unhas, dormência nos dedos, má circulação.', 'Refinarias, minas e depósitos naturais', ['cabelo', 'nervos']],
 ['Tálio', '2 ppb', 'Queda de cabelo, alterações no sangue, rins, intestino ou fígado.', 'Processamento de minério, vidro e eletrônicos', ['cabelo', 'orgaos', 'barriga']],
 ['Cromo total', '100 ppb', 'Dermatite alérgica.', 'Fábricas de aço e papel, depósitos naturais', ['pele']],
 ['PCBs', '0,5 ppb', 'Alterações na pele, imunidade, sistema nervoso e maior risco de câncer.', 'Aterros e resíduos químicos', ['pele', 'nervos', 'cancer']],
 ['Subprodutos do cloro (TTHM)', '80 ppb', 'Fígado, rins, sistema nervoso e maior risco de câncer.', 'Cloro reagindo com matéria orgânica', ['cancer', 'orgaos', 'nervos']],
 ['Ácidos haloacéticos (HAA5)', '60 ppb', 'Maior risco de câncer.', 'Subproduto da desinfecção', ['cancer']],
 ['PFOA e PFOS', '4 ppt cada', 'Associados a câncer, fígado, imunidade e desenvolvimento do bebê.', 'Antiaderentes, espuma de incêndio, impermeáveis', ['cancer', 'orgaos', 'bebe']],
 ['Benzeno', '5 ppb', 'Anemia, queda de plaquetas e maior risco de câncer.', 'Fábricas e tanques de combustível', ['cancer']],
 ['Cloreto de vinila', '2 ppb', 'Maior risco de câncer.', 'Tubos de PVC antigos e indústria de plástico', ['cancer']],
 ['Nitrato', '10 ppm', 'Em bebês com menos de 6 meses, falta de ar e síndrome do bebê azul. Pode ser fatal sem atendimento.', 'Fertilizante, fossas e esgoto', ['bebe']],
 ['Cádmio', '5 ppb', 'Lesões nos rins.', 'Corrosão de cano galvanizado', ['orgaos']],
 ['Cobre', '1,3 ppm (ação)', 'Desconforto no estômago. A longo prazo, fígado ou rins.', 'Corrosão do encanamento da casa', ['barriga', 'orgaos']],
 ['Cloro', '4 ppm', 'Irritação dos olhos e do nariz e desconforto no estômago.', 'Adicionado para matar bactérias', ['barriga']],
 ['Coliformes fecais e E. coli', 'Zero', 'Sinal de contaminação por fezes. Diarreia, cólica e náusea.', 'Fezes humanas e de animais', ['barriga', 'bebe']]
];
const PERG = {
 historia: ['Vocês já tinham pensado na idade dos canos que trazem a água até aqui?', [['Já', 'Então vocês sabem que o tratamento é só metade da história.'], ['Nunca pensei nisso', 'Quase ninguém pensa, porque o cano fica enterrado e a água parece limpa.']]],
 cano: ['Uma água que passa por uma tubulação assim é a melhor opção para a sua família?', [['Não', 'Pois é. E ela passa por esse caminho todos os dias.'], ['Acho que sim', 'Vamos deixar as provas responderem.'], ['Não tenho certeza', 'Justo. As provas vão ajudar a decidir.']]],
 epa: ['Se a água não carregasse nada, por que a EPA precisaria de uma lista de limites?', [['Porque carrega', 'Exato. O limite existe para dizer quanto é aceitável, e “aceitável” não quer dizer zero.'], ['Não sei', 'O limite existe para controlar quanto de cada coisa pode passar. Dentro do limite é permitido, e não é o mesmo que zero.']]]
};
const PROVAS = [
 { id: 'tds', cena: 'tds', nome: 'Sólidos dissolvidos', ic: 'gauge', intro: 'Este medidor conta, em partes por milhão, tudo o que está dissolvido na água e não é água: minerais, sais e metais.',
   nota: 'O TDS conta todas as partículas dissolvidas, e elas não são necessariamente boas nem ruins. Água purificada por osmose reversa costuma ficar entre 0 e 50. A EPA sugere até 500 ppm por gosto e aparência. O medidor não identifica chumbo nem PFAS.',
   q: ['{casal}, qual dessas duas águas vocês dariam para quem vocês mais amam?', [['A purificada', 'Então guardem essa resposta. Ela vai ser importante daqui a pouco.'], ['A da torneira', 'Sem problema. Vamos ver a próxima prova e vocês comparam.']]], tr: 'Vocês viram em números. Querem ver com os próprios olhos o que o medidor contou?' },
 { id: 'prec', cena: 'prec', nome: 'Precipitação', ic: 'test-tube', intro: 'São dois líquidos. O primeiro deixa a água amarela, para enxergar melhor. O segundo é transparente, à base de potássio, e junta o que está dissolvido até aparecer.',
   nota: 'O reagente faz aparecer minerais que já estavam na água, principalmente cálcio e magnésio, os responsáveis pela dureza. Eles não fazem mal à saúde nessa quantidade. O problema deles é na pele, no sabão, nos canos e nos aparelhos.',
   q: ['O que vocês sentem vendo isso no tubo da torneira?', [['Preocupação', 'É a reação mais comum. E essa água passa pela casa inteira.'], ['Surpresa', 'A olho nu, os dois tubos eram iguais há um minuto.'], ['Já desconfiava', 'Então vocês já percebiam sinais. Quais? Manchas, gosto, pele seca?']]], tr: 'Isso é o que vem dissolvido. Agora vamos ver um químico que é colocado na água de propósito. Vocês sabem qual é?' },
 { id: 'cloro', cena: 'cloro', nome: 'Cloro', ic: 'drop', intro: 'O mesmo reagente usado em piscinas. Cinco gotas em cada copo. Se a água ficar amarela, há cloro.',
   nota: 'O cloro protege contra bactérias no caminho, e isso é importante. A EPA permite até 4 ppm. Depois que a água chega em casa, ele já fez o trabalho e pode ser retirado.',
   q: ['Se fossem fazer um café ou um suco agora, qual copo vocês usariam?', [['O transparente', 'E hoje, qual vocês usam?'], ['O amarelo', 'A maioria escolhe o outro quando vê a cor. Vamos seguir.']]], tr: 'E quando a gente lava a salada ou deixa o legume de molho, para onde vai esse cloro?' },
 { id: 'alimento', cena: 'alimento', nome: 'Alimentos de molho', ic: 'carrot', intro: 'Vamos colocar limão, cenoura e maçã na água amarela e observar a cor.',
   nota: 'A cor some porque o cloro reage com a superfície do alimento. O alimento também absorve parte da água do cozimento. Por isso a EPA orienta usar água fria e corrida para cozinhar quando há chumbo no encanamento, já que ferver não remove chumbo.',
   q: ['Para a sopa ou o arroz da família, qual água vocês escolheriam?', [['Purificada', 'Faz sentido beber água limpa e cozinhar com a outra? Vamos voltar a isso.'], ['Tanto faz', 'Entendo. Boa parte da água que a gente consome entra pela comida.']]], tr: 'Se o cloro reagiu com a casca de uma maçã, o que acontece com a nossa pele no banho?' },
 { id: 'pele', cena: 'mao', nome: 'Banho e pele', ic: 'hand', intro: 'Os dois copos têm água da torneira. Alguém coloca a mão em um deles por 30 segundos, como um banho rápido. Depois pingamos o reagente nos dois.',
   nota: 'O cloro que sumiu do copo reagiu com a pele e a oleosidade natural. Estudos associam água dura e resíduo de sabão a ressecamento e irritação. Já os testes clínicos com abrandadores em crianças com eczema não mostraram melhora da doença, então não prometemos tratar eczema nem queda de cabelo.',
   q: ['Onde foi parar o cloro do copo em que a mão entrou?', [['Na pele', 'Reagiu com a pele em 30 segundos. Quanto dura o banho de vocês?'], ['Não sei', 'Ele reagiu com a pele. Quanto dura o banho de vocês?']]], tr: 'Até aqui falamos de saúde. A próxima prova é sobre o bolso.' },
 { id: 'lava', cena: 'lava', nome: 'Lavanderia', ic: 'washing-machine', intro: 'Duas lavadoras, a mesma medida de sabão. Uma com água purificada, outra com água dura da torneira.',
   nota: 'Na demonstração, a água da torneira costuma pedir de 3 a 6 vezes mais sabão para fazer espuma. Na máquina de verdade, estudo pago pela fundação da associação do setor (WQRF) mediu 50% menos detergente com água abrandada, com a mesma limpeza.',
   q: ['O problema aqui é o sabão ou a água?', [['A água', 'O sabão é o mesmo nas duas. Primeiro ele limpa a água, só depois a roupa.'], ['O sabão', 'O sabão é igual nas duas máquinas. A única diferença é a água.']]], tr: 'Terminamos as provas. Antes de eu dar minhas recomendações, quero ouvir vocês.' }
];
const FAQ = [
 ['Como sei se a minha água é dura?', 'Mancha branca no box e na torneira, sabão que não espuma, roupa áspera e crosta na chaleira são sinais. A prova de precipitação confirma.'],
 ['Qual a diferença entre osmose reversa e o sistema da casa toda?', 'O sistema da casa toda trata a água que vai para banho, roupa e canos. A osmose fica embaixo da pia e trata a água de beber e cozinhar, com filtragem mais fina. Um não substitui o outro.'],
 ['Vocês atendem casa com poço?', 'Sim. Para poço pedimos também análise de laboratório certificado antes de definir o sistema.'],
 ['A minha água é ilegal ou perigosa?', 'Na maior parte das cidades ela cumpre a lei. O tratamento em casa é uma escolha para ir além do mínimo legal em gosto, dureza, cloro e contaminantes específicos.'],
 ['Vocês são do condado ou da companhia de água?', 'Não. Somos uma empresa privada que testa a água e vende sistemas de tratamento. O teste é gratuito e não obriga a nada.'],
 ['As provas substituem um laboratório?', 'Não. Elas mostram dureza, cloro e sólidos dissolvidos. Chumbo, PFAS, arsênico e bactérias pedem laboratório certificado. Seu estado ou companhia pode indicar um, e Philadelphia oferece teste de chumbo gratuito.'],
 ['Fico preso ao financiamento por dez anos?', 'Não. O prazo é o máximo. Vocês podem adiantar parcelas ou quitar antes, e a Aqua Finance informa que não cobra multa por isso.'],
 ['E se eu me arrepender?', 'Venda feita em casa pode ser cancelada em até três dias úteis, por regra federal, mesmo que o sistema já esteja instalado. Vocês recebem o formulário de cancelamento junto com o contrato.'],
 ['O sistema precisa de manutenção?', 'Precisa de sal no tanque e de troca dos filtros da osmose no prazo indicado. Nós avisamos.']
];
const FONTES = [['EPA, monitoramento de contaminantes não regulados (UCMR 3, 4 e 5), por companhia e ZIP', 'https://www.epa.gov/dwucmr/occurrence-data-unregulated-contaminant-monitoring-rule'], ['EPA, chumbo no percentil 90 por companhia (SDWIS, Envirofacts)', 'https://www.epa.gov/enviro/sdwis-model'], ['Órgãos em 3D: Human Reference Atlas, HuBMAP, licença CC BY 4.0', 'https://humanatlas.io/'], ['PWD, ameaças às fontes de água (60% no Schuylkill)', 'https://water.phila.gov/?p=2039'], ['PWD, etapas e produtos do tratamento', 'https://water.phila.gov/wp-content/uploads/files/2024-pwd-water-quality-report-wholesale.pdf'], ['USGS e EPA, remédios em água de captação e tratada', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017633'], ['PWD, rede combinada de chuva e esgoto (60% da cidade)', 'https://water.phila.gov/section/green-city'], ['EPA, corrosão nos canos da rede', 'https://www.epa.gov/node/270890'], ['EPA, contaminantes e efeitos na saúde', 'https://www.epa.gov/ground-water-and-drinking-water/national-primary-drinking-water-regulations'], ['EPA, ferver não tira chumbo', 'https://www.epa.gov/lead/frequent-questions-about-lead-drinking-water'], ['EPA, ferver concentra nitrato', 'https://www.epa.gov/mn/will-boiling-my-water-help'], ['Water Research, fervura e subprodutos do cloro', 'https://pubmed.ncbi.nlm.nih.gov/15743631/'], ['EHP, vapor do banho e subprodutos do cloro', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1257669'], ['EWG, banco de dados de água da torneira', 'https://www.ewg.org/tapwater/'], ['WSSC Water, relatório de 2025', 'https://www.wsscwater.com/wqr'], ['Maryland, estudo de PFAS na água pública', 'https://mde.maryland.gov/programs/water/water_supply/SiteAssets/Pages/PFAS_Home/PFASSummaryReport.pdf'], ['Fairfax Water, relatório de 2025', 'https://www.fairfaxwater.org/waterqualityreport'], ['Virginia Tech, PFAS e bactérias em poços', 'https://vtechworks.lib.vt.edu/bitstreams/f2c5af4e-2455-4039-9925-ab4cb8a6adfe/download'], ['Philadelphia Water Department, relatório de 2025', 'https://water.phila.gov/drops/2025-drinking-water-quality-report-wholesale-customer-excerpt/'], ['Inventário de ramais de Philadelphia, dez/2026', 'https://content.govdelivery.com/accounts/PAPHILAWATER/bulletins/432f6f8'], ['EPA, prazo proposto para PFOA e PFOS', 'https://www.epa.gov/sdwa/proposed-pfoa-and-pfos-compliance-extension-rule'], ['Penn State, PFAS em poços', 'https://whyy.org/articles/pfas-private-wells-pennsylvania'], ['USGS, PFAS em New Jersey', 'https://pubs.usgs.gov/publication/sir20265018/full'], ['NJ Health, arsênico em poços', 'https://www-doh.state.nj.us/doh-shad/indicator/summary/EPHTPrivWellArsenic.html'], ['DNREC, PFAS em Delaware', 'https://dnrec.delaware.gov/outdoor-delaware/pfas-in-delaware-how-the-first-state-is-tackling-toxic-forever-chemicals'], ['Estudo de detergente da WQRF', 'https://www.wateronline.com/doc/studies-show-washing-with-softened-water-0001'], ['Água dura e irritação da pele (2018)', 'https://pubmed.ncbi.nlm.nih.gov/28927888/'], ['Ensaio com abrandadores em eczema', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3039684'], ['Aqua Finance, quitação antecipada', 'https://aquafinance.com/?p=15'], ['FTC, direito de cancelar em 3 dias úteis', 'https://consumer.ftc.gov/node/298689'], ['Watts, história', 'https://watts.com/our-story/history']];
const OBJ = window.__txt?.OBJ || [];
if (OBJ[0]) OBJ[0][1] = 'Preço';
