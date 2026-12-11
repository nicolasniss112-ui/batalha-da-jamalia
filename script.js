/* =========================================================
   BDJ — script único do site
   Dados por mês: edite só "dadosPorMes" para atualizar
   Home (anomalias), Acontecimentos, Rimagram, RimaTube e JamaliaCast.
   ========================================================= */
const page = document.body.dataset.page;
const $ = id => document.getElementById(id);
const P = '<span class="pend">PENDENTE</span>';
const pend = t => String(t ?? 'PENDENTE').replace(/PENDENTE/g, P);
const card = (h, body) => `<div class="panel card"><h3>${h}</h3>${body}</div>`;
const esc = t => t.replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

/* ---------- Ficha oficial de cada edição (Edições, Cup, Acontecimentos e Home usam esta lista) ---------- */
const STAFF = { apresentacao: "Douglas Din e Monge", dj: "Aluado", organizacao: "Nicolas Niss e Colombiana" };
const ED = {
  1: { m: "2027-01", nome: "1ª Edição — Inauguração da BDJ", formato: "Trios", data: "03/01/27", local: "Centro de Barueri — Domingo",
       campeao: "Trio 03 — Barreto, Devilzinha e Neo", vice: "Trio 02 — Jotapê, Duda e Tito", placar: "3 a 1",
       regras: "Primeiro a 3 pontos (até o 5º round) · bate e volta em todos os rounds (1º e 2º rounds: Trio · 3º, 4º e 5º rounds: X1)", staff: STAFF },
  2: { m: "2027-01", nome: "2ª Edição", formato: "Individual · 45s", data: "10/01/27", local: "Centro de Barueri — Domingo",
       campeao: "Levinsk", vice: "Grafitteh", staff: STAFF },
  3: { m: "2027-01", cup: true, nome: "3ª Edição — Jamalia Cup (1ª edição da Cup)", formato: "Jamalia Cup · Individual", data: "17/01/27", local: "Centro de Barueri — Domingo",
       campeao: "Japa", vice: "Neo", staff: STAFF },
  4: { m: "2027-01", nome: "4ª Edição — Venenosas", formato: "Somente mulheres e pessoas trans", data: "24/01/27", local: "Centro de Barueri — Domingo",
       campeao: "Winnit", vice: "Lili", regras: "Melhor de 3 rounds (2x0 elimina) · bate e volta em todos os rounds", staff: STAFF },
  5: { m: "2027-01", nome: "5ª Edição — Melhores do Mês", formato: "Individual (11 MCs)", data: "31/01/27", local: "Centro de Barueri — Domingo (última do mês)",
       campeao: "Tito", vice: "Jotape", regras: "Pontos corridos (2 rodadas: 4 X1 + 1 triplo por rodada) → desempate do 4º lugar → semifinal (Top 4) → grande final", staff: STAFF },
  6: { m: "2027-02", cup: true, nome: "6ª Edição — Jamalia Cup de Duplas", formato: "Jamalia Cup · Duplas", data: "07/02/27", campeao: "Big Mike e Youngui", vice: "Prado e Salvador da Rima", placar: "3x1", regras: "Campanha campeã: repescagem e virada por 3x2 na semifinal contra Jotape e Tito" },
  7: { m: "2027-02", nome: "7ª Edição — Duplas Mistas", formato: "Duplas mistas", data: "14/02/27", campeao: "Big Mike e Luh do Click", vice: "Xamuel e Devilzinha", placar: "2x1" },
  8: { m: "2027-02", nome: "8ª Edição — Bate e Volta Temático", formato: "Bate e volta temático", data: null, campeao: "Mano Ayron", sobre: "Xamuel" },
  9: { m: "2027-02", nome: "9ª Edição — Melhores do Mês", formato: "Melhores do Mês", data: null, campeao: "Prado", sobre: "Devilzinha" }
};
const podio = e => `🏆 <b>${e.campeao}</b>` + (e.vice ? ` · 🥈 Vice: ${e.vice}` : e.sobre ? ` · ⚔️ Campeão sobre: ${e.sobre}` : '');
function fichaEd(e) {
  const linha = (rot, val) => `<p class="lbl" style="margin-top:6px">${rot}: <span style="color:var(--txt)">${pend(val)}</span></p>`;
  return card(e.nome, `<span class="tag">${e.formato}</span>
    <p style="margin-top:14px">🏆 Campeão: <b>${e.campeao}</b></p>
    <p>${e.vice ? `🥈 Vice: ${e.vice}` : `⚔️ Campeão sobre: ${e.sobre}`}</p>
    ${e.placar ? linha('Placar da final', e.placar) : ''}
    ${linha('Data', e.data)}${linha('Local', e.local)}
    ${e.regras ? linha('Regras', e.regras) : ''}
    ${linha('Apresentação', e.staff?.apresentacao)}${linha('DJ / Beats', e.staff?.dj)}${linha('Organização', e.staff?.organizacao)}`);
}

