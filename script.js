/* =========================================================
   BDJ — script único do site
   Dados por mês: edite só "dadosPorMes" para atualizar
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
       fem: true, campeao: "Winnit", vice: "Lili", regras: "Melhor de 3 rounds (2x0 elimina) · bate e volta em todos os rounds", staff: STAFF },
  5: { m: "2027-01", nome: "5ª Edição — Melhores do Mês", formato: "Individual (11 MCs)", data: "31/01/27", local: "Centro de Barueri — Domingo (última do mês)",
       campeao: "Tito", vice: "Jotape", regras: "Pontos corridos (2 rodadas: 4 X1 + 1 triplo por rodada) → desempate do 4º lugar → semifinal (Top 4) → grande final", staff: STAFF },
  6: { m: "2027-02", cup: true, nome: "6ª Edição — Jamalia Cup de Duplas", formato: "Jamalia Cup · Duplas", data: "07/02/27", campeao: "Big Mike e Youngui", vice: "Prado e Salvador da Rima", placar: "3x1", regras: "Campanha campeã: repescagem e virada por 3x2 na semifinal contra Jotape e Tito" },
  7: { m: "2027-02", nome: "7ª Edição — Duplas Mistas", formato: "Duplas mistas", data: "14/02/27", campeao: "Big Mike e Luh do Click", vice: "Xamuel e Devilzinha", placar: "2x1" },
  8: { m: "2027-02", nome: "8ª Edição — Bate e Volta Temático", formato: "Bate e volta temático", data: null, campeao: "Mano Ayron", sobre: "Xamuel" },
  9: { m: "2027-02", nome: "9ª Edição — Melhores do Mês", formato: "Melhores do Mês", data: null, campeao: "Prado", sobre: "Devilzinha" },
  10: { m: "2027-03", nome: "10ª Edição — Trios", formato: "Trios (8 trios / 24 MCs) · 5 rounds", data: "07/03/27",
        campeao: "Trio 05 — Jotapê, Okai e Blackoutt", vice: "Trio 03 — Big Mike, Devilzinha e Barreto", placar: "3 a 2",
        regras: "5 rounds (3x0 elimina) · 2 primeiros rounds de trio, depois X1 · julgamento e desempate PENDENTE",
        elenco: ["Trio 01: Ranny, Ike e HW", "Trio 02: Valle, Olhinho e Thiago", "Trio 03: Big Mike, Devilzinha e Barreto", "Trio 04: Neo, Schuler e Torvi", "Trio 05: Jotapê, Okai e Blackoutt", "Trio 06: Baueb, Fortes e Mano Ayron", "Trio 07: Xamuel, Levinsk e Clara Lima", "Trio 08: Ravena, Naia e Sofia"],
        chave: [["Quartas de final", ["Trio 04 2 × 3 Trio 07", "Trio 01 0 × 3 Trio 06", "Trio 05 3 × 0 Trio 08", "Trio 02 0 × 3 Trio 03"]],
                ["Semifinais", ["Trio 07 2 × 3 Trio 05", "Trio 06 0 × 3 Trio 03"]],
                ["Grande final", ["Trio 05 3 × 2 Trio 03 — Trio 05 campeão"]]] },
  11: { m: "2027-03", fem: true, nome: "11ª Edição — Venenosas (45s)", formato: "Individual (16 MCs) · 45s", data: "14/03/27", recorte: "Somente mulheres e pessoas trans",
        campeao: "Levinsk", vice: "Naia", placar: "2 a 1", regras: "Rounds, julgamento e desempate PENDENTE",
        chave: [["Oitavas de final", ["Sol na Voz 2 × 0 Medusa", "Levinsk 2 × 0 Duda", "Ray 1 × 2 Naia", "Cifrasol 0 × 2 Valle", "Maria 2 × 0 Alana", "Vick Vi 2 × 1 Gabiz", "Sofia 2 × 1 Luh do Click", "Ravena 2 × 0 Laura"]],
                ["Quartas de final", ["Sol na Voz 0 × 2 Levinsk", "Naia 2 × 1 Valle", "Maria 2 × 0 Vick Vi", "Sofia 0 × 2 Ravena"]],
                ["Semifinais", ["Levinsk 2 × 0 Maria", "Naia 2 × 1 Ravena"]],
                ["Grande final", ["Levinsk 2 × 1 Naia — Levinsk campeã"]]] },
  12: { m: "2027-03", cup: true, nome: "12ª Edição — Jamalia Cup (3ª edição da Cup)", formato: "Jamalia Cup · Individual (8 MCs)", data: "14/03/27",
        campeao: "Vitu", vice: "Levinsk", placar: "3 a 0",
        regras: "Suíço (1ª e 2ª rodadas) → repescagem (1-1) → semifinal e final · melhor de 3 (2x0 elimina) até a repescagem · melhor de 5 (3x0 elimina) na semi e final · 45s nas rodadas · repescagem bate e volta · semis e finais: caixa de objetos, round temático, easy mode (10s), hard mode (5s) e acapella",
        elenco: ["Levinsk", "Snormax", "Baueb", "Prado", "Bonfim", "Bask", "Gabiz", "Vitu"],
        chave: [["1ª rodada (45s · melhor de 3)", ["Levinsk 2 × 0 Snormax", "Baueb 1 × 2 Prado", "Bonfim 1 × 2 Bask", "Gabiz 0 × 2 Vitu"]],
                ["2ª rodada (45s · melhor de 3)", ["Levinsk 2 × 1 Prado — Levinsk 2-0, vai à semi", "Bask 1 × 2 Vitu — Vitu 2-0, vai à semi", "Snormax 1 × 2 Baueb — Snormax 0-2, eliminado", "Bonfim 2 × 0 Gabiz — Gabiz 0-2, eliminado"]],
                ["Repescagem (1-1 · bate e volta · melhor de 3)", ["Prado 2 × 0 Bask — Prado à semi", "Baueb 2 × 1 Bonfim — Baueb à semi"]],
                ["Semifinais (melhor de 5)", ["Levinsk 3 × 0 Baueb", "Vitu 3 × 1 Prado"]],
                ["Grande final (melhor de 5)", ["Levinsk 0 × 3 Vitu — Vitu campeão"]]] },
  13: { m: "2027-03", nome: "13ª Edição — Acapella Bate e Volta", formato: "Individual (16 MCs) · Acapella bate e volta", data: null,
        campeao: "Salvador da Rima", vice: "Xamuel", placar: "2 a 1", regras: "Rounds, julgamento e desempate PENDENTE",
        elenco: ["Dopre", "Xamuel", "Hellbala", "Vitu", "Noventa", "Barreto", "Killua", "WL", "Billy", "Naia", "Brennuz", "Salvador da Rima", "Araps", "Magrão", "Negrote", "Clara Lima"],
        chave: [["1ª rodada", ["Dopre 1 × 2 Xamuel", "Hellbala 1 × 2 Vitu", "Noventa 2 × 1 Barreto", "Killua 0 × 2 WL", "Billy 2 × 1 Naia", "Brennuz 1 × 2 Salvador da Rima", "Araps 2 × 0 Magrão", "Negrote 2 × 0 Clara Lima"]],
                ["2ª rodada (quartas de final)", ["Xamuel 2 × 1 Vitu", "Noventa 2 × 1 WL", "Billy 0 × 2 Salvador da Rima", "Araps 2 × 1 Negrote"]],
                ["Semifinais", ["Xamuel 2 × 0 Noventa", "Salvador da Rima 2 × 1 Araps"]],
                ["Grande final", ["Xamuel 1 × 2 Salvador da Rima — Salvador da Rima campeão"]]] },
  14: { m: "2027-03", nome: "Melhores do Mês — Março (nº da edição PENDENTE)", formato: "Melhores do Mês", data: null,
        campeao: "Barreto MC", vice: "Big Mike", placar: "2 a 1", regras: "Fase de grupos → semifinal → final · demais regras PENDENTE",
        chave: [["Semifinais", ["Levinsk 0 × 2 Big Mike"]], ["Grande final", ["Big Mike 1 × 2 Barreto MC — Barreto MC campeão (virada)"]]] }
};
/* ---------- Elenco e chaveamento completo — janeiro e fevereiro ---------- */
const DET = {
  1: { elenco: ["Trio 01: Big Mike, Ike e Valle", "Trio 02: Jotapê, Duda e Tito", "Trio 03: Barreto, Devilzinha e Neo", "Trio 04: Gomes, BMO e Jeffe", "Trio 05: Dudu, Noventa e Kant", "Trio 06: Mano Ayron, Baueb e Bonfim", "Trio 07: Tavin, Apollo e Thiago", "Trio 08: Sid, Levinsk e WL"],
       chave: [["Quartas de final", ["Trio 05 0 × 3 Trio 02", "Trio 07 3 × 2 Trio 01", "Trio 04 2 × 3 Trio 08", "Trio 03 3 × 1 Trio 06"]],
               ["Semifinais", ["Trio 08 1 × 3 Trio 02", "Trio 03 3 × 2 Trio 07"]],
               ["Grande final", ["Trio 02 1 × 3 Trio 03 — Trio 03 campeão"]]] },
  2: { chave: [["Oitavas de final", ["KLJR 2 × 1 Maria", "Gomes 2 × 0 Sofia", "Jeffe 2 × 1 MDG", "Levinsk 2 × 1 Araps", "Devilzinha 2 × 0 EZ", "Japa 2 × 0 Bonfim", "Negrote 0 × 2 Mano Ayron", "Grafitteh 2 × 1 Dehat"]],
               ["Quartas de final", ["Mano Ayron 2 × 1 Jeffe", "Levinsk 2 × 1 Japa", "Gomes 0 × 2 Devilzinha", "Grafitteh 2 × 1 KLJR"]],
               ["Semifinais", ["Devilzinha 1 × 2 Grafitteh", "Mano Ayron 1 × 2 Levinsk"]],
               ["Grande final", ["Grafitteh 0 × 2 Levinsk — Levinsk campeão"]]] },
  3: { elenco: ["Devilzinha", "Japa", "Levinsk", "Neo", "Grafitteh", "Mano Ayron", "Prado", "Bask"],
       regras: "Suíço (1ª e 2ª rodadas) → repescagem (1-1) → semifinal e final · melhor de 3 (2x0 elimina) até a repescagem · melhor de 5 (3x0 elimina) na semi e final · 45s nas rodadas · repescagem bate e volta · semis e finais: caixa de objetos, round temático, easy mode (10s), hard mode (5s) e acapella · julgamento e desempate PENDENTE",
       chave: [["1ª rodada (45s · melhor de 3)", ["Levinsk 2 × 1 Grafitteh", "Devilzinha 1 × 2 Bask", "Japa 1 × 2 Mano Ayron", "Neo 2 × 1 Prado"]],
               ["2ª rodada (45s · melhor de 3)", ["Levinsk 0 × 2 Mano Ayron — Mano Ayron 2-0 vai à semi, Levinsk 1-1 à repescagem", "Bask 1 × 2 Neo — Neo 2-0 vai à semi, Bask 1-1 à repescagem", "Grafitteh 2 × 0 Devilzinha — Grafitteh 1-1 à repescagem, Devilzinha 0-2 eliminado", "Japa 2 × 1 Prado — Japa 1-1 à repescagem, Prado 0-2 eliminado"]],
               ["Repescagem (1-1 · bate e volta · melhor de 3)", ["Levinsk 2 × 1 Bask — Levinsk à semi", "Grafitteh 0 × 2 Japa — Japa à semi"]],
               ["Semifinais (melhor de 5)", ["Mano Ayron 1 × 3 Japa", "Neo 3 × 0 Levinsk"]],
               ["Grande final (melhor de 5)", ["Japa 3 × 2 Neo — Japa campeão"]]] },
  4: { formato: "16 MCs · somente mulheres e pessoas trans",
       chave: [["Oitavas de final", ["Laura 0 × 2 Kaemy", "Sofia 2 × 0 Alana", "Maria 2 × 0 Poeta Gabriela", "Ravena 1 × 2 Winnit", "Valle 1 × 2 Lili", "Duda 1 × 2 Ray", "Levinsk 1 × 2 Ranny", "Clara Lima 2 × 0 Gabiz"]],
               ["Quartas de final", ["Sofia 2 × 1 Ranny", "Kaemy 1 × 2 Lili", "Clara Lima 2 × 0 Ray", "Maria 1 × 2 Winnit"]],
               ["Semifinais", ["Clara Lima 1 × 2 Lili", "Sofia 0 × 2 Winnit"]],
               ["Grande final", ["Lili 1 × 2 Winnit — Winnit campeã"]]] },
  5: { elenco: ["Barreto", "Devilzinha", "Neo", "Levinsk", "Japa", "Winnit", "Jotape", "Duda", "Tito", "Grafitteh", "Lili"],
       regras: "Pontos corridos (2 rodadas: 4 X1 + 1 triplo por rodada) → desempate do 4º lugar → semifinal (Top 4) → grande final · X1: 2x0 = +3 pts, 2x1 = +2, 1x2 = +1, 0x2 = 0 · triplo: 1º = +3, 2º = +1, 3º = 0",
       chave: [["1ª rodada · X1", ["Jotape 2 × 0 Lili (+3 / 0)", "Barreto 2 × 1 Japa (+2 / +1)", "Levinsk 2 × 0 Duda (+3 / 0)", "Tito 2 × 0 Winnit (+3 / 0)"]],
               ["1ª rodada · triplo", ["Devilzinha 2 × 0 Neo · Neo 2 × 1 Grafitteh · Grafitteh 1 × 2 Devilzinha", "1º Devilzinha (+3) · 2º Neo (+1) · 3º Grafitteh (0)"]],
               ["2ª rodada · X1", ["Jotape 2 × 0 Levinsk (+3 / 0)", "Tito 2 × 0 Devilzinha (+3 / 0)", "Barreto 2 × 1 Neo (+2 / +1)", "Japa 2 × 1 Grafitteh (+2 / +1)"]],
               ["2ª rodada · triplo", ["Lili 2 × 1 Winnit · Duda 1 × 2 Lili · Winnit 2 × 0 Duda", "1º Lili (+3) · 2º Winnit (+1) · 3º Duda (0)"]],
               ["Desempate da 4ª vaga", ["Empatados com 3 pts: Levinsk, Devilzinha, Japa e Lili", "Levinsk vence por 2 × 0 e fecha o Top 4"]],
               ["Semifinais (Top 4)", ["Jotape 2 × 1 Levinsk (1º × 4º)", "Tito 2 × 1 Barreto (2º × 3º)"]],
               ["Grande final", ["Jotape 1 × 2 Tito — Tito campeão"]]] },
  6: { chave: [["1ª rodada (suíço · melhor de 3)", ["Big Mike e Youngui 1 × 2 Jotape e Tito", "Apollo e Dudu 2 × 1 Mano Ayron e Thiago", "César e Sid 0 × 2 Gomes e Levinsk", "Prado e Salvador da Rima 2 × 0 Valle e Ike"]],
               ["2ª rodada (suíço · melhor de 3)", ["Jotape e Tito 2 × 0 Apollo e Dudu — Jotape e Tito 2-0 vão à semi, Apollo e Dudu 1-1 à repescagem", "Gomes e Levinsk 1 × 2 Prado e Salvador da Rima — Prado e Salvador 2-0 vão à semi, Gomes e Levinsk 1-1 à repescagem", "Big Mike e Youngui 2 × 0 Mano Ayron e Thiago — Big Mike e Youngui 1-1 à repescagem, Mano Ayron e Thiago eliminados", "César e Sid 2 × 1 Valle e Ike — César e Sid 1-1 à repescagem, Valle e Ike eliminados"]],
               ["Repescagem (1-1 · bate e volta · melhor de 3)", ["Apollo e Dudu 2 × 0 César e Sid — Apollo e Dudu à semi", "Gomes e Levinsk 0 × 2 Big Mike e Youngui — Big Mike e Youngui à semi"]],
               ["Semifinais (melhor de 5)", ["Jotape e Tito 2 × 3 Big Mike e Youngui", "Prado e Salvador da Rima 3 × 0 Apollo e Dudu"]],
               ["Grande final (melhor de 5)", ["Big Mike e Youngui 3 × 1 Prado e Salvador da Rima — Big Mike e Youngui campeões"]]] },
  7: { elenco: ["Dupla 01: Winnit e Levinsk", "Dupla 02: Xamuel e Devilzinha", "Dupla 03: Youngui e Valle", "Dupla 04: Lecroy e Ray", "Dupla 05: Monarka e Poeta Gabriela", "Dupla 06: Prado e Kaemy", "Dupla 07: Big Mike e Luh do Click", "Dupla 08: Ravena e Negrote"],
       chave: [["Quartas de final", ["Xamuel e Devilzinha 2 × 0 Lecroy e Ray", "Winnit e Levinsk 0 × 2 Ravena e Negrote", "Monarka e Poeta Gabriela 0 × 2 Big Mike e Luh do Click", "Youngui e Valle 1 × 2 Prado e Kaemy"]],
               ["Semifinais", ["Xamuel e Devilzinha 2 × 1 Ravena e Negrote", "Big Mike e Luh do Click 2 × 1 Prado e Kaemy"]],
               ["Grande final", ["Xamuel e Devilzinha 1 × 2 Big Mike e Luh do Click — Big Mike e Luh do Click campeões"]]] },
  8: { formato: "Individual (16 MCs) · bate e volta temático", vice: "Xamuel", placar: "2 a 0",
       elenco: ["Glaubin", "Okai", "Levinsk", "Bonfim", "Baueb", "Luh do Click", "Mano Ayron", "Maria", "Lili", "Ravena", "Xamuel", "BTC", "PH Original", "Snormax", "Jounin", "Havel"],
       chave: [["1ª rodada", ["Glaubin 0 × 2 Xamuel", "Okai 2 × 1 Ravena", "Levinsk 2 × 1 Snormax", "Bonfim 2 × 0 BTC", "Baueb 2 × 0 PH Original", "Luh do Click 2 × 0 Jounin", "Mano Ayron 2 × 0 Havel", "Maria 1 × 2 Lili"]],
               ["Quartas de final", ["Xamuel 2 × 0 Okai", "Levinsk 2 × 0 Bonfim", "Baueb 2 × 1 Luh do Click", "Mano Ayron 2 × 0 Lili"]],
               ["Semifinais", ["Xamuel 2 × 1 Levinsk", "Baueb 1 × 2 Mano Ayron"]],
               ["Grande final", ["Xamuel 0 × 2 Mano Ayron — Mano Ayron campeão"]]] },
  9: { formato: "Individual (8 MCs) · mata-mata direto", vice: "Devilzinha", placar: "2 a 0", regras: "Mata-mata direto: quartas de final → semifinal → grande final",
       elenco: ["Big Mike", "Youngui", "Prado", "Salvador da Rima", "Luh do Click", "Xamuel", "Devilzinha", "Mano Ayron"],
       chave: [["Quartas de final", ["Prado 2 × 0 Salvador da Rima", "Big Mike vs Youngui — placar PENDENTE (Big Mike avança)", "Xamuel vs Luh do Click — placar PENDENTE (Xamuel avança)", "Devilzinha vs Mano Ayron — placar PENDENTE (Devilzinha avança)"]],
               ["Semifinais", ["Prado 2 × 1 Big Mike", "Devilzinha 2 × 1 Xamuel"]],
               ["Grande final", ["Prado 2 × 0 Devilzinha — Prado campeão"]]] }
};
Object.keys(DET).forEach(k => Object.assign(ED[k], DET[k]));

