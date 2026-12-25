/* Floor plan section on a project page: 2D plan, site and direction, parking level, and the 3D model on request. */
{
const $ = i => document.getElementById(i), root = $('plan');
const hi = () => document.documentElement.lang == 'hi', T = (e, h) => hi() && h ? h : e;
let tab = 'floor', room = 'living', metres = false, furn = true, model = null, view3 = 'floor', eve = false, shown = false;
const INK = '#0d3229', SOFT = '#56685f', BRASS = '#dcb878', DEEP = '#86611f';
const P = PLAN, R = P.rooms, by = id => R.find(r => r.id == id);
const rect = (r, a) => `<rect x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" ${a}/>`;
const text = (s, x, y, f, o = '') => `<text x="${x}" y="${y}" font-size="${f}" text-anchor="middle" dominant-baseline="middle" ${o}>${s}</text>`;
const HALO = 'stroke="#fff" stroke-width=".55" paint-order="stroke" stroke-linejoin="round"';
const m1 = v => (v * .3048).toFixed(2);
const size = r => metres ? `${m1(r.w)} × ${m1(r.d)} m` : r.s, area = r => metres ? `${(r.a * .0929).toFixed(1)} sq m` : `${r.a} sq ft`;

// Walls, doors, windows, columns
const wall = ws => ws.flatMap(P.pieces).map(({ o, h, r }) => {
  if (!o) return rect(r, `fill="${INK}"`); const [x0, y0, x1, y1] = r; if (o.k == 'o') return '';
  if (o.k == 'd') { const L = o.b - o.a, a = o.g == 'a', S = o.w; let hx, hy, lx, ly, ex, ey;
    if (h) { hx = a ? x0 : x1; hy = S < 0 ? y0 : y1; lx = hx; ly = hy + S * L; ex = a ? x1 : x0; ey = hy; } else { hy = a ? y0 : y1; hx = S < 0 ? x0 : x1; ly = hy; lx = hx + S * L; ey = a ? y1 : y0; ex = hx; }
    const sw = ((lx - hx) * (ey - hy) - (ly - hy) * (ex - hx)) > 0 ? 1 : 0;
    return `<path d="M${hx} ${hy}L${lx} ${ly}A${L} ${L} 0 0 ${sw} ${ex} ${ey}" fill="none" stroke="${SOFT}" stroke-width=".07"/><path d="M${hx} ${hy}L${lx} ${ly}" stroke="${INK}" stroke-width=".2"/>`; }
  if (o.leaf) return `<path d="M${(x0 + x1) / 2} ${y0}V${y1}" stroke="${INK}" stroke-width=".16" stroke-dasharray=".5 .25"/>`;
  const c = o.s >= 8 ? '#b8c4be' : '#6fa3bd';
  return rect(r, 'fill="#fff"') + (h ? `<path d="M${x0} ${y0 + .08}H${x1}M${x0} ${y1 - .08}H${x1}" stroke="${INK}" stroke-width=".08"/><path d="M${x0} ${(y0 + y1) / 2}H${x1}" stroke="${c}" stroke-width=".17"/>` : `<path d="M${x0 + .08} ${y0}V${y1}M${x1 - .08} ${y0}V${y1}" stroke="${INK}" stroke-width=".08"/><path d="M${(x0 + x1) / 2} ${y0}V${y1}" stroke="${c}" stroke-width=".17"/>`);
}).join('');
const columns = P.cols.map(([x, y, w, d]) => rect([x, y, x + w, y + d], `fill="${INK}"`)).join('');
const stairs = P.steps.map(p => `<path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="#f1f4f2" stroke="#93a49b" stroke-width=".07"/>`).join('') + rect([22.43, 21.667, 27.53, 26.917], 'fill="#f1f4f2"') + '<path d="M22.43 21.667L27.53 26.917M27.53 21.667L22.43 26.917" stroke="#93a49b" stroke-width=".07"/>';
const TINT = { rug: '#efe8da', wood: '#cdb391', linen: '#fff', clay: '#dcb878', white: '#fff', sofa: '#dfe6e0', dark: '#8b9a92', stone: '#dde1de', steel: '#cfd6d2', leaf: '#a9c4a3' };
const things = list => [...list].sort((a, b) => a[5] - b[5]).map(q => rect(q.slice(1, 5), `rx="${q[0] == 'rug' || q[0] == 'dark' && q[6] > 1 && q[6] < 1.3 ? .5 : .22}" fill="${TINT[q[0]] || '#ddd'}" stroke="#9aa9a0" stroke-width=".06"`)).join('');
// N arrow: the drawing's compass puts north at 124 degrees clockwise from the top of the page
const compass = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="2.5" fill="#fff" stroke="${INK}" stroke-width=".1"/><g transform="rotate(124)"><path d="M0-2.2L.75 0H-.75Z" fill="${DEEP}"/><path d="M0 2.2L.75 0H-.75Z" fill="#c9d3ce"/></g>${[['N', 124], ['E', 214], ['S', 304], ['W', 34]].map(([c, a]) => { const t = a * Math.PI / 180; return text(T(c, { N: 'उ', E: 'पू', S: 'द', W: 'प' }[c]), 3.5 * Math.sin(t), -3.5 * Math.cos(t), f / k, `font-weight="${c == 'N' ? 700 : 500}" fill="${c == 'N' ? DEEP : SOFT}"`); }).join('')}</g>`;
const dimH = (a, b, y, s, f) => `<path d="M${a} ${y}H${b}M${a} ${y - .45}v.9M${b} ${y - .45}v.9" stroke="${SOFT}" stroke-width=".08"/>` + text(s, (a + b) / 2, y, f, `fill="${SOFT}" ${HALO.replace('.55', '1.1')}`);
const dimV = (a, b, x, s, f) => `<path d="M${x} ${a}V${b}M${x - .45} ${a}h.9M${x - .45} ${b}h.9" stroke="${SOFT}" stroke-width=".08"/>` + text(s, x, (a + b) / 2, f, `fill="${SOFT}" transform="rotate(-90 ${x} ${(a + b) / 2})" ${HALO.replace('.55', '1.1')}`);

function floor(e, W) {
  const vw = 38.4, f = Math.max(.86, 13 / (W / vw)), phone = W < 520, w = v => metres ? m1(v) + ' m' : null; e.setAttribute('viewBox', `-3 -1 ${vw} 55`);
  e.innerHTML = R.map(r => rect(r.box, `data-id="${r.id}" fill="${r.id == room ? '#f5ead3' : /bath/.test(r.id) ? '#e8efeb' : r.id == 'balcony' ? '#eef3ea' : '#fff'}"`)).join('') + rect([22.083, 17.79, 26.93, 21.292], 'fill="#f1f4f2"')
    + (furn ? `<g pointer-events="none">${things(P.furnF())}</g>` : '') + '<g pointer-events="none">' + stairs + wall(P.walls()) + columns + `<path d="M.1 39.8V43.27H18.3" fill="none" stroke="${INK}" stroke-width=".2"/>`
    + [[10.54, 1.35], [20.17, 1.35]].map(([x, y]) => text(T('Shaft', 'शाफ्ट'), x, y, Math.min(f * .8, 1.05), `fill="${SOFT}"`)).join('')
    + R.map(r => { const [x, y] = r.at, n = r.sh || r.n, b = r.id == room, two = /Common/.test(n) && !hi();
      const nm = two ? text('Common', x, y - f * .55, f * .95, `font-weight="600" ${HALO}`) + text('bath', x, y + f * .55, f * .95, `font-weight="600" ${HALO}`) : text(T(n, r.shh || r.h), x, y, f * (b ? 1.08 : 1), `font-weight="${b ? 700 : 600}" ${r.v ? `transform="rotate(-90 ${x} ${y})"` : ''} ${HALO}`);
      return nm + (/bath|balcony/.test(r.id) || (phone && r.id == 'kitchen') ? '' : text(size(r), x, y + f * 1.3, f * .92, `fill="${SOFT}" ${HALO}`)); }).join('')
    + text(T('Stairs', 'सीढ़ियां'), 28.2, 15.8, f * .9, `fill="${SOFT}" ${HALO.replace('#fff', '#f1f4f2')}`) + text(T('Lift', 'लिफ्ट'), 24.98, 24.3, f * .9, `fill="${SOFT}" ${HALO.replace('#fff', '#f1f4f2')}`)
    + `<path d="M21.2 19.55h-2.3m.9-.6l-.9.6l.9.6" fill="none" stroke="${DEEP}" stroke-width=".22"/>` + text(T('Main door', 'मुख्य दरवाज़ा'), 18.6 - f * 2.6, 19.55, f * .92, `fill="${DEEP}" font-weight="600" ${HALO}`)
    + dimH(0, P.PW, 44.8, w(P.PW) || '32′10″', f * .92) + dimV(0, P.FD, -1.8, w(P.FD) || '43′4″', f * .92)
    + `<path d="M12 47.2v3m-.7-.9l.7.9l.7-.9" fill="none" stroke="${DEEP}" stroke-width=".22"/>` + text(T('Front, facing north-east', 'सामने का हिस्सा, उत्तर-पूर्व मुखी'), 12, 51.2, f, `font-weight="600" fill="${DEEP}"`) + text(T('Road, then the park', 'सड़क, फिर पार्क'), 12, 51.2 + f * 1.35, f * .92, `fill="${SOFT}"`) + '</g>' + compass(29, 49.6, .82, f * .95);
}
function site(e, W) {
  const vw = 74, f = Math.max(1.35, 13 / (W / vw)); e.setAttribute('viewBox', `-20.6 -13 ${vw} 88`); const cx = 16.4, cy = 21.7, q = (a, r) => { const t = a * Math.PI / 180; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; };
  const E = q(214, 33), S = q(304, 33), Wt = q(34, 33);
  e.innerHTML = rect([-20.6, 44.3, 53.4, 57.4], 'fill="#e4e8e6"') + rect([-20.6, 57.4, 53.4, 75], 'fill="#dfeadb"') + [-16, -8, 1, 10, 19, 28, 37, 46].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 71.5 : 69.8}" r="2.9" fill="#a9c4a3"/>`).join('')
    + `<path d="M-20 50.9H53" stroke="#fff" stroke-width=".35" stroke-dasharray="2.4 1.8"/>` + rect([0, 0, P.PW, P.FD], `fill="${INK}"`) + rect([1.2, 40.2, 17.4, P.FD], 'fill="#2f5a4d"') + rect([21.7, 14.2, 32.4, 27], `fill="none" stroke="${BRASS}" stroke-width=".2"`)
    + text(T('The Arches', 'द आर्चेज़'), 11, 19, f * 1.35, 'fill="#fff" class="ser"') + text(T('120 sq m plot', '120 वर्ग मीटर प्लॉट'), 11, 19 + f * 1.7, f, 'fill="#c6d8d0"') + text(T('Stairs, lift', 'सीढ़ी, लिफ्ट'), 27, 20.6, f * .86, 'fill="#c6d8d0"') + text(T('Balcony', 'बालकनी'), 9.3, 41.9, f * .9, 'fill="#fff"')
    + `<path d="M${E}A33 33 0 0 1 ${Wt}" fill="none" stroke="${BRASS}" stroke-width=".35" stroke-dasharray="1.2 .9"/>` + [E, S, Wt].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[1.9, 1.5, 1.9][i]}" fill="${['#f3c76a', '#fbe3ab', '#d98d4e'][i]}"/>`).join('')
    + text(T('Sunrise', 'सूर्योदय'), E[0] - 8.6, E[1] - 3.4, f, `font-weight="600" fill="${DEEP}" ${HALO.replace('.55', '.9')}`) + text(T('East', 'पूर्व'), E[0] - 8.6, E[1] - 3.4 + f * 1.25, f * .9, `fill="${SOFT}"`) + text(T('Midday', 'दोपहर'), S[0] - 4, S[1] - 6 - f * 1.2, f, `font-weight="600" fill="${DEEP}"`) + text(T('South', 'दक्षिण'), S[0] - 4, S[1] - 6, f * .9, `fill="${SOFT}"`) + text(T('Sunset', 'सूर्यास्त'), Wt[0] + 9.2, Wt[1] - .8, f, `font-weight="600" fill="${DEEP}"`) + text(T('West', 'पश्चिम'), Wt[0] + 9.2, Wt[1] - .8 + f * 1.25, f * .9, `fill="${SOFT}"`)
    + text(T(metres ? 'Road, 4 m wide' : 'Road, 4 m (13′) wide', 'सड़क, 4 मीटर चौड़ी'), 34, 47.9, f, `fill="${INK}"`) + text(T('Park', 'पार्क'), 16.4, 62.4, f * 1.7, `fill="${INK}" class="ser"`) + `<path d="M16.4 45v3.6m-1-1.2l1 1.2l1-1.2" fill="none" stroke="${DEEP}" stroke-width=".4"/>` + text(T('Faces north-east', 'उत्तर-पूर्व मुखी'), 16.4, 53.8, f, `font-weight="600" fill="${DEEP}"`) + compass(44.4, 34, 1.5, f);
}
function stilt(e, W) {
  const vw = 38.4, f = Math.max(.86, 13 / (W / vw)); e.setAttribute('viewBox', `-3 -1 ${vw} 51`);
  const car = (x, y) => `<g transform="translate(${x} ${y})"><rect width="5.7" height="13.6" rx="1.5" fill="#cfd8d3" stroke="#8b9a92" stroke-width=".1"/><rect x=".7" y="3.2" width="4.3" height="6.6" rx=".9" fill="#eef2f0" stroke="#8b9a92" stroke-width=".08"/><path d="M.9 10.6h3.9M1 2.6h3.7" stroke="#8b9a92" stroke-width=".12"/></g>`;
  e.innerHTML = rect([0, 0, P.PW, P.PD], 'fill="#f6f8f7"') + car(1.9, 23.4) + car(9.7, 23.4) + stairs + wall(P.swalls()) + columns + `<path d="M0 39.4H32.8" stroke="${BRASS}" stroke-width=".18" stroke-dasharray=".8 .5"/>`
    + text(T('Covered parking', 'कवर्ड पार्किंग'), 10.5, 10, f * 1.1, `font-weight="600"`) + text(T(metres ? '2.90 m clear height' : '9′6″ clear height', 'साफ ऊंचाई 9′6″'), 10.5, 10 + f * 1.4, f * .92, `fill="${SOFT}"`) + text(T('Stairs', 'सीढ़ियां'), 28.2, 15.8, f * .9, `${HALO}`) + text(T('Lift', 'लिफ्ट'), 24.98, 24.3, f * .9, HALO) + text(T('Toilet', 'टॉयलेट'), 30.4, 25.4, f * .9, `transform="rotate(-90 30.4 25.4)" ${HALO}`)
    + text(T('Entrance hall', 'प्रवेश हॉल'), 25.2, 33.5, f, `font-weight="600"`) + dimH(0, P.PW, 41.4, metres ? '10.01 m' : '32′10″', f * .92) + dimV(0, P.PD, -1.8, metres ? '12.00 m' : '39′4″', f * .92) + text(T('Gates open to the road, north-east', 'गेट सड़क की ओर, उत्तर-पूर्व'), 13, 45.4, f, `font-weight="600" fill="${DEEP}"`) + compass(29.6, 45.8, .72, f * .9);
}
const CAP = {
  floor: ['Tap a room. All four floors have this same layout.', 'किसी कमरे पर टैप करें। चारों मंज़िलों का नक्शा एक जैसा है।'],
  site: ['The front looks north-east across the road to the park, so the morning sun reaches the front rooms and the balcony.', 'सामने का हिस्सा उत्तर-पूर्व में सड़क के पार पार्क को देखता है, इसलिए सुबह की धूप सामने के कमरों और बालकनी तक आती है।'],
  stilt: ['Ground level, under the building. Cars are shown for scale. Ask us which space comes with your floor.', 'इमारत के नीचे ज़मीन का स्तर। गाड़ियां पैमाने के लिए हैं। आपके फ्लोर के साथ कौन सी जगह मिलेगी, हमसे पूछें।'],
  model: ['Drag to turn it and pinch to zoom. Furniture is for scale.', 'घुमाने के लिए खींचें, ज़ूम के लिए पिंच करें। फर्नीचर पैमाने के लिए है।'] };
