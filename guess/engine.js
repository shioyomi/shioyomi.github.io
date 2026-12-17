/* 人物当て小站のエンジン（site/GUESS_SPEC.md）。DOM に触らない純粋関数だけ：ブラウザでは window.GuessEngine、
   node では module.exports（tools/guess_sim.mjs が同じものを動かす）。
   状態は「履歴」（{q: 質問番号, a: 答えの値} と外れた当て {x: 候補番号}）だけ。事後分布は毎回履歴から計算し直すので、
   「一つ戻る」は履歴を一つ消すだけ。 */
(function (root) {
  'use strict';
  const truth = (c, prog) => Array.isArray(c) ? (prog >= c[1] ? c[0] : c[2]) : c;   // [v, from, before] = spoiler
  const ANS = [1, 0.75, 0.25, 0];                                                   // answers that carry information

  /* data: dist/guess/data.<lang>.json; opt: {progress: act index, banned: [group], rng} */
  function setup(data, opt) {
    const prog = opt.progress, banned = new Set(opt.banned || []);
    const cand = [];
    data.chars.forEach((c, j) => { if (c.unlock <= prog) cand.push(j); });
    const T = {}, hard = {}, qs = [];
    data.qs.forEach((q, i) => {
      if (banned.has(q.g) || (q.from != null && q.from > prog)) return;
      const col = cand.map(j => truth(data.m[i][j], prog));
      if (new Set(col.filter(v => v != null)).size < 2) return;      // splits no one at this progress
      T[i] = col; qs.push(i);
      if (q.hard) hard[i] = 1;
    });
    return { data, cfg: data.cfg, prog, cand, qs, T, hard, banned: [...banned], rng: opt.rng || Math.random };
  }

  /* how well answer a to question i fits truth t; a wrong answer lowers, never eliminates (ε).
     A hard question (official data: sex, star, element, weapon, country) answered a plain yes/no is final:
     those it does not fit drop to (almost) 0 — "almost" only so the sums never become 0/0. */
  const GONE = 1e-9;
  function like(ctx, i, a, t) {
    if (t == null) return 0.5;
    // 「大概」 (0.75 / 0.25) weighs as if it were cfg.maybe away from the sure answer (0.25 = as written; smaller = stronger)
    if (a > 0 && a < 1 && ctx.cfg.maybe != null) a = a > 0.5 ? 1 - ctx.cfg.maybe : ctx.cfg.maybe;
    if (ctx.hard[i] && (a === 1 || a === 0) && Math.abs(a - t) > 0.5) return GONE;
    return 1 - (1 - 2 * ctx.cfg.eps) * Math.abs(a - t);
  }

  function posterior(ctx, hist) {
    const w = ctx.cand.map(() => 1);
    for (const h of hist) {
      if (h.x != null) { w[h.x] = 0; continue; }
      if (h.a == null) continue;                                     // 「わからない」
      const col = ctx.T[h.q]; if (!col) continue;
      for (let k = 0; k < w.length; k++) w[k] *= like(ctx, h.q, h.a, col[k]);
    }
    const s = w.reduce((a, b) => a + b, 0) || 1;
    return w.map(x => x / s);
  }

  const H = p => { let h = 0; for (const x of p) if (x > 0) h -= x * Math.log2(x); return h; };

  /* expected entropy after asking question i (answers predicted from each candidate's truth) */
  function expectedH(ctx, p, i) {
    const col = ctx.T[i]; let eh = 0;
    for (const a of ANS) {
      let pa = 0; const q = new Array(p.length);
      for (let k = 0; k < p.length; k++) {
        if (!p[k]) { q[k] = 0; continue; }
        const t = col[k];
        const l = like(ctx, i, a, t);
        const pr = t == null ? 1 / ANS.length : l / ANS.reduce((s, b) => s + like(ctx, i, b, t), 0);
        q[k] = p[k] * l; pa += p[k] * pr;
      }
      const z = q.reduce((s, x) => s + x, 0); if (!z || !pa) continue;
      eh += pa * H(q.map(x => x / z));
    }
    return eh;
  }

  /* what to do next: {ask: question index} or {guess: candidate index, p} or {giveup: true} */
  function step(ctx, hist) {
    const p = posterior(ctx, hist), cfg = ctx.cfg;
    const asked = new Set(hist.filter(h => h.q != null).map(h => h.q));
    // 「わからない」 to one value of a field (which country? which 篇?) = the player does not know that field: skip its other values
    const unknownFam = new Set(hist.filter(h => h.q != null && h.a == null && ctx.data.qs[h.q].fam).map(h => ctx.data.qs[h.q].fam));
    const guesses = hist.filter(h => h.x != null).length;
    if (guesses >= cfg.maxGuess || !p.some(x => x > 0)) return { giveup: true };
    let best = 0; for (let k = 1; k < p.length; k++) if (p[k] > p[best]) best = k;
    const sinceGuess = hist.length - (hist.map(h => h.x != null).lastIndexOf(true) + 1);
    const h0 = H(p);
    // variety: not a question of the same group as the last mixGap questions, and not more than famMax values of one field
    // (weapon? no → 迅刀? no → 長刃? … feels like an interrogation), unless that is far better (keeps < mixKeep of its gain)
    const qsAsked = hist.filter(h => h.q != null).map(h => ctx.data.qs[h.q]);
    const recent = new Set(qsAsked.slice(-(cfg.mixGap || 0)).map(x => x.g));
    const famN = {}; for (const x of qsAsked) if (x.fam) famN[x.fam] = (famN[x.fam] || 0) + 1;
    const tired = i => { const x = ctx.data.qs[i]; return recent.has(x.g) || (cfg.famMax && x.fam && (famN[x.fam] || 0) >= cfg.famMax); };
    let q = -1, qh = Infinity, q2 = -1, qh2 = Infinity;
    for (const i of ctx.qs) {
      if (asked.has(i) || unknownFam.has(ctx.data.qs[i].fam)) continue;
      // famStrict: famMax is a hard cap, even when nothing else helps (simulated 2026-12-17 with famMax 1: honest players still
      // 100%, +0.6 questions; lifting the cap for the last few people did not help — the blanks in the story facts did)
      if (cfg.famStrict && cfg.famMax && ctx.data.qs[i].fam && (famN[ctx.data.qs[i].fam] || 0) >= cfg.famMax) continue;
      const eh = expectedH(ctx, p, i) + ctx.rng() * 0.02;           // a little noise: not the same game every time
      if (eh < qh) { qh = eh; q = i; }
      if (!tired(i) && eh < qh2) { qh2 = eh; q2 = i; }
    }
    if (q2 >= 0 && q2 !== q && h0 - qh2 > 0.02 && h0 - qh2 >= (cfg.mixKeep || 0) * (h0 - qh)) { q = q2; qh = qh2; }
    const useful = q >= 0 && h0 - qh > 0.02;
    const limit = cfg.maxQ + 5 * guesses;
    if (p[best] >= cfg.guessAt || !useful || asked.size >= limit || (guesses && sinceGuess >= 8 && p[best] > 0.4))
      return { guess: best, p: p[best] };
    return { ask: q };
  }

  /* the n most likely candidates (for the lose screen and the simulator) */
  function top(ctx, hist, n) {
    const p = posterior(ctx, hist);
    return p.map((x, k) => [k, x]).sort((a, b) => b[1] - a[1]).slice(0, n);
  }

  /* answers that went against what we have on file for candidate k (shown when we lose: helps fix the data) */
  function against(ctx, hist, k) {
    return hist.filter(h => h.q != null && h.a != null && ctx.T[h.q] && ctx.T[h.q][k] != null && Math.abs(h.a - ctx.T[h.q][k]) >= 0.75)
      .map(h => ({ q: h.q, a: h.a, t: ctx.T[h.q][k] }));
  }

  /* the game seen afterwards, for the result page (candidate k = the answer):
     steps[i] after question i (steps[0] = before any): eff = 2^entropy (how many people it is "really" between),
     alive = people above 1%, pk = probability of the answer, rank = its place.
     lock = the question after which the answer stayed first to the end; keys = the questions that raised it most;
     rival = who was second at the end. */
  function trace(ctx, hist, k) {
    const snap = (p, e) => {
      let rank = 1; for (let j = 0; j < p.length; j++) if (j !== k && p[j] >= p[k] * (1 - 1e-9)) rank++;   // a tie is not first place
      return Object.assign({ eff: Math.pow(2, H(p)), alive: p.filter(x => x > 0.01).length, pk: p[k], rank }, e || {});
    };
    const steps = [snap(posterior(ctx, []))], h = [];
    for (const e of hist) {
      h.push(e);
      if (e.q == null) continue;
      steps.push(snap(posterior(ctx, h), { q: e.q, a: e.a, taunt: !!e.taunt }));
    }
    let lock = steps.length - 1;
    while (lock > 1 && steps[lock - 1].rank === 1) lock--;
    const keys = steps.slice(1).map((s, i) => ({ n: i + 1, q: s.q, a: s.a, from: steps[i].pk, to: s.pk,
      gain: Math.log2(Math.max(s.pk, 1e-9) / Math.max(steps[i].pk, 1e-9)) }))
      .filter(x => x.gain > 0.05).sort((a, b) => b.gain - a.gain).slice(0, 3);
    const p = posterior(ctx, hist); let rival = -1;
    for (let j = 0; j < p.length; j++) if (j !== k && (rival < 0 || p[j] > p[rival])) rival = j;
    return { steps, lock, keys, rival, rivalP: rival >= 0 ? p[rival] : 0 };
  }

  /* the teasing question before the guess: an unasked question this person answers "yes" to, the rarest such
     among the candidates (most telling), and that has a taunt text (hasText(i)); -1 if none */
  function taunt(ctx, hist, k, hasText) {
    const asked = new Set(hist.filter(h => h.q != null).map(h => h.q));
    let best = -1, bf = Infinity;
    for (const i of ctx.qs) {
      if (asked.has(i) || !hasText(i) || ctx.T[i][k] !== 1) continue;
      const f = ctx.T[i].filter(v => v === 1).length / ctx.T[i].length;
      if (f < bf) { bf = f; best = i; }
    }
    return best;
  }

  /* is the player messing about? vague = how many of the last answers in a row were 「わからない」 or 「たぶん…」 (idk = of them
     「わからない」), eff = how many people it is still "really" between, conflicts = answers that go against even the likeliest
     person (so against everyone), best = that person. The screen decides what to say (ui.js: fog / conflict interludes).
     Simulated: a cautious honest player's 「たぶん」 never goes against the data, random 「たぶん」 always does — that, not how much
     the run narrowed things down, tells them apart. */
  function fog(ctx, hist) {
    const qa = hist.filter(h => h.q != null && !h.taunt);
    let vague = 0, idk = 0;
    for (let i = qa.length - 1; i >= 0 && (qa[i].a == null || (qa[i].a > 0 && qa[i].a < 1)); i--) { vague++; if (qa[i].a == null) idk++; }
    const p = posterior(ctx, hist);
    let best = 0; for (let k = 1; k < p.length; k++) if (p[k] > p[best]) best = k;
    return { vague, idk, eff: Math.pow(2, H(p)), conflicts: against(ctx, hist, best).length, best };
  }

  /* the player's way of answering, for the result page: troll (chose "just guess" after being caught), idk, maybe, firm, mid */
  function style(hist, trolled) {
    const a = hist.filter(h => h.q != null && !h.taunt).map(h => h.a), n = a.length || 1;
    const share = f => a.filter(f).length / n;
    if (trolled) return 'troll';
    if (share(v => v == null) >= 0.4) return 'idk';
    if (share(v => v != null && v > 0 && v < 1) >= 0.4) return 'maybe';
    if (share(v => v === 0 || v === 1) >= 0.8) return 'firm';
    return 'mid';
  }

  const api = { setup, posterior, step, top, against, truth, trace, taunt, fog, style };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GuessEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
