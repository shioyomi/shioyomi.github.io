/* 人物当て小站の画面（site/GUESS_SPEC.md）。当てる仕組みは engine.js、ここは表示と操作だけ。
   進度と言語は本站と同じ localStorage（wuwa_site）から読む：本站で進度を選んだ人は、ここで選び直さなくてよい。 */
(function () {
  'use strict';
  const E = window.GuessEngine, $g = document.getElementById('g'), sea = document.getElementById('sea');
  const T = {
    ja: {
      lead: '思い浮かべた人物を、質問だけで当てます。', pool: '相手は本站の人物頁にいる人たち（いまの進度で読める人だけ）。',
      prog: 'どこまで遊んだ？', progSaved: '進度：{a}（本站で選んだもの）', change: '変える', start: 'はじめる',
      ban: '上級：聞かれたくない質問を選ぶ（{n} つまで）', banOn: '禁止：{g}', banNone: 'なし',
      qn: '第 {n} 問', back: '一つ戻る', quit: 'やめる',
      guess: '思い浮かべているのは……', yes: 'そう！', no: '違う',
      win: '{n} 問で当たりました', winBan: '{n} 問で当たりました（{g} は聞かずに）',
      read: 'この人物の頁を読む', tvH: '{who}について、もう少しだけ', more: '{who}の頁には、まだ続きがあります →', share: '結果を共有', again: 'もう一度', copied: '網址をコピーしました',
      lose: '降参です。誰でしたか？', pick: '選んでください', against: 'この人なら、次の答えが手元の資料と食い違いました：',
      noAgainst: '資料と食い違う答えはありませんでした。質問がまだ足りないようです。', grow: '質問と資料はこれからも足していきます。',
      ans: { 1: 'はい', 0.75: 'たぶんそう', 0.25: 'たぶん違う', 0: 'いいえ' }, said: 'あなた：{a}／資料：{t}',
      shareText: '『{site}』に {n} 問で「{who}」を当てられた{ban}', shareBan: '（{g} は禁止）',
      site: '潮読み — 鳴潮 物語解析', lang: '中文（繁體）', none: 'まだ誰もいません。進度を先へ進めてください。',
      tQ: '問で当てた', tLock: '実はここで確定していた', tLockV: '第 {n} 問', tSure: '最後の確信度', tRival: '最後まで競った相手（{p}）',
      c1: '候補が絞られていく様子', c1sub: '縦軸は「実質の候補数」（確率の散らばりを人数に直したもの）、対数目盛り。',
      c2: '答えの人物の確率', lockLabel: '第 {n} 問で確定', keys: '決め手になった質問', mix: 'あなたの答え',
      table: '数値を表で見る', colN: '問', colQ: '質問', colA: '答え', colE: '実質の候補数', colP: '答えの確率',
      startPt: 'はじめ', tipNums: '実質 {e} 人・答えの確率 {p}',
      faces: 'またの姿：{f}', aliasLead: '……念のため。', aliasQ: '{who}は、{f}としても現れています。思い浮かべていたのは、そのうちの誰か？', aliasA1: 'そう、それ！', aliasA2: '違う、続けて',
      fogLead: '……ちょっと待って。', fogQ: 'あなた、本当に誰かを思い浮かべていますか？', fogA1: 'いるってば、ちゃんと答える', fogA2: '適当に当ててみて',
      conLead: 'ん？', conQ: 'あなたの答え、わたしの知っている誰とも合わなくなってきました。', conA1: '一つ戻る', conA2: '合ってる、続けて',
      styH: '答え方', sty: { firm: ['果断派', 'はいははい、いいえはいいえ。'], maybe: ['慎重派', 'いつも少しだけ余地を残す。'],
        idk: ['霧の中の人', '答えの半分は霧の中。'], mid: ['堅実派', '確かなことは確かに、迷うところは迷う。'],
        troll: ['見破られたいたずら者', '……次はちゃんと誰かを思い浮かべてね。'] },
      shareSty: '（答え方：{s}）',
    },
    zh: {
      lead: '在心裡想一個人物，我只靠提問來猜。', pool: '對象是本站人物頁裡的人（只限目前進度能讀到的人）。',
      prog: '玩到哪裡了？', progSaved: '進度：{a}（在本站選的）', change: '更改', start: '開始',
      ban: '進階：選擇不准問的題目（最多 {n} 項）', banOn: '禁止：{g}', banNone: '無',
      qn: '第 {n} 題', back: '上一題', quit: '不玩了',
      guess: '你想的是……', yes: '沒錯！', no: '不是',
      win: '{n} 題猜中了', winBan: '{n} 題猜中了（沒問 {g}）',
      read: '閱讀這個人物的頁面', tvH: '關於{who}，再多知道一點', more: '關於{who}，人物頁還寫了更多 →', share: '分享結果', again: '再玩一次', copied: '已複製網址',
      lose: '我投降了。你想的是誰？', pick: '請選擇', against: '如果是這個人，以下回答和我們手上的資料不同：',
      noAgainst: '沒有和資料矛盾的回答，看來題目還不夠。', grow: '題目和資料會繼續增加。',
      ans: { 1: '是', 0.75: '大概是', 0.25: '大概不是', 0: '不是' }, said: '你：{a}／資料：{t}',
      shareText: '在《{site}》{n} 題就被猜中了「{who}」{ban}', shareBan: '（禁止 {g}）',
      site: '潮読み — 鳴潮 劇情解析', lang: '日本語', none: '目前還沒有人物，請先往後推進度。',
      tQ: '題就猜中', tLock: '其實這時就確定了', tLockV: '第 {n} 題', tSure: '最後的把握', tRival: '最後的對手（{p}）',
      c1: '候補人數的收縮', c1sub: '縱軸是「實際候補數」（把機率的分散換算成人數），對數刻度。',
      c2: '正確答案的機率', lockLabel: '第 {n} 題就確定了', keys: '關鍵問題', mix: '你的回答',
      table: '用表格查看數據', colN: '題', colQ: '問題', colA: '回答', colE: '實際候補數', colP: '答案的機率',
      startPt: '開始', tipNums: '實際 {e} 人・答案機率 {p}',
      faces: '其他身分：{f}', aliasLead: '……保險起見。', aliasQ: '{who}也曾以{f}的身分出現。你想的會不會是其中一個？', aliasA1: '對，就是那個！', aliasA2: '不是，繼續',
      fogLead: '……等一下。', fogQ: '你心裡真的有想著誰嗎？', fogA1: '有啦，我認真答', fogA2: '隨便你猜',
      conLead: '嗯？', conQ: '你的回答開始跟我認識的每個人都對不上了……', conA1: '退回上一題', conA2: '我很確定，繼續',
      styH: '答題風格', sty: { firm: ['果斷派', '是就是，不是就不是。'], maybe: ['謹慎派', '凡事都留三分餘地。'],
        idk: ['霧中人', '一半的答案都藏在霧裡。'], mid: ['穩健派', '確定的就說確定，拿不準的就保留。'],
        troll: ['被識破的搗蛋鬼', '……下次記得真的想一個人喔。'] },
      shareSty: '（答題風格：{s}）',
    },
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

  let saved = {}; try { saved = JSON.parse(localStorage.getItem('wuwa_site') || '{}') || {}; } catch (e) {}
  const qp = new URLSearchParams(location.search);
  const G = { lang: qp.get('lang') || saved.lang || 'ja', progress: saved.progress, banned: [], hist: [], ctx: null, data: null, last: null };
  const t = () => T[G.lang];

  async function load() {
    G.data = await (await fetch(`data.${G.lang}.json`)).json();
    if (G.progress == null || G.progress >= G.data.acts.length) G.progress = null;
    document.documentElement.lang = G.lang === 'zh' ? 'zh-Hant' : 'ja';
    document.title = `${G.data.name} — ${G.data.sub}｜潮読み`;
    document.getElementById('ft').innerHTML = `<a href="../${G.lang === 'zh' ? '?lang=zh' : ''}">${esc(t().site)}</a> · <a href="#" id="lng">${t().lang}</a>`;
    document.getElementById('lng').onclick = e => { e.preventDefault(); G.lang = G.lang === 'zh' ? 'ja' : 'zh'; const u = new URL(location); u.searchParams.set('lang', G.lang); history.replaceState(null, '', u); load(); };
    home();
  }
  const depth = n => { sea.style.setProperty('--d', Math.min(1, n / 14).toFixed(3)); };
  const act = i => { const a = G.data.acts[i]; return `${a.arc} ${a.short}「${a.title}」`; };
  /* one person with several names or bodies (facts.json persons): from person.from on, the person's name, and the faces
     revealed so far; the page's own face (icon, link) only once it is known to be this person (pageFrom) */
  const faces = c => c.person ? c.person.faces.filter(f => G.progress >= f.from && f.n !== who(c).disp).map(f => f.n) : [];
  const who = c => {
    const own = !c.pageFrom || G.progress >= c.pageFrom;
    if (!c.person || G.progress < c.person.from) return { disp: c.disp, title: c.title, icon: c.icon, page: own };
    return { disp: c.person.disp || c.disp, title: own && !c.person.disp ? c.title : '', icon: own ? c.icon : null, page: own };   // the page's title is one face's
  };
  const card = c => { const w = who(c), f = faces(c);
    return `<div class="gc">${w.icon ? `<img src="../icons/${esc(w.icon)}" alt="">` : '<div class="noic"></div>'}<div><div class="gt">${esc(w.title)}</div><div class="gn">${esc(w.disp)}</div>${f.length ? `<div class="gf">${esc(fmt(t().faces, { f: f.join('／') }))}</div>` : ''}</div></div>`; };

  function home() {
    depth(0); G.hist = []; const d = G.data;
    const progUI = G.progress != null && !G.pickProg
      ? `<p class="pv">${fmt(t().progSaved, { a: esc(act(G.progress)) })} <button class="ln" id="chg">${t().change}</button></p>`
      : `<label class="pv">${t().prog}<select id="pg"><option value="">—</option>${d.acts.map((a, i) => `<option value="${i}"${i === G.progress ? ' selected' : ''}>${esc(a.arc)} ${esc(a.short)}「${esc(a.title)}」</option>`).join('')}</select></label>`;
    const groups = Object.entries(d.groups);
    $g.innerHTML = `<h1>${esc(d.name)}<small>${esc(d.sub)}</small></h1>
      <p>${t().lead}</p><p class="mu">${t().pool}</p>${progUI}
      <details id="bx"${G.banned.length ? ' open' : ''}><summary>${fmt(t().ban, { n: d.cfg.banMax })}</summary>
        <div class="chips">${groups.map(([k, v]) => `<button class="chip${G.banned.includes(k) ? ' on' : ''}" data-g="${k}" aria-pressed="${G.banned.includes(k)}">${esc(v)}</button>`).join('')}</div></details>
      <p><button class="big" id="go"${G.progress == null ? ' disabled' : ''}>${t().start}</button></p>`;
    const go = $g.querySelector('#go');
    const pg = $g.querySelector('#pg'); if (pg) pg.onchange = () => { G.progress = pg.value === '' ? null : +pg.value; go.disabled = G.progress == null; };
    const chg = $g.querySelector('#chg'); if (chg) chg.onclick = () => { G.pickProg = true; home(); };
    $g.querySelectorAll('.chip').forEach(b => b.onclick = () => {
      const k = b.dataset.g, on = G.banned.includes(k);
      if (on) G.banned = G.banned.filter(x => x !== k); else if (G.banned.length < d.cfg.banMax) G.banned.push(k); else return;
      home();
    });
    go.onclick = () => {
      G.ctx = E.setup(d, { progress: G.progress, banned: G.banned }); G.hist = []; G.taunted = false;
      G.fogShown = G.conShown = G.trolled = G.forceGuess = false;
      if (!G.ctx.cand.length) { $g.insertAdjacentHTML('beforeend', `<p class="mu">${t().none}</p>`); return; }
      next();
    };
  }

  function next() {
    const s = E.step(G.ctx, G.hist); G.last = s;
    const asked = G.hist.filter(h => h.q != null).length;
    depth(asked);
    if (s.giveup) return lose();
    // messing about? (engine.fog; each remark once a game) — 6 vague answers in a row that are mostly 「不知道」 or go against
    // everyone; or, for anyone, firm answers that no longer fit anybody
    const f = E.fog(G.ctx, G.hist);
    if (!G.fogShown && f.vague >= 6 && f.eff > 3 && (f.idk >= 4 || f.conflicts >= 2)) { G.fogShown = true; return interlude('fog'); }
    if (!G.conShown && !G.fogShown && f.conflicts >= 2) { G.conShown = true; return interlude('con'); }
    if (G.forceGuess) { G.forceGuess = false; return guess(f.best); }
    if (s.guess != null) {
      // once a game, before the first guess: tease with the rarest thing this person is (taunts.json)
      if (!G.taunted) {
        G.taunted = true;
        const tq = E.taunt(G.ctx, G.hist, s.guess, i => !!G.data.qs[i].taunt);
        if (tq >= 0) return ask(tq, asked, true);
      }
      return guess(s.guess);
    }
    ask(s.ask, asked, false);
  }
  function ask(qi, asked, taunt) {
    const q = G.data.qs[qi];
    $g.innerHTML = (taunt ? `<p class="qn tl">${esc(G.data.tauntLead)}</p><h2 class="q taunt">${esc(q.taunt)}</h2>`
                          : `<p class="qn">${fmt(t().qn, { n: asked + 1 })}</p><h2 class="q">${esc(q.t)}</h2>`) +
      `<div class="ans">${G.data.answers.map(a => `<button data-v="${a.v}">${esc(a.t)}</button>`).join('')}</div>
      <p class="tools"><button class="ln" id="bk"${G.hist.length ? '' : ' disabled'}>${t().back}</button> <button class="ln" id="qt">${t().quit}</button></p>`;
    $g.querySelectorAll('.ans button').forEach(b => b.onclick = () => {
      G.hist.push(Object.assign({ q: qi, a: b.dataset.v === 'null' ? null : +b.dataset.v }, taunt ? { taunt: true } : {})); next();
    });
    $g.querySelector('#bk').onclick = back; $g.querySelector('#qt').onclick = home;
  }
  function interlude(kind) {
    $g.innerHTML = `<p class="qn tl">${t()[kind + 'Lead']}</p><h2 class="q taunt">${t()[kind + 'Q']}</h2>
      <div class="ans two"><button id="a1">${t()[kind + 'A1']}</button><button id="a2">${t()[kind + 'A2']}</button></div>`;
    $g.querySelector('#a1').onclick = kind === 'fog' ? next : back;
    $g.querySelector('#a2').onclick = kind === 'fog' ? () => { G.trolled = G.forceGuess = true; next(); } : next;
  }
  function alias(c, k) {
    $g.innerHTML = `<p class="qn tl">${t().aliasLead}</p><h2 class="q taunt">${esc(fmt(t().aliasQ, { who: who(c).disp, f: faces(c).map(x => `「${x}」`).join('') }))}</h2>
      <div class="ans two"><button id="a1">${t().aliasA1}</button><button id="a2">${t().aliasA2}</button></div>`;
    $g.querySelector('#a1').onclick = () => win(c, k);
    $g.querySelector('#a2').onclick = () => { G.hist.push({ x: k }); next(); };
  }
  function back() { while (G.hist.length) { const h = G.hist.pop(); if (h.taunt) G.taunted = false; if (h.q != null) break; } next(); }

  function guess(k) {
    const c = G.data.chars[G.ctx.cand[k]];
    $g.innerHTML = `<p class="qn">${t().guess}</p>${card(c)}
      <div class="ans two"><button id="y">${t().yes}</button><button id="n">${t().no}</button></div>
      <p class="tools"><button class="ln" id="bk">${t().back}</button></p>`;
    $g.querySelector('#y').onclick = () => win(c, k);
    $g.querySelector('#n').onclick = () => faces(c).length ? alias(c, k) : (G.hist.push({ x: k }), next());
    $g.querySelector('#bk').onclick = back;
  }

  /* answer colours: an ordered scale, blue (yes) ↔ gray (don't know) ↔ red (no); checked with the dataviz validator
     on the paper surface (the lighter two are under 3:1, so every part carries a visible label and a legend count) */
  const ANS_COL = { 1: ['#1757ac', '#fff'], 0.75: ['#519ced', '#1f2328'], null: ['#cfcbc2', '#1f2328'], 0.25: ['#ee7a6e', '#1f2328'], 0: ['#c4302f', '#fff'] };
  const ansText = v => (G.data.answers.find(a => a.v === v) || {}).t || '';

  function stats(k) {
    const C = window.GuessCharts, tr = E.trace(G.ctx, G.hist, k), st = tr.steps, n = st.length - 1;
    const pct = p => (p * 100 >= 10 ? Math.round(p * 100) : (p * 100).toFixed(1)) + '%';
    const qLabel = s => s.taunt ? G.data.qs[s.q].taunt : G.data.qs[s.q].t;
    const rival = tr.rival >= 0 ? G.data.chars[G.ctx.cand[tr.rival]] : null;
    const box = document.createElement('section'); box.className = 'stats';
    box.innerHTML = `<div class="tiles">
        <div><b>${n}</b><span>${t().tQ}</span></div>
        <div><b>${fmt(t().tLockV, { n: tr.lock })}</b><span>${t().tLock}</span></div>
        <div><b>${pct(st[n].pk)}</b><span>${t().tSure}</span></div>
        ${rival ? `<div><b class="sm">${esc(who(rival).disp)}</b><span>${fmt(t().tRival, { p: pct(tr.rivalP) })}</span></div>` : ''}
      </div>
      <h3>${t().c1}</h3><p class="cap">${t().c1sub}</p><div id="c1"></div>
      <h3>${t().c2}</h3><div id="c2"></div>
      ${tr.keys.length ? `<h3>${t().keys}</h3>` + C.meters(tr.keys.map(x => ({
        label: `${fmt(t().qn, { n: x.n })}　${qLabel(st[x.n])}`, sub: `${ansText(x.a)}`,
        value: x.gain / tr.keys[0].gain, text: `${pct(x.from)} → ${pct(x.to)}` }))) : ''}
      <h3>${t().mix}</h3>${C.segbar([1, 0.75, null, 0.25, 0].map(v => ({ label: ansText(v), n: st.slice(1).filter(s => s.a === v).length, color: ANS_COL[v][0], ink: ANS_COL[v][1] })))}
      <details class="tbl"><summary>${t().table}</summary><table><thead><tr><th>${t().colN}</th><th>${t().colQ}</th><th>${t().colA}</th><th>${t().colE}</th><th>${t().colP}</th></tr></thead><tbody>
        ${st.slice(1).map((s, i) => `<tr><td>${i + 1}</td><td>${esc(qLabel(s))}</td><td>${esc(ansText(s.a))}</td><td>${s.eff.toFixed(1)}</td><td>${pct(s.pk)}</td></tr>`).join('')}
      </tbody></table></details>`;
    const tip = i => i === 0 ? `${t().startPt}<br>${fmt(t().tipNums, { e: st[0].eff.toFixed(0), p: pct(st[0].pk) })}`
      : `${fmt(t().qn, { n: i })}　${esc(qLabel(st[i]))}<br><b>${esc(ansText(st[i].a))}</b><br>${fmt(t().tipNums, { e: st[i].eff.toFixed(1), p: pct(st[i].pk) })}`;
    const w = Math.max(300, Math.min(600, $g.clientWidth - 40));   // draw at the real width: 12px text stays 12px
    const maxE = Math.max(2, st[0].eff), ticks = [1, 10, 100].filter(v => v <= maxE * 1.2);
    box.querySelector('#c1').appendChild(C.line({ w, values: st.map(s => s.eff), log: true, max: maxE, ticks, fmt: v => v,
      mark: { i: tr.lock, label: fmt(t().lockLabel, { n: tr.lock }) }, tip, zero: t().startPt, label: t().c1 }));
    box.querySelector('#c2').appendChild(C.line({ w, values: st.map(s => s.pk * 100), max: 100, ticks: [0, 50, 100], fmt: v => v + '%',
      mark: { i: tr.lock, label: '' }, tip, zero: t().startPt, h: 150, label: t().c2 }));
    return box;
  }

  const styLine = () => { const [name, line] = t().sty[E.style(G.hist, G.trolled)]; return { name, html: `<p class="sty"><span>${t().styH}</span><b>${esc(name)}</b><i>${esc(line)}</i></p>` }; };

  function win(c, k) {
    const n = G.hist.filter(h => h.q != null).length, bans = G.ctx.banned.map(g => G.data.groups[g]).join('・'), sty = styLine();
    const page = `../${G.lang === 'zh' ? '?lang=zh&' : '?'}c=${c.name === '漂泊者' ? 'rover' : 'char:' + encodeURIComponent(c.name)}`;   // the rover has its own page
    // 「你可能不知道的他」: shown in full here (no click to unlock); the page link is one quiet line after it (2026-12-18, user)
    const w = who(c), tv = (c.tv || []).filter(x => G.progress >= x.from);
    const more = w.page ? `<p class="more"><a href="${page}">${esc(fmt(t().more, { who: w.disp }))}</a></p>` : '';
    const tvHtml = tv.length ? `<section class="tv"><h3>${esc(fmt(t().tvH, { who: w.disp }))}</h3><ul>${tv.map(x => `<li>${x.h ? `<b>${esc(x.h)}</b>` : ''}${esc(x.t)}</li>`).join('')}</ul>${more}</section>` : more;
    $g.innerHTML = `${card(c)}<p class="res">${fmt(bans ? t().winBan : t().win, { n, g: esc(bans) })}</p>${sty.html}${tvHtml}
      <p class="acts"><button class="big sub" id="sh">${t().share}</button> <button class="big sub" id="ag">${t().again}</button></p>`;
    $g.insertBefore(stats(k), $g.querySelector('.acts'));
    $g.querySelector('#ag').onclick = home;
    $g.querySelector('#sh').onclick = () => share(fmt(t().shareText, { site: G.data.name, n, who: who(c).disp, ban: bans ? fmt(t().shareBan, { g: bans }) : '' }) + fmt(t().shareSty, { s: sty.name }));
  }

  function lose() {
    const pool = G.ctx.cand.map((j, k) => [k, G.data.chars[j]]).sort((a, b) => who(a[1]).disp.localeCompare(who(b[1]).disp, G.lang === 'zh' ? 'zh-Hant' : 'ja'));
    $g.innerHTML = `<h2 class="q">${t().lose}</h2>${styLine().html}<select id="who"><option value="">${t().pick}</option>${pool.map(([k, c]) => `<option value="${k}">${esc(who(c).disp)}</option>`).join('')}</select>
      <div id="why"></div><p class="mu">${t().grow}</p><p class="acts"><button class="big sub" id="ag">${t().again}</button></p>`;
    $g.querySelector('#ag').onclick = home;
    $g.querySelector('#who').onchange = e => {
      if (e.target.value === '') return;
      const k = +e.target.value, c = G.data.chars[G.ctx.cand[k]], bad = E.against(G.ctx, G.hist, k);
      $g.querySelector('#why').innerHTML = card(c) + (bad.length
        ? `<p>${t().against}</p><ul class="bad">${bad.map(b => `<li>${esc(G.data.qs[b.q].t)}<br><small>${fmt(t().said, { a: t().ans[b.a], t: t().ans[b.t] || t().ans[b.t >= 0.5 ? 0.75 : 0.25] })}</small></li>`).join('')}</ul>`
        : `<p class="mu">${t().noAgainst}</p>`);
    };
  }

  function toast(s) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = s; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); }
  async function share(text) {
    const url = new URL('./' + (G.lang === 'zh' ? '?lang=zh' : ''), location.href).href;
    if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) { try { await navigator.share({ text, url }); return; } catch (e) { return; } }
    try { await navigator.clipboard.writeText(text + ' ' + url); toast(t().copied); } catch (e) { prompt('', text + ' ' + url); }
  }

  load();
})();