const DRAW = { floor, site, stilt };
function info() {
  const r = by(room), b = $('pr'); b.hidden = tab == 'site' || tab == 'stilt' || (tab == 'model' && view3 != 'floor'); if (!r) return;
  $('prn').textContent = T(r.n, r.h); $('prs').textContent = `${size(r)}, ${T(area(r), metres ? (r.a * .0929).toFixed(1) + ' वर्ग मीटर' : r.a + ' वर्ग फुट')}`; $('prz').textContent = T(...r.z); $('pro').textContent = T(...r.o);
  $('prt').dataset.room = r.id; $('prt').textContent = T('Stand in this room', 'इस कमरे में खड़े हों');
  $('rl2').textContent = ''; for (const x of R) { const l = document.createElement('li'), a = document.createElement('button'); a.setAttribute('aria-pressed', x.id == room); for (const t of [T(x.n, x.h), size(x), metres ? (x.a * .0929).toFixed(1) : x.a]) { const s = document.createElement('span'); s.textContent = t; a.append(s); } a.onclick = () => pickRoom(x.id, true); l.append(a); $('rl2').append(l); }
  $('ru').textContent = metres ? T('sq m', 'वर्ग मीटर') : T('sq ft', 'वर्ग फुट');
  $('rt2').textContent = metres ? T('Rooms 104.8 sq m, balcony 6.1 sq m', 'कमरे 104.8, बालकनी 6.1 वर्ग मीटर') : T('Rooms 1,128 sq ft, balcony 66 sq ft', 'कमरे 1,128, बालकनी 66 वर्ग फुट');
}
function draw() {
  if (!shown) return; const e = $('psvg'), three = tab == 'model';
  document.querySelectorAll('#ptabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == tab)); $('p3').hidden = !three; e.style.display = three ? 'none' : ''; $('p3v').hidden = !three; $('pfu').hidden = tab == 'site' || tab == 'stilt'; $('pun').hidden = three;
  $('pfu').setAttribute('aria-pressed', furn); $('pfu').textContent = T('Furniture', 'फर्नीचर'); $('pun').textContent = metres ? T('Show in feet', 'फुट में देखें') : T('Show in metres', 'मीटर में देखें'); $('pcap').textContent = T(...CAP[tab]);
  document.querySelectorAll('#p3v [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v == view3)); $('pev').hidden = view3 != 'all'; $('pev').setAttribute('aria-pressed', eve); $('pab').hidden = view3 == 'all' || view3 == 'apart';
  if (!three) { DRAW[tab](e, e.clientWidth || 340); e.setAttribute('aria-label', T(...CAP[tab])); } info();
  document.querySelectorAll('#p3l [data-id]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id == room));
}
function pickRoom(id, fromList) { room = id; if (fromList && tab != 'floor' && tab != 'model') tab = 'floor'; draw(); }
$('psvg').onclick = e => { const id = e.target.dataset && e.target.dataset.id; if (tab == 'floor' && id) pickRoom(id); };
const script = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
async function open3() {
  if (model || $('p3').dataset.busy) return; $('p3').dataset.busy = 1; $('p3m').textContent = T('Loading the 3D model…', '3D मॉडल खुल रहा है…'); $('p3m').hidden = false;
  try { await script('three.min.js'); await script('OrbitControls.js'); await script('model.js'); model = startModel($('p3'), $('p3l'), pickRoom, T); model.show(view3); $('p3m').hidden = true; draw(); }
  catch (e) { $('p3m').textContent = T('The 3D model could not open on this phone. The 2D plan has everything.', 'इस फोन पर 3D मॉडल नहीं खुला। 2D नक्शे में सब कुछ है।'); } delete $('p3').dataset.busy;
}
$('ptabs').onclick = e => { const t = e.target.dataset.t; if (t) { tab = t; draw(); if (t == 'model') open3(); } };
$('p3v').onclick = e => { const v = e.target.dataset.v; if (v && model) { view3 = v; model.show(v); draw(); } };
$('pfu').onclick = () => { furn = !furn; if (model) model.furniture(furn); draw(); }; $('pun').onclick = () => { metres = !metres; draw(); };
$('pev').onclick = () => { eve = !eve; if (model) model.evening(eve); $('p3').dataset.eve = eve; draw(); }; $('pab').onclick = () => model && model.above(); $('pzi').onclick = () => model && model.zoom(.8); $('pzo').onclick = () => model && model.zoom(1.25);
let lw = 0; const ro = new ResizeObserver(() => { const w = $('psvg').clientWidth; if (w && w != lw) { lw = w; draw(); } }); ro.observe($('psvg'));
window.drawPlan = on => { shown = on; root.hidden = !on; if (on) { if (model) model.words(); draw(); } };
if (window.planWanted) drawPlan(true);
}
