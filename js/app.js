/* THE GROUND · Product Knowledge Handbook — APP LOGIC (v20 · A Little Christmas Patisserie)
   หน้า: หน้าแรก (#) → เมนู (#menu) → รายละเอียด (#p-<id>) · ตอบลูกค้า (#answers, #ans-<id|orders|workshop|contact>)
   ข้อมูลจาก window.HANDBOOK (data/products.js) · ข้อความ UI จาก window.I18N */
{
const D = window.HANDBOOK, I18N = window.I18N, P = D.products;
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const AL = Object.fromEntries(D.ALLERGENS.map(a => [a.id, a]));
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const ls = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };
let lang = ls.get('tg-lang') === 'en' ? 'en' : 'th';
const t = k => I18N[lang][k] ?? I18N.th[k] ?? k;
const fmt = n => Number(n).toLocaleString('en-US');
const has = v => v != null && v !== '' && !(Array.isArray(v) && !v.length);
const imgOf = p => (p.images || [])[0];

const IC = {
  cake: '<path d="M4 20h16M5 20v-7h14v7M5 16c2 1 3-1 5 0s3 1 5 0 3-1 4 0M12 13V9M12 6.5c.8-1 .8-2 0-3-.8 1-.8 2 0 3z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  leaf: '<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19 13 11"/>',
  warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
  box: '<path d="M4 8 12 4l8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5M12 17h.01"/>',
  milk: '<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z"/><path d="M7 12h10"/>',
  egg: '<path d="M12 3c3.5 0 6 5 6 9.5a6 6 0 0 1-12 0C6 8 8.5 3 12 3z"/>',
  wheat: '<path d="M12 21V7"/><path d="M12 8c-2-1-3-3-3-5 2 0 3 2 3 5zm0 0c2-1 3-3 3-5-2 0-3 2-3 5z"/><path d="M12 13c-2.5-.5-4-2-4-4 2.5 0 4 1.5 4 4zm0 0c2.5-.5 4-2 4-4-2.5 0-4 1.5-4 4z"/><path d="M12 18c-2.5-.5-4-2-4-4 2.5 0 4 1.5 4 4zm0 0c2.5-.5 4-2 4-4-2.5 0-4 1.5-4 4z"/>',
  treenut: '<path d="M4.5 10.5a7.5 4.5 0 0 1 15 0z"/><path d="M6 10.5c0 5 3 8.5 6 9.5 3-1 6-4.5 6-9.5"/><path d="M12 6V3"/>',
  peanut: '<path d="M12 3a4 4 0 0 1 4 4c0 1.6-1 2.4-1 5s1 3.4 1 5a4 4 0 0 1-8 0c0-1.6 1-2.4 1-5S8 8.6 8 7a4 4 0 0 1 4-4z"/>',
  soy: '<path d="M4 19C7 9 13 5 20 4c0 7-5 13-16 15z"/>',
  sesame: '<ellipse cx="8" cy="9" rx="2.2" ry="3.6"/><ellipse cx="15.5" cy="8" rx="2.2" ry="3.6"/><ellipse cx="12" cy="16.5" rx="2.2" ry="3.6"/>',
  fish: '<path d="M3 12c3-4 6.5-5.5 10-5.5 4 0 6.5 3 8 5.5-1.5 2.5-4 5.5-8 5.5-3.5 0-7-1.5-10-5.5z"/>',
  crustacean: '<path d="M18 4c-6.5 0-11.5 4-11.5 9.5 0 3.5 2.5 6 6 6"/><path d="M18 4c1.5 3.5 0 7.5-4 9.5"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
const toast = m => { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2000); };
const thDate = iso => { const [y, m, d] = iso.split('-').map(Number); return lang === 'en' ? `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${y}` : `${d} ${['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'][m - 1]} ${y}`; };

