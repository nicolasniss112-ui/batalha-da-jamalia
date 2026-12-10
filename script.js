const page = document.body.dataset.page;
const $ = id => document.getElementById(id);
const pend = t => t.replace(/PENDENTE/g, '<span class="pend">PENDENTE</span>');
const card = (h, body) => `<div class="panel card"><h3>${h}</h3>${body}</div>`;

/* ===== ACONTECIMENTOS REAIS — JANEIRO / 2027 (usado na Home e em Acontecimentos) ===== */
const JAN27 = [
  ["1ª Edição · Inauguração de Trios", "Barreto bate o irmão na final", "Estreia em alto nível, com nomes gigantes da cena no palco e uma final eletrizante. Barreto bateu o próprio irmão, Jotape, na decisão e levantou o caneco ao lado de Devilzinha e Neo (do Rio de Janeiro)."],
  ["2ª Edição · Clássico na final", "Levinsk vs Grafitteh", "Levinsk e Grafitteh fizeram uma grande final, de altíssimo nível técnico e muita intensidade, e consolidaram o duelo entre dois nomes fortíssimos da casa."],
  ["3ª Edição · Jamalia Cup", "O sistema mais doido já visto", "Formato insano: suíço, repescagem, easy mode de 10s, hard mode de 5s, caixa de objetos, temático e acapella. Japa e Neo amassaram ao longo do torneio, mas no fim deu o japonês baiano: Japa campeão em cima de Neo."],
  ["Anomalia · Batalha das Minas", "O protagonismo de Winnit e Lili", "Na edição das minas, Winnit (homem trans) se destacou de forma absurda, com muita presença e rima. Para Lili, a noite foi histórica: derrubou Clara Lima e Kaemy, nada menos que a única mulher campeã nacional, amassando no caminho."],
  ["5ª Edição · Melhores do Mês", "Zebra histórica do prodígio Tito", "Aos 15 anos, o mirim Tito encarou Jotape, um dos maiores da história e atual campeão nacional, e conquistou o título dos Melhores do Mês. Virou o assunto do mês inteiro na cena."]
];

/* ===== HOME: carrossel ===== */
if (page === 'index') {
  const S = JAN27;
  const track = $('track'), dots = $('dots'); let i = 0;
  track.innerHTML = S.map((s, k) => `<div class="slide"><div class="big">0${k + 1}</div><div><div class="meta"><span class="tag">${s[0]}</span><span class="lbl">Janeiro / 2027</span><span class="live">● ANOMALIA</span></div><h3>${s[1]}</h3><p>${pend(s[2])}</p></div></div>`).join('');
  dots.innerHTML = S.map((_, k) => `<button class="dot" aria-label="Momento ${k + 1}" data-k="${k}"></button>`).join('');
  const prog = $('prog'), stage = track.closest('.stage'); let auto;
  const go = n => {
    i = (n + S.length) % S.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k == i));
    $('count').textContent = `0${i + 1} / 0${S.length}`;
    prog.style.animation = 'none'; prog.offsetWidth; prog.style.animation = '';
    clearInterval(auto); auto = setInterval(() => go(i + 1), 6000);
  };
  $('prev').onclick = () => go(i - 1); $('next').onclick = () => go(i + 1);
  dots.onclick = e => e.target.dataset.k && go(+e.target.dataset.k);
  stage.onmouseenter = () => clearInterval(auto);
  stage.onmouseleave = () => go(i);
  go(0);
}

const main = $('main');

/* ===== EDIÇÕES (sem Cup) ===== */
if (page === 'edicoes') {
  const E = [
    ["1ª Edição", "Trios", "Trio 03 campeão sobre Trio 02, 3 a 1"],
    ["2ª Edição", "Individual", "Destaque: Levinsk vs Grafitteh · Campeão PENDENTE"],
    ["Batalha das Minas", "PENDENTE", "Destaques: Winnit e Lili vs Clara Lima e Kaemy · Campeã PENDENTE"],
    ["Melhores do Mês", "PENDENTE", "Zebra: Tito (15 anos) venceu Jotapê · Campeão PENDENTE"]
  ];
  main.innerHTML = `<div class="grid">${E.map(e => card(e[0], `<p class="lbl">Formato: ${pend(e[1])}</p><p>${pend(e[2])}</p>`)).join('')}</div>`;
}

