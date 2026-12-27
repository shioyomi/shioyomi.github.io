const S = { acts: [], chars: {}, progress: null, lang: 'ja', cur: 0, bundles: {}, panels: [], fold: null, langs: ['ja'] };
const UI = {
  ja: { site: '鳴潮 物語解析', arc: '今州篇', intro: '本文の引用に基づく解析です。進度を選ぶと、その幕までの内容だけが表示されます。', where: 'どこまでプレイ済みですか',
        lang: '言語', read: 'この進度で読む', later: '進度は後からヘッダーで変更できます', index: '索引', setp: '進度を変更', locked: '未プレイの幕（クリックで進度を更新）',
        played: 'はプレイ済みですか？', playedHint: '進度を更新すると、この幕までの内容（解析・人物・謎の進展）が表示されます。', notyet: 'まだ', update: 'プレイ済み、進度を更新',
        noContent: 'この幕の解析はまだ書かれていません。', newM: 'この幕で生まれた謎', advM: '進展した謎', sheet: 'この幕を読む', screen: '画面から読む', movedM: 'この幕で動いた謎', thisAct: 'この幕', chars: '登場人物', hl: '注目ポイント', facts: 'この幕で分かったこと', seeChar: '人物ファイルで詳しく', menu: 'メニュー', xan: '人物ファイルの考察', goAn: '人物ページのこの考察へ', star: '星間飛行', first: '初登場',
        next: '次の幕へ', nextLocked: '次の幕', gateHint: 'プレイ済みなら進度を更新', end: 'ここまで（続きは準備中）', closeAll: 'すべて閉じる', close: '閉じる',
        mys: '謎', mysRec: '謎の記録', notYet: 'この進度ではまだ表示できません。', profile: '人物紹介', curAct: '（現在の幕まで）', noProfile: 'この進度ではまだ紹介がありません。',
        idxTitle: '索引（この進度まで）', resolved: '解決', ongoing: '継続中', openedAt: ' で提示', clues: '手がかり', unit: '件', none: 'まだありません。', people: '人物', firstAt: ' で初登場',
        line: '本文', ctx: '前後の文脈', jaFallback: '', fail: '読み込みに失敗しました', mt: '',
        ppl: '人物考察', pplTitle: '人物考察（この進度まで）', tabPlay: '主要人物', tabOther: 'その他の人物', bio: '人物の歩み（本文の整理）', anN: '考察', noAn: 'この人物の考察はまだありません。', back: '← 幕に戻る', backList: '← 人物一覧へ', backYori: '← 寄り道の一覧へ', backChar: '← 人物ページに戻る', backYorid: '← 寄り道に戻る', backEss: '← 章のことばへ', backRover: '← 漂泊者は何者かへ', spoil: 'この先は、現在の進度より後の内容を含む可能性があります（クリックで開く）', more: '推理を読む', charPage: '人物ページを開く', noChars: 'この進度ではまだ表示できる人物がいません。', since: ' から', loading: '読み込み中…', analysis: '考察', offMain: '本編では未登場（活動・地域任務など）', evN: '根拠を見る',
        ess: '章のことば', essTitle: '章のことば', essRead: '編者の読み', essHow: 'この読みについて', essSrc: '出典', essEv: '根拠の台詞', about: 'このサイトについて', yori: '寄り道', yoriEv: 'ゲームの中の根拠', yoriSrc: '出典', yoriAll: 'すべて', yoriSoil: '拾った場所', yoriNone: 'まだ読めるカードがありません。', yoriLocked: 'この先の物語に、あと {n} 枚あります。', yoriRel: 'あわせて読む：', top: 'ページの先頭へ',
        fsz: '文字の大きさ', fszN: ['小', '標準', '大', '特大'],
        rov: '漂泊者は何者か', guess: '人物当て「誰そ彼」', rvRover: '漂泊者', rvLeader: '残星組織', rvIntroHint: '札の縁と透かしの印で、どちらの線かを示します。', rvLocked: 'この先の物語に、あと {n} 項目あります。', rvNone: 'この進度では、まだ並べられる項目がありません。', rvPopCards: 'この線がつなぐ札（浅い順）', rvLetGo: '強調を外す', share: '共有', copied: 'リンクをコピーしました', deepLocked: 'この内容は {a} までの物語に触れます。いまの進度ではまだ表示されません。', deepShow: 'この札だけ見る', rvSurface: '水面', rvSeabed: '海底',
        credit: '企画・監修：橘なるもの ／ 解析・執筆：Claude（Anthropic）。非公式のファンサイトです。ゲーム本文の著作権は Kuro Games に帰属します。' },
  zh: { site: '鳴潮 劇情解析', arc: '今州篇', intro: '依據遊戲文本引用的劇情解析。選擇遊戲進度後，只會顯示到該幕為止的內容。', where: '你玩到哪裡了？',
        lang: '語言', read: '以這個進度閱讀', later: '之後可以在上方變更進度', index: '索引', setp: '變更進度', locked: '尚未遊玩的幕（點擊以更新進度）',
        played: '已經玩過了嗎？', playedHint: '更新進度後，會顯示到這一幕為止的內容（解析、人物、謎題進展）。', notyet: '還沒', update: '玩過了，更新進度',
        noContent: '這一幕的解析還沒寫好。', newM: '這一幕出現的謎', advM: '有進展的謎', sheet: '讀這一幕', screen: '從畫面讀', movedM: '這一幕動了的謎', thisAct: '這一幕', chars: '登場人物', hl: '注目要點', facts: '這一幕確認的事', seeChar: '詳見人物檔案', menu: '選單', xan: '人物檔案的考察', goAn: '前往人物頁的這段考察', star: '星際航行', first: '初登場',
        next: '下一幕', nextLocked: '下一幕', gateHint: '玩過的話請更新進度', end: '到此為止（後續準備中）', closeAll: '全部關閉', close: '關閉',
        mys: '謎', mysRec: '謎題紀錄', notYet: '這個進度還不能顯示。', profile: '人物介紹', curAct: '（到目前這一幕）', noProfile: '這個進度還沒有介紹。',
        idxTitle: '索引（到目前進度）', resolved: '已解開', ongoing: '進行中', openedAt: ' 提出', clues: '線索', unit: ' 條', none: '還沒有。', people: '人物', firstAt: ' 初登場',
        line: '遊戲文本', ctx: '前後文', jaFallback: '（此句沒有官方中文對照，顯示日文原句）', fail: '載入失敗', mt: '說明文字為機器翻譯（日文版為原稿），遊戲台詞為官方中文版。',
        ppl: '人物考察', pplTitle: '人物考察（到目前進度）', tabPlay: '主要人物', tabOther: '其他人物', bio: '人物經歷（文本整理）', anN: '考察', noAn: '這個人物還沒有考察。', back: '← 回到劇情', backList: '← 回到人物一覽', backYori: '← 回到繞個路一覽', backChar: '← 回到人物頁', backYorid: '← 回到繞個路', backEss: '← 回到章之語', backRover: '← 回到漂泊者是誰', spoil: '以下內容可能含有目前進度之後的劇透（點擊展開）', more: '閱讀推理', charPage: '開啟人物頁面', noChars: '這個進度還沒有可以顯示的人物。', since: ' 起', loading: '載入中…', analysis: '考察', offMain: '主線未登場（活動、地區任務等）', evN: '查看根據',
        ess: '章之語', essTitle: '章之語', essRead: '編者的解讀', essHow: '關於這個解讀', essSrc: '出處', essEv: '依據的台詞', about: '關於本站', yori: '繞個路', yoriEv: '遊戲裡的依據', yoriSrc: '出處', yoriAll: '全部', yoriSoil: '在哪裡撿到的', yoriNone: '目前還沒有可以閱讀的卡片。', yoriLocked: '後面的劇情裡，還有 {n} 張。', yoriRel: '接著讀：', top: '回到頁首',
        fsz: '文字大小', fszN: ['小', '標準', '大', '特大'],
        rov: '漂泊者是誰', guess: '猜人物「誰そ彼」', rvRover: '漂泊者', rvLeader: '殘星會', rvIntroHint: '卡片的邊色與浮水印，標出是哪一方的線。', rvLocked: '後面的劇情裡，還有 {n} 項。', rvNone: '這個進度還沒有可以排上的項目。', rvPopCards: '這條線串起的卡片（由淺到深）', rvLetGo: '取消強調', share: '分享', copied: '已複製連結', deepLocked: '這個內容涉及 {a} 為止的劇情，目前的進度還不會顯示。', deepShow: '只看這張卡', rvSurface: '水面', rvSeabed: '海底',
        credit: '企劃・監修：橘なるもの ／ 解析・撰寫：Claude（Anthropic）。非官方粉絲網站，遊戲文本版權屬於 Kuro Games。' } };
const T = k => (UI[S.lang] || UI.ja)[k];
// evidence chips: up to two stay in view; more fold under one line so reading isn't interrupted
const evFold = html => { const n = (html.match(/class="ev"/g) || []).length; return n > 2 ? `<details class="evfold"><summary>${T('evN')}（${n}）</summary>${html}</details>` : html; };
const CONF_LABEL = { ja: {}, zh: { '本文確定': '文本確定', '強推論': '強推論', '推測': '推測', '未決': '未定' } };
const ACT_LABEL = { ja: { open: '提示', advance: '進展', resolve: '解決' }, zh: { open: '提出', advance: '進展', resolve: '解開' } };
const disp = name => (S.chars[name] && S.chars[name].disp) || name;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CONF = { '本文確定': 'fix', '強推論': 'strong', '推測': 'guess', '未決': 'open' };
async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }
function save() { try { localStorage.setItem('wuwa_site', JSON.stringify({ progress: S.progress, lang: S.lang, cur: S.cur })); } catch (e) {} }
function restore() { try { const o = JSON.parse(localStorage.getItem('wuwa_site') || 'null'); if (o) { S.progress = o.progress; S.lang = o.lang || 'ja'; S.cur = o.cur || 0; } } catch (e) {} }

async function loadLang() { S.acts = await getJSON(`data/${S.lang}/acts.json`); S.chars = await getJSON(`data/${S.lang}/characters.json`); S.bundles = {}; S.cpages = {};
  try { S.cidx = await getJSON(`data/${S.lang}/chars.json`); } catch (e) { S.cidx = []; }
  try { S.essays = await getJSON(`data/${S.lang}/essays.json`); } catch (e) { S.essays = null; }
  try { S.yori = await getJSON(`data/${S.lang}/yorimichi.json`); } catch (e) { S.yori = null; }
  try { S.rover = await getJSON(`data/${S.lang}/rover.json`); } catch (e) { S.rover = null; } }
async function init() {
  try { S.langs = (await getJSON('data/langs.json')).langs; } catch (e) {}
  restore();
  try { const ql = new URLSearchParams(location.search).get('lang'); if (ql) S.lang = ql; } catch (e) {}   // ?lang=zh from the static /zh/ page
  try { S.deep = new URLSearchParams(location.search).get('c'); } catch (e) {}   // ?c=rover:<id> from a shared card's page
  if (!S.langs.includes(S.lang)) S.lang = 'ja';
  await loadLang();
  document.documentElement.lang = S.lang === 'zh' ? 'zh-Hant' : 'ja';
  if (S.progress == null) return showStart();
  await loadBundles(); S.cur = Math.min(S.cur, S.progress); render(); try { history.replaceState({ v: 'act', cur: S.cur }, '', urlFor({ v: 'act', cur: S.cur })); } catch (e) {}
  openDeep();
}
/* an address from outside (?c=…, 2026-12-17): open that view with its category's main page behind it in the history,
   so "back" climbs to the list (a character → the character list, a 寄り道 card → the 寄り道 list). Something past the
   reader's progress is not opened: say how far it reaches (a 漂泊者 card can still be read alone, progress untouched). */