/* ---------- Acontecimentos de cada mês (ed = número da edição na ficha acima) ---------- */
const JAN27 = [
  { ed: 1, tag: "1ª Edição · Trios", titulo: "Inauguração de Trios",
    texto: "Estreia em alto nível, com nomes gigantes da cena no palco e uma final eletrizante. Barreto bateu o próprio irmão, Jotape, na decisão e levantou o caneco ao lado de Devilzinha e Neo (do Rio de Janeiro)." },
  { ed: 2, tag: "2ª Edição · Individual", titulo: "Clássico na Final",
    texto: "Levinsk e Grafitteh fizeram uma grande final, de altíssimo nível técnico e muita intensidade, e consolidaram o duelo entre dois nomes fortíssimos da casa." },
  { ed: 3, tag: "3ª Edição · Jamalia Cup", titulo: "O sistema mais doido já visto — Jamalia Cup",
    texto: "Formato insano: suíço, repescagem, easy mode de 10s, hard mode de 5s, caixa de objetos, temático e acapella. Japa e Neo amassaram ao longo do torneio, mas no fim deu o japonês baiano: Japa campeão em cima de Neo." },
  { ed: 4, tag: "4ª Edição · Venenosas", titulo: "Batalha das Minas e o protagonismo de Winnit e Lili",
    texto: "Na edição das minas, Winnit (homem trans) se destacou de forma absurda, com muita presença e rima. Para Lili, a noite foi histórica: derrubou Clara Lima e Kaemy, nada menos que a única mulher campeã nacional, amassando no caminho." },
  { ed: 5, tag: "5ª Edição · Melhores do Mês", titulo: "Zebra histórica do prodígio Tito",
    texto: "Aos 15 anos, o mirim Tito encarou Jotape, um dos maiores da história e atual campeão nacional, e conquistou o título dos Melhores do Mês. Virou o assunto do mês inteiro na cena." }
];
const FEV27 = [
  { ed: 6, tag: "6ª Edição · Jamalia Cup de Duplas", titulo: "Big Mike e Youngui campeões",
    texto: "Na Jamalia Cup de Duplas, Big Mike e Youngui foram campeões em cima de Prado e Salvador da Rima." },
  { ed: 7, tag: "7ª Edição · Duplas Mistas", titulo: "Big Mike de novo no topo, agora com Luh do Click",
    texto: "Big Mike e Luh do Click foram campeões das Duplas Mistas sobre Xamuel e Devilzinha." },
  { ed: 8, tag: "8ª Edição · Bate e Volta Temático", titulo: "Mano Ayron campeão",
    texto: "No bate e volta temático, Mano Ayron foi campeão sobre Xamuel." },
  { ed: 9, tag: "9ª Edição · Melhores do Mês", titulo: "Prado é o Melhor do Mês",
    texto: "Prado conquistou o Melhores do Mês sobre Devilzinha." }
];