/* Padrões da BDJ: local, apresentação, DJ e organização são sempre os mesmos.
   Data: se não for informada, vira o domingo seguinte à edição anterior (calendário de 2027). */
const BDJ_LOCAL = "Centro de Barueri — Domingo";
const pad2 = n => String(n).padStart(2, '0');
let anterior = null;
Object.keys(ED).sort((x, y) => x - y).forEach(k => {
  const e = ED[k];
  e.local = e.local || BDJ_LOCAL;
  e.staff = e.staff || STAFF;
  if (!e.data && anterior) {
    const [d, m, y] = anterior.split('/').map(Number);
    const n = new Date(2000 + y, m - 1, d + 7);
    e.data = `${pad2(n.getDate())}/${pad2(n.getMonth() + 1)}/${pad2(n.getFullYear() % 100)}`;
  }
  anterior = e.data;
});

const podio = e => `🏆 <b>${e.campeao}</b>` + (e.vice ? ` · 🥈 Vice: ${e.vice}` : e.sobre ? ` · ⚔️ Campeão sobre: ${e.sobre}` : '');
/* Na aba Edições, as edições Cup aparecem só como atalho (o conteúdo completo fica na aba Cup) */
const cupNaAba = e => `<a class="panel card" style="text-decoration:none;color:var(--txt)" href="cup.html?mes=${e.m}"><span class="tag">Edição Cup</span><h3>${e.nome}</h3><p>🏆 ${e.campeao}</p><span class="go" style="color:var(--red);font-weight:600;display:block;margin-top:12px">Ver na aba Cup →</span></a>`;
function fichaEd(e) {
  const equipe = `<p class="lbl" style="margin-top:10px"><b>Equipe:</b> apresentação ${pend(e.staff?.apresentacao)} · DJ ${pend(e.staff?.dj)} · organização ${pend(e.staff?.organizacao)}</p>`;
  const miolo = `${equipe}${e.elenco ? `<p class="lbl" style="margin-top:10px"><b>Elenco:</b> ${e.elenco.join(' · ')}</p>` : ''}
    ${(e.chave || []).map(c => `<h4>${c[0]}</h4><ul>${c[1].map(l => `<li>${pend(l)}</li>`).join('')}</ul>`).join('')}`;
  const local = e.local ? e.local.replace(/\s—\sDomingo.*/, '') : null;
  return card(e.nome, `<div><span class="tag">${e.formato}</span>${e.recorte ? `<span class="tag">${e.recorte}</span>` : ''}</div>
    <p style="margin-top:14px">🏆 ${e.fem ? 'Campeã' : 'Campeão'}: <b>${e.campeao}</b></p>
    <p>${e.vice ? `🥈 ${e.fem ? 'Vice-campeã' : 'Vice'}: ${e.vice}` : `⚔️ Campeão sobre: ${e.sobre}`}</p>
    <p class="lbl meta2">📅 ${pend(e.data)} · 📍 ${pend(local)}${e.placar ? ` · Final ${e.placar}` : ''}</p>
    <details class="chave"><summary>Ver equipe, elenco e chaveamento</summary>${miolo}</details>`);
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

const MAR27 = [
  { ed: 10, tag: "10ª Edição · Trios", titulo: "Jotapê encosta com os under e amassa o trio do Bigão na final",
    texto: "Jotapê chega com a tropa under (Okai e Blackoutt — Trio 05), passa por Ravena, Naia e Sofia (3x0), vira um duelo duro contra Xamuel, Levinsk e Clara Lima na semifinal (3x2) e amassa o trio do Bigão (Big Mike, Devilzinha e Barreto — Trio 03) na grande final." },
  { ed: 11, tag: "11ª Edição · Venenosas (45s)", titulo: "Levinsk \"rei das minas\"? Amassa na Venenosas",
    texto: "Levinsk atropela na chave feminina (2x0 em Duda, 2x0 em Sol na Voz nas quartas e 2x0 em Maria na semifinal) e abre o debate se virou o \"rei das minas\" na edição Venenosas." },
  { ed: 12, tag: "12ª Edição · Jamalia Cup", titulo: "Levinsk mais uma final, mas dessa vez o rei da métrica levou",
    texto: "Levinsk chega a mais uma decisão, só que esbarra no \"rei da métrica\" e fica sem o título dessa vez." },
  { ed: 14, tag: "Melhores do Mês · Março", titulo: "Jotapê cai na fase de grupos e Levinsk passa na frente nos Melhores do Mês",
    texto: "Na edição dos Melhores do Mês de março, Jotapê não passa da fase de grupos, enquanto Levinsk avança à frente na disputa e chega à semifinal (caindo por 2x0 para Big Mike)." },
  { ed: 14, tag: "Melhores do Mês · Março", titulo: "Big Mike (\"o GOAT do freestyle\") faz final digna, mas perde para o girassol — Barreto MC",
    texto: "Big Mike faz uma final de respeito, mas quem leva a melhor e ergue o caneco é o girassol Barreto MC (virada por 2x1 na decisão)." }
];
const ANOM_MAR = MAR27.map(a => ({ ...a, titulo: a.titulo.toUpperCase(), ...(a.ed === 12 ? { link: ["cup.html", "Ver regulamento da Cup"] } : {}) }));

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
    ]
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
    ]

  },
  "2027-03": {
    anomalias: ANOM_MAR,
    acontecimentos: MAR27,
    rimagram: {
      posts: [
        { autor: "@batalhadajamalia", legenda: "10ª Edição, Trios: Trio 05 (Jotapê, Okai e Blackoutt) campeão sobre o Trio 03 (Big Mike, Devilzinha e Barreto), por 3 a 2.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "11ª Edição, Venenosas no 45s: Levinsk campeã, Naia vice.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "12ª Edição, Jamalia Cup: Vitu campeão sobre Levinsk, por 3 a 0.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "13ª Edição, Acapella Bate e Volta: Salvador da Rima campeão sobre Xamuel, por 2 a 1.", marcados: [] },
        { autor: "@batalhadajamalia", legenda: "Melhores do Mês de março: Barreto MC campeão sobre Big Mike, por 2 a 1.", marcados: [] }
      ],
      enquete: { pergunta: "Destaque de março?", opcoes: ["Trio 05 nos trios", "Levinsk nas Venenosas", "Vitu na Jamalia Cup", "Salvador da Rima no Acapella", "Barreto MC nos Melhores do Mês"] }
    },
    rimatube: [
      { tag: "10ª Edição", titulo: "Final dos Trios: Jotapê, Okai e Blackoutt vs Big Mike, Devilzinha e Barreto" },
      { tag: "11ª Edição", titulo: "Final da Venenosas: Levinsk vs Naia" },
      { tag: "12ª Edição", titulo: "Final da Jamalia Cup: Vitu vs Levinsk" },
      { tag: "13ª Edição", titulo: "Final do Acapella Bate e Volta: Salvador da Rima vs Xamuel" },
      { tag: "Melhores do Mês", titulo: "Final de março: Big Mike vs Barreto MC" }
    ]
  }
};