function openDeep() {
  const d = S.deep; if (!d) return; S.deep = null;
  const i = d.indexOf(':'), kind = i < 0 ? d : d.slice(0, i), id = i < 0 ? '' : d.slice(i + 1);
  const locked = k => { const a = S.acts[k]; modal(`<p>${esc(T('deepLocked').replace('{a}', `${a.arc} ${a.short}「${a.title}」`))}</p>`, [[T('close'), null]]); };
  if (kind === 'act') { const k = S.acts.findIndex(a => a.id === id); if (k > S.progress) locked(k); else if (k >= 0) go(k); return; }
  if (kind === 'list') return showCharList(id || undefined);
  if (kind === 'char') {
    const c = (S.cidx || []).find(x => x.name === id); if (!c) return;
    if (c.unlock > S.progress) return locked(c.unlock);
    showCharList(c.kind === 'playable' || (c.an || []).some(r => r <= S.progress) ? 'play' : 'other'); return showCharPage(id);
  }
  if (kind === 'yori') return showYori(id);
  if (kind === 'yorid') {
    const e = ((S.yori || {}).entries || []).find(x => x.id === id); if (!e) return;
    if (e.reveal > S.progress) return locked(e.reveal);
    showYori(); return showYoriCard(id);
  }
  if (kind === 'ess') return showEssays();
  if (kind !== 'rover' || !S.rover) return;
  showRover();
  const e = id && S.rover.entries.find(x => x.id === id); if (!e) return;
  if (e.reveal > S.progress) {
    const a = S.acts[e.reveal];
    return modal(`<p>${esc(T('deepLocked').replace('{a}', `${a.arc} ${a.short}「${a.title}」`))}</p>`, [[T('close'), null], [T('deepShow'), () =>
      modal(`<div class="rv-alone ${e.side}"><div class="rv-t">${badge(e.confidence)}${esc(e.title)}</div>${e.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>`, [[T('close'), null]])]]);
  }
  requestAnimationFrame(() => { const it = document.getElementById('rv-' + id); if (it) { it.scrollIntoView({ block: 'center' }); it.classList.add('flash'); } });
}
/* share a page with much in it (user 2026-12-17: character pages and 寄り道 cards only): the link is its static page
   (tools/share_cards.py, yori_static.py), which carries a picture for social sites; phones get the share sheet */
const shareBtn = () => `<button class="pg-share" title="${T('share')}">${SHARE_SVG}<span>${T('share')}</span></button>`;
function bindShare(page, path, title) {
  const b = page.querySelector('.pg-share'); if (!b) return;
  b.onclick = async () => {
    const url = new URL(path + (S.lang === 'zh' ? 'zh.html' : ''), location.origin + location.pathname.replace(/[^/]*$/, '')).href;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title, url }); return; } catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); toast(T('copied')); }
    catch (err) {  // no clipboard (permission, old browser): show the link, selected, to copy by hand
      modal(`<p><b>${T('share')}</b></p><p><input class="rv-url" readonly value="${esc(url)}"></p>`, [[T('close'), null]]);
      const inp = document.querySelector('.rv-url'); if (inp) { inp.focus(); inp.select(); }
    }
  };
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 1600); setTimeout(() => t.remove(), 2100);
}
// progress overlay while act data loads (a reader far into the story fetches ~50 files on the first visit)
function loadingUI(done, total) {
  let el = document.getElementById('loading');
  if (!el) { el = document.createElement('div'); el.id = 'loading'; document.body.appendChild(el); }
  el.innerHTML = `<div class="lbox"><div>${T('loading')} ${done} / ${total}</div><div class="lbar"><div style="width:${total ? Math.round(done * 100 / total) : 100}%"></div></div></div>`;
}
function loadingDone() { const el = document.getElementById('loading'); if (el) el.remove(); }
async function loadBundles() {
  const need = [];   // fetched in parallel: on a real server, 50 one-by-one requests took several seconds
  for (let i = 0; i <= S.progress; i++) if (!S.bundles[i] && S.acts[i].has_content) need.push(i);
  let done = 0; if (need.length) loadingUI(0, need.length);
  try { await Promise.all(need.map(i => getJSON(`data/${S.lang}/act_${S.acts[i].id}.json`).then(b => { S.bundles[i] = b; loadingUI(++done, need.length); }))); }
  finally { loadingDone(); }
  fold();
}
function fold() {
  const M = {}, C = {}, R = [];
  for (let i = 0; i <= S.progress; i++) {
    const b = S.bundles[i]; if (!b) continue;
    for (const m of b.mysteries) {
      M[m.id] = M[m.id] || { id: m.id, title: m.title, question: m.question, events: [] };
      if (m.action === 'open') { M[m.id].title = m.title; M[m.id].question = m.question; }
      else if (m.title && i <= S.cur) M[m.id].title = m.title;
      M[m.id].events.push({ act: i, action: m.action, note: m.note, evidence: m.evidence });
    }
    for (const c of b.characters) { C[c.name] = C[c.name] || { name: c.name, disp: c.disp, notes: [] }; C[c.name].notes.push({ act: i, note: c.note, new: c.new, evidence: c.evidence }); }
    for (const r of b.relations) R.push({ ...r, act: i });
  }
  S.fold = { M, C, R };
}

/* ---------- start screen ---------- */
function showStart() {
  let sel = S.progress ?? 0;
  const draw = () => {
    document.title = '潮読み — ' + T('site'); document.documentElement.lang = S.lang === 'zh' ? 'zh-Hant' : 'ja';
    app.innerHTML = `<div class="start">
      <h1><span class="sitename">潮読み</span>${T('site')}</h1>
      <p>${T('intro')}</p>${T('mt') ? `<p class="hint">${T('mt')}</p>` : ''}
      <h2>${T('where')}</h2>
      ${arcGroups().map(g => `<details class="arc"${g.idx.includes(sel) ? ' open' : ''}><summary>${esc(g.arc)}<small>${esc(S.acts[g.idx[0]].short)}〜${esc(S.acts[g.idx[g.idx.length - 1]].short)}</small></summary><div class="actgrid">${g.idx.map(i => `<button data-i="${i}" class="${i === sel ? 'sel' : ''}">${esc(S.acts[i].short)}<small>${esc(S.acts[i].title)}</small></button>`).join('')}</div></details>`).join('')}
      <h2>${T('lang')} / 語言</h2>
      <div class="langs"><label><input type="radio" name="lang" value="ja" ${S.lang === 'ja' ? 'checked' : ''}> 日本語</label><label><input type="radio" name="lang" value="zh" ${S.lang === 'zh' ? 'checked' : ''} ${S.langs.includes('zh') ? '' : 'disabled'}> 中文（繁體）</label></div>
      <div class="go"><button class="primary" id="go">${T('read')}</button><span class="hint">${T('later')}</span></div>
      <p class="credit">${T('credit')} <a href="about/${S.lang === 'zh' ? 'zh.html' : ''}">${T('about')}</a></p>
    </div>`;
    app.querySelectorAll('.actgrid button').forEach(b => b.onclick = () => { sel = +b.dataset.i; draw(); });
    app.querySelectorAll('input[name=lang]').forEach(r => r.onchange = async () => { S.lang = r.value; await loadLang(); draw(); });
    app.querySelector('#go').onclick = async () => { S.progress = sel; S.cur = sel; S.panels = []; save(); await loadBundles(); render(); openDeep(); };
  };
  draw();
}

/* ---------- main render ---------- */
function render() {
  document.title = '潮読み — ' + T('site');
  app.innerHTML = `<header><div class="wrap">
      <div class="brand">${T('site')}<small>${esc(S.acts[S.cur] ? S.acts[S.cur].arc : '')}</small></div>
      <div class="bar" id="bar"></div>
      <button class="hamb" id="hamb" aria-label="${T('menu')}" aria-expanded="false">☰</button>
    </div><div class="wrap actbar" id="actbar"></div></header>
    <div id="drawer-bg" hidden></div>
    <nav id="drawer" hidden aria-label="${T('menu')}">
      <a href="#" id="ppl">${T('ppl')}</a>
      ${S.essays ? `<a href="#" id="ess">${T('ess')}</a>` : ''}
      ${S.yori ? `<a href="#" id="yori">${T('yori')}</a>` : ''}
      ${S.rover ? `<a href="#" id="rov">${T('rov')}</a>` : ''}
      <a href="guess/${S.lang === 'zh' ? '?lang=zh' : ''}">${T('guess')}</a>
      <a href="#" id="idx">${T('index')}</a>
      <a href="#" id="setp">${T('setp')}</a>
      <a href="about/${S.lang === 'zh' ? 'zh.html' : ''}">${T('about')}</a>
      <div class="fsz"><span class="fl">${T('fsz')}</span><div role="group" aria-label="${T('fsz')}">${T('fszN').map((n, i) => `<button type="button" data-f="${i}" title="${n}" aria-label="${n}" aria-pressed="${String(i) === fontStep()}">${S.lang === 'zh' ? '字' : 'あ'}</button>`).join('')}</div></div>
      <div class="drawer-icons">
        ${S.langs.length > 1 ? `<button type="button" id="lng" class="ico lng" aria-label="${S.lang === 'zh' ? '日本語' : '中文'}" title="${S.lang === 'zh' ? '日本語' : '中文'}"><span${S.lang === 'zh' ? ' class="on"' : ''}>中</span><span${S.lang === 'zh' ? '' : ' class="on"'}>日</span></button>` : ''}
        <button type="button" id="thm" class="ico" role="switch" aria-checked="${starOn()}" aria-label="${T('star')}" title="${starLabel()}">${ICO_STAR}</button>
      </div>
    </nav>
    <div class="wrap main"><div class="page" id="page"></div><div class="panels" id="panels"></div></div>`;
  renderBar();
  app.querySelector('#hamb').onclick = () => app.querySelector('#drawer').hidden ? openDrawer() : closeDrawer();
  app.querySelector('#drawer-bg').onclick = closeDrawer;
  const dr = (id, f) => { const el = app.querySelector('#' + id); if (el) el.onclick = e => { e.preventDefault(); closeDrawer(); f(e); }; };
  dr('setp', () => showStart());
  // the two icon buttons act in place and leave the drawer open (2026-12-18, user)
  app.querySelector('#thm').onclick = () => { setStar(!starOn()); const a = app.querySelector('#thm'); a.title = starLabel(); a.setAttribute('aria-checked', starOn()); };   // 星間飛行（2026-11-17）
  app.querySelector('.fsz').onclick = e => { const b = e.target.closest('button'); if (b) setFontStep(b.dataset.f); };   // 文字の大きさ（2026-12-26）
  dr('ppl', () => showCharList());
  dr('ess', () => showEssays());
  dr('yori', () => showYori());
  dr('rov', () => showRover());
  dr('idx', () => push({ type: 'index', id: 'index', label: T('index') }, true));
  const lng = app.querySelector('#lng');
  if (lng) lng.onclick = async () => {
    const st = Object.assign({ v: 'act', cur: S.cur }, history.state || {}, { y: scrollY });
    S.lang = S.lang === 'zh' ? 'ja' : 'zh'; S.panels = []; save(); await loadLang(); await loadBundles();
    document.documentElement.lang = S.lang === 'zh' ? 'zh-Hant' : 'ja';
    render(); showState(st); try { history.replaceState(st, '', urlFor(st)); } catch (e) {}
    openDrawer(); const b = app.querySelector('#lng'); if (b) b.focus();
  };
  setView('act'); renderAct(); renderPanels();
}
/* text size (2026-12-26, user): four joined buttons, one press picks a step: 0 = the old size, 1 = default, 2 large, 3 very large.
   The sizes are the --fmin/--fadd/--fmul variables in style.css; the line being read stays where it is. */