/* ---------- Anomalias (carrossel da Home) ---------- */
const textoDe = (lista, ed) => lista.find(a => a.ed === ed).texto;
const ANOM_JAN = [
  { ed: 5, tag: "5ª Edição · Melhores do Mês", titulo: "TITO VENCE JOTAPE E GANHA O PRÊMIO DE MELHOR MC DO MÊS", texto: textoDe(JAN27, 5) },
  { ed: 2, tag: "2ª Edição · Individual", titulo: "LEVINSK E GRAFITTEH PROTAGONIZARAM A MELHOR DO ANO???", texto: textoDe(JAN27, 2) },
  { ed: 3, tag: "3ª Edição · Jamalia Cup", titulo: "JAMALIA CUP? OQ E ISSO? ACESSE O REGULAMENTO!", texto: textoDe(JAN27, 3), link: ["cup.html", "Ver regulamento da Cup"] },
  { ed: 4, tag: "4ª Edição · Venenosas", titulo: "LILI TIROU DUAS FINALISTA DE NACIONAIS", texto: textoDe(JAN27, 4) },
  { ed: 1, tag: "1ª Edição · Trios", titulo: "BARRETO AMASSA JOTA NA FINAL DA INAUGURAÇÃO", texto: textoDe(JAN27, 1) }
];
const ANOM_FEV = [
  { ed: 7, tag: "6ª e 7ª Edição · Duplas", titulo: "BIGÃO CONSEGUE O BI CONSECUTIVO DA JAMALIA", texto: "Big Mike foi campeão da 6ª Edição (Jamalia Cup de Duplas), ao lado de Youngui, e da 7ª Edição (Duplas Mistas), ao lado de Luh do Click." },
  { ed: 6, tag: "6ª Edição · Jamalia Cup de Duplas", titulo: "YOUNGUI SUBESTIMADO?", texto: "Youngui foi campeão da Jamalia Cup de Duplas ao lado de Big Mike, em cima de Prado e Salvador da Rima." }
];

