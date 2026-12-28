/*
 * The eight UI principles (references/ui-core.md §1) measured on the rendered page by render_check.js.
 * Returns eight rows (a ninth, 'alive', on product screens at desktop width) { n, name, state: 'ok' | 'LOOK' | 'n/a', why }. LOOK is a prompt to inspect the
 * screenshot, never a failure: the numbers find common faults, they do not measure beauty.
 * Needs scripts/_color.js injected first. compNotes = notes from _composition.js (owner of the measure check).
 * The page is scrolled to sample colour areas and returned to the top.
 */
module.exports = async function principles({ compNotes = [] } = {}) {
  const C = window.__uxuiColor;
  if (!C) throw new Error('_principles.js needs _color.js injected first');
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const rows = [];
  const add = (n, name, bad, why, na) => rows.push({ n, name, state: na ? 'n/a' : bad ? 'LOOK' : 'ok', why });
  const app = !!document.querySelector('aside, [class*=sidebar], [class*=side-nav], [data-app-shell], [role=grid]')
    || (!document.querySelector('footer') && !!document.querySelector('table, [role=tablist], [role=listbox], input[type=search]'))
    || /noindex/i.test((document.querySelector('meta[name=robots]') || {}).content || '');
  const vis = e => { const b = e.getBoundingClientRect(), s = getComputedStyle(e); return b.width > 2 && b.height > 2 && b.right > 0 && b.left < vw && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.05 && !/rect\(0|inset\(50%\)/.test(s.clip + ' ' + s.clipPath); };
  const sel = e => `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''}`;
  const own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim().length > 0);
  const every = [...document.querySelectorAll('body *')].filter(e => !e.closest('svg,script,style,noscript,template') && vis(e));
  const texts = every.filter(e => own(e) && !/^(OPTION|SCRIPT|STYLE)$/.test(e.tagName));
  const px = e => parseFloat(getComputedStyle(e).fontSize);
  const top = e => e.getBoundingClientRect().top + scrollY;
  const first = texts.filter(e => top(e) < vh);
  const rgba = c => C.canvasRGBA(c);
  const bgOf = e => {
    const layers = [];
    for (let p = e; p; p = p.parentElement) {
      if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(p.tagName)) return null;
      const s = getComputedStyle(p); if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor); if (c[3] > 0) layers.push(c); if (c[3] >= 0.99) break;
    }
    return layers.reverse().reduce((under, t) => C.over(t, under), [255, 255, 255, 1]);
  };

  // 1 Contrast
  const low = [];
  let checked = 0;
  for (const e of texts.slice(0, 600)) {
    if (e.closest(':disabled,[aria-disabled=true],[aria-hidden=true]')) continue;
    const bg = bgOf(e); if (!bg) continue; checked++;
    const s = getComputedStyle(e), size = px(e), big = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
    const cr = C.contrast(C.over(rgba(s.color), bg), bg);
    if (cr < (big ? 3 : 4.5)) low.push(`${sel(e)} ${cr.toFixed(1)}:1`);
  }
  add(1, 'contrast', low.length, low.length ? `${low.length} text element(s) under the floor: ${low.slice(0, 3).join(', ')}` : `${checked} text elements at or above the floor`, !checked);

  // 2 Hierarchy: focal size against body, rivals at the top size, filled primaries, tinted tags
  const weight = {}; texts.forEach(e => { const k = Math.round(px(e)); weight[k] = (weight[k] || 0) + e.innerText.length; });
  const body = +(Object.entries(weight).sort((a, b) => b[1] - a[1])[0] || [16])[0];
  const maxF = first.length ? Math.max(...first.map(px)) : 0, ratio = maxF / body;
  const rivals = new Set(first.filter(e => px(e) >= maxF * 0.95).map(e => e.closest('h1,h2') || e)).size; // spans of one headline count once
  const btns = every.filter(e => top(e) < vh && e.matches('button,a,[role=button],input[type=submit]') && !e.closest(':disabled,nav,[role=tablist]'));
  const filled = btns.filter(e => { const s = getComputedStyle(e), c = rgba(s.backgroundColor), b = e.getBoundingClientRect(); const under = bgOf(e.parentElement); return c[3] > 0.9 && under && b.height >= 28 && b.width >= 56 && C.contrast(c, under) >= 3; });
  const tags = every.filter(e => { if (top(e) >= vh || e.matches('button,a,input') || !(e.innerText || '').trim() || e.innerText.length > 28) return false; const s = getComputedStyle(e), b = e.getBoundingClientRect(), c = rgba(s.backgroundColor); return b.height <= 30 && b.width < 180 && parseFloat(s.borderRadius) >= 4 && c[3] > 0.05 && Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > 12; });
  const h = [], floor = app ? 1.6 : 2.4;
  if (ratio < floor) h.push(`largest type ${Math.round(maxF)}px is only ${ratio.toFixed(1)}× body ${body}px`);
  if (rivals >= (app ? 6 : 3)) // a KPI strip of 3–5 equal figures is normal in product UI
    h.push(`${rivals} elements share the largest size`);
  if (filled.length > 2) h.push(`${filled.length} filled buttons on the first screen`);
  if (tags.length > (app ? 12 : 5)) h.push(`${tags.length} tinted tags on the first screen`);
  add(2, 'hierarchy', h.length, h.join('; ') || `focal type ${Math.round(maxF)}px = ${ratio.toFixed(1)}× body`, !first.length);

  // 3 Whitespace: spread of the vertical gaps between stacked siblings
  const gaps = [];
  for (const p of [document.body, ...every]) {
    const kids = [...p.children].filter(k => vis(k) && !/^(absolute|fixed|sticky)$/.test(getComputedStyle(k).position));
    for (let i = 1; i < kids.length; i++) {
      const a = kids[i - 1].getBoundingClientRect(), b = kids[i].getBoundingClientRect();
      let g = b.top - a.bottom; if (g < 0 || a.right < b.left || b.right < a.left) continue;
      if (kids[i].matches('section,footer') || kids[i - 1].matches('section')) g += parseFloat(getComputedStyle(kids[i - 1]).paddingBottom) + parseFloat(getComputedStyle(kids[i]).paddingTop);
      if (g >= 2 && g <= 400) gaps.push(g);
    }
  }
  gaps.sort((a, b) => a - b);
  const q = f => gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * f))];
  const spread = gaps.length ? q(0.95) / q(0.25) : 0;
  add(3, 'whitespace', spread < 3, `gaps run ${Math.round(q(0.25) || 0)}–${Math.round(q(0.95) || 0)}px (${spread.toFixed(1)}×)${spread < 3 ? '; use three bands, each 2–3× the last' : ''}`, gaps.length < 8);

  // 4 Proximity: a heading belongs to what follows it
  const loose = []; let heads = 0;
  for (const e of every.filter(e => /^H[2-4]$/.test(e.tagName))) {
    const p = e.previousElementSibling, n = e.nextElementSibling; if (!p || !n || !vis(p) || !vis(n)) continue;
    const b = e.getBoundingClientRect(), up = b.top - p.getBoundingClientRect().bottom, down = n.getBoundingClientRect().top - b.bottom;
    if (up < 0 || down < 0 || p.getBoundingClientRect().height < 8) continue; heads++;
    if (up < down * 1.5 && !(up < 16 && px(p) < px(e))) loose.push(`${sel(e)} ${Math.round(up)}px above / ${Math.round(down)}px below`);
  }
  add(4, 'proximity', loose.length, loose.length ? `heading not closer to its own content: ${loose.slice(0, 3).join(', ')}` : `${heads} heading(s) sit with their content`, !heads);

  // 5 Alignment: left edges, card bottoms in a row
  const edges = compNotes.filter(x => /distinct text left edges/.test(x));
  const ragged = [];
  for (const p of every) {
    if (!/grid|flex/.test(getComputedStyle(p).display) || p.children.length < 2 || p.children.length > 8) continue;
    const cards = [...p.children].filter(k => { const s = getComputedStyle(k), b = k.getBoundingClientRect(); return b.width > 120 && b.height > 60 && (s.borderTopWidth !== '0px' || s.boxShadow !== 'none' || rgba(s.backgroundColor)[3] > 0.05); });
    if (cards.length < 2 || cards.length !== p.children.length) continue;
    const bs = cards.map(k => k.getBoundingClientRect());
    if (bs.every(b => Math.abs(b.top - bs[0].top) < 2) && Math.max(...bs.map(b => b.bottom)) - Math.min(...bs.map(b => b.bottom)) > 3) ragged.push(sel(p));
  }
  add(5, 'alignment', edges.length || ragged.length, [...edges, ragged.length ? `cards in a row end at different heights: ${ragged.slice(0, 3).join(', ')}` : ''].filter(Boolean).join('; ') || 'edges and card rows line up');

  // 6 Line length: owned by _composition.js
  const wide = compNotes.filter(x => /past the measure/.test(x));
  add(6, 'line length', wide.length, wide[0] || 'no paragraph past the measure', !every.some(e => e.tagName === 'P'));

  // 7 Consistency: how many versions of the same decision
  const uniq = a => [...new Set(a)];
  const sizes = uniq(texts.map(e => Math.round(px(e)))).sort((a, b) => a - b);
  const fams = uniq(texts.map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase()));
  const radii = uniq(every.filter(e => { const s = getComputedStyle(e); return rgba(s.backgroundColor)[3] > 0.05 || s.borderTopWidth !== '0px'; }).map(e => { const s = getComputedStyle(e).borderTopLeftRadius, r = parseFloat(s), b = e.getBoundingClientRect(); return /%/.test(s) || r >= Math.min(b.width, b.height) / 2 - 1 ? 0 : Math.round(r); })).filter(Boolean);
  const heights = uniq(btns.filter(e => rgba(getComputedStyle(e).backgroundColor)[3] > 0.9 || getComputedStyle(e).borderTopWidth !== '0px').map(e => Math.round(e.getBoundingClientRect().height / 2) * 2));
  const c = [];
  if (sizes.length > 8) c.push(`${sizes.length} type sizes (${sizes.join('/')})`);
  if (fams.length > 3) c.push(`${fams.length} typefaces`);
  if (radii.length > 4) c.push(`${radii.length} corner radii (${radii.sort((a, b) => a - b).join('/')})`);
  if (heights.length > 4) c.push(`${heights.length} button heights`);
  add(7, 'consistency', c.length, c.join('; ') || `${sizes.length} type sizes, ${fams.length} typeface(s), ${radii.length} radii`);

  // 8 60-30-10: background area by colour, sampled on a grid over up to 8 screens. Pictures are the "30", not a colour.
  const count = {}; let n = 0, pic = 0; const back = scrollY, docH = document.documentElement.scrollHeight;
  for (let s = 0; s < 8 && s * vh < docH; s++) {
    scrollTo({ top: s * vh, behavior: 'instant' });
    await new Promise(r => requestAnimationFrame(r));
    const y0 = s * vh - scrollY; // the last screen overlaps the one before: sample only its new part
    for (let y = y0 + 12; y < vh; y += 24) for (let x = 12; x < vw; x += 24) {
      const e = document.elementFromPoint(x, y); if (!e) continue; n++;
      if (/^(svg|path|rect|circle|g|line|polygon|ellipse)$/i.test(e.tagName)) { const b = (e.closest('svg') || e).getBoundingClientRect(); if (b.width > 120) { pic++; continue; } }
      const bg = bgOf(e); if (!bg) { pic++; continue; }
      const k = bg.slice(0, 3).map(v => Math.round(v / 8) * 8).join(','); count[k] = (count[k] || 0) + 1;
    }
  }
  scrollTo({ top: back, behavior: 'instant' });
  const tones = Object.entries(count).map(([k, v]) => ({ rgb: k.split(',').map(Number), share: v / n })).sort((a, b) => b.share - a.share);
  const dist = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  const groups = []; for (const t of tones) { const g = groups.find(g => dist(g.rgb, t.rgb) <= 24); if (g) g.share += t.share; else groups.push({ ...t }); }
  groups.sort((a, b) => b.share - a.share);
  const loud = groups.filter(g => Math.max(...g.rgb) - Math.min(...g.rgb) >= 90);
  const pct = v => Math.round(v * 100), hex = g => '#' + g.rgb.map(v => Math.min(255, v).toString(16).padStart(2, '0')).join('');
  const lead = groups[0] ? groups[0].share : 0, second = pic / Math.max(n, 1) + groups.slice(1).reduce((a, g) => a + g.share, 0);
  const cc = [], accent = loud.filter(g => g.share < 0.2).reduce((a, g) => a + g.share, 0);
  if (second < (app ? 0.05 : 0.12)) cc.push(`one tone covers ${pct(lead)}%: no second tone or picture to carry the 30`);
  if (accent > 0.12) cc.push(`saturated accents cover ${pct(accent)}% (aim ≤ 10)`);
  add(8, '60-30-10', cc.length, `${cc.length ? cc.join('; ') + ' — ' : ''}${groups.slice(0, 3).map(g => `${hex(g)} ${pct(g.share)}%`).join(', ')}, pictures ${pct(pic / Math.max(n, 1))}%, accent ${pct(accent)}%`, n < 100);

  // 9 Alive (product screens, desktop): forms of evidence on the first screen, ui-core.md §3b
  if (app && vw >= 1024) {
    const seen = e => vis(e) && top(e) < vh, svgs = [...document.querySelectorAll('svg')].filter(seen);
    const box = e => e.getBoundingClientRect(), marks = s => s.querySelectorAll('path,polyline,line,rect,circle').length;
    const label = e => `${typeof e.className === 'string' ? e.className : ''} ${e.getAttribute('data-form') || ''}`;
    const mainW = Math.max(0, ...[...document.querySelectorAll('main, [role=main]')].filter(vis).map(e => box(e).width)) || vw;
    // shapes, not class names: thin filled bar, round initials, repeated rows, a board of like tiles
    const bar = e => { const b = box(e), c = e.firstElementChild; return b.height >= 3 && b.height <= 14 && b.width >= 40 && b.width < 700 && c && !e.textContent.trim() && box(c).height >= b.height - 2 && box(c).width < b.width - 1; };
    const face = e => { const b = box(e), t = e.textContent.trim(); return e.childElementCount === 0 && t.length >= 1 && t.length <= 3 && !/\d/.test(t) && b.width >= 20 && b.width <= 56 && Math.abs(b.width - b.height) <= 2 && parseFloat(getComputedStyle(e).borderTopLeftRadius) >= 6; };
    const shown9 = every.filter(seen);
    const likes = (n, ok) => shown9.some(p => { const k = [...p.children].filter(c => seen(c) && ok(box(c))); return k.length >= n && new Set(k.map(c => c.tagName + '|' + Math.round(box(c).width / 4))).size <= 2; });
    const listRows = likes(4, b => b.width >= 240 && b.height >= 36 && b.height <= 120), tiles = likes(10, b => b.width >= 16 && b.width <= 120 && b.height >= 16 && b.height <= 120);
    const forms = {
      trend: svgs.some(s => box(s).width >= 48 && box(s).width < 260 && box(s).height >= 16 && box(s).height < 90 && s.querySelector('path,polyline')),
      chart: svgs.some(s => box(s).width >= 260 && box(s).height >= 90 && marks(s) >= 4) || tiles || every.some(e => seen(e) && /chart|map|timeline|board/i.test(label(e)) && box(e).width >= 260),
      table: every.some(e => seen(e) && e.matches('table,[role=grid]') && e.querySelectorAll('tr,[role=row]').length >= 4) || listRows,
      progress: every.some(e => seen(e) && (e.matches('progress,meter,[role=progressbar],[role=meter]') || /progress|meter|\bsteps?\b/i.test(label(e)) || bar(e))),
      people: every.filter(e => seen(e) && (/avatar/i.test(label(e)) || face(e))).length >= 2,
      activity: every.some(e => seen(e) && /feed|activity|history/i.test(label(e))),
    };
    const has = Object.keys(forms).filter(k => forms[k]), miss = Object.keys(forms).filter(k => !forms[k]);
    // overview 4, queue (a table or list leads, no chart or map) 3, form or single decision n/a
    const fields = every.filter(e => seen(e) && e.matches('input:not([type=search]):not([type=checkbox]):not([type=radio]):not([type=hidden]),select,textarea')).length;
    const isForm = !forms.table && !forms.chart && fields >= 3, queue = forms.table && (!forms.chart || !!document.querySelector('main [aria-selected=true]:not([role=tab]), main [aria-current=true]'));
    const need = queue ? 3 : 4;
    add(9, 'alive', has.length < need, `${has.length} of ${need} forms of evidence on the first screen: ${has.join(', ') || 'none'}${has.length < need ? `; missing ${miss.join(', ')}` : ''}`, isForm || mainW < 720); // a phone app viewed wide is judged by §3c, by eye
  }
  return rows;
};