/* ---------- DECO: ชุดกราฟิกตกแต่ง (SVG เส้นบาง สไตล์เดียวกันทั้งเว็บ) ---------- */
const SATIN = `<svg viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="sbA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAD3DF"/><stop offset=".55" stop-color="#EDA6BB"/><stop offset="1" stop-color="#D97894"/></linearGradient><linearGradient id="sbB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E390A8"/><stop offset=".5" stop-color="#F7C6D4"/><stop offset="1" stop-color="#D97894"/></linearGradient></defs>
  <path d="M55 35 40 79l8-4 5 6 6-43z" fill="url(#sbB)"/><path d="M65 35l15 44-8-4-5 6-6-43z" fill="url(#sbB)"/>
  <path d="M60 30C46 8 18 2 10 14 4 24 14 38 30 40c12 1 22-3 30-8z" fill="url(#sbA)"/><path d="M60 30C74 8 102 2 110 14c6 10-4 24-20 26-12 1-22-3-30-8z" fill="url(#sbA)"/>
  <path d="M57 30C46 19 30 15 19 18M63 30c11-11 27-15 38-12" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M58 33C47 36 32 36 22 31M62 33c11 3 26 3 36-2" stroke="#C9647F" stroke-opacity=".35" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <rect x="51" y="23" width="18" height="17" rx="6.5" fill="#E28CA5"/><path d="M54.5 28c3.5 1.8 7.5 1.8 11 0" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
const HBOW = `<svg viewBox="0 0 48 30" aria-hidden="true"><path d="M24 13C18 4 6 3 5 10s10 9 19 3zm0 0c6-9 18-10 19-3s-10 9-19 3zM24 13l-7 14M24 13l7 14"/></svg>`;
const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.7 5.6 2.3 8 10.5 10.5C14.3 14.5 12.7 17 12 22.5 11.3 17 9.7 14.5 1.5 12 9.7 9.5 11.3 7.1 12 1.5z"/></svg>`;
const PINE = `<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M4 34C20 28 38 18 60 6"/><path d="M14 30l-4-9M14 30l9-1M22 26l-3-10M22 26l10-2M31 21l-2-10M31 21l10-3M40 16l-1-9M40 16l9-4M49 11l0-7M49 11l7-5"/><circle cx="18" cy="35" r="3"/><circle cx="25" cy="33" r="2.4"/></svg>`;
const FLAKE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M12 5.5 9.8 3.3M12 5.5l2.2-2.2M12 18.5l-2.2 2.2M12 18.5l2.2 2.2"/></svg>`;
const ORN = `<svg viewBox="0 0 30 40" aria-hidden="true"><path d="M15 2v6"/><rect x="11" y="8" width="8" height="5" rx="1.5"/><circle cx="15" cy="25" r="12"/><path d="M4 22c7 3 15 3 22 0M5 29c7 3 13 3 20 0"/></svg>`;
const DIV = `<div class="divider" aria-hidden="true"><svg viewBox="0 0 120 16"><path d="M2 8c8-6 14 6 22 0s14-6 22 0 10 4 12 0"/></svg>${STAR}<svg viewBox="0 0 120 16" style="transform:scaleX(-1)"><path d="M2 8c8-6 14 6 22 0s14-6 22 0 10 4 12 0"/></svg></div>`;
const noImg = () => `<span class="noimg">${ORN}<span>${esc(t('noImg'))}</span></span>`;
const pos = p => `object-position:50% ${(p.focus ?? .5) * 100}%`;

/* FRAME B — Scalloped Photo Card (หน้ารวมเมนู) · สลับสี ivory / powder blue / blush */
const SC = ['v-ivory', 'v-blue', 'v-blush'];
function card(p, i) {
  const im = imgOf(p), tg = (p.tags || []).find(k => k === 'preorder' || k === 'limited' || k === 'reward');
  const pic = im ? `<img src="${esc(im.src)}" alt="${esc(p.name)}" style="${pos(p)}" loading="lazy">` : noImg();
  return `<a class="pc ${SC[i % 3]}" href="#p-${esc(p.id)}" style="animation-delay:${Math.min(i, 8) * .04}s">
    <span class="sc-wrap"><span class="sc"><span class="sc-in">${pic}${im && im.isRef ? `<span class="ref-note">${esc(t('refImg'))}</span>` : ''}${tg ? `<span class="badge">${esc(t('tags')[tg])}</span>` : ''}</span></span></span>
    <span class="pc-shop">${esc(p.storeLabel)}</span>
    <h3 class="pc-name">${esc(p.name)}</h3>
    <span class="pc-row"><span class="ptag">${p.price == null ? esc(t('notForSale')) : `<b>${fmt(p.price)}</b> ${lang === 'en' ? 'THB' : 'บาท'}`}</span><span class="pc-more">${esc(t('more'))}${ic('right')}</span></span>
  </a>`;
}

/* ป้ายของขวัญ (Gift Tag): แตะพลิกดูจุดเด่น */
const tagsHTML = p => (p.facts || []).length ? `<section class="blk"><div class="wrap">${secH('', 'Sweet Details', t('facts'))}<p class="hint">${esc(t('factsHint'))}</p>
  <div class="tags-row">${p.facts.map((x, i) => `<button class="gtag press" style="--r:${[-3, 2, -1.5][i % 3]}deg" aria-label="${esc(t('facts'))} ${i + 1}" aria-pressed="false"><span class="in"><span class="fr-f"><span class="hole"></span><b>${i + 1}</b>${HBOW}<small>${esc(t('tapFlip'))}</small></span><span class="bk-f"><span class="hole"></span>${esc(x)}</span></span></button>`).join('')}</div></div></section>` : '';

