/* 확률과 통계(2학기) 수업 — 화면 동작
   학습활동 목록은 activities.js, 학습지 목록은 아래 F 에서 고칩니다. */
{
  const ACT = window.ACT || [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ───────── 01 학습활동: 큐알 + 링크 ───────── */
  const unitName = {'Ⅰ':'경우의 수 활동','Ⅱ':'확률 활동','Ⅲ':'통계 활동'};
  const qrSvg = o => {
    const src = o.qv || o.l;
    if (typeof window.qrcode !== 'function') return `<div class="nqb">큐알코드를 불러오지 못했어요.<br>‘활동 열기’를 눌러 주세요.</div>`;
    const qr = window.qrcode(0, 'M'); qr.addData(src); qr.make();
    const N = qr.getModuleCount(); let d = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (!qr.isDark(y, x)) continue; let w = 1; while (x + w < N && qr.isDark(y, x + w)) w++;
      d += `M${x} ${y}h${w}v1h-${w}z`; x += w - 1;
    }
    return `<svg viewBox="-3 -3 ${N+6} ${N+6}" shape-rendering="crispEdges" role="img" aria-label="${esc(o.t)} 큐알코드"><rect x="-3" y="-3" width="${N+6}" height="${N+6}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
  };
  const actCard = (o, i) => !o.x
    ? `<div class="act"><b>${esc(o.t)}</b><button class="qrb" data-i="${i}" aria-label="${esc(o.t)} 큐알 크게 보기">${qrSvg(o)}</button><div class="arow"><a class="aop" href="${esc(o.l)}" target="_blank" rel="noopener">활동 열기 ↗</a><button class="abig" data-i="${i}">크게</button></div></div>`
    : `<div class="act nq"><b>${esc(o.t)}</b><div class="nqb">‘바꿀래? 말래?’ 활동 결과를 확인하는 곳이에요.</div><div class="arow col"><a class="aop" href="${esc(o.l)}" target="_blank" rel="noopener">결과 페이지 ↗</a><a class="aop alt" href="${esc(o.x)}" target="_blank" rel="noopener">결과 스프레드시트 ↗</a></div></div>`;
  const actBox = document.getElementById('acts'), tabs = [...document.querySelectorAll('.utabs [data-u]')];
  const showUnit = u => {
    tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.u === u));
    const items = ACT.map((o, i) => [o, i]).filter(([o]) => o.u === u);
    const groups = [...new Set(items.map(([o]) => o.g))];
    actBox.innerHTML = groups.map(g => `<div class="ag">${g ? `<h4>${esc(g)}</h4>` : ''}<div class="acts">${items.filter(([o]) => o.g === g).map(([o, i]) => actCard(o, i)).join('')}</div></div>`).join('');
    try { localStorage.setItem('ps-unit', u) } catch (_) {}
  };
  tabs.forEach(b => b.addEventListener('click', () => showUnit(b.dataset.u)));
  let su = 'Ⅰ'; try { su = localStorage.getItem('ps-unit') || 'Ⅰ' } catch (_) {} if (!unitName[su]) su = 'Ⅰ'; showUnit(su);

  const qm = document.getElementById('qm'); let qmFrom = null;
  const openQ = i => {
    const o = ACT[i]; qmFrom = document.activeElement;
    document.getElementById('qmt').textContent = o.t;
    document.getElementById('qmu').textContent = unitName[o.u];
    document.getElementById('qms').innerHTML = qrSvg(o);
    document.getElementById('qml').href = o.l;
    qm.hidden = false; qm.querySelector('.qmx').focus();
  };
  const closeQ = () => { qm.hidden = true; qmFrom && qmFrom.focus && qmFrom.focus() };
  actBox.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) openQ(+b.dataset.i) });
  qm.addEventListener('click', e => { if (e.target === qm || e.target.closest('.qmx')) closeQ() });
  addEventListener('keydown', e => { if (!qm.hidden) { if (e.key === 'Escape') closeQ(); e.stopImmediatePropagation() } });

  /* ───────── 04 채점기준(문제 만들기) ───────── */
  const R = [
    {a:'같은 것이 있는 순열', rows:[
      ['문제만들기','조건에 맞게 문제를 작성',3],['','조건에 맞게 문제를 작성하지 못 함',1],
      ['문제해결','평가요소: 1) 같은 것이 있는 순열의 수를 식으로 표현 2) 경우의 수 계산',null],
      ['','2개의 항목을 옳게 작성함',4],['','1개의 항목을 옳게 작성함',3],['','옳게 작성한 항목이 없거나 풀이과정을 작성하지 않음',2]]},
    {a:'중복순열', rows:[
      ['문제만들기','조건에 맞게 문제를 작성',3],['','조건에 맞게 문제를 작성하지 못 함',1],
      ['문제해결',"평가요소: 1) 가장 앞자리에는 숫자 ‘0’이 올 수 없음을 이해 2) 중복순열의 수 표현 3) 자연수의 개수",null],
      ['','3개의 항목을 옳게 작성함',5],['','2개의 항목을 옳게 작성함',4],['','1개의 항목을 옳게 작성함',3],['','옳게 작성한 항목이 없거나 풀이과정을 작성하지 않음',2]]},
    {a:'중복조합', rows:[
      ['문제만들기','조건에 맞게 문제를 작성',3],['','조건에 맞게 문제를 작성하지 못 함',1],
      ['문제해결','평가요소: 1) 음이 아닌 정수해의 개수를 구하기 위한 중복조합 표현 2) 중복조합의 수 계산 3) 음이 아닌 정수해와 자연수 해 사이의 관계 4) 자연수 해의 개수를 구하기 위한 중복조합 표현 5) 자연수 해의 개수를 구하기 위한 중복조합의 수 계산',null],
      ['','5개의 항목을 옳게 작성함',7],['','4개의 항목을 옳게 작성함',6],['','3개의 항목을 옳게 작성함',5],['','2개의 항목을 옳게 작성함',4],['','1개의 항목을 옳게 작성함',3],['','옳게 작성한 항목이 없거나 풀이 과정을 작성하지 않음',2]]}
  ];
  document.getElementById('rub').innerHTML = R.map(g => g.rows.map((r, i) => {
    const el = r[2] === null;
    return `<tr class="${i === 0 ? 'gs' : ''}">${i === 0 ? `<td class="ar" rowspan="${g.rows.length}">${g.a}</td>` : ''}<td>${r[0] ? '<b>' + r[0] + '</b>' : ''}</td><td${el ? ' class="el" colspan="2"' : ''}>${r[1].replace(/ (\d\)) /g, '<br>$1 ')}</td>${el ? '' : `<td class="n">${r[2]}</td>`}</tr>`;
  }).join('')).join('');

  /* ───────── 03 학습지 자료 ─────────
     [번호, 제목, assets/pdf 안의 파일 이름]  (번호 0 = 학습지 모음) */
  const F = [
    [1,'경우의 수 복습','port01.pdf'],
    [2,'여러 가지 순열','port02.pdf'],
    [3,'중복조합','port03.pdf'],
    [4,'함수의 개수','port04.pdf'],
    [5,'이항정리','port05.pdf'],
    [6,'확률','port06.pdf'],
    [7,'확률의 기본성질','port07.pdf'],
    [8,'확률의 덧셈정리','port08.pdf'],
    [9,'여사건의 확률','port09.pdf'],
    [10,'조건부확률 곱셈정리','port10.pdf'],
    [11,'사건의 독립과 종속','port11.pdf'],
    [12,'이산확률변수의 확률분포','port12.pdf'],
    [13,'이산확률변수의 기대값과 표준편차','port13.pdf'],
    [14,'이산확률변수의 기댓값 분산 표준편차의 성질','port14.pdf'],
    [15,'이산확률변수 문제','port15.pdf'],
    [0,'학습지 모음','port-all.pdf']
  ];
  const G = [['Ⅰ. 경우의 수','PORT 1~5',1,5],['Ⅱ. 확률','PORT 6~11',6,11],['Ⅲ. 통계 · 이산확률변수','PORT 12~15',12,15],['16. 학습지 모음','지속가능한 수학 학습 성장 기록',0,0]];
  const url = f => 'assets/pdf/' + f[2];
  const fname = f => (f[0] ? 'PORT' + f[0] + '_' : '') + f[1] + '.pdf';

  /* 파일 보기 창 (PDF·이미지) */
  const pvd = document.getElementById('pvd'), pv = document.getElementById('pv'), pvb = document.getElementById('pvb'), pvt = document.getElementById('pvt'), pvn = document.getElementById('pvn');
  const PJ = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  let lib = null, doc = null, zoom = 1, cur = null, pvFrom = null, job = 0;
  const loadLib = () => lib ? Promise.resolve(lib) : new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = PJ + 'pdf.min.js';
    s.onload = () => { lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = PJ + 'pdf.worker.min.js'; res(lib) };
    s.onerror = () => rej(new Error('lib')); document.head.appendChild(s);
  });
  const msg = t => { pvb.innerHTML = ''; const p = document.createElement('p'); p.className = 'pvmsg'; p.textContent = t; pvb.appendChild(p) };
  const renderPdf = async () => {
    const my = ++job; pvb.innerHTML = '';
    const W = Math.max(240, pvb.clientWidth - 44) * zoom, dpr = Math.min(2, window.devicePixelRatio || 1);
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i); if (my !== job) return;
      const v1 = page.getViewport({scale:1}), s = W / v1.width, vp = page.getViewport({scale:s * dpr});
      const c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      c.style.width = Math.floor(vp.width / dpr) + 'px'; c.setAttribute('aria-label', i + '쪽'); pvb.appendChild(c);
      await page.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; if (my !== job) return;
    }
  };
  const showPv = t => { pvFrom = document.activeElement; pvt.textContent = t; zoom = 1; pv.hidden = false; document.body.style.overflow = 'hidden'; pv.querySelector('.pvx').focus() };
  const openPdf = async (t, u) => {
    showPv(t); cur = 'pdf'; pvn.textContent = ''; msg('불러오는 중…');
    try { const L = await loadLib(); doc = await L.getDocument({url:u}).promise; pvn.textContent = '총 ' + doc.numPages + '쪽'; await renderPdf() }
    catch (e) { msg('PDF를 불러오지 못했어요. 아래 다운로드 버튼으로 받아 주세요.') }
  };
  const openImg = (t, u) => { showPv(t); cur = 'img'; doc = null; pvn.textContent = ''; pvb.innerHTML = ''; const im = new Image(); im.src = u; im.alt = t; im.className = 'pvimg'; pvb.appendChild(im) };
  const setZoom = z => { zoom = Math.max(.6, Math.min(2.5, z)); if (cur === 'pdf' && doc) renderPdf(); else { const im = pvb.querySelector('img'); if (im) im.style.width = (zoom * 100) + '%' } };
  const closePv = () => { job++; pv.hidden = true; pvb.innerHTML = ''; doc = null; document.body.style.overflow = ''; pvFrom && pvFrom.focus && pvFrom.focus() };
  pv.addEventListener('click', e => { if (e.target === pv || e.target.closest('.pvx')) closePv(); else if (e.target.closest('.pvin')) setZoom(zoom + .25); else if (e.target.closest('.pvout')) setZoom(zoom - .25) });
  addEventListener('keydown', e => { if (!pv.hidden) { if (e.key === 'Escape') closePv(); e.stopImmediatePropagation() } });
  let rt; addEventListener('resize', () => { if (!pv.hidden && cur === 'pdf' && doc) { clearTimeout(rt); rt = setTimeout(renderPdf, 250) } });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pdf]');
    if (b) { const f = F[+b.dataset.pdf]; pvd.href = url(f); pvd.setAttribute('download', fname(f)); pvd.hidden = false; openPdf((f[0] ? 'PORT' + f[0] + ' · ' : '') + f[1], url(f)); return }
    const g = e.target.closest('[data-img]');
    if (g) { e.preventDefault(); pvd.href = g.dataset.img; pvd.setAttribute('download', (g.dataset.title || '이미지') + g.dataset.img.slice(g.dataset.img.lastIndexOf('.'))); pvd.hidden = false; openImg(g.dataset.title || '', g.dataset.img) }
  });
  const card = f => `<div class="fw"><button type="button" class="file${f[0] ? '' : ' all'}" data-pdf="${F.indexOf(f)}"><span class="no">${f[0] ? '<small>PORT</small>' + f[0] : 'ALL'}</span><span><b>${f[0] ? 'PORT' + f[0] + '_' : ''}${f[1]}</b><span>PDF 보기</span></span></button><a class="dl" href="${url(f)}" download="${esc(fname(f))}" aria-label="${f[1]} 다운로드">↓ 다운로드</a></div>`;
  document.getElementById('files').innerHTML = G.map(g => `<div class="grp"><h3>${g[0]} <span>${g[1]}</span></h3><div class="files">${F.filter(f => f[0] >= g[2] && f[0] <= g[3]).map(card).join('')}</div></div>`).join('');

  /* ───────── 05 학습일지 점수 ───────── */
  const jn = document.getElementById('jn'), out = document.getElementById('jnout'), jv = document.getElementById('jnv'), chips = document.getElementById('chips');
  chips.innerHTML = Array.from({length:16}, (_, i) => 15 - i).map(n => `<button class="chip" data-n="${n}"><span>${n}개</span><b>${10 + n}</b></button>`).join('');
  const setJ = n => { jn.value = n; jv.textContent = n; out.innerHTML = (10 + n) + '<small>점</small>'; chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('hit', +c.dataset.n === n)) };
  jn.addEventListener('input', () => setJ(+jn.value));
  chips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) setJ(+c.dataset.n) });
  setJ(15);

  /* 복사 버튼 */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '복사됨'; b.classList.add('ok') } catch (_) { b.textContent = '길게 눌러 복사' }
    setTimeout(() => { b.textContent = '복사'; b.classList.remove('ok') }, 1600);
  });

  /* ───────── 패널 전환 ───────── */
  const P = [...document.querySelectorAll('.pn')];
  const store = {get:k => { try { return localStorage.getItem(k) } catch (_) { return null } }, set:(k, v) => { try { localStorage.setItem(k, v) } catch (_) {} }};
  const deck = document.getElementById('deck');
  P.forEach(p => { const a = p.querySelector('svg.art'), s = p.querySelector('.strip'); if (a) { const c = a.cloneNode(true); c.setAttribute('class', 'sart'); s.insertBefore(c, s.querySelector('.vt')) } });
  const open = (id, push) => {
    const t = P.find(p => p.id === id); deck.classList.toggle('idle', !t);
    P.forEach(p => { const on = p === t; p.classList.toggle('on', on); p.querySelector('.strip').setAttribute('aria-expanded', on) });
    if (push) history.replaceState(null, '', t ? '#' + t.id : location.pathname + location.search);
  };
  document.getElementById('home').addEventListener('click', () => { open(null, true); scrollTo({top:0, behavior:'smooth'}) });
  P.forEach(p => p.querySelector('.strip').addEventListener('click', () => { open(p.id, true); if (innerWidth <= 760) p.scrollIntoView({behavior:'smooth', block:'start'}) }));
  addEventListener('hashchange', () => open(location.hash.slice(1)));
  open(location.hash.slice(1));
  addEventListener('keydown', e => {
    if (e.target.matches('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = P.findIndex(p => p.classList.contains('on'));
    if (e.key === 'Escape' || e.key === '0') open(null, true);
    else if (/^[1-9]$/.test(e.key) && P[+e.key - 1]) open(P[+e.key - 1].id, true);
    else if (e.key === 'ArrowRight' && !e.target.matches('details *')) open(P[Math.min(P.length - 1, i + 1)].id, true);
    else if (e.key === 'ArrowLeft') open(P[Math.max(0, i < 0 ? 0 : i - 1)].id, true);
  });

  /* ───────── 글자 크기 · 전체 화면 ───────── */
  const S = [90, 100, 112, 125, 140]; let si = S.indexOf(+store.get('ps-fs')); if (si < 0) si = 1;
  const setF = () => { document.documentElement.style.setProperty('--fs', S[si] + '%'); store.set('ps-fs', S[si]) }; setF();
  document.getElementById('fsUp').onclick = () => { si = Math.min(S.length - 1, si + 1); setF() };
  document.getElementById('fsDown').onclick = () => { si = Math.max(0, si - 1); setF() };
  const fb = document.getElementById('full');
  fb.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen() } catch (_) { fb.textContent = '브라우저에서 F11' } };
  document.addEventListener('fullscreenchange', () => { fb.textContent = document.fullscreenElement ? '전체 화면 끝' : '전체 화면' });

  /* 휴대폰 표: 칸 이름 붙이기 */
  const lab = () => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while (p = p.previousElementSibling) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '' } };
  lab(); new MutationObserver(lab).observe(document.body, {childList:true, subtree:true});
}