/* ===== CUP ===== */
if (page === 'cup') {
  const C = [
    ["3ª Edição — Jamalia Cup", "Individual", "Campeão: Japa, na final contra Neo · Placar da final PENDENTE"],
    ["6ª Edição — Jamalia Cup de Duplas", "Duplas", "Campeões PENDENTE · Placar PENDENTE"]
  ];
  const R = [
    ["Entradas", "8 entradas"],
    ["Rodada 1", "Confrontos por sorteio · 45s · melhor de 3"],
    ["Rodada 2", "Confrontos por campanha · 45s · melhor de 3"],
    ["Sistema suíço", "2-0 vai direto à semi · 1-1 vai à repescagem · 0-2 está fora"],
    ["Repescagem", "Mata-mata · bate e volta · melhor de 3"],
    ["Semifinal e final", "Melhor de 5: caixa de objetos, round temático, easy mode, hard mode e acapella"],
    ["Trios", "Bate e volta X1"]
  ];
  main.innerHTML = `<h2>Edições</h2><div class="grid" style="margin-bottom:60px">${C.map(c => card(c[0], `<p class="lbl">Formato: ${c[1]}</p><p>${pend(c[2])}</p>`)).join('')}</div>
  <h2>Regulamento</h2><div class="rules">${R.map(r => card(`<span style="color:var(--red)">${r[0]}</span>`, `<p>${r[1]}</p>`)).join('')}</div>`;
}

/* ===== ACONTECIMENTOS ===== */
if (page === 'acontecimentos') {
  main.innerHTML = `<h2>Janeiro / 2027</h2><div class="tl">${JAN27.map(a => `<div class="panel card"><span class="tag">${a[0]}</span><p class="lbl" style="margin-top:10px">Data: <span class="pend">PENDENTE</span></p><h3 style="font-size:22px;margin:6px 0;color:var(--red)">${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div>`;
}

/* ===== RIMAGRAM ===== */
if (page === 'rimagram') {
  let v; try { v = JSON.parse(localStorage.getItem('bdj') || 'null'); } catch (e) {}
  v = v || { poll: [0, 0, 0], c: [] };
  const save = () => { try { localStorage.setItem('bdj', JSON.stringify(v)); } catch (e) {} };
  const O = ["Zebra do Tito", "Título do Japa", "Trio 03 no 3 a 1"];
  const posts = [["Trio 03 fez história na estreia. 3 a 1 no Trio 02."], ["Japa é o primeiro campeão da Jamalia Cup."], ["Tito, 15 anos, derrubou Jotapê nos Melhores do Mês."]];
  const render = () => {
    const t = v.poll.reduce((a, b) => a + b, 0) || 1;
    main.innerHTML = `<div class="grid">
      ${posts.map(p => `<div class="panel card"><div class="vid" style="aspect-ratio:1">BDJ</div><p><b>@batalhadajamalia</b> ${p[0]}</p><p class="lbl">Foto: <span class="pend">PENDENTE</span></p></div>`).join('')}
      <div class="panel"><h3>Enquete</h3><p class="lbl">Momento mais insano da BDJ?</p>${O.map((o, k) => `<button style="width:100%;margin-top:10px;text-align:left" data-v="${k}">${o}</button><div class="bar"><i style="width:${v.poll[k] / t * 100}%"></i></div>`).join('')}</div>
      <div class="panel"><h3>Comentários</h3><input id="ci" placeholder="Escreva seu comentário" aria-label="Comentário"><button id="cb">Comentar</button>${v.c.map(c => `<p style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">${c}</p>`).join('') || '<p class="lbl" style="margin-top:12px">Seja o primeiro a comentar.</p>'}</div></div>`;
    main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { v.poll[b.dataset.v]++; save(); render(); });
    $('cb').onclick = () => { const x = $('ci').value.trim(); if (x) { v.c.unshift(x.replace(/</g, '&lt;')); save(); render(); } };
  };
  render();
}

/* ===== RIMATUBE ===== */
if (page === 'rimatube') {
  const V = ["Tito vs Jotapê — Melhores do Mês", "Final Jamalia Cup: Japa vs Neo", "Levinsk vs Grafitteh — 2ª Edição", "Final 1ª Edição: Trio 03 vs Trio 02"];
  main.innerHTML = `<div class="grid">${V.map(t => `<div class="panel card"><div class="vid">▶</div><h3 style="font-size:18px">${t}</h3><p class="lbl">Vídeo: <span class="pend">PENDENTE</span> · Comentários: <span class="pend">PENDENTE</span></p></div>`).join('')}</div>`;
}

/* ===== JAMALIACAST ===== */
if (page === 'jamaliacast') {
  const J = ["Entrevista", "Resenha", "Papo de bastidor"];
  main.innerHTML = `<div class="grid">${J.map(t => card(t, `<p class="lbl">Convidado: <span class="pend">PENDENTE</span></p><p class="lbl">Episódio: <span class="pend">PENDENTE</span></p>`)).join('')}</div>`;
}