/* ---------- JamaliaCast: especiais do mês (8 tópicos cada) ---------- */
const CAST_JAN = [{
  titulo: "JamaliaCast — Especial de Janeiro", com: ["Tito", "Jotape", "Neo"],
  topicos: [
    ["Abertura: o mês de estreia", "Cinco domingos, cinco edições no Centro de Barueri. O que janeiro mostrou sobre a BDJ e a meta de passar a Batalha da Aldeia?"],
    ["Irmão contra irmão na Inauguração", "Jotape conta como foi perder a final dos trios para o próprio irmão, Barreto. Neo conta como foi chegar do Rio de Janeiro e sair campeão com Barreto e Devilzinha."],
    ["Neo: do título à final da Cup", "Campeão nos trios e vice na Jamalia Cup em duas semanas. O que mudou entre uma final e outra?"],
    ["Jamalia Cup, o sistema mais doido", "Easy mode de 10s, hard mode de 5s, caixa de objetos, temático e acapella: qual round é o mais difícil? Neo analisa a final contra Japa, o japonês baiano."],
    ["Levinsk x Grafitteh", "Análise da final da 2ª Edição: o que separou o campeão do vice numa final de nível tão alto?"],
    ["A noite histórica das Venenosas", "Winnit campeã com muita presença e rima, e Lili derrubando Clara Lima e Kaemy. Qual o peso dessa edição para a cena?"],
    ["Tito x Jotape: de parceiros a rivais", "No primeiro domingo, os dois estavam no mesmo trio, que foi vice. No último, decidiram o Melhores do Mês. Tito, aos 15 anos, conta a final; Jotape, atual campeão nacional, fala do respeito entre gerações."],
    ["Bastidores e encerramento", "Como Douglas Din, Monge, Aluado, Nicolas Niss e Colombiana montaram o primeiro mês. Recado final de cada convidado."]
  ]
}];
const CAST_FEV = [{
  titulo: "JamaliaCast — Especial de Fevereiro", com: ["Big Mike (Bigão)", "Youngui", "Luh do Click"], obs: "Convidados sugeridos · alternativas: Prado, Xamuel ou Devilzinha",
  topicos: [
    ["Bigão, o bi consecutivo", "Dois domingos seguidos, dois títulos, dois parceiros diferentes. Como Big Mike explica essa sequência?"],
    ["A campanha da Cup de Duplas", "Repescagem, virada por 3x2 na semifinal contra Jotape e Tito e 3x1 em Prado e Salvador da Rima na final de 07/02. Qual foi o momento em que a dupla virou a chave?"],
    ["Youngui, o subestimado", "Como é ser colocado fora do radar principal e mostrar entrosamento, frieza e rima pesada para ser campeão logo na Jamalia Cup de Duplas?"],
    ["Duplas Mistas com Luh do Click", "Química nova em uma semana e título por 2x1 sobre Xamuel e Devilzinha em 14/02. Como se monta uma dupla tão rápido?"],
    ["Duplas vs. Individual", "Onde o MC se mostra mais? O que muda na estratégia quando a rima é dividida?"],
    ["O recorte de Xamuel e Devilzinha", "Xamuel chegou às finais da 7ª e da 8ª Edição, e Devilzinha às da 7ª e da 9ª, sem título no mês. Bateu na trave ou foi o mês mais consistente dos dois?"],
    ["O resto do mês", "Mano Ayron campeão do Bate e Volta Temático e Prado, vice na Cup de Duplas, campeão do Melhores do Mês sobre Devilzinha."],
    ["Bastidores de Barueri", "Conversa com Douglas Din, Monge, Aluado, Nicolas Niss e Colombiana sobre o segundo mês da BDJ. Encerramento com os convidados."]
  ]
}];
const CAST_MAR = [{
  titulo: "JamaliaCast — Especial de Março", com: ["Barreto MC", "Big Mike", "Levinsk"], obs: "Convidados sugeridos · com participações e menções a Jotapê",
  topicos: [
    ["A tropa under na final de trios", "10ª Edição, 07/03: Jotapê encosta com os under, Okai e Blackoutt, e amassa o trio do Bigão (Big Mike, Devilzinha e Barreto) na final. Big Mike conta a final pelo lado de quem perdeu."],
    ["O caminho da tropa under", "Passaram por Ravena, Naia e Sofia e viraram por 3x2 contra Xamuel, Levinsk e Clara Lima. Levinsk fala da eliminação: qual é o peso da tropa under na BDJ?"],
    ["Levinsk, o \"rei das minas\"?", "Na 11ª Edição, Venenosas no 45s: 2x0 em Duda, 2x0 em Sol na Voz e 2x0 em Maria na semifinal. Vale o título de rei das minas da BDJ?"],
    ["Outra final, mas o rei da métrica levou", "Levinsk volta a uma final, mas dessa vez quem leva é o rei da métrica. O que faltou para fechar?"],
    ["Levinsk entre finais", "Eliminado nos trios, finalista nas Venenosas e semifinalista do Melhores do Mês. Ele virou o nome mais constante de março?"],
    ["Jotapê fora na fase de grupos", "No Melhores do Mês, Jotapê cai nos grupos enquanto Levinsk passa na frente até a semi contra Big Mike. Provocação amistosa: quem manda na BDJ agora?"],
    ["GOAT do freestyle vs. o girassol", "Big Mike faz uma final duríssima e digna do seu status, mas perde por 2x1 para Barreto MC na decisão do mês. Duelo de estilos: o que decidiu?"],
    ["Bastidores de Barueri e o que vem", "Douglas Din, Monge, Aluado, Nicolas Niss e Colombiana sobre o terceiro mês. Rodada de provocações entre os convidados e encerramento."]
  ]
}];