/* ---------- Ranking por temporada ----------
   Cada MC: { pos, nome, pontos, desempate?, detalhe: [linhas] }. Já está na ordem oficial. */
const RANKING = {
  temporada: 1, meses: ["Janeiro", "Fevereiro", "Março"], ano: 2027, periodo: "1ª à 13ª Edição",
  pontuacao: [
    ["Campeão", "+7 pts"], ["Vice-campeão", "+5 pts"], ["Semifinal (vitória / avanço à final)", "+3 pts"],
    ["Twolala (vitória por 2x0)", "+2 pts"], ["Eliminação na 1ª fase", "−1 pt"]
  ],
  obs: "Em edições de duplas e trios, cada MC recebe individualmente a pontuação conquistada pelo seu time.",
  lista: [
    { pos: 1, nome: "LEVINSK", foto: "fotos/levinsk.jpg", pontos: 42, detalhe: ["Títulos (2): 2ª Edição Individual e 11ª Edição Venenosas (+14 pts)", "Vice-campeonatos (1): 12ª Edição Jamalia Cup (+5 pts)", "Semifinais vencidas (3): 2ª, 11ª e 12ª Edições (+9 pts)", "Twolalas 2x0 (7): 2ª, 5ª, 6ª, 8ª, 11ª [2x] e 12ª Edições (+14 pts)", "1ª fase perdida (1): 4ª Edição (-1 pt)"] },
    { pos: 2, nome: "DEVILZINHA", foto: "fotos/devilzinha.jpg", pontos: 41, detalhe: ["Títulos (1): 1ª Edição Trios (+7 pts)", "Vice-campeonatos (3): 7ª Edição Duplas, 9ª Edição Melhores do Mês e 10ª Edição Trios (+15 pts)", "Semifinais vencidas (4): 1ª, 7ª, 9ª e 10ª Edições (+12 pts)", "Twolalas 2x0 (4): 2ª [2x], 5ª e 7ª Edições (+8 pts)", "1ª fase perdida (1): 3ª Edição Jamalia Cup (-1 pt)"] },
    { pos: 3, nome: "XAMUEL", foto: "fotos/xamuel.jpg", pontos: 36, detalhe: ["Vice-campeonatos (3): 7ª Edição Duplas, 8ª Edição Temática e 13ª Edição Acapella (+15 pts)", "Semifinais vencidas (3): 7ª, 8ª e 13ª Edições (+9 pts)", "Twolalas 2x0 (6): 7ª, 8ª [2x], 9ª e 13ª Edições (+12 pts)"] },
    { pos: 4, nome: "BIG MIKE", pontos: 32, desempate: "Desempate: 2 títulos", detalhe: ["Títulos (2): 6ª Edição Cup Duplas e 7ª Edição Duplas (+14 pts)", "Vice-campeonatos (1): 10ª Edição Trios (+5 pts)", "Semifinais vencidas (3): 6ª, 7ª e 10ª Edições (+9 pts)", "Twolalas 2x0 (3): 6ª [2x] e 7ª Edições (+6 pts)", "1ª fase perdida (1): 1ª Edição Trios (-1 pt)"] },
    { pos: 5, nome: "JOTAPÊ", pontos: 32, desempate: "Desempate: 1 título", detalhe: ["Títulos (1): 10ª Edição Trios (+7 pts)", "Vice-campeonatos (2): 1ª Edição Trios e 5ª Edição Melhores do Mês (+10 pts)", "Semifinais vencidas (3): 1ª, 5ª e 10ª Edições (+9 pts)", "Twolalas 2x0 (3): 5ª [2x] e 6ª Edições (+6 pts)"] },
    { pos: 6, nome: "TITO", pontos: 24, detalhe: ["Títulos (1): 5ª Edição Melhores do Mês (+7 pts)", "Vice-campeonatos (1): 1ª Edição Trios (+5 pts)", "Semifinais vencidas (2): 1ª e 5ª Edições (+6 pts)", "Twolalas 2x0 (3): 5ª [2x] e 6ª Edições (+6 pts)"] },
    { pos: 7, nome: "PRADO", pontos: 23, detalhe: ["Títulos (1): 9ª Edição Melhores do Mês (+7 pts)", "Vice-campeonatos (1): 6ª Edição Cup Duplas (+5 pts)", "Semifinais vencidas (2): 6ª e 9ª Edições (+6 pts)", "Twolalas 2x0 (3): 6ª, 9ª e 12ª Edições (+6 pts)", "1ª fase perdida (1): 3ª Edição Jamalia Cup (-1 pt)"] },
    { pos: 8, nome: "SALVADOR DA RIMA", pontos: 20, detalhe: ["Títulos (1): 13ª Edição Acapella (+7 pts)", "Vice-campeonatos (1): 6ª Edição Cup Duplas (+5 pts)", "Semifinais vencidas (2): 6ª e 13ª Edições (+6 pts)", "Twolalas 2x0 (1): 13ª Edição (+2 pts)"] },
    { pos: 9, nome: "MANO AYRON", pontos: 18, detalhe: ["Títulos (1): 8ª Edição Temática (+7 pts)", "Semifinais vencidas (1): 8ª Edição (+3 pts)", "Twolalas 2x0 (5): 2ª, 3ª e 8ª [3x] Edições (+10 pts)", "1ª fase perdida (2): 1ª Edição Trios e 6ª Edição Cup Duplas (-2 pts)"] },
    { pos: 10, nome: "BARRETO", pontos: 17, detalhe: ["Títulos (1): 1ª Edição Trios (+7 pts)", "Vice-campeonatos (1): 10ª Edição Trios (+5 pts)", "Semifinais vencidas (2): 1ª e 10ª Edições (+6 pts)", "1ª fase perdida (1): 13ª Edição Acapella (-1 pt)"] }
  ]
};

