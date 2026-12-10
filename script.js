const page = document.body.dataset.page;
const $ = id => document.getElementById(id);
const pend = t => t.replace(/PENDENTE/g, '<span class="pend">PENDENTE</span>');
const card = (h, body) => `<div class="panel card"><h3>${h}</h3>${body}</div>`;

/* ===== HOME: carrossel ===== */
if (page === 'index') {
  const S = [
    ["1ª Edição", "Trio 03 campeão", "Trio 03 venceu o Trio 02 por 3 a 1 na edição de estreia."],
    ["2ª Edição", "Levinsk vs Grafitteh", "O confronto que marcou a segunda edição. Resultado: PENDENTE."],
    ["3ª Edição — Jamalia Cup", "Japa campeão", "Formato suíço com repescagem e rounds temáticos. Japa levou o título sobre Neo."],
    ["Batalha das Minas", "Winnit e Lili", "Destaques diante de Clara Lima e Kaemy. Resultado: PENDENTE."],
    ["Melhores do Mês", "A zebra de Tito", "Aos 15 anos, Tito derrubou Jotapê."]
  ];
  const track = $('track'), dots = $('dots'); let i = 0;
  track.innerHTML = S.map(s => `<div class="slide"><span class="lbl">${s[0]}</span><h3>${s[1]}</h3><p>${pend(s[2])}</p></div>`).join('');
  dots.innerHTML = S.map((_, k) => `<button class="dot" aria-label="Momento ${k + 1}" data-k="${k}"></button>`).join('');
  const go = n => { i = (n + S.length) % S.length; track.style.transform = `translateX(-${i * 100}%)`; dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k == i)); };
  $('prev').onclick = () => go(i - 1); $('next').onclick = () => go(i + 1);
  dots.onclick = e => e.target.dataset.k && go(+e.target.dataset.k);
  go(0);
  let auto = setInterval(() => go(i + 1), 6000);
  track.parentElement.onmouseenter = () => clearInterval(auto);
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
  const A = [
    ["1ª Edição", "Trio 03 campeão. Placar 3 a 1 sobre o Trio 02."],
    ["2ª Edição", "Levinsk e Grafitteh fazem o duelo da noite."],
    ["3ª Edição — Jamalia Cup", "Estreia do formato Cup. Japa campeão sobre Neo."],
    ["Batalha das Minas", "Winnit e Lili encaram Clara Lima e Kaemy."],
    ["Melhores do Mês", "Tito, 15 anos, vence Jotapê."],
    ["6ª Edição — Jamalia Cup de Duplas", "Resultado PENDENTE."]
  ];
  main.innerHTML = `<div class="tl">${A.map(a => `<div class="panel"><span class="lbl">Mês: <span class="pend">PENDENTE</span></span><h3 style="font-size:20px;margin:6px 0">${a[0]}</h3><p>${pend(a[1])}</p></div>`).join('')}</div>`;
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