const dadosPorMes = {
  "2027-01": {
    anomalias: ANOM_JAN,
    acontecimentos: JAN27,
    rimagram: {
      posts: [
        { autor: "@batalhadajamalia", legenda: "Barreto, Devilzinha e Neo campeões da 1ª Edição de Trios, com Barreto batendo o irmão Jotape na final.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "Levinsk vs Grafitteh: a final da 2ª Edição.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "Japa é o campeão da 3ª Edição, a Jamalia Cup, em cima de Neo.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "4ª Edição, Venenosas: Winnit campeã e Lili vice, numa noite de destaque para as duas.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "Tito, 15 anos, campeão do Melhores do Mês sobre Jotape.", marcados: [] }
      ],
      enquete: { pergunta: "Momento mais insano de janeiro?", opcoes: ["Zebra do Tito", "Título do Japa", "Barreto campeão sobre o irmão", "Winnit e Lili nas Venenosas"] }
    },
    rimatube: [
      { tag: "1ª Edição", titulo: "Final: trio de Barreto, Devilzinha e Neo vs trio de Jotape" },
      { tag: "2ª Edição", titulo: "Final: Levinsk vs Grafitteh" },
      { tag: "3ª Edição", titulo: "Final da Jamalia Cup: Japa vs Neo" },
      { tag: "4ª Edição", titulo: "Venenosas: Lili elimina Clara Lima e Kaemy" },
      { tag: "5ª Edição", titulo: "Melhores do Mês: Tito vs Jotape" }
    ],
    jamaliacast: CAST_JAN
  },
  "2027-02": {
    anomalias: ANOM_FEV,
    acontecimentos: FEV27,
    rimagram: {
      posts: [
        { autor: "@batalhadajamalia", legenda: "Big Mike e Youngui campeões da 6ª Edição, a Jamalia Cup de Duplas, sobre Prado e Salvador da Rima.", marcados: ["@bigmike.mc", "@prado.mc"] },
        { autor: "@batalhadajamalia", legenda: "Big Mike e Luh do Click campeões da 7ª Edição, Duplas Mistas, sobre Xamuel e Devilzinha.", marcados: ["@bigmike.mc", "@luhdoclick", "@xamuelmc"] },
        { autor: "@batalhadajamalia", legenda: "Mano Ayron campeão da 8ª Edição, Bate e Volta Temático, sobre Xamuel.", marcados: ["@manoayron_", "@xamuelmc"] },
        { autor: "@batalhadajamalia", legenda: "Prado campeão da 9ª Edição, Melhores do Mês, sobre Devilzinha.", marcados: ["@prado.mc"] }
      ],
      enquete: { pergunta: "Destaque de fevereiro?", opcoes: ["Big Mike campeão duas vezes", "Mano Ayron no temático", "Prado no Melhores do Mês"] }
    },
    rimatube: [
      { tag: "6ª Edição", titulo: "Final da Cup de Duplas: Big Mike e Youngui vs Prado e Salvador da Rima" },
      { tag: "7ª Edição", titulo: "Final das Duplas Mistas: Big Mike e Luh do Click vs Xamuel e Devilzinha" },
      { tag: "8ª Edição", titulo: "Final do Bate e Volta Temático: Mano Ayron vs Xamuel" },
      { tag: "9ª Edição", titulo: "Melhores do Mês: Prado vs Devilzinha" }
    ],
    jamaliacast: CAST_FEV

  },
  "2027-03": {
    jamaliacast: CAST_MAR
  }
};


/* ---------- Mês selecionado (URL > localStorage > mês mais recente com dados) ---------- */
const NOMES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const MESES = NOMES.map((_, k) => `2027-${String(k + 1).padStart(2, '0')}`);
const nomeMes = m => `${NOMES[+m.slice(5) - 1]} / ${m.slice(0, 4)}`;
const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
let mes = new URLSearchParams(location.search).get('mes') || store.get('bdj-mes-v2');
if (!MESES.includes(mes)) mes = Object.keys(dadosPorMes).sort()[0];
const dados = () => dadosPorMes[mes] || null;