const RANKINGS = {
  1: RANKING,
  2: { temporada: 2, meses: ["Abril", "Maio", "Junho"], ano: 2027, lista: null },
  3: { temporada: 3, meses: ["Julho", "Agosto", "Setembro"], ano: 2027, lista: null },
  4: { temporada: 4, meses: ["Outubro", "Novembro", "Dezembro"], ano: 2027, lista: null }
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
/* ---------- Botão flutuante (mês nas páginas de conteúdo, temporada no Ranking) ---------- */
function dock(cfg) {
  let d = $('mesdock');
  if (!d) {
    d = document.createElement('div'); d.id = 'mesdock'; d.className = 'dock';
    d.innerHTML = `<button class="dk-arr" data-d="-1" aria-label="Anterior">◀</button>
      <button class="dk-mid" aria-expanded="false" aria-label="Escolher"><span class="dk-k"></span><span class="dk-m"></span></button>
      <button class="dk-arr" data-d="1" aria-label="Próximo">▶</button><div class="dk-grid" hidden></div>`;
    document.body.appendChild(d);
    const grid = d.querySelector('.dk-grid'), mid = d.querySelector('.dk-mid');
    const fecha = () => { grid.hidden = true; mid.setAttribute('aria-expanded', 'false'); };
    d.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const c = d._cfg, it = c.itens, i = it.findIndex(x => x.v === c.atual);
      if (b.dataset.d) c.set(it[(i + +b.dataset.d + it.length) % it.length].v);
      else if (b.dataset.i) { fecha(); c.set(it[+b.dataset.i].v); }
      else if (b === mid) { grid.hidden = !grid.hidden; mid.setAttribute('aria-expanded', String(!grid.hidden)); }
    };
    document.addEventListener('click', e => { if (!d.contains(e.target)) fecha(); });
  }
  d._cfg = cfg;
  d.querySelector('.dk-k').textContent = cfg.kicker;
  d.querySelector('.dk-m').textContent = cfg.itens.find(x => x.v === cfg.atual).label;
  const g = d.querySelector('.dk-grid'); g.style.gridTemplateColumns = `repeat(${cfg.colunas}, 1fr)`;
  g.innerHTML = cfg.itens.map((x, k) => `<button class="${x.v === cfg.atual ? 'on' : ''} ${x.has ? 'has' : ''}" data-i="${k}" aria-pressed="${x.v === cfg.atual}">${x.curto}</button>`).join('');
}
function seletor() {
  dock({ kicker: '◉ MÊS', colunas: 4, atual: mes, set: setMes,
    itens: MESES.map(m => ({ v: m, label: `${NOMES[+m.slice(5) - 1].slice(0, 3).toUpperCase()} / ${m.slice(0, 4)}`, curto: NOMES[+m.slice(5) - 1].slice(0, 3).toUpperCase(), has: !!dadosPorMes[m] })) });
}
let temp = +(new URLSearchParams(location.search).get('temp') || store.get('bdj-temp') || 1);
if (![1, 2, 3, 4].includes(temp)) temp = 1;
function setTemp(t) { temp = t; store.set('bdj-temp', String(t)); history.replaceState(null, '', `${location.pathname}?temp=${t}`); seletorTemp(); render(); }
function seletorTemp() {
  dock({ kicker: '◉ TEMPORADA', colunas: 4, atual: temp, set: setTemp,
    itens: [1, 2, 3, 4].map(t => ({ v: t, label: `${t}ª TEMPORADA`, curto: `${t}ª`, has: !!RANKINGS[t].lista })) });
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
    const lista = edsDoMes().filter(e => page === 'edicoes' || !!e.cup);
    const grupos = [...new Set(lista.map(e => e.m))];
    let html = lista.length ? '' : `<h2 class="mestit">${nomeMes(mes)}</h2><div class="panel" style="margin-bottom:60px"><h3>Nenhuma edição registrada ${P}</h3></div>`;
    html += grupos.map(m => `<h2 class="mestit">${nomeMes(m)}</h2><div class="grid" style="margin-bottom:60px">${lista.filter(e => e.m === m).map(e => (page === 'edicoes' && e.cup) ? cupNaAba(e) : fichaEd(e)).join('')}</div>`).join('');
    if (page === 'edicoes') {
    const rg = lista.filter(e => e.regras && !e.cup);
    if (rg.length) html += `<h2>Regulamento</h2><div class="rules">${rg.map(e => card(`<span style="color:var(--red)">${e.nome}</span>`, `<p>${pend(e.regras)}</p>`)).join('')}</div>`;
  }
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

  if (page === 'ranking') {
    const R = RANKINGS[temp], medalha = ['🥇', '🥈', '🥉'];
    const ficha = (r, top) => `<div class="panel card" style="${top ? 'border-color:var(--red)' : ''}">
      ${r.foto ? `<div class="fwrap"><img class="fotomc" src="${r.foto}" alt="${r.nome}" loading="lazy"><span class="medal">${medalha[r.pos - 1]}</span></div>` : `<span class="big" style="font-size:${top ? 54 : 40}px">${medalha[r.pos - 1] || String(r.pos).padStart(2, '0') + 'º'}</span>`}
      <h3 style="font-size:${top ? 24 : 20}px;margin:8px 0;color:var(--red)">${r.pos}º · ${r.nome}</h3>
      <p><b>${r.pontos} PONTOS</b>${r.desempate ? ` <span class="lbl">(${r.desempate})</span>` : ''}</p>
      <ul class="rkl">${r.detalhe.map(d => `<li>${d}</li>`).join('')}</ul></div>`;
    const pts = RANKING.pontuacao;
    main.innerHTML = `<h2 class="mestit">${R.temporada}ª Temporada · Ranking oficial</h2>
      <p class="lbl" style="margin-bottom:6px">${R.meses.join(', ')} / ${R.ano}${R.periodo ? ` (${R.periodo})` : ''} · Centro de Barueri — Domingos</p>
      <p class="lbl" style="margin-bottom:26px">Apresentação: ${STAFF.apresentacao} · DJ / Beats: ${STAFF.dj} · Organização: ${STAFF.organizacao}</p>
      <div class="bloco">⚙️ Sistema de pontuação</div>
      <div class="rules" style="margin-bottom:12px">${pts.map(p => card(p[0], `<p style="color:var(--red);font-size:22px;font-weight:600">${p[1]}</p>`)).join('')}</div>
      <p class="lbl" style="margin-bottom:50px">${RANKING.obs}</p>
      ${R.lista ? `<div class="bloco">👑 Pódio</div><div class="grid" style="margin-bottom:50px">${R.lista.slice(0, 3).map(r => ficha(r, true)).join('')}</div>
      <div class="bloco">📊 Classificação geral · Top ${R.lista.length}</div>
      <div class="grid">${R.lista.slice(3).map(r => ficha(r, false)).join('')}</div>` : `<div class="panel"><h3>Ranking da ${R.temporada}ª Temporada ${P}</h3><p class="lbl">Esta temporada ainda não aconteceu ou não foi cadastrada.</p></div>`}`;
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

}

/* ---------- Páginas sem mês: Edições e Cup ---------- */
/* ---------- Início ---------- */
{
  store.set('bdj-mes-v2', mes);
  if (page === 'ranking') seletorTemp(); else seletor();
  render();
}
linkMes();

/* ---------- Acessórios flutuantes em todas as páginas ---------- */
if (!document.querySelector('.deco')) {
  const E = [["🎤", "3vw", "18%"], ["🎧", "5vw", "62%"], ["🔥", "8vw", "88%"], ["💿", "2vw", "40%"], ["🎙️", "4vw", "22%"], ["🏆", "6vw", "55%"], ["⚡", "3vw", "80%"], ["🎶", "8vw", "38%"]];
  const d = document.createElement('div'); d.className = 'deco'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = E.map((x, k) => `<span style="${k % 2 ? 'right' : 'left'}:${x[1]};top:${x[2]};animation-delay:-${(k * 0.9).toFixed(1)}s">${x[0]}</span>`).join('');
  document.body.prepend(d);
}