const fontStep = () => document.documentElement.dataset.fs || '1';
function setFontStep(f) {
  const line = [...document.querySelectorAll('#page p, #page h1, #page h2, #page li, #page .t')].find(n => n.getBoundingClientRect().bottom > 60), y = line ? line.getBoundingClientRect().top : 0;
  document.documentElement.dataset.fs = f; try { localStorage.setItem('wuwa-fs', f); } catch (e) {}
  app.querySelectorAll('.fsz button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  document.documentElement.style.setProperty('--hh', app.querySelector('header').offsetHeight + 'px');
  if (line) scrollBy(0, line.getBoundingClientRect().top - y);
}
/* names cut in stone: headings, arc names and menu entries written only with characters the stone font has get class "st"
   (the font holds just these; adding one = notes/work/font/stone_more.py, then this list) */
const STONE = new Set('「」かこそてとのはばみりイオシタナニネハユラリロンー之人今何個塔夢寄察州引当彼拉新是汐泊洛海漂潮物猜章篇索繞考者聯語読誰路道那邦黎  　');
function markStone() {
  app.querySelectorAll('.page h1, .page h2, .start summary, .arcbtn, #drawer a').forEach(e => {
    const s = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').replace('🔒', '').trim(), k = !!s && [...s].every(c => STONE.has(c));
    if (e.classList.contains('st') !== k) e.classList.toggle('st', k);
  });
}
let stoneQ = 0;
new MutationObserver(() => { if (!stoneQ) stoneQ = requestAnimationFrame(() => { stoneQ = 0; markStone(); }); }).observe(app, { childList: true, subtree: true });
/* side menu (☰) */
function openDrawer() { app.querySelector('#drawer').hidden = false; app.querySelector('#drawer-bg').hidden = false; app.querySelector('#hamb').setAttribute('aria-expanded', 'true'); }
function closeDrawer() { const d = app.querySelector('#drawer'); if (!d) return; d.hidden = true; app.querySelector('#drawer-bg').hidden = true; app.querySelector('#hamb').setAttribute('aria-expanded', 'false'); }
/* browser history: act <-> character page / list / essays, so "back" returns to the place being read (scroll included) */
function leave() { try { history.replaceState(Object.assign({ v: 'act', cur: S.cur }, history.state || {}, { y: scrollY }), ''); } catch (e) {} }
function navTo(st) { leave(); st = Object.assign({ from: (history.state && history.state.v) || 'act' }, st); try { history.pushState(st, '', urlFor(st)); } catch (e) {} setView(st.v); }
/* addresses (user 2026-12-17): each view has its own address (?c=char:名前 …), so the address bar can be copied and
   opened as it is; ?lang=zh rides along for the Chinese pages */
function urlFor(st) {
  const k = st.v === 'act' ? 'act:' + (S.acts[st.cur] ? S.acts[st.cur].id : '') : st.v === 'char' ? 'char:' + st.name : st.v === 'yorid' ? 'yorid:' + st.id
    : st.v === 'list' ? 'list' + (st.tab ? ':' + st.tab : '') : st.v === 'yori' ? 'yori' + (st.tag ? ':' + st.tag : '') : st.v;
  const q = new URLSearchParams(); if (S.lang === 'zh') q.set('lang', 'zh'); q.set('c', k);
  return location.pathname + '?' + q.toString().replace(/%3A/g, ':');
}
function restate(p) { try { const st = Object.assign({}, history.state, p); history.replaceState(st, '', urlFor(st)); } catch (e) {} }
/* the back button names where it leads: the view this one was opened from (a shared address opens with its category's
   main page behind it, see openDeep) */
const BACK = { act: 'back', list: 'backList', yori: 'backYori', char: 'backChar', yorid: 'backYorid', ess: 'backEss', rover: 'backRover' };
const backLabel = () => T(BACK[(history.state && history.state.from) || 'act'] || 'back');
/* the arc / act bar belongs to the story pages only (user 2026-12-12): other views hide it and the header shrinks */
function setView(v) { document.documentElement.dataset.view = v || 'act'; const h = app.querySelector('header'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px'); }
const goBack = () => (history.state && history.state.v !== 'act' && history.state.from && history.length > 1) ? history.back() : go(S.cur);
addEventListener('popstate', e => {
  const st = e.state; if (!st || !app.querySelector('#page')) return;
  closeDrawer(); showState(st);
});
/* show the view a history state names (back/forward, and the language switch re-showing the same place) */
function showState(st) {
  setView(st.v); closeTip();
  if (st.v === 'act') { S.cur = st.cur; S.openArc = null; S.panels = []; fold(); renderAct(); renderPanels(); renderBar(); requestAnimationFrame(() => scrollTo(0, st.y || 0)); }
  else if (st.v === 'char') showCharPage(st.name, st.k, true, st.y);
  else if (st.v === 'list') showCharList(st.tab, true, st.y);
  else if (st.v === 'ess') showEssays(true, st.y);
  else if (st.v === 'yori') showYori(st.tag, true, st.y);
  else if (st.v === 'yorid') showYoriCard(st.id, true, st.y);
  else if (st.v === 'rover') showRover(true, st.y);
}
/* progress bar: one group per arc (篇); only one arc shows its acts, the others fold into a single button */
const arcGroups = () => { const g = []; S.acts.forEach((a, i) => { if (!g.length || g[g.length - 1].arc !== a.arc) g.push({ arc: a.arc, idx: [] }); g[g.length - 1].idx.push(i); }); return g; };
function renderBar() {
  const bar = app.querySelector('#bar'); if (!bar) return;
  const openArc = S.openArc ?? (S.acts[S.cur] || {}).arc;   // null = follow the current act; '' = all folded
  const groups = arcGroups(), og = groups.find(g => g.arc === openArc);
  bar.innerHTML = groups.map(g => {
    const done = g.idx.filter(i => i <= S.progress).length, cur = g.idx.includes(S.cur);
    return `<button class="arcbtn${g === og ? ' open' : ''}${cur ? ' hascur' : ''}${done ? ' unlocked' : ' locked'}" data-arc="${esc(g.arc)}">${done ? '' : '🔒 '}${esc(g.arc)}<small>${done}/${g.idx.length}</small></button>`;
  }).join('');
  const row = app.querySelector('#actbar');   // second header row: the acts of the open arc
  row.innerHTML = og ? og.idx.map(i => {
    const a = S.acts[i], cls = (i <= S.progress ? 'unlocked' : 'locked') + (i === S.cur ? ' current' : '') + (a.has_content ? '' : ' nocontent');
    return `<button data-i="${i}" class="${cls}" title="${i <= S.progress ? esc(a.title) : T('locked')}">${i <= S.progress ? '' : '🔒 '}${esc(a.short)}</button>`;
  }).join('') : '';
  row.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; i <= S.progress ? go(i) : gate(i); });
  bar.querySelectorAll('.arcbtn').forEach(b => b.onclick = () => { S.openArc = b.classList.contains('open') ? '' : b.dataset.arc; renderBar(); });
  for (const [box, c] of [[bar, bar.querySelector('.open, .hascur')], [row, row.querySelector('.current')]])
    if (c) box.scrollLeft = Math.max(0, c.offsetLeft - box.offsetLeft - 40);
  document.documentElement.style.setProperty('--hh', app.querySelector('header').offsetHeight + 'px');   // panels stick below the header
}
function go(i) { if (i !== S.cur || (history.state && history.state.v !== 'act')) navTo({ v: 'act', cur: i }); S.cur = i; S.openArc = null; S.panels = []; save(); fold(); renderAct(); renderPanels(); window.scrollTo(0, 0); renderBar(); app.querySelector('.brand small').textContent = S.acts[i].arc; }
function gate(i) {
  const a = S.acts[i];
  modal(`<p><b>${esc(a.chapter)} ${esc(a.act)}</b> ${T('played')}<br><span style="color:var(--muted);font-size:14px">${T('playedHint')}</span></p>`,
    [[T('notyet'), null], [T('update'), async () => { S.progress = i; save(); await loadBundles(); render(); go(i); }]]);
}
function modal(html, btns) {
  const d = document.createElement('div'); d.className = 'modal-bg';
  d.innerHTML = `<div class="modal">${html}<div class="btns">${btns.map((b, k) => `<button data-k="${k}" class="${k === btns.length - 1 ? 'primary' : ''}">${esc(b[0])}</button>`).join('')}</div></div>`;
  d.querySelectorAll('button').forEach(b => b.onclick = () => { d.remove(); const f = btns[+b.dataset.k][1]; if (f) f(); });
  d.onclick = e => { if (e.target === d) d.remove(); };
  document.body.appendChild(d);
}
const badge = c => `<span class="badge ${CONF[c] || 'open'}">${esc((CONF_LABEL[S.lang] || {})[c] || c)}</span>`;
const evChips = (evs, key) => evs && evs.length ? evFold(`<div class="evs">${evs.map((e, k) => `<button class="ev" data-ev="${key}:${k}">${esc(e.label || e.ref)}</button>`).join('')}</div>`) : '';
function icon(name, size) {
  const c = S.chars[name]; const ini = name.slice(0, 1);
  return `<div class="ic">${c && c.icon ? `<img src="icons/${c.icon}" alt="">` : esc(ini)}</div>`;
}
function renderAct() {
  const a = S.acts[S.cur], b = S.bundles[S.cur], page = app.querySelector('#page'); S.evmap = {};
  if (!b) { page.innerHTML = `<h1>${esc(a.title)}</h1><div class="sub">${esc(a.chapter)} ${esc(a.act)}</div><p class="empty">${T('noContent')}</p>${navHtml()}`; bindNav(page); return; }
  const reg = (key, evs) => { S.evmap[key] = evs; return evChips(evs, key); };
  const opens = b.mysteries.filter(m => m.action === 'open'), advs = b.mysteries.filter(m => m.action !== 'open');
  const mtitle = m => m.title || (S.fold.M[m.id] ? S.fold.M[m.id].title : m.id);
  // the act sheet (three layers): "## heading〔強推論〕" shows the layer's confidence as a badge after the heading
  const sh = b.sheet, shpara = (p, evs) => { const m = p.match(/^## (.*?)〔(本文確定|強推論|推測)〕$/); return m ? `<h4>${rich(m[1], evs)}${badge(m[2])}</h4>` : para(p, evs); };
  const shfig = (figs, j) => (figs || []).filter(f => f.after === j).map(f => { const cap = f[S.lang] || ''; return `<figure class="rfig${f.svg ? ' dia' : ''}">${f.svg ? f.svg[S.lang] || f.svg.ja : `<img src="${esc(f.src)}" alt="${esc(cap)}" loading="lazy">`}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`; }).join('');
  // one essay box: the act sheet, and the optional 画面から読む (2026-12-27) whose argument stands on its pictures
  const essay = (o, label, key) => o ? `<h2>${T(label)}</h2><div class="sheet"><div class="sh-t">${badge(o.confidence)}${esc(o.title)}</div><p class="sh-s">${rich(o.summary, o.evidence)}</p>${o.paragraphs.map((p, j) => shpara(p, o.evidence) + shfig(o.figs, j)).join('')}${reg(key, o.evidence)}</div>` : '';
  const mcard = (m, k) => `<div class="card click mcard" data-m="${esc(m.id)}"><div class="t"><span class="tag ${m.action}">${ACT_LABEL[S.lang][m.action]}</span>${esc(mtitle(m))}</div>${m.action === 'open' ? `<div class="q">${esc(m.question)}</div>` : ''}<div class="n">${esc(m.note)}</div>${reg('m' + k, m.evidence)}</div>`;
  page.innerHTML = `
    <h1>${esc(a.title)}</h1><div class="sub">${esc(a.chapter)} ${esc(a.act)}</div>
    ${sh && sh.hero ? `<figure class="hero"><img src="${esc(sh.hero.src)}" width="1280" height="720" alt="${esc(sh.hero[S.lang] || '')}"><figcaption>${esc(sh.hero[S.lang] || '')}</figcaption></figure>` : ''}
    ${b.key ? `<div class="actkey">${esc(b.key)}</div>` : ''}
    <div class="syn">${b.synopsis.map(s => `<p>${esc(s)}</p>`).join('')}</div>
    ${sh ? `<h2>${T('movedM')}</h2><div class="mchips">${b.mysteries.map(m => `<button class="mchip" data-m="${esc(m.id)}"><span class="tag ${m.action}">${ACT_LABEL[S.lang][m.action]}</span>${esc(mtitle(m))}</button>`).join('')}</div>
      ${essay(sh, 'sheet', 's')}` : ''}
    ${essay(b.screen, 'screen', 'v')}
    ${!sh && opens.length ? `<h2>${T('newM')}</h2>${opens.map((m, k) => mcard(m, 'o' + k)).join('')}` : ''}
    ${!sh && advs.length ? `<h2>${T('advM')}</h2>${advs.map((m, k) => mcard(m, 'a' + k)).join('')}` : ''}
    ${!sh && (b.facts || []).length ? `<h2>${T('facts')}</h2><ul class="facts">${b.facts.map((f, k) => `<li><span>${esc(f.text)}</span>${reg('f' + k, f.evidence)}</li>`).join('')}</ul>` : ''}
    ${!sh && b.highlights.length ? `<h2>${T('hl')}</h2>${b.highlights.map((h, k) => `<div class="card"><div class="t">${badge(h.confidence)}${esc(h.title)}${h.link && h.link.reveal <= S.progress ? `<button class="xan" data-h="${k}" aria-label="${esc(T('xan') + '：' + disp(h.link.name))}">◈</button>` : ''}</div><div class="n">${esc(h.body)}</div>${reg('h' + k, h.evidence)}</div>`).join('')}` : ''}
    ${b.characters.length ? `<h2>${T('chars')}</h2><div class="chips">${b.characters.map(c => `<div class="chip" data-c="${esc(c.name)}">${icon(c.name)}<div><div class="nm">${esc(c.disp || c.name)}${c.new ? `<small>${T('first')}</small>` : ''}</div><div class="no">${esc(c.note)}</div></div></div>`).join('')}</div>` : ''}
    ${navHtml()}`;
  page.querySelectorAll('.mcard').forEach(el => el.onclick = e => { if (!e.target.closest('.ev')) openMystery(el.dataset.m, true); });
  page.querySelectorAll('.mchip').forEach(el => el.onclick = () => openMystery(el.dataset.m, true));
  page.querySelectorAll('.chip, .rc').forEach(el => el.onclick = e => { e.preventDefault(); openChar(el.dataset.c, true); });
  page.querySelectorAll('.xan').forEach(el => {
    const lk = b.highlights[+el.dataset.h].link;
    if (canHover) { el.onmouseenter = () => showXanTip(lk, el); el.onmouseleave = hideTip; }
    el.onclick = e => { e.stopPropagation(); closeTip(); push({ type: 'xan', link: lk, label: disp(lk.name) }, true); };
  });
  page.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(S.evmap[k][+n], true); });
  bindNav(page);
}
function navHtml() {
  const i = S.cur, prev = i > 0 ? `<button id="prev">← ${esc(S.acts[i - 1].short)}</button>` : '<span></span>';
  const next = i + 1 < S.acts.length ? (i + 1 <= S.progress ? `<button id="next" class="primary">${T('next')}：${esc(S.acts[i + 1].short)} →</button>` : `<button id="next">${T('nextLocked')}（${esc(S.acts[i + 1].chapter)} ${esc(S.acts[i + 1].act)}）🔒 <span class="gate">${T('gateHint')}</span></button>`) : `<span class="gate">${T('end')}</span>`;
  return `<div class="nav">${prev}${next}</div>`;
}
function bindNav(page) {
  const p = page.querySelector('#prev'), n = page.querySelector('#next');
  if (p) p.onclick = () => go(S.cur - 1);
  if (n) n.onclick = () => { const i = S.cur + 1; i <= S.progress ? go(i) : gate(i); };
}

/* ---------- character pages (site/chars → data/<lang>/chars) ----------
   Items whose refs reveal them after the reader's progress are folded behind a spoiler warning. */
/* 章のことば: one phrase (or a thesis/antithesis pair) per chapter; later chapters fold behind the spoiler notice */
function showEssays(fromPop, y) {
  if (!fromPop) navTo({ v: 'ess' });
  const page = app.querySelector('#page'); S.panels = []; renderPanels(); S.evmap = {};
  const E = S.essays || { entries: [] };
  const role = r => r === 'anti' ? '⇔' : r === 'image' ? '◇' : '';
  const card = (e, k) => {
    const ph = e.phrases.map(p => `<div class="ess-ph ${p.role}">${role(p.role) ? `<span class="ess-mark">${role(p.role)}</span>` : ''}<span class="ess-txt">${esc(p.text)}</span><span class="ess-src">${esc(p.src)}</span></div>`).join('');
    S.evmap['e' + k] = e.evidence;
    const body = `<div class="ess-head"><div class="ess-ch">${esc(e.chapter)}</div><div class="ess-range">${esc(e.range)}</div></div>
      <div class="ess-phrases${e.phrases.some(p => p.role === "main") && e.phrases.length > 1 ? " withmain" : ""}">${ph}</div>${e.sub ? `<div class="ess-sub">${esc(e.sub)}</div>` : ''}
      <div class="ess-body">${e.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>
      <div class="ess-ev">${evChips(e.evidence, "e" + k)}</div>
      <details class="ess-how"><summary>${T('essHow')}</summary><p>${esc(e.method)}</p></details>`;
    return `<article class="ess">${e.reveal > S.progress ? `<details class="spoil"><summary>${esc(e.chapter)} — ${T('spoil')}</summary>${body}</details>` : body}</article>`;
  };
  page.innerHTML = `<p><button id="back">${backLabel()}</button></p><h1>${T('essTitle')}</h1><p class="ess-intro">${esc(E.intro || '')}</p>` +
    E.entries.map(card).join('');
  page.querySelector('#back').onclick = goBack;
  page.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(S.evmap[k][+n], true); });
  window.scrollTo(0, y || 0);
}
/* 漂泊者は何者か: one band per era, one line of cards (user 2026-12-13: the two-line layout had few crossings and made
   readers switch sides). A card's side shows as its left edge (ink = rover, wine = Fractsidus) and a faint watermark of
   the side's mark; 'both' carries both. Entries past the reader's progress are only counted. */