function linkMes() {
  document.querySelectorAll('nav a, .hub a, #resumos a').forEach(a => {
    const base = a.getAttribute('href').split('?')[0];
    a.setAttribute('href', `${base}?mes=${mes}`);
  });
}
function setMes(m) {
  mes = m; store.set('bdj-mes-v2', m);
  history.replaceState(null, '', `${location.pathname}?mes=${m}`);
  linkMes(); seletor(); render();
}
function seletor() {
  let dock = $('mesdock');
  if (!dock) {
    dock = document.createElement('div'); dock.id = 'mesdock'; dock.className = 'dock';
    dock.innerHTML = `<button class="dk-arr" data-d="-1" aria-label="Mês anterior">◀</button>
      <button class="dk-mid" aria-expanded="false" aria-label="Escolher mês"><span class="dk-k">◉ MÊS</span><span class="dk-m"></span></button>
      <button class="dk-arr" data-d="1" aria-label="Próximo mês">▶</button><div class="dk-grid" hidden></div>`;
    document.body.appendChild(dock);
    const grid = dock.querySelector('.dk-grid'), mid = dock.querySelector('.dk-mid');
    dock.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.d) setMes(MESES[(MESES.indexOf(mes) + +b.dataset.d + 12) % 12]);
      else if (b.dataset.m) { grid.hidden = true; mid.setAttribute('aria-expanded', 'false'); setMes(b.dataset.m); }
      else if (b === mid) { grid.hidden = !grid.hidden; mid.setAttribute('aria-expanded', String(!grid.hidden)); }
    };
    document.addEventListener('click', e => { if (!dock.contains(e.target)) { grid.hidden = true; mid.setAttribute('aria-expanded', 'false'); } });
  }
  dock.querySelector('.dk-m').textContent = `${NOMES[+mes.slice(5) - 1].slice(0, 3).toUpperCase()} / ${mes.slice(0, 4)}`;
  dock.querySelector('.dk-grid').innerHTML = MESES.map(m => `<button class="${m === mes ? 'on' : ''} ${dadosPorMes[m] ? 'has' : ''}" data-m="${m}" aria-pressed="${m === mes}">${NOMES[+m.slice(5) - 1].slice(0, 3).toUpperCase()}</button>`).join('');
}
const vazio = () => `<h2 class="mestit">${nomeMes(mes)}</h2><div class="panel"><h3>Conteúdo do mês ${P}</h3><p class="lbl">Nada registrado ainda para este mês.</p></div>`;

/* ---------- Comentários + enquete (salvos por página e mês) ---------- */
function social(tipo, enquete) {
  const key = `bdj:${tipo}:${mes}`;
  let v; try { v = JSON.parse(store.get(key) || 'null'); } catch (e) {}
  v = v || { poll: enquete ? enquete.opcoes.map(() => 0) : [], c: [] };
  const save = () => store.set(key, JSON.stringify(v));
  const box = document.createElement('div'); box.className = 'grid'; box.style.marginTop = '22px';
  const draw = () => {
    const t = v.poll.reduce((a, b) => a + b, 0) || 1;
    box.innerHTML = (enquete ? `<div class="panel"><h3>Enquete</h3><p class="lbl">${enquete.pergunta}</p>${enquete.opcoes.map((o, k) => `<button style="width:100%;margin-top:10px;text-align:left" data-v="${k}">${o}</button><div class="bar"><i style="width:${v.poll[k] / t * 100}%"></i></div>`).join('')}</div>` : '')
      + `<div class="panel"><h3>Comentários</h3><input placeholder="Escreva seu comentário" aria-label="Comentário"><button data-c>Comentar</button>${v.c.map(c => `<p style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">${c}</p>`).join('') || '<p class="lbl" style="margin-top:12px">Seja o primeiro a comentar.</p>'}</div>`;
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { v.poll[b.dataset.v]++; save(); draw(); });
    box.querySelector('[data-c]').onclick = () => { const x = box.querySelector('input').value.trim(); if (x) { v.c.unshift(esc(x)); save(); draw(); } };
  };
  draw(); return box;
}

/* ---------- Renderização por página ---------- */
const main = $('main');
let carrosselAuto;