/* หัวข้อ section: เลขลำดับ + คำตกแต่ง (script) + หัวข้อหลัก */
function secH(num, scr, title) {
  return `<div class="sh">${num ? `<span class="num">${num}</span>` : ''}<p class="scr" aria-hidden="true">${esc(scr)}</p><h3>${esc(title)}</h3></div>`;
}

/* FRAME A — Ribbon Photo Card (หน้ารายละเอียด) + FRAME C — Mini Photo Print (รูปเพิ่มเติม) */
function gallery(p) {
  const ims = p.images || [];
  const slides = ims.length ? ims.map((im, i) => `<div class="g-slide"><img src="${esc(im.src)}" alt="${esc(p.name)} ${i + 1}" style="object-position:50% ${i === 0 ? (p.focus ?? .5) * 100 : 50}%"${i ? ' loading="lazy"' : ''}>${im.isRef ? `<span class="ref-note">${esc(t('refImg'))}</span>` : ''}<button class="p-zoom press" data-zoomi="${i}" aria-label="${esc(t('zoom'))}">${ic('zoom')}</button></div>`).join('') : `<div class="g-slide">${noImg()}</div>`;
  const many = ims.length > 1;
  return `<div class="rcard"><span class="rb-bow">${SATIN}</span><span class="gold g1">${STAR}</span><span class="gold g2">${STAR}</span>
    <div class="gal"><div class="g-track" id="gTrack" tabindex="0" aria-label="${esc(t('photos'))}">${slides}</div>
    ${many ? `<button class="g-nav l press" data-g="-1" aria-label="${esc(t('prev'))}">${ic('right')}</button><button class="g-nav r press" data-g="1" aria-label="${esc(t('next'))}">${ic('right')}</button>` : ''}</div>
    ${many ? `<div class="g-dots" id="gDots">${ims.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}
  </div>
  ${ims[0] && ims[0].note ? `<p class="g-note">${esc(ims[0].note)}</p>` : ''}
  ${many ? `<div class="prints"><p class="scr" aria-hidden="true">More photos</p><div class="pr-row">${ims.slice(1).map((im, k) => `<button class="mprint press" data-zoomi="${k + 1}" style="--r:${[-3, 2.5, -2, 3.5][k % 4]}deg" aria-label="${esc(t('zoom'))} ${k + 2}"><span class="tape"></span><img src="${esc(im.src)}" alt="" loading="lazy"></button>`).join('')}</div></div>` : ''}`;
}
function bindGal() {
  const tr = $('#gTrack'), dots = $$('#gDots i'); if (!tr || !dots.length) return;
  tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
  tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); tr.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * tr.clientWidth, behavior: reduce.matches ? 'auto' : 'smooth' }); } });
}

/* ซองจดหมายสีชมพู: การ์ดประโยคแนะนำลูกค้า + ปุ่มคัดลอก */
const envHTML = (p, linkProduct) => `<div class="env" data-env>
  <span class="env-flap" aria-hidden="true"></span><span class="env-back" aria-hidden="true"></span>
  <div class="env-card"><p class="scr" aria-hidden="true">A Little Note</p>
    ${p.recommend.map((r, i) => `<div class="say"><p>“${esc(r)}”</p><button class="copy press" data-copy="${i}" data-cp="${esc(p.id)}">${ic('copy')}${esc(t('copy'))}</button></div>`).join('')}
    ${linkProduct ? `<a class="lk" href="#p-${esc(p.id)}">${esc(t('seeProduct'))}${ic('right')}</a>` : ''}
  </div>
  <button class="env-front" aria-label="${esc(t('envOpen'))}"><span class="seal" aria-hidden="true">${HBOW}</span></button>
</div>`;
const fqHTML = (q, a) => `<div class="fq"><button class="fq-q" aria-expanded="false"><span>${esc(q)}</span><i class="pm" aria-hidden="true"></i></button><div class="fq-a"><div><p>${esc(a)}</p></div></div></div>`;
const faqList = rows => `<div class="faq">${rows.map(([q, a]) => fqHTML(q, a)).join('')}</div>`;
/* ---------- HOME: ต้นคริสต์มาสแขวนรูปขนมจริง (ข้อมูลจาก D.collection.tree + รายการสินค้า) ---------- */
const TREE = D.collection.tree || {};
const ONTREE = P.filter(p => imgOf(p)).slice(0, (TREE.slots || []).length);   // เมนูที่มีรูปจริงเท่านั้น ใช้รูปละครั้ง
const tipPrice = p => p.price == null ? t('notForSale') : `${fmt(p.price)} ${lang === 'en' ? 'THB' : 'บาท'} · ${t('exVat')}`;
function treeLights() {
  const L = TREE.lights; if (!L) return '';
  const [tx, ty, bl, br, by] = L.cone, [b1, b2, b3, b4] = L.bow || [0, 0, 0, 0], ar = TREE.w / TREE.h;
  const boxes = ONTREE.map((p, i) => { const [x, y, w] = TREE.slots[i]; return [x - w / 2 - 1.5, y - 1, x + w / 2 + 1.5, y + w * 1.25 * ar + 1.5]; });
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const out = []; let guard = 0;
  while (out.length < (L.n || 28) && guard++ < 4000) {
    const v = rnd(), u = rnd(), y = ty + (by - ty) * Math.sqrt(v), k = (y - ty) / (by - ty);
    const x = tx + ((bl + (br - bl) * u) - tx) * k;
    if (x > b1 && x < b3 && y > b2 && y < b4) continue;
    if (boxes.some(([x1, y1, x2, y2]) => x > x1 && x < x2 && y > y1 && y < y2)) continue;
    if (out.some(([ox, oy]) => Math.hypot(ox - x, (oy - y) / ar) < 5)) continue;
    out.push([x, y]);
  }
  return out.map(([x, y], i) => `<i class="${i % 3 ? 'w' : 'c'}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--d:${(3.2 + rnd() * 2.6).toFixed(2)}s;--dl:-${(rnd() * 5).toFixed(2)}s;--s:${(0.8 + rnd() * .5).toFixed(2)}"></i>`).join('');
}
function renderTree() {
  const st = $('#xtStage');
  st.style.setProperty('--ar', `${TREE.w} / ${TREE.h}`); st.style.setProperty('--arn', TREE.h / TREE.w);
  const im = $('#xtImg'); if (TREE.src && im.getAttribute('src') !== TREE.src) im.src = TREE.src;
  $('#xtLights').innerHTML = treeLights();
  $('#xtPhotos').innerHTML = ONTREE.map((p, i) => {
    const [x, y, w, r, sw] = TREE.slots[i], im = imgOf(p);
    const bow = i % 3 === 1 ? `<span class="xt-bow" aria-hidden="true"><svg viewBox="0 0 40 24"><path d="M20 12C14 3 4 1 3 7s9 8 17 5zm0 0c6-9 16-11 17-5s-9 8-17 5z"/><path d="M20 12l-6 11M20 12l6 11" class="tl"/><circle cx="20" cy="12" r="3"/></svg></span>` : '';
    return `<button class="xt-ph" data-tree="${esc(p.id)}" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg;--sw:${(sw ?? 1 + (i * 7 % 5) / 2.5).toFixed(1)}deg;--d:${(4 + (i * 13 % 7) / 2.2).toFixed(2)}s;--dl:-${(i * 1.7 % 5).toFixed(1)}s;z-index:${10 + i}" aria-label="${esc(p.name)} · ${esc(tipPrice(p))}">
      <span class="xt-sw"><span class="xt-str" aria-hidden="true"></span><span class="xt-card"><img src="${esc(im.src)}" alt="" style="object-position:50% ${(p.focus ?? .5) * 100}%" decoding="async"></span>${bow}</span>
      <span class="xt-tip" aria-hidden="true"><b>${esc(p.name)}</b>${esc(tipPrice(p))}</span></button>`;
  }).join('');
}
/* แตะรูป → หยุด ซูม ตั้งตรง พื้นหลังเบลอ เลื่อนกลางจอ แล้วเปิดหน้ารายละเอียด · ปิดแล้วหดกลับที่เดิม */
let fromTree = null, homeY = 0;
const flyCenter = (w, h) => { const s = Math.min(innerWidth * .72 / w, innerHeight * .5 / h, 3.2); return s; };
function reveal(btn) {
  const id = btn.dataset.tree, card = btn.querySelector('.xt-card'); homeY = scrollY;
  fromTree = { id };
  if (reduce.matches || !card.animate) { location.hash = '#p-' + id; return; }
  btn.classList.add('picked');
  const r = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, rot = parseFloat(getComputedStyle(btn).getPropertyValue('--r')) || 0;
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2, s = flyCenter(w, h);
  const veil = document.createElement('div'); veil.className = 'xt-veil'; document.body.append(veil);
  const c = card.cloneNode(true); c.className = 'xt-card xt-fly'; c.style.cssText = `left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;padding:${getComputedStyle(card).paddingTop}`; document.body.append(c);
  const dx = innerWidth / 2 - cx, dy = innerHeight / 2 - cy, ez = 'cubic-bezier(.22,.8,.24,1)';
  veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out', fill: 'forwards' });
  c.animate([{ transform: `rotate(${rot}deg) scale(1)` }, { transform: `rotate(0) scale(1.08)`, offset: .3 }, { transform: `translate(${dx}px,${dy}px) rotate(0) scale(${s})` }], { duration: 380, easing: ez, fill: 'forwards' })
    .onfinish = () => {
      document.body.classList.add('from-tree');
      location.hash = '#p-' + id;
      requestAnimationFrame(() => {
        const tg = $('#gTrack .g-slide img'), r2 = tg && tg.getBoundingClientRect();
        const done = () => { c.remove(); document.body.classList.remove('from-tree'); btn.classList.remove('picked'); };
        veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).onfinish = () => veil.remove();
        if (!r2 || !r2.width) { c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = done; return; }
        const s2 = r2.width / w, tx = r2.left + r2.width / 2 - cx, ty = r2.top + r2.height / 2 - cy;
        c.animate([{ transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: 1 }, { transform: `translate(${tx}px,${ty}px) scale(${s2})`, opacity: 1, offset: .8 }, { transform: `translate(${tx}px,${ty}px) scale(${s2})`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).onfinish = done;
      });
    };
}
function shrinkBack() {
  const f = fromTree; fromTree = null;
  scrollTo(0, homeY);
  const btn = f && $(`.xt-ph[data-tree="${f.id}"]`); if (!btn || reduce.matches) return;
  const card = btn.querySelector('.xt-card'), r = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
  const rot = parseFloat(getComputedStyle(btn).getPropertyValue('--r')) || 0, cx = r.left + r.width / 2, cy = r.top + r.height / 2, s = flyCenter(w, h);
  btn.classList.add('picked', 'away');
  const veil = document.createElement('div'); veil.className = 'xt-veil'; document.body.append(veil);
  const c = card.cloneNode(true); c.className = 'xt-card xt-fly'; c.style.cssText = `left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;padding:${getComputedStyle(card).paddingTop}`; document.body.append(c);
  veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, easing: 'ease-in', fill: 'forwards' }).onfinish = () => veil.remove();
  c.animate([{ transform: `translate(${innerWidth / 2 - cx}px,${innerHeight / 2 - cy}px) rotate(0) scale(${s})` }, { transform: `rotate(${rot}deg) scale(1)` }], { duration: 480, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' })
    .onfinish = () => { c.remove(); btn.classList.remove('picked', 'away'); };
}

const faqCount = P.reduce((n, p) => n + p.faq.length, 0) + D.guides.orders.length + D.guides.workshop.length;
function renderHome() {
  renderTree();
  $('#dates').innerHTML = D.collection.dates.map(([d, l]) => `<li><b>${esc(d)}</b><span>${esc(l)}</span></li>`).join('');
  $('#dMenuN').textContent = t('nMenu')(P.length);
  $('#dAnsN').textContent = t('nAns')(faqCount);
}

/* ---------- MENU ---------- */
const FILTERS = [['all', () => t('all')], ...D.stores.map(s => [s.id, () => s.id === 'ground' ? 'Workshop' : s.name]), ['cat:campaign', () => 'Campaign']];
let fStore = ls.get('tg-store') || 'all', q = '';
if (!FILTERS.some(([id]) => id === fStore)) fStore = 'all';
const HAY = Object.fromEntries(P.map(p => [p.id, [p.name, p.nameTh, p.short, p.storeLabel, ...Object.values(p.about || {}).flat(), ...Object.values(p.ingredients || {}).flat(), ...(p.contents || [])].filter(Boolean).join(' ').toLowerCase()]));
const inFilter = p => fStore === 'all' || (fStore.startsWith('cat:') ? p.category === fStore.slice(4) : p.stores.includes(fStore));
const visible = () => P.filter(p => inFilter(p) && (!q || q.toLowerCase().split(/\s+/).every(w => HAY[p.id].includes(w))));
function renderMenu() {
  $('#q').placeholder = t('searchPh');
  const caps = FILTERS.map(([id, l]) => `<button class="cap press" data-store="${esc(id)}" aria-pressed="${id === fStore}">${esc(l())}</button>`).join('');
  $('#storeTabs').innerHTML = caps; $('#hTabs').innerHTML = caps;
  const L = visible();
  $('#mgrid').innerHTML = L.map(card).join('');
  $('#hgrid').innerHTML = P.filter(inFilter).map(card).join('');
  $('#empty').hidden = L.length > 0;
}

/* ---------- PRODUCT ---------- */
let curP = null, sets = 1;
function rowsHTML(rows) { return `<dl class="rows">${rows.filter(r => has(r[1])).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`; }
const val = v => Array.isArray(v) ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(v)}</p>`;
function groups(rows) {
  const r = rows.filter(x => has(x[1]));
  return r.length ? `<div class="grp">${r.map(([k, v]) => `<div class="g"><h4>${esc(k)}</h4>${val(v)}</div>`).join('')}</div>` : '';
}
const band = (cls, inner) => inner ? `<section class="blk ${cls}"><div class="wrap">${inner}</div></section>` : '';
function renderProduct(id) {
  const p = byId[id]; if (!p) { location.hash = '#menu'; return; }
  curP = p; sets = 1; if (fromTree) fromTree.id = id;
  const a = p.allergens || {}, ab = p.about || {}, ing = p.ingredients || {}, st = p.storage || {}, c = p.calculator;
  const alIn = has(a.contains) || has(a.other) ? `${has(a.contains) ? `<p class="al-l">${esc(t('alHas'))}</p><div class="alc">${a.contains.map(k => `<span class="al-pill">${ic(k)}<span>${esc(lang === 'en' ? AL[k].en : AL[k].th)}${(a.containsNote || {})[k] ? ` <small>(${esc(a.containsNote[k])})</small>` : ''}</span></span>`).join('')}</div>` : ''}${has(a.other) ? `<ul class="al-x">${a.other.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<p class="al-ask">${ic('warn')}<span>${esc(t('alAsk'))}</span></p>` : '';
  const about = groups([[t('aWhat'), ab.what], [t('aLook'), ab.look], [t('aTaste'), ab.taste], [t('aTexture'), ab.texture], [t('aHigh'), ab.highlights]]);
  const ingr = groups([[t('iSet'), p.contents], [t('iMain'), ing.main], [t('iOther'), ing.other], [t('iDeco'), ing.decoration]]) + (ing.note ? `<p class="note">${esc(ing.note)}</p>` : '');
  const stor = [[t('stKeep'), st.keep], [t('stShelf'), st.shelf], [t('stIcing'), st.icing], [t('stServe'), st.serve], [t('stWarm'), st.warm], [t('stOpen'), st.opened], [t('stCaution'), st.caution]].filter(x => has(x[1]));
  let n = 2; const nn = () => String(++n).padStart(2, '0');
  const strip = P.filter(x => x.id !== p.id).map(x => { const im = imgOf(x); return `<a href="#p-${esc(x.id)}" class="st-i press" aria-label="${esc(x.name)}"><span class="st-p">${im ? `<img src="${esc(im.src)}" alt="" style="${pos(x)}" loading="lazy">` : ORN}</span><span>${esc(x.name)}</span></a>`; }).join('');
  $('#pView').innerHTML = `
  <section class="blk blue ph-band"><div class="wrap">
    <a class="back" href="${fromTree ? '#' : '#menu'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>${esc(fromTree ? t('home') : t('backMenu'))}</span></a>
    <div class="p-grid">
      <div class="p-photo" data-pid="${esc(p.id)}"><span class="num n01">01</span>${gallery(p)}</div>
      <div class="p-info">
        <span class="num">02</span>
        <p class="p-shop">${esc(p.storeLabel)}</p>
        <h2 class="p-name" id="pName">${esc(p.name)}</h2>
        ${p.nameTh ? `<p class="p-th">${esc(p.nameTh)}</p>` : ''}
        <div class="p-price"><span class="amt">${p.price == null ? esc(t('notForSale')) : fmt(p.price)}</span>${p.price == null ? '' : `<span class="u">${esc(lang === 'en' && p.unit === 'บาท' ? 'THB' : p.unit)}<small>${esc(t('exVat'))}</small></span>`}</div>
        ${(p.tags || []).length ? `<div class="p-tags">${p.tags.map(k => `<span class="tg">${esc(t('tags')[k] || k)}</span>`).join('')}</div>` : ''}
        ${rowsHTML([[t('fSize'), p.size], [t('fStore'), p.storeLabel], [t('fPeriod'), p.period], [t('fOrder'), p.order]])}
        ${p.short ? `<p class="p-short">${esc(p.short)}</p>` : ''}
        ${c ? `<div class="calc"><p class="scr" aria-hidden="true">Gift Set</p><h4>${esc(t('calcT'))}</h4><div class="ctl"><button class="press" data-s="-1" aria-label="${esc(t('less'))}">−</button><output id="sets">1</output><span>${esc(t('sets'))}</span><button class="press" data-s="1" aria-label="${esc(t('moreOne'))}">+</button></div><div class="cres" id="cres"></div></div>` : ''}
        ${t('contentNote') ? `<p class="note">${esc(t('contentNote'))}</p>` : ''}
      </div>
    </div>
  </div><span class="edge" aria-hidden="true"></span></section>
  ${band('cream', about ? secH(nn(), 'About this treat', t('sAbout')) + about : '')}
  ${alIn ? `<section class="blk cream"><div class="wrap">${DIV}<div class="al-card"><span class="al-orn" aria-hidden="true">${ORN}</span>${secH(nn(), 'Good to know', t('sAl'))}${alIn}</div></div></section>` : ''}
  ${band('cream', ingr ? DIV + secH(nn(), 'Made with love', t('sIng')) + ingr : '')}
  ${stor.length ? `<section class="blk cream"><div class="wrap"><div class="note-card"><span class="tape" aria-hidden="true"></span><span class="nc-pine" aria-hidden="true">${PINE}</span>${secH(nn(), 'Keep it sweet', t('sStore'))}<dl class="ruled">${stor.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${Array.isArray(v) ? v.map(esc).join(' · ') : esc(v)}</dd></div>`).join('')}</dl></div></div></section>` : ''}
  ${tagsHTML(p)}
  ${p.recommend.length ? `<section class="blk blush"><div class="wrap">${secH(nn(), 'How to recommend', t('say'))}<p class="hint">${esc(t('envHint'))}</p>${envHTML(p, false)}</div></section>` : ''}
  ${p.faq.length ? `<section class="blk cream"><div class="wrap">${secH(nn(), 'Questions', t('asked'))}${faqList(p.faq)}<a class="go-ans press" href="#ans-${esc(p.id)}"><span>${esc(t('goAns'))}</span>${ic('right')}</a></div></section>` : ''}
  <section class="blk cream more"><div class="wrap"><p class="scr" aria-hidden="true">The Menu</p><h3 class="more-h">${esc(t('otherMenu'))}</h3><div class="strip" id="strip">${strip}</div></div></section>`;
  calc(); bindGal();
}
function calc() {
  const c = curP && curP.calculator, r = $('#cres'); if (!c || !r) return;
  $('#sets').textContent = sets; const n = sets * c.tinsPerSet;
  r.innerHTML = t('calcRes')(fmt(c.price * sets), n, fmt(c.save * sets)) + ` <small>(${esc(t('exVat'))})</small>` + (n > c.warnOverTins ? `<p class="cw">${esc(t('calcWarn')(c.warnOverTins))}</p>` : '');
}

/* ---------- ANSWERS ---------- */
let ansTab = 'menu', ansP = P[0].id;
function renderAnswers() {
  const tabs = [['menu', t('tMenu')], ['orders', t('tOrders')], ['workshop', t('tWorkshop')], ['contact', t('tContact')]];
  $('#ansTabs').innerHTML = tabs.map(([id, l]) => `<button class="cap press" data-atab="${id}" aria-pressed="${id === ansTab}">${esc(l)}</button>`).join('');
  let h = '';
  if (ansTab === 'menu') {
    const p = byId[ansP];
    h = `<section class="blk cream"><div class="wrap"><p class="hint">${esc(t('pick'))}</p><div class="pick" id="pick">${P.map(x => { const im = imgOf(x); return `<button class="pk press" data-ap="${esc(x.id)}" aria-pressed="${x.id === p.id}"><span class="pk-p">${im ? `<img src="${esc(im.src)}" alt="" style="${pos(x)}" loading="lazy">` : ORN}</span><span class="pk-n">${esc(x.name.replace(/ Christmas| Cincin|Beanboys /g, '').trim())}</span></button>`; }).join('')}</div></div></section>
    <section class="blk blush"><div class="wrap">${secH('', 'How to recommend', t('say') + ' · ' + p.name)}${envHTML(p, true)}</div></section>
    ${p.faq.length ? `<section class="blk cream"><div class="wrap">${secH('', 'Questions', t('asked'))}${faqList(p.faq)}</div></section>` : ''}`;
  } else if (ansTab === 'orders') h = `<section class="blk cream"><div class="wrap">${secH('', 'Ordering', t('tOrders'))}${faqList(D.guides.orders)}</div></section>`;
  else if (ansTab === 'workshop') h = `<section class="blk cream"><div class="wrap">${secH('', 'Workshop', t('tWorkshop'))}${faqList(D.guides.workshop)}</div></section>`;
  else h = `<section class="blk cream"><div class="wrap"><div class="note-card"><span class="tape" aria-hidden="true"></span>${secH('', 'Say hello', t('tContact'))}<dl class="ruled">${D.guides.contact.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div></section>`;
  $('#ansBody').innerHTML = h;
  const on = $('#pick [aria-pressed=true]'), pk = $('#pick'); if (on && pk) pk.scrollLeft = on.offsetLeft - pk.clientWidth / 2 + on.clientWidth / 2;
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1);
  let view = 'home';
  if (h === 'menu') view = 'menu';
  else if (h.startsWith('p-') && byId[h.slice(2)]) { view = 'product'; renderProduct(h.slice(2)); }
  else if (h === 'answers' || h.startsWith('ans-')) {
    view = 'answers'; const k = h.slice(4);
    if (byId[k]) { ansTab = 'menu'; ansP = k; } else if (['orders', 'workshop', 'contact'].includes(k)) ansTab = k;
    renderAnswers();
  }
  $$('.view').forEach(v => { const on = v.dataset.view === view; if (on && v.hidden) { v.hidden = false; v.style.animation = 'none'; void v.offsetWidth; v.style.animation = ''; } else v.hidden = !on; });
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === view || (view === 'product' && a.dataset.nav === 'menu')));
  document.body.classList.toggle('at-home', view === 'home');
  if (view === 'home' && fromTree) shrinkBack();
  else { if (view !== 'product') fromTree = null; scrollTo(0, 0); }
}

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(el => { const v = t(el.dataset.i); if (typeof v === 'string') el.textContent = v; });
  $('#updated').textContent = t('updated')(thDate(D.updated)) + ' · ' + D.source;
  renderHome(); renderMenu(); route();
}