const SHARE_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>';
const RV_SLOTS = 4;  // threads risen into the right margin at once (user 2026-12-14: 3–4)
function showRover(fromPop, y) {
  if (!fromPop) navTo({ v: 'rover' });
  const page = app.querySelector('#page'); S.panels = []; renderPanels(); S.evmap = {};
  const E = S.rover || { eras: [], entries: [] };
  const open = E.entries.filter(e => e.reveal <= S.progress), locked = E.entries.length - open.length;
  const item = e => {
    const k = 'r' + Object.keys(S.evmap).length; S.evmap[k] = e.evidence;
    const mine = ths.filter(t => t.cards.includes(e.id));
    const tags = mine.length ? `<div class="rv-ths">${mine.map(t => `<button class="rv-th th${t.i}" data-t="${esc(t.id)}">${esc(t.label)}</button>`).join('')}</div>` : '';
    const card = `<div class="rv-card"><div class="rv-t">${badge(e.confidence)}${esc(e.title)}</div>
      <div class="rv-b">${e.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>${evChips(e.evidence, k)}${tags}</div>`;
    return `<div class="rv-item ${e.side}" id="rv-${esc(e.id)}">${card}</div>`;
  };
  // the sea (user 2026-12-13): the present is the surface, the past lies deeper; bands with no time ('floor': who,
  // undated) rest on the sea floor. Depth d (0 surface … 1 floor) tints each band; deep bands switch to light text.
  const seq = [...E.eras.filter(x => !x.floor).reverse(), ...E.eras.filter(x => x.floor).reverse()]
    .filter(era => open.some(e => e.era === era.id));
  // threads (user 2026-12-13): a line in the right margin ties cards whose events the text links across the two sides.
  // Lanes are shared by threads that do not overlap on the page (counted in card order, so the layout does not matter);
  // the colour follows the lane, so threads side by side never share one.
  const pos = {}; seq.forEach(era => open.filter(e => e.era === era.id).forEach(e => { pos[e.id] = Object.keys(pos).length; }));
  const lastIn = [];
  const ths = (E.threads || []).filter(t => t.reveal <= S.progress && t.cards.every(c => c in pos))
    .map(t => ({ ...t, lo: Math.min(...t.cards.map(c => pos[c])), hi: Math.max(...t.cards.map(c => pos[c])) }))
    .sort((a, b) => a.lo - b.lo || b.hi - a.hi)
    .map(t => { let k = lastIn.findIndex(h => h < t.lo); if (k < 0) k = lastIn.length; lastIn[k] = t.hi; return { ...t, lane: k, i: k % 7 }; });
  const bands = seq.map((era, i) => {
    const es = open.filter(e => e.era === era.id);
    const d = era.depth != null ? era.depth / 100 : seq.length > 1 ? i / (seq.length - 1) : 0;
    const tag = i === 0 ? T('rvSurface') : era.floor && !seq[i - 1].floor ? T('rvSeabed') : '';
    return `<section class="rv-era${d >= 0.5 ? ' dk' : ''}${era.floor ? ' floor' : ''}" style="--d:${Math.round(d * 100)}%"><h2 class="rv-eh">${tag ? `<span class="rv-tag">${tag}</span>` : ''}<span>${esc(era.label)}</span></h2>
      <div class="rv-list">${es.map(item).join('')}</div></section>`;
  }).join('');
  const key = s => `<span class="rv-key ${s}"><span class="rv-mk"></span>${T(s === 'rover' ? 'rvRover' : 'rvLeader')}</span>`;
  page.innerHTML = `<p><button id="back">${backLabel()}</button></p><h1>${T('rov')}</h1>${E.intro ? `<p class="rv-intro">${esc(E.intro)}</p>` : ''}
    <p class="rv-hint">${key('rover')}${key('leader')}<span>${T('rvIntroHint')}</span></p>
    <div class="rv">${locked ? `<p class="yori-locked rv-above">${T('rvLocked').replace('{n}', locked)}</p>` : ''}
    ${bands ? `<div class="rv-sea" style="--lanes:${Math.min(lastIn.length, RV_SLOTS)}"><svg class="rv-lines" aria-hidden="true"></svg>${bands}</div>` : `<p class="empty">${T('rvNone')}</p>`}</div>`;
  page.querySelector('#back').onclick = goBack;
  const sea = page.querySelector('.rv-sea');
  if (S.rvObs) S.rvObs.disconnect();
  if (S.rvOff) S.rvOff();
  if (sea && ths.length) {
    const svg = sea.querySelector('.rv-lines'), NS = 'http://www.w3.org/2000/svg';
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // threads surface (user 2026-12-14): a thread far from the screen runs faint and thin beneath the cards, seen only in
    // the gaps; as one of its cards nears the screen it rises into the right margin, which holds at most RV_SLOTS lines.
    // A risen thread keeps its slot until it sinks again (lines never trade places while seen); when a nearer thread
    // needs a slot, the farthest risen one sinks. p (0 deep … 1 risen) eases toward its target, so nothing jumps.
    let geo = null;  // card positions in sea coordinates, measured on resize only
    const measure = () => {
      const box = sea.getBoundingClientRect(), le = sea.querySelector('.rv-list'), list = le.getBoundingClientRect();
      geo = { W: box.width, H: box.height, L: list.left - box.left, C: list.right - box.left - parseFloat(getComputedStyle(le).paddingRight),
        gap: box.width < 600 ? 7 : 10, cards: {} };
      ths.forEach(t => t.cards.forEach(id => {
        const c = sea.querySelector('#rv-' + CSS.escape(id) + ' .rv-card'); if (!c) return;
        const r = c.getBoundingClientRect(); geo.cards[id] = { x: r.right - box.left, y: r.top - box.top + 22 };
      }));
      svg.setAttribute('viewBox', `0 0 ${geo.W} ${geo.H}`);
    };
    const st = {};  // per thread: p (now), slot, lastSlot
    ths.forEach((t, k) => { st[t.id] = { p: 0, slot: -1, lastSlot: 0, under: (k + 0.5) / ths.length }; });
    const targets = () => {
      const box = sea.getBoundingClientRect(), head = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
      const top = head - box.top, bot = innerHeight - box.top, reach = innerHeight * 0.6;
      const near = ths.map(t => {
        const ys = t.cards.map(id => geo.cards[id]).filter(Boolean).map(c => c.y);
        const dist = Math.min(...ys.map(y => y < top ? top - y : y > bot ? y - bot : 0));
        const want = sea.dataset.hl === t.id ? 1 : Math.max(0, 1 - dist / reach);
        return { t, dist: sea.dataset.hl === t.id ? -1 : dist, want: want * want * (3 - 2 * want) };
      });
      // free the slots of threads that have sunk; then seat rising threads, nearest first
      near.forEach(n => { const s = st[n.t.id]; if (s.slot >= 0 && n.want === 0 && s.p < 0.02) s.slot = -1; });
      near.filter(n => n.want > 0).sort((a, b) => a.dist - b.dist).forEach(n => {
        const s = st[n.t.id]; if (s.slot >= 0) return;
        const used = new Set(ths.map(t => st[t.id].slot).filter(x => x >= 0));
        let free = [...Array(RV_SLOTS).keys()].find(k => !used.has(k));
        if (free == null) {  // the farthest seated thread gives way, if this one is clearly nearer
          const far = near.filter(m => st[m.t.id].slot >= 0).sort((a, b) => b.dist - a.dist)[0];
          if (!far || far.dist <= n.dist + 40) return;
          free = st[far.t.id].slot; st[far.t.id].slot = -1;
        }
        s.slot = s.lastSlot = free;
      });
      return Object.fromEntries(near.map(n => [n.t.id, st[n.t.id].slot >= 0 ? n.want : 0]));
    };
    const paint = () => {
      svg.replaceChildren();
      ths.forEach(t => {
        const s = st[t.id], pts = t.cards.map(id => geo.cards[id]).filter(Boolean).sort((a, b) => a.y - b.y);
        if (pts.length < 2) return;
        const deepX = geo.L + (geo.C - geo.L) * (0.12 + 0.76 * s.under), laneX = geo.C + 6 + s.lastSlot * geo.gap;
        const x = deepX + (laneX - deepX) * s.p, g = document.createElementNS(NS, 'g');
        g.setAttribute('class', `th${t.i}${sea.dataset.hl === t.id ? ' on' : ''}`); g.dataset.t = t.id;
        g.style.opacity = sea.dataset.hl && sea.dataset.hl !== t.id ? 0.15 : (0.22 + 0.68 * s.p).toFixed(2);
        g.style.strokeWidth = sea.dataset.hl === t.id ? 3 : (1 + s.p).toFixed(2);
        const d = `M${x} ${pts[0].y}V${pts[pts.length - 1].y}` + pts.map(q => `M${q.x} ${q.y}H${x}`).join('');
        const path = document.createElementNS(NS, 'path'); path.setAttribute('d', d); g.append(path);
        if (s.p > 0.5) {
          pts.forEach(q => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); c.setAttribute('r', 3.5); g.append(c); });
          const hit = document.createElementNS(NS, 'path'); hit.setAttribute('d', `M${x} ${pts[0].y}V${pts[pts.length - 1].y}`);
          hit.setAttribute('class', 'hit'); hit.onclick = () => rvPop(t); g.append(hit);
        }
        svg.append(g);
        if (sea.dataset.hl === t.id) placeX(t, x, pts[0].y, pts[pts.length - 1].y);
      });
      if (!sea.dataset.hl) xb.hidden = true;
    };
    // the brought-forward thread carries its own ✕ on the line (user 2026-12-14): it rides the line at 70% of the screen;
    // when the line is off screen it waits at the screen's edge, pointing the way to the line
    const xb = document.createElement('button'); xb.className = 'rv-x'; xb.hidden = true; sea.append(xb);
    xb.onclick = () => focus(null);
    const placeX = (t, x, y0, y1) => {
      const box = sea.getBoundingClientRect(), head = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
      const top = head - box.top + 18, bot = innerHeight - box.top - 72;  // stay clear of the ↑ button
      let y = Math.min(Math.max(top + (bot - top) * 0.7, y0 + 14), y1 - 14), dir = '';
      if (y < top) { y = top; dir = 'up'; } else if (y > bot) { y = bot; dir = 'down'; }
      xb.hidden = false; xb.className = `rv-x th${t.i}${dir ? ' ' + dir : ''}`;
      xb.style.left = x + 'px'; xb.style.top = y + 'px';
      xb.textContent = dir === 'up' ? '↑ ✕' : dir === 'down' ? '↓ ✕' : '✕';
      xb.title = xb.ariaLabel = `${T('rvLetGo')}：${t.label}`;
    };
    let raf = 0;
    const step = () => {
      raf = 0; if (!sea.isConnected) return S.rvOff && S.rvOff();
      const goal = targets(); let moving = false;
      ths.forEach(t => {
        const s = st[t.id], g = goal[t.id], dp = g - s.p;
        if (still || Math.abs(dp) < 0.01) s.p = g; else { s.p += dp * 0.22; moving = true; }
      });
      paint();
      if (moving) raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    addEventListener('scroll', kick, { passive: true });
    S.rvOff = () => { removeEventListener('scroll', kick); if (raf) cancelAnimationFrame(raf); raf = 0; S.rvOff = null; };
    S.rvObs = new ResizeObserver(() => { measure(); kick(); }); S.rvObs.observe(sea); measure();
    // bring one thread forward (its line, its tags, its cards), or let go with t = null
    const focus = t => {
      page.querySelectorAll('.rv-th').forEach(x => x.classList.toggle('on', !!t && x.dataset.t === t.id));
      page.querySelectorAll('.rv-item').forEach(it => it.classList.toggle('hl', !!t && t.cards.includes(it.id.slice(3))));
      if (t) sea.dataset.hl = t.id; else delete sea.dataset.hl;
      kick();
    };
    // a thread opens in a window like 推理を読む (user 2026-12-14): how the cards connect, then the cards themselves in
    // sea order (shallow → deep); a card in the list closes the window and scrolls to it, the thread stays forward
    const rvPop = t => {
      focus(t);
      const col = getComputedStyle(page.querySelector('.rv')).getPropertyValue('--th' + t.i).trim();
      const list = [...t.cards].sort((a, b) => pos[a] - pos[b]).map(id => {
        const e = open.find(x => x.id === id), era = E.eras.find(r => r.id === e.era);
        return `<button class="rv-pc ${e.side}" data-c="${esc(id)}"><span class="rv-pe">${esc(era ? era.label : '')}</span><span class="rv-pt">${esc(e.title)}</span></button>`;
      }).join('');
      const d = document.createElement('div'); d.className = 'modal-bg';
      d.innerHTML = `<div class="modal wide rv-pop" style="--c:${col}"><h3><span class="rv-pd">◆</span>${esc(t.label)}</h3>
        <p class="rv-pn">${t.confidence ? badge(t.confidence) : ''}${esc(t.note)}</p>
        <h4 class="rv-ph">${T('rvPopCards')}</h4><div class="rv-pl">${list}</div>
        <div class="btns"><button>${T('rvLetGo')}</button><button class="primary">${T('close')}</button></div></div>`;
      const close = () => { d.remove(); document.removeEventListener('keydown', esc_); };
      const esc_ = e => { if (e.key === 'Escape') close(); };
      d.onclick = e => { if (e.target === d) close(); };
      const [letGo, ok] = d.querySelectorAll('.btns button');
      ok.onclick = close; letGo.onclick = () => { close(); focus(null); };
      d.querySelectorAll('.rv-pc').forEach(b => b.onclick = () => {
        close(); const it = page.querySelector('#rv-' + CSS.escape(b.dataset.c));
        if (it) { it.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); it.classList.remove('flash'); void it.offsetWidth; it.classList.add('flash'); }
      });
      document.addEventListener('keydown', esc_);
      document.body.appendChild(d);
    };
    page.querySelectorAll('.rv-th').forEach(b => b.onclick = () => rvPop(ths.find(x => x.id === b.dataset.t)));
    step();
  }
  page.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(S.evmap[k][+n], true); });
  window.scrollTo(0, y || 0);
}
/* 寄り道 (2026-11-19): light reading on real-world works a scene seems to echo. Many small cards, like the character list:
   the list is grouped by arc, inside an arc by colour then story order (sorted in build_site.py), with tag filters; a card opens on its own page. Cards past the reader's
   progress are not listed (only counted). Body strings: "## …" small heading, "> …" a quoted block (lines split by \n; a
   leading 「原作：」 label is set apart), else a paragraph. At the bottom, a small "related" link only for unlocked cards. */