const edsDoMes = () => Object.values(ED).filter(e => e.m === mes);
function render() {
  const d = dados();
  if (page === 'edicoes' || page === 'cup') {
    const lista = edsDoMes().filter(e => !!e.cup === (page === 'cup'));
    const grupos = [...new Set(lista.map(e => e.m))];
    let html = lista.length ? '' : `<h2 class="mestit">${nomeMes(mes)}</h2><div class="panel" style="margin-bottom:60px"><h3>Nenhuma edição registrada ${P}</h3></div>`;
    html += grupos.map(m => `<h2 class="mestit">${nomeMes(m)}</h2><div class="grid" style="margin-bottom:60px">${lista.filter(e => e.m === m).map(fichaEd).join('')}</div>`).join('');
    if (page === 'cup') {
      const R = [
        ["Entradas", "8 entradas"],
        ["Rodada 1", "Confrontos por sorteio · 45s · melhor de 3"],
        ["Rodada 2", "Confrontos por campanha · 45s · melhor de 3"],
        ["Sistema suíço", "2-0 vai direto à semi · 1-1 vai à repescagem · 0-2 está fora"],
        ["Repescagem", "Mata-mata · bate e volta · melhor de 3"],
        ["Semifinal e final", "Melhor de 5: caixa de objetos, round temático, easy mode (10s), hard mode (5s) e acapella"],
        ["Trios", "Bate e volta X1"]
      ];
      html += `<h2>Regulamento da Cup</h2><div class="rules">${R.map(r => card(`<span style="color:var(--red)">${r[0]}</span>`, `<p>${r[1]}</p>`)).join('')}</div>`;
    }
    main.innerHTML = html;
  }
  
  

  if (page === 'index') {
    const S = d?.anomalias ? d.anomalias : [{ tag: nomeMes(mes), titulo: "Mês PENDENTE", texto: "Nenhuma anomalia registrada ainda para este mês.", data: null }];
    const track = $('track'), dots = $('dots'), prog = $('prog'), stage = track.closest('.stage');
    let i = 0;
    track.innerHTML = S.map((s, k) => `<div class="slide"><div class="big">0${k + 1}</div><div><div class="meta"><span class="tag">${s.tag}</span><span class="lbl">${s.ed ? pend(ED[s.ed].data) : nomeMes(mes)}</span><span class="live">● ANOMALIA</span></div><h3>${pend(s.titulo)}</h3><p>${pend(s.texto)}</p>${s.ed ? `<p style="margin-top:14px;font-size:20px">${podio(ED[s.ed])}</p>` : ''}${s.link ? `<a class="tag" style="display:inline-block;margin-top:16px;color:var(--red);text-decoration:none" href="${s.link[0]}?mes=${mes}">${s.link[1]} →</a>` : ''}</div></div>`).join('');
    dots.innerHTML = S.map((_, k) => `<button class="dot" aria-label="Momento ${k + 1}" data-k="${k}"></button>`).join('');
    const go = n => {
      i = (n + S.length) % S.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.querySelectorAll('.dot').forEach((el, k) => el.classList.toggle('on', k == i));
      $('count').textContent = `0${i + 1} / 0${S.length}`;
      prog.style.animation = 'none'; prog.offsetWidth; prog.style.animation = '';
      clearInterval(carrosselAuto); carrosselAuto = setInterval(() => go(i + 1), 6000);
    };
    $('prev').onclick = () => go(i - 1); $('next').onclick = () => go(i + 1);
    dots.onclick = e => e.target.dataset.k && go(+e.target.dataset.k);
    stage.onmouseenter = () => clearInterval(carrosselAuto);
    stage.onmouseleave = () => go(i);
    go(0);
    const eds = edsDoMes();
    $('resumos').innerHTML = eds.length ? eds.map(e => `<a class="panel card" style="text-decoration:none;color:var(--txt)" href="${e.cup ? 'cup' : 'edicoes'}.html?mes=${mes}"><span class="tag">${pend(e.data)}</span><h3 style="margin-top:12px">${e.nome}</h3><p>${podio(e)}</p></a>`).join('') : `<div class="panel"><h3>Resumos ${P}</h3></div>`;
  }

  if (page === 'acontecimentos') {
    if (!d?.acontecimentos) { main.innerHTML = vazio(); return; }
    main.innerHTML = `<h2 class="mestit">${nomeMes(mes)}</h2><div class="bloco">📊 Resumos oficiais</div><div class="grid" style="margin-bottom:60px">${edsDoMes().map(fichaEd).join('')}</div><div class="bloco">⚡ Acontecimentos</div><div class="tl">${d.acontecimentos.map(a => `<div class="panel card"><span class="tag">${a.tag}</span><p class="lbl" style="margin-top:10px">Data: ${pend(ED[a.ed].data)}</p><h3 style="font-size:22px;margin:6px 0;color:var(--red)">${a.titulo}</h3><p>${a.texto}</p><p style="margin-top:12px">${podio(ED[a.ed])}</p></div>`).join('')}</div>`;
  }

  if (page === 'rimagram') {
    if (!d?.rimagram) { main.innerHTML = vazio(); return; }
    main.innerHTML = `<h2 class="mestit">${nomeMes(mes)}</h2><div class="grid">${d.rimagram.posts.map(p => `<div class="panel card"><div class="vid" style="aspect-ratio:1">BDJ</div><p><b>${p.autor}</b> ${p.legenda}</p>${p.marcados.length ? `<p style="margin-top:8px">${p.marcados.map(m => `<span class="at">${m}</span>`).join(' ')}</p>` : ''}<p class="lbl" style="margin-top:8px">Foto: ${P}</p></div>`).join('')}</div>`;
    main.appendChild(social('rimagram', d.rimagram.enquete));
  }

  if (page === 'rimatube') {
    if (!d?.rimatube) { main.innerHTML = vazio(); return; }
    main.innerHTML = `<h2 class="mestit">${nomeMes(mes)}</h2><div class="grid">${d.rimatube.map(v => `<div class="panel card"><div class="vid">▶</div><span class="tag">${v.tag}</span><h3 style="font-size:19px;margin-top:12px">${v.titulo}</h3><p class="lbl">Vídeo: ${P}</p></div>`).join('')}</div>`;
    main.appendChild(social('rimatube'));
  }

  if (page === 'jamaliacast') {
    if (!d?.jamaliacast) { main.innerHTML = vazio(); return; }
    main.innerHTML = `<h2 class="mestit">${nomeMes(mes)}</h2>${d.jamaliacast.map(e => `<div class="panel" style="margin-bottom:28px">
      <span class="tag">🎙️ Centro de Barueri</span><h3 style="font-size:clamp(24px,4vw,36px);margin:14px 0;color:var(--red)">${e.titulo}</h3>
      <p>Convidados: <b>${e.com ? e.com.join(', ') : P}</b></p>${e.obs ? `<p class="lbl">${e.obs}</p>` : ''}
      <p class="lbl" style="margin-top:8px">Apresentação: ${STAFF.apresentacao} · Beats: ${STAFF.dj} · Organização: ${STAFF.organizacao}</p>
      <div class="bloco" style="margin-top:26px">Pauta · ${e.topicos ? e.topicos.length : 0} tópicos</div>
      ${e.topicos ? `<div class="grid">${e.topicos.map((t, k) => `<div class="panel card"><span class="big" style="font-size:54px">${String(k + 1).padStart(2, '0')}</span><h3 style="font-size:20px;margin:8px 0">${t[0]}</h3><p>${t[1]}</p></div>`).join('')}</div>` : `<p>Tópicos: ${P}</p>`}
      <p class="lbl" style="margin-top:18px">Episódio: ${P}</p></div>`).join('')}`;
  }
}

/* ---------- Páginas sem mês: Edições e Cup ---------- */
/* ---------- Início ---------- */
{
  store.set('bdj-mes-v2', mes);
  seletor(); render();
}
linkMes();