/* ---------- copy ---------- */
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); return true; } catch (e) {
    try { const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e2) { return false; }
  }
}

/* ---------- events ---------- */
const zoom = $('#zoom'), zImg = $('#zoomImg');
document.addEventListener('click', e => {
  const tp = e.target.closest('[data-tree]'); if (tp) { reveal(tp); return; }
  const gt = e.target.closest('.gtag'); if (gt) { const o = gt.classList.toggle('open'); gt.setAttribute('aria-pressed', o); return; }
  const en = e.target.closest('.env-front'); if (en) { en.closest('.env').classList.toggle('lift'); return; }
  const st = e.target.closest('[data-store]'); if (st) { fStore = st.dataset.store; ls.set('tg-store', fStore); renderMenu(); return; }
  const g = e.target.closest('[data-g]'); if (g) { const tr = $('#gTrack'); tr.scrollBy({ left: +g.dataset.g * tr.clientWidth, behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
  const zi = e.target.closest('[data-zoomi]'); if (zi && curP) { zImg.src = curP.images[+zi.dataset.zoomi].src; zImg.alt = curP.name; zoom.classList.remove('z'); zoom.hidden = false; $('#zoomX').focus(); return; }
  const z = e.target.closest('[data-zoom]'); if (z) { const p = byId[z.dataset.zoom]; zImg.src = imgOf(p).src; zImg.alt = p.name; zoom.classList.remove('z'); zoom.hidden = false; $('#zoomX').focus(); return; }
  const sb = e.target.closest('[data-s]'); if (sb) { sets = Math.max(1, Math.min(99, sets + +sb.dataset.s)); calc(); return; }
  const at = e.target.closest('[data-atab]'); if (at) { history.replaceState(null, '', at.dataset.atab === 'menu' ? '#ans-' + ansP : '#ans-' + at.dataset.atab); ansTab = at.dataset.atab; renderAnswers(); return; }
  const ap = e.target.closest('[data-ap]'); if (ap) { ansP = ap.dataset.ap; history.replaceState(null, '', '#ans-' + ansP); renderAnswers(); return; }
  const fq = e.target.closest('.fq-q'); if (fq) { fq.setAttribute('aria-expanded', fq.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); return; }
  const cp = e.target.closest('[data-copy]'); if (cp) { copyText(byId[cp.dataset.cp].recommend[+cp.dataset.copy]).then(ok => { toast(ok ? t('copied') : t('copyFail')); if (ok) { cp.classList.add('ok'); setTimeout(() => cp.classList.remove('ok'), 1400); } }); return; }
});
zImg.addEventListener('click', e => { const r = zImg.getBoundingClientRect(); zImg.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; zoom.classList.toggle('z'); });
$('#zoomX').addEventListener('click', () => { zoom.hidden = true; });
zoom.addEventListener('click', e => { if (e.target === zoom) zoom.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !zoom.hidden) zoom.hidden = true; });
let qt;
$('#q').addEventListener('input', e => { clearTimeout(qt); $('#qClear').hidden = !e.target.value; qt = setTimeout(() => { q = e.target.value.trim(); renderMenu(); }, 80); });
$('#qClear').addEventListener('click', () => { $('#q').value = ''; q = ''; $('#qClear').hidden = true; renderMenu(); $('#q').focus(); });
$('#lang').addEventListener('click', () => { lang = lang === 'th' ? 'en' : 'th'; ls.set('tg-lang', lang); applyLang(); });
addEventListener('hashchange', route);

applyLang();

}