function showYori(tag, fromPop, y, soil) {
  if (!fromPop) navTo({ v: 'yori', tag });
  const page = app.querySelector('#page'); S.panels = []; renderPanels();
  const E = S.yori || { entries: [], tags: {} };
  if (tag !== undefined) S.ytag = tag; tag = S.ytag || '';
  if (soil !== undefined) S.ysoil = soil; soil = S.ysoil || '';   // where it was picked up: main story, quests, files, items
  const open = E.entries.filter(e => e.reveal <= S.progress), locked = E.entries.length - open.length;
  const used = Object.keys(E.tags).filter(k => open.some(e => e.tags.includes(k)));
  const soils = Object.keys(E.soils || {}).filter(k => open.some(e => e.soil === k));
  const shown = open.filter(e => (!tag || e.tags.includes(tag)) && (!soil || e.soil === soil));
  const tile = e => `<a href="#" class="yori-tile soil-${esc(e.soil || 'main')}" data-y="${esc(e.id)}"><div class="yori-tt">${esc(e.title)}</div>${e.sub ? `<div class="yori-ts">${esc(e.sub)}</div>` : ''}
    <div class="yori-tags">${e.tags.map(t => `<span>${esc(E.tags[t] || t)}</span>`).join('')}<span class="yori-at" title="${esc(S.acts[e.reveal] ? S.acts[e.reveal].short : '')}">${esc(e.at || (S.acts[e.reveal] ? S.acts[e.reveal].short : ''))}</span></div></a>`;
  const groups = arcGroups().map(g => ({ arc: g.arc, es: shown.filter(e => g.idx.includes(e.reveal)) })).filter(g => g.es.length);
  page.innerHTML = `<p><button id="back">${backLabel()}</button></p><h1 class="yori-h1">${T('yori')}</h1><p class="yori-intro">${esc(E.intro || '')}</p>` +
    (used.length > 1 ? `<div class="ctabs yori-filter"><button data-t="" class="${tag ? '' : 'on'}">${T('yoriAll')}</button>${used.map(k => `<button data-t="${esc(k)}" class="${tag === k ? 'on' : ''}">${esc(E.tags[k])}</button>`).join('')}</div>` : '') +
    (soils.length > 1 ? `<div class="yori-soils" role="group" aria-label="${T('yoriSoil')}"><span>${T('yoriSoil')}</span>${soils.map(k => `<button data-s="${k}" aria-pressed="${soil === k}" class="soil-${k}${soil === k ? ' on' : ''}"><i></i>${esc(E.soils[k])}<small>${open.filter(e => e.soil === k && (!tag || e.tags.includes(tag))).length}</small></button>`).join('')}</div>` : '') +
    (groups.length ? groups.map(g => `<h2>${esc(g.arc)}</h2><div class="yori-grid">${g.es.map(tile).join('')}</div>`).join('') : `<p class="empty">${T('yoriNone')}</p>`) +
    (locked ? `<p class="yori-locked">${T('yoriLocked').replace('{n}', locked)}</p>` : '');
  page.querySelector('#back').onclick = goBack;
  page.querySelectorAll('.yori-filter button').forEach(b => b.onclick = () => { restate({ tag: b.dataset.t }); showYori(b.dataset.t, true); });
  page.querySelectorAll('.yori-soils button').forEach(b => b.onclick = () => showYori(undefined, true, window.scrollY, soil === b.dataset.s ? '' : b.dataset.s));   // a second click clears it
  page.querySelectorAll('.yori-tile').forEach(a => a.onclick = ev => { ev.preventDefault(); showYoriCard(a.dataset.y); });
  window.scrollTo(0, y || 0);
}
function showYoriCard(id, fromPop, y) {
  const E = S.yori || { entries: [], tags: {} };
  const e = E.entries.find(x => x.id === id);
  if (!e || e.reveal > S.progress) return showYori(undefined, fromPop);
  if (!fromPop) navTo({ v: 'yorid', id });
  const page = app.querySelector('#page'); S.panels = []; renderPanels(); S.evmap = { y: e.evidence };
  const line = t => { const m = t.match(/^([^：:「」]{1,6})[：:](.*)$/s); return m ? `<span class="yori-lab">${esc(m[1])}</span>${esc(m[2])}` : esc(t); };
  const fig = t => { const [n, cap] = t.slice(5).split('|'); const svg = (e.figs || {})[n.trim()];
    return svg ? `<figure class="yori-fig">${svg}${cap ? `<figcaption>${esc(cap.trim())}</figcaption>` : ''}</figure>` : ''; };
  // "!say name|line\nline": the character's face and one bubble a line; the face is shown once per run
  const say = (t, i) => { const k = t.indexOf('|'), n = t.slice(5, k).trim(), on = i && e.body[i - 1].startsWith(`!say ${n}|`);
    return `<div class="yori-say">${t.slice(k + 1).split('\n').map((x, j) => on || j ? `<p>${esc(x)}</p>` : `<p class="face"><img src="icons/${esc(e.faces[n])}" alt="${esc(n)}" title="${esc(n)}"><span>${esc(x)}</span></p>`).join('')}</div>`; };
  const block = (t, i) => t.startsWith('!fig ') ? fig(t) : t.startsWith('!say ') ? say(t, i) : t.startsWith('## ') ? `<h3 class="yori-h">${esc(t.slice(3))}</h3>`
    : t.startsWith('> ') ? `<blockquote class="yori-q">${t.slice(2).split('\n').map(l => `<div>${line(l)}</div>`).join('')}</blockquote>`
    : `<p>${esc(t)}</p>`;
  const rel = e.related.map(r => E.entries.find(x => x.id === r)).filter(x => x && x.reveal <= S.progress);
  page.innerHTML = `<p class="pg-top"><button id="back">${backLabel()}</button>${shareBtn()}</p>
    <article class="yori soil-${esc(e.soil || 'main')}"><div class="yori-tags">${E.soils ? `<span class="yori-soil"><i></i>${esc(E.soils[e.soil] || '')}</span>` : ''}${e.tags.map(t => `<span>${esc(E.tags[t] || t)}</span>`).join('')}</div>
      <h1 class="yori-t">${esc(e.title)}</h1>${e.sub ? `<div class="yori-sub">${esc(e.sub)}</div>` : ''}
      <div class="yori-body">${e.body.map(block).join('')}</div>
      <p class="yori-src"><span class="yori-lab">${T('yoriSrc')}</span>${esc(e.source)}</p>${e.voice ? `<p class="yori-src">${esc(e.voice)}</p>` : ''}
      <details class="yori-ev"><summary>${T('yoriEv')}</summary>${evChips(e.evidence, 'y')}</details></article>` +
    (rel.length ? `<p class="yori-rel">${T('yoriRel')}${rel.map(r => `<a href="#" data-y="${esc(r.id)}">${esc(r.title)}</a>`).join('、')}</p>` : '');
  page.querySelector('#back').onclick = goBack;
  page.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(S.evmap[k][+n], true); });
  bindShare(page, `yorimichi/${e.id}/`, e.title);
  page.querySelectorAll('.yori-rel a').forEach(a => a.onclick = ev => { ev.preventDefault(); showYoriCard(a.dataset.y); });
  window.scrollTo(0, y || 0);
}
function showCharList(tab, fromPop, y) {
  if (!fromPop) navTo({ v: 'list', tab });
  const page = app.querySelector('#page'); S.panels = []; renderPanels();
  if (tab) S.ctab = tab; tab = S.ctab || 'play';
  const an = c => (c.an || []).filter(r => r <= S.progress).length;
  const list = (S.cidx || []).filter(c => c.unlock <= S.progress && (tab === 'play') === (c.kind === 'playable' || an(c) > 0));
  // within each arc, characters with readable 考察 come first (stable: otherwise first-appearance order)
  const byAn = cs => cs.map((c, i) => [c, i]).sort((a, b) => ((an(b[0]) > 0) - (an(a[0]) > 0)) || a[1] - b[1]).map(x => x[0]);
  const groups = arcGroups().map(g => ({ arc: g.arc, cs: byAn(list.filter(c => c.listed !== false && g.idx.includes(c.unlock))) })).concat([{ arc: T('offMain'), cs: byAn(list.filter(c => c.listed === false)) }]).filter(g => g.cs.length);
  const card = c => `<div class="chip cp" data-c="${esc(c.name)}">${icon(c.name)}<div class="tx"><div class="nm">${esc(c.disp || c.name)}</div><div class="no">${esc(c.title)}</div><div class="no">${c.listed !== false ? esc(S.acts[c.unlock].short) + T('firstAt') : ''}${an(c) ? `<span class="anb">${T('anN')} ${an(c)}</span>` : ''}</div></div></div>`;
  page.innerHTML = `<p><button id="back">${backLabel()}</button></p><h1>${T('pplTitle')}</h1>` +
    `<div class="ctabs"><button data-t="play" class="${tab === 'play' ? 'on' : ''}">${T('tabPlay')}</button><button data-t="other" class="${tab === 'other' ? 'on' : ''}">${T('tabOther')}</button></div>` +
    (groups.length ? groups.map(g => `<h2>${esc(g.arc)}</h2><div class="cgrid">${g.cs.map(card).join('')}</div>`).join('')
      : `<p class="empty">${T('noChars')}</p>`);
  page.querySelector('#back').onclick = goBack;
  page.querySelectorAll('.ctabs button').forEach(b => b.onclick = () => { restate({ tab: b.dataset.t }); showCharList(b.dataset.t, true); });
  page.querySelectorAll('.cp').forEach(el => el.onclick = () => showCharPage(el.dataset.c));
  window.scrollTo(0, y || 0);
}
async function showCharPage(name, k, fromPop, y) {
  const page = app.querySelector('#page');
  let c = S.cpages[name];
  if (!c) { try { c = S.cpages[name] = await getJSON(`data/${S.lang}/chars/${encodeURIComponent(name)}.json`); } catch (e) { return; } }
  if (c.unlock > S.progress) return;
  if (!fromPop) navTo({ v: 'char', name, k });
  S.evmap = {}; S.panels = []; renderPanels();
  // chips on character pages: one per act+speaker ("1-7・今汐 ×3"), opening the first of its lines
  const reg = (key, evs) => {
    const groups = []; (evs || []).forEach(e => { const l = (e.label || e.ref).replace(/（[^）]*）/g, ''); const g = groups.find(x => x.l === l); g ? g.n++ : groups.push({ l, e, n: 1 }); });
    S.evmap[key] = groups.map(g => g.e);
    return groups.length ? evFold(`<div class="evs">${groups.map((g, k) => `<button class="ev" data-ev="${key}:${k}">${esc(g.l)}${g.n > 1 ? ` ×${g.n}` : ''}</button>`).join('')}</div>`) : '';
  };
  const item = (it, key) => `<div class="citem">${badge(it.confidence)}${esc(it.text)}${it.more && c.more[it.more] ? ` <button class="morebtn" data-mo="${esc(it.more)}">${T('more')}</button>` : ''}${reg(key, it.evidence)}</div>`;
  page.innerHTML = `<p class="pg-top"><button id="back">${backLabel()}</button> <button id="plist">${T('pplTitle')}</button>${shareBtn()}</p>
    <div class="pchar big">${icon(name)}<div><h1>${esc(c.disp || c.name)}</h1><div class="sub">${esc(c.title)}</div></div></div>
    <div class="card"><div class="n">${esc(c.intro)}</div>${reg('intro', c.intro_evidence)}</div>
    ${(c.analysis || []).length ? (() => {
      const an = (a, k) => `<div class="card acard" data-k="${k}">${badge(a.confidence)}<span class="t">${esc(a.title)}</span><div class="n">${rich(a.summary, a.evidence)}</div>${a.paragraphs.length ? `<button class="morebtn" data-an="${k}">${T('more')}</button>` : ''}${reg('a' + k, a.evidence)}</div>`;
      const RANK = { '本文確定': 0, '強推論': 1, '推測': 2, '未決': 3 };   // firmer readings first, then guesses, then open questions
      const all = c.analysis.map((a, k) => [a, k]).sort((x, y) => ((RANK[x[0].confidence] ?? 2) - (RANK[y[0].confidence] ?? 2)) || x[1] - y[1]), now = all.filter(([a]) => a.reveal <= S.progress), later = all.filter(([a]) => a.reveal > S.progress);
      return `<h2>${T('analysis')}</h2>${now.map(([a, k]) => an(a, k)).join('')}` + (later.length ? `<details class="spoil"><summary>${T('spoil')}</summary>${later.map(([a, k]) => an(a, k)).join('')}</details>` : '');
    })() : ''}
    ${(() => { const hasAn = (c.analysis || []).some(a => a.reveal <= S.progress); return `${hasAn ? '' : `<p class="empty">${T('noAn')}</p>`}<details class="bio"${hasAn ? '' : ' open'}><summary>${T('bio')}</summary>`; })()}
    ${c.sections.filter(s => s.items.length).map((s, k) => {
      const all = s.items.map((it, j) => [it, j]), now = all.filter(([it]) => it.reveal <= S.progress), later = all.filter(([it]) => it.reveal > S.progress);
      return `<h2>${esc(s.title)}</h2>${now.map(([it, j]) => item(it, `s${k}_${j}`)).join('')}` +
        (later.length ? `<details class="spoil"><summary>${T('spoil')}</summary>${later.map(([it, j]) => item(it, `s${k}_${j}`)).join('')}</details>` : '');
    }).join('')}</details>`;
  page.querySelector('#back').onclick = goBack;
  page.querySelector('#plist').onclick = () => showCharList();
  bindShare(page, `c/char/${encodeURIComponent(name)}/`, ((S.cidx || []).find(x => x.name === name) || {}).disp || name);
  page.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(S.evmap[k][+n], true); });
  page.querySelectorAll('.morebtn[data-mo]').forEach(el => el.onclick = () => moreModal(c, el.dataset.mo));
  page.querySelectorAll('.morebtn[data-an]').forEach(el => el.onclick = () => { const a = c.analysis[+el.dataset.an]; moreModal({ more: { x: a } }, 'x'); });
  const tgt = k != null && page.querySelector(`.acard[data-k="${k}"]`);
  if (y) window.scrollTo(0, y);
  else if (tgt) { const sp = tgt.closest('details'); if (sp) sp.open = true; const hh = document.querySelector('header').offsetHeight; window.scrollTo(0, tgt.getBoundingClientRect().top + scrollY - hh - 12); tgt.classList.add('flash'); setTimeout(() => tgt.classList.remove('flash'), 2200); }
  else window.scrollTo(0, 0);
}
// the reasoning window: long text is allowed here, in short paragraphs; folded if it reaches past the reader's progress
// light markup for reasoning text: "## " starts a small heading, **…** is the key sentence, 「…」 quotes from the game stand out
// a 「…」 found in one of the item's evidence lines links to that line: dotted underline, brackets hidden (kept in the text
// for copying); hover shows a side card, click opens the evidence (pinned side card inside the reasoning window).
const qnorm = s => (s || '').replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '').replace(/[\s、。，,．.！？!?…・·「」『』“”"—―\-－~〜（）()]/g, '');
const QEV = [];
const rich = (t, evs) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/「([^「」]*)」/g, (m, inner, off, str) => {
  if (evs && evs.length) {
    const n = qnorm(inner), ev = n && evs.find(e => qnorm(e.ja_plain || e.ja).includes(n));
    if (ev) {
      QEV.push(ev);
      // without the brackets a line-final 。 would collide with what follows (「…。」と → …。と, 「…。」， → …。，): hide it too
      let tail = '';
      if (str.slice(off + m.length).replace(/<\/strong>/g, '').trim()) { const k = inner.search(/[。．.]+$/); if (k > 0) { tail = inner.slice(k); inner = inner.slice(0, k); } }
      return `<span class="ql" data-qi="${QEV.length - 1}" tabindex="0"><span class="qb">「</span>${inner}<span class="qb">${tail}」</span></span>`;
    }
  }
  return `<span class="q">${m}</span>`;
});
const para = (p, evs) => p.startsWith('## ') ? `<h4>${rich(p.slice(3), evs)}</h4>` : `<p>${rich(p, evs)}</p>`;
const qtip = document.createElement('div'); qtip.id = 'qtip'; qtip.hidden = true; document.body.appendChild(qtip);
const canHover = matchMedia('(hover: hover)').matches;
let qtTimer, qPinned = false, qAnchor = null;
// short card on hover; "pinned" card (line + surrounding dialogue) when a quote is clicked inside the reasoning window,
// so the window stays open and the reader keeps their place
function tipHTML(ev, full) {
  const head = `<div class="s">${full ? '<button class="qx" aria-label="close">×</button>' : ''}${esc(ev.speaker || '')}<span class="lb">${esc(ev.label || ev.ref)}</span></div>`;
  if (!full) return head + `<div class="l">${ev.ja}</div><button class="qgo">${T('ctx')} →</button>`;
  const ctx = ev.ctx && ev.ctx.length ? `<div class="qctx">${ev.ctx.map(l => `<div class="${l.cur ? 'cur' : ''}"><span class="sp">${esc(l.speaker || '')}</span>${l.ja}</div>`).join('')}</div>` : `<div class="l">${ev.ja}</div>`;
  return head + (ev.doc_title ? `<div class="dt">${esc(ev.doc_title)}</div>` : '') + ctx;
}
function showEvTip(ev, anchor, full) {
  if (!ev) return; clearTimeout(qtTimer);
  qtip.innerHTML = tipHTML(ev, full); qtip.classList.toggle('pin', full); qPinned = full; qAnchor = anchor; qtip._ev = ev; qtip.hidden = false;
  document.querySelectorAll('.ql.on').forEach(x => x.classList.remove('on')); if (anchor.classList.contains('ql')) anchor.classList.add('on');
  placeTip(anchor);
  const cur = full && qtip.querySelector('.qctx .cur'); if (cur) qtip.scrollTop = cur.offsetTop - qtip.clientHeight / 2 + cur.offsetHeight / 2;
}
const showTip = (el, full) => showEvTip(QEV[+el.dataset.qi], el, !!full);
function xanHTML(lk) { return `<div class="pchar">${icon(lk.name)}<div><div class="xk">${esc(T('xan'))}</div><b>${esc(disp(lk.name))}</b></div></div><div class="xt">${badge(lk.confidence)}${esc(lk.title)}</div><div class="xs">${esc(lk.summary)}</div>`; }
function showXanTip(lk, el) { clearTimeout(qtTimer); qPinned = false; qtip.innerHTML = xanHTML(lk); qtip.classList.remove('pin'); qAnchor = el; qtip.hidden = false; placeTip(el); }
function closeTip() { qPinned = false; qtip.hidden = true; qtip.classList.remove('pin'); document.querySelectorAll('.ql.on').forEach(x => x.classList.remove('on')); }
// beside the text column (aligned with the quoted line) so it never covers what is being read;
// with no room on either side it docks at the bottom edge, or at the top when the quote itself is low on the screen
function placeTip(el) {
  const col = el.closest('.modal') || el.closest('#page') || el.closest('.panel') || document.body;
  const c = col.getBoundingClientRect(), r = el.getClientRects()[0] || el.getBoundingClientRect();
  const G = 16, MIN = 260, right = innerWidth - c.right - 2 * G, left = c.left - 2 * G, st = qtip.style;
  qtip.classList.remove('dock'); st.right = st.bottom = 'auto';
  if (right >= MIN || left >= MIN) {
    const w = Math.min(qPinned ? 440 : 380, Math.max(right, left));
    st.width = w + 'px'; st.left = (right >= MIN ? c.right + G : c.left - G - w) + 'px';
    st.top = Math.max(8, Math.min(r.top - 10, innerHeight - qtip.offsetHeight - 8)) + 'px';
  } else {
    qtip.classList.add('dock'); st.width = 'auto'; st.left = st.right = G + 'px';
    const hb = el.closest('.modal') ? 0 : (document.querySelector('header')?.getBoundingClientRect().bottom || 0);
    if (r.bottom > innerHeight * 0.6) st.top = (hb + 8) + 'px'; else { st.top = 'auto'; st.bottom = G + 'px'; }
  }
}
const hideTip = () => { if (qPinned) return; clearTimeout(qtTimer); qtTimer = setTimeout(() => { if (!qPinned) closeTip(); }, 400); };
function openQ(qi) { closeTip(); const ev = QEV[+qi]; if (!ev) return; document.querySelectorAll('.modal-bg').forEach(d => d.remove()); openEvidence(ev, true); }
document.addEventListener('mouseover', e => { if (!canHover || qPinned) return; const el = e.target.closest('.ql'); if (el) showTip(el); else if (e.target.closest('#qtip')) clearTimeout(qtTimer); });
document.addEventListener('mouseout', e => { if (canHover && e.target.closest('.ql, #qtip')) hideTip(); });
document.addEventListener('click', e => {
  if (e.target.closest('.qx')) { closeTip(); return; }
  if (e.target.closest('.qgo')) { if (qAnchor && qAnchor.closest('.modal')) showEvTip(qtip._ev, qAnchor, true); else openQ(qtip.dataset.qi = qAnchor ? qAnchor.dataset.qi : qtip.dataset.qi); return; }
  const el = e.target.closest('.ql');
  if (el) { if (el.closest('.modal')) showTip(el, canHover); else if (canHover) openQ(el.dataset.qi); else showTip(el); return; }
  if (!e.target.closest('#qtip')) closeTip();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !qtip.hidden) { closeTip(); e.stopPropagation(); return; }
  const el = e.target.closest && e.target.closest('.ql'); if (el && e.key === 'Enter') el.closest('.modal') ? showTip(el, true) : openQ(el.dataset.qi);
}, true);
addEventListener('scroll', e => { if (canHover && !qPinned && !(e.target.closest && e.target.closest('#qtip'))) closeTip(); }, true);
function moreModal(c, id) {
  const mo = c.more[id]; if (!mo) return;
  const d = document.createElement('div'); d.className = 'modal-bg';
  const figAfter = j => (mo.figs || []).filter(f => f.after === j).map(f => { const cap = f[S.lang] || f.ja || ''; return `<figure class="rfig"><img src="${esc(f.src)}" alt="${esc(cap)}" loading="lazy">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`; }).join('');
  const body = `<h3>${badge(mo.confidence)}${esc(mo.title)}</h3>${mo.summary ? `<div class="lead">${rich(mo.summary, mo.evidence)}</div>` : ''}<div class="reason">${mo.paragraphs.map((p, j) => para(p, mo.evidence) + figAfter(j)).join('')}</div>` +
    evFold(`<div class="evs">${(mo.evidence || []).map((e, k) => `<button class="ev" data-k="${k}">${esc(e.label || e.ref)}</button>`).join('')}</div>`);
  d.innerHTML = `<div class="modal wide">${mo.reveal > S.progress ? `<details class="spoil"><summary>${T('spoil')}</summary>${body}</details>` : body}<div class="btns"><button class="primary" id="mclose">${T('close')}</button></div></div>`;
  d.onclick = e => { if (e.target === d) { closeTip(); d.remove(); } };
  d.querySelector('#mclose').onclick = () => { closeTip(); d.remove(); };
  // evidence buttons open the pinned side card too, so the reasoning window stays open
  d.querySelectorAll('.ev').forEach(b => b.onclick = e => { e.stopPropagation(); showEvTip(mo.evidence[+b.dataset.k], b, true); });
  document.body.appendChild(d);
}

/* ---------- panels ---------- */
const pkey = p => p.type + ':' + (p.id || p.name || (p.ev && p.ev.ref) || '');
const MAX_PANELS = 6;
// A click on the page starts a fresh stack; a click inside a panel goes one level deeper.
// Re-opening something already in the stack returns to it instead of stacking a duplicate.
function push(p, fromPage) {
  if (fromPage) S.panels = [p];
  else {
    const k = S.panels.findIndex(q => pkey(q) === pkey(p));
    if (k >= 0) S.panels = S.panels.slice(0, k + 1);
    else { S.panels.push(p); if (S.panels.length > MAX_PANELS) S.panels = S.panels.slice(-MAX_PANELS); }
  }
  renderPanels();
}
function renderPanels() {
  const box = app.querySelector('#panels'); if (!box) return;
  if (!S.panels.length) { box.innerHTML = ''; return; }
  const top = S.panels[S.panels.length - 1];
  box.innerHTML = S.panels.slice(0, -1).map((p, k) => `<button class="ptab" data-k="${k}">${esc(p.label)}</button>`).join('') + `<div class="panel">${panelHtml(top)}</div>`;
  box.querySelectorAll('.ptab').forEach(b => b.onclick = () => { S.panels = S.panels.slice(0, +b.dataset.k + 1); renderPanels(); });
  box.querySelector('#pclose').onclick = () => { S.panels.pop(); renderPanels(); };
  const all = box.querySelector('#pall'); if (all) all.onclick = () => { S.panels = []; renderPanels(); };
  box.querySelectorAll('.ev').forEach(el => el.onclick = () => { const [k, n] = el.dataset.ev.split(':'); openEvidence(top.evmap[k][+n]); });
  box.querySelectorAll('.rc, .chip').forEach(el => el.onclick = () => openChar(el.dataset.c));
  box.querySelectorAll('.mref').forEach(el => el.onclick = () => openMystery(el.dataset.m));
  box.querySelectorAll('.cpage').forEach(el => el.onclick = () => showCharPage(el.dataset.c, el.dataset.k != null ? +el.dataset.k : undefined));
}
const phead = (kind) => `<div class="ph"><span class="kind">${esc(kind)}</span><span>${S.panels.length > 1 ? `<button id="pall">${T('closeAll')}</button> ` : ''}<button id="pclose">${T('close')}</button></span></div>`;
function panelHtml(p) {
  p.evmap = {};
  const reg = (key, evs) => { p.evmap[key] = evs; return evChips(evs, key); };
  if (p.type === 'mystery') {
    const m = S.fold.M[p.id]; if (!m) return phead(T('mys')) + `<p class="empty">${T('notYet')}</p>`;
    // like the profile panel: only the entry of the act being read (or the latest one before it) is unfolded
    let cur = -1; m.events.forEach((e, k) => { if (e.act <= S.cur) cur = k; }); if (cur < 0) cur = 0;
    return phead(T('mysRec')) + `<h3>${esc(m.title)}</h3><div class="q">${esc(m.question)}</div><div class="tl">${m.events.map((e, k) => `<details class="step fold ${e.act > S.cur ? 'future' : ''}"${k === cur ? ' open' : ''}><summary class="act">${esc(S.acts[e.act].short)}　${esc(S.acts[e.act].title)}　<span class="tag ${e.action}">${ACT_LABEL[S.lang][e.action]}</span>${k === cur ? '　' + T('curAct') : ''}</summary><div>${esc(e.note)}</div>${reg('e' + k, e.evidence)}</details>`).join('')}</div>`;
  }
  if (p.type === 'char') {
    const c = S.fold.C[p.name]; const notes = c ? c.notes : [];
    // only the profile as of the act being read is unfolded; earlier/later ones stay folded
    let cur = -1; notes.forEach((n, k) => { if (n.act <= S.cur) cur = k; }); if (cur < 0) cur = 0;
    const cpage = (S.cidx || []).find(x => x.name === p.name && x.unlock <= S.progress);
    return phead(T('profile')) + `<div class="pchar">${icon(p.name)}<h3>${esc(disp(p.name))}</h3></div>` + (cpage ? `<p><button class="cpage" data-c="${esc(p.name)}">${T('charPage')} →</button></p>` : '') + (notes.length ? `<div class="tl">${notes.map((n, k) => `<details class="step fold ${n.act > S.cur ? 'future' : ''}"${k === cur ? ' open' : ''}><summary class="act">${esc(S.acts[n.act].short)}　${esc(S.acts[n.act].title)}${n.new ? '　' + T('first') : ''}${k === cur ? '　' + T('curAct') : ''}</summary><div>${esc(n.note)}</div></details>`).join('')}</div>` : `<p class="empty">${T('noProfile')}</p>`);
  }
  if (p.type === 'index') {
    const last = m => m.events[m.events.length - 1], here = m => m.events.some(e => e.act === S.cur);
    // sorted for the act being read: mysteries that move in this act, then open ones (latest clue first), then resolved
    const rank = m => here(m) ? 0 : last(m).action === 'resolve' ? 2 : 1;
    const ms = Object.values(S.fold.M).map((m, k) => [m, k]).sort((x, y) => rank(x[0]) - rank(y[0]) || (rank(x[0]) === 1 ? last(y[0]).act - last(x[0]).act : 0) || x[1] - y[1]).map(x => x[0]), cs = Object.values(S.fold.C);
    return phead(T('idxTitle')) +
      `<h3>${T('mys')}</h3>${ms.length ? ms.map(m => `<div class="card click mref" data-m="${esc(m.id)}"><div class="t"><span class="tag ${last(m).action}">${last(m).action === 'resolve' ? T('resolved') : T('ongoing')}</span>${esc(m.title)}${here(m) ? `<small class="here">${T('thisAct')}</small>` : ''}</div><div class="q">${esc(S.acts[m.events[0].act].short)}${T('openedAt')} ・ ${T('clues')} ${m.events.length}${T('unit')}</div></div>`).join('') : `<p class="empty">${T('none')}</p>`}` +
      `<h3 style="margin-top:16px">${T('people')}</h3><div class="chips">${cs.map(c => `<div class="chip" data-c="${esc(c.name)}">${icon(c.name)}<div><div class="nm">${esc(c.disp || c.name)}</div><div class="no">${esc(S.acts[c.notes[0].act].short)}${T('firstAt')}</div></div></div>`).join('')}</div>`;
  }
  if (p.type === 'xan') {
    const lk = p.link;
    return phead(T('xan')) + `<div class="xpanel">${xanHTML(lk)}</div><p><button class="cpage primary" data-c="${esc(lk.name)}" data-k="${lk.an}">${T('goAn')} →</button></p>`;
  }
  if (p.type === 'ev') {
    const e = p.ev;
    return phead(T('line')) + `<div class="quote"><span class="sp">${esc(e.speaker)}</span>${e.ja}</div>` + (S.lang === 'zh' && e.lang === 'ja' ? `<div class="q">${T('jaFallback')}</div>` : '') +
      (e.label ? `<div class="q">${esc(e.label)}</div>` : '') +
      (e.ctx && e.ctx.length ? `<details open><summary>${T('ctx')}</summary><div class="ctx">${e.ctx.map(l => `<div class="l ${l.cur ? 'cur' : ''}"><span class="s">${esc(l.speaker)}</span><span>${l.ja}</span></div>`).join('')}</div></details>` : '') +
      `<div class="meta">${esc(e.doc_title)}　${esc(e.ref)}</div>`;
  }
  return phead('') + '';
}
function openMystery(id, fromPage) { const m = S.fold.M[id]; push({ type: 'mystery', id, label: m ? m.title : id }, fromPage); }
function openChar(name, fromPage) { push({ type: 'char', name, label: disp(name) }, fromPage); }
function openEvidence(ev, fromPage) { push({ type: 'ev', ev, label: (ev.speaker + '：' + ev.ja_plain).slice(0, 18) }, fromPage); }

/* reading aids: a thin bar under the header showing how far down the page you are, and a "back to top" button.
   Both sit outside #app so re-renders don't drop them; reduced-motion readers get no smooth scroll and no cross-fade. */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const rbar = document.createElement('div'); rbar.id = 'rbar'; rbar.hidden = true; document.body.appendChild(rbar);
const totop = document.createElement('button'); totop.id = 'totop'; totop.hidden = true; totop.textContent = '↑'; document.body.appendChild(totop);
totop.onclick = () => { window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); totop.blur(); };
let rTick = false;
function readTick() {
  rTick = false;
  const max = document.documentElement.scrollHeight - innerHeight, onPage = !!app.querySelector('header');
  rbar.hidden = !onPage || max < innerHeight * 0.5;   // short pages don't need it
  if (!rbar.hidden) rbar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max))})`;
  const up = onPage && scrollY > innerHeight * 1.2;
  if (up !== !totop.hidden) { totop.hidden = !up; totop.title = T('top'); totop.setAttribute('aria-label', T('top')); }
}
const readSoon = () => { if (!rTick) { rTick = true; requestAnimationFrame(readTick); } };
addEventListener('scroll', readSoon, { passive: true });
addEventListener('resize', () => {   // rotating a phone across the 700px layout changes the header height; panels and the bar hang below it
  const h = app.querySelector('header'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px');
  readSoon();
});
new ResizeObserver(readSoon).observe(document.documentElement);   // page swaps and opened <details> change the height
/* page swaps (act <-> character page / list / essays) cross-fade where the browser supports View Transitions */
const viaVT = f => function (...a) {
  if (!document.startViewTransition || calm.matches || document.hidden) return f.apply(this, a);   // a background tab paints no frames to fade
  const t = document.startViewTransition(() => f.apply(this, a));
  t.ready.catch(() => {});   // a fade skipped by a quick second click (or a hidden tab) is fine; the page still swaps
  return t.updateCallbackDone;
};
go = viaVT(go); showCharPage = viaVT(showCharPage); showCharList = viaVT(showCharList); showEssays = viaVT(showEssays); showYori = viaVT(showYori); showYoriCard = viaVT(showYoriCard);

/* ===== 星間飛行（2026-11-17）: ON/OFF switch + fixed star-field canvas behind the content =====
   ON  = data-theme="dark" (CSS does the look) + animated canvas; OFF = data-theme="light", loop stopped, canvas hidden.
   Loop is capped at ~30fps, DPR at 2, paused while the tab is hidden, resize debounced; reduced-motion draws one static frame. */
const starOn = () => document.documentElement.dataset.theme === 'dark';
const starLabel = () => '✦ ' + T('star') + '　' + (starOn() ? 'ON' : 'OFF');
// the drawer's two small icon buttons (2026-12-18, user: the menu grew; language and theme need no words):
// 中／日 for the language (the current one lit), a four-pointed star for 星間飛行 (filled while ON, see .ico[aria-checked])
const ICO_STAR = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4z"/></svg>';
function setStar(on) {
  document.documentElement.dataset.theme = on ? 'dark' : 'light';
  try { localStorage.setItem('wuwa-star', on ? 'on' : 'off'); } catch (_) {}
  Stars.sync();
}
const Stars = (() => {
  const cv = document.getElementById('stars'), X = cv && cv.getContext('2d');
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const STEP = 1000 / 30;
  let W = 0, H = 0, layers = [], raf = 0, last = 0, T0 = 0, rt = 0, shoot = [], nextShoot = 4, mx = 0, my = 0, pmx = 0, pmy = 0, running = false;
  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const k = W < 700 ? .45 : 1;   // phones: fewer stars
    layers = [0, 1, 2].map(li => { let s = 97 + li * 31; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const n = Math.round(W * H / [3000, 7000, 16000][li] * k);
      return Array.from({ length: n }, () => ({ x: rnd() * W, y: rnd() * H, r: (li + 1) * (rnd() * .4 + .28), a: rnd() * .55 + .4, tw: rnd() * 6.28, c: rnd() < .14 ? '#ffe7b5' : rnd() < .2 ? '#bfe9ff' : '#e8f0ff' })); });
  }
  function draw(now, still) {
    X.clearRect(0, 0, W, H);
    const T = (now - T0) / 1000, sy = window.scrollY || 0;
    pmx += (mx - pmx) * .06; pmy += (my - pmy) * .06;
    layers.forEach((layer, li) => {
      const par = [.05, .12, .24][li], pp = [.006, .015, .03][li], drift = still ? 0 : T * [1.2, 2.4, 4][li];
      const ox = -pmx * pp, oy = -(sy * par + drift) - pmy * pp;
      for (const s of layer) {
        let y = (s.y + oy) % H; if (y < 0) y += H;
        let x = (s.x + ox) % W; if (x < 0) x += W;
        X.globalAlpha = still ? s.a : s.a * (.62 + .38 * Math.sin(T * (1.1 + li * .45) + s.tw));
        X.fillStyle = s.c; X.beginPath(); X.arc(x, y, s.r, 0, 6.283); X.fill();
      }
    });
    X.globalAlpha = 1;
    if (!still) {   // an occasional shooting star
      const dt = STEP / 1000; nextShoot -= dt;
      if (nextShoot < 0) { nextShoot = 5 + Math.random() * 8; const a = .5 + Math.random() * .4; shoot.push({ x: Math.random() * W * .8, y: Math.random() * H * .35, vx: Math.cos(a) * 650, vy: Math.sin(a) * 650, life: 1 }); }
      for (const s of shoot) { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.2;
        const g = X.createLinearGradient(s.x, s.y, s.x - s.vx * .13, s.y - s.vy * .13);
        g.addColorStop(0, `rgba(243,213,140,${Math.max(0, s.life) * .8})`); g.addColorStop(1, 'rgba(243,213,140,0)');
        X.strokeStyle = g; X.lineWidth = 1.3; X.beginPath(); X.moveTo(s.x, s.y); X.lineTo(s.x - s.vx * .13, s.y - s.vy * .13); X.stroke(); }
      shoot = shoot.filter(s => s.life > 0);
    }
  }
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (now - last < STEP - 2) return;
    last = now; const t = performance.now(); draw(now, false);
    Stars.ms += performance.now() - t; Stars.n++;   // rough cost counter (read from the console: Stars.ms / Stars.n)
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; running = false; }
  function start() {
    stop(); if (!starOn() || document.hidden) return;
    if (!layers.length) build();
    running = true;
    if (rm.matches) { draw(performance.now(), true); return; }   // reduced motion: one static frame
    T0 = T0 || performance.now(); last = 0; raf = requestAnimationFrame(loop);
  }
  function sync() {
    if (!cv) return;
    if (starOn()) { cv.style.display = 'block'; layers = []; start(); } else { stop(); cv.style.display = 'none'; X.clearRect(0, 0, cv.width, cv.height); }
  }
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!starOn()) return; layers = []; start(); }, 200); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX - innerWidth / 2; my = e.clientY - innerHeight / 2; } }, { passive: true });
  rm.addEventListener && rm.addEventListener('change', () => { if (starOn()) start(); });
  return { sync, ms: 0, n: 0, bench: n => { const t = performance.now(); for (let i = 0; i < n; i++) draw(t + i * 33, false); return (performance.now() - t) / n; } };   // bench: ms per draw
})();
Stars.sync();

init().catch(e => { app.innerHTML = `<p style="padding:20px">${T('fail')}：${esc(e.message)}</p>`; });
