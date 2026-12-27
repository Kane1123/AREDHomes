/* How the site works. You should not need to change this file: use site.js. */
{
const $ = i => document.getElementById(i), all = (s, r = document) => [...r.querySelectorAll(s)];
const C = window.ARED, P = C.projects;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
let hi = false; try { hi = localStorage.getItem('ared-lang') == 'hi'; } catch (e) {}
const T = (e, h) => hi && h ? h : e;

// WhatsApp links. ?from=instagram in the address is passed on, so you know where a lead came from.
const from = (new URLSearchParams(location.search).get('from') || '').replace(/[^\w-]/g, '').slice(0, 30);
const wa = m => 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(m + (from ? ' (ref: ' + from + ')' : ''));
const link = (a, m, any) => { a.href = any ? 'https://wa.me/?text=' + encodeURIComponent(m) : C.whatsapp ? wa(m) : C.office.map; a.target = '_blank'; a.rel = 'noopener'; };
all('.wa').forEach(a => link(a, 'Hi ARED, I would like to know more about your homes in Rohini.'));

// Phone-sized copies exist for these pictures. Any other picture is used as it is.
const SIZES = {"regent-evening": [640, 1080], "regent-day": [640, 1080], "regent-detail": [640, 960], "regent-entrance": [640, 960], "arches-day": [640, 1080, 1440], "arches-evening": [640, 1080, 1440], "bath": [640, 1080, 1600], "bedroom": [640, 1080, 1600], "dining": [640, 1080, 1600], "kitchen": [640, 1080, 1600], "living": [640, 1080, 1600], "modern-bedroom": [640, 1080, 1600], "modern-living": [640, 1080, 1600], "walnut-bedroom": [640, 1080, 1600], "walnut-living": [640, 1080, 1600]};
const src = (m, u, sizes) => { const n = u.replace(/^img\/|\.jpg$/g, ''), v = SIZES[n]; if (v) { m.sizes = sizes; m.srcset = v.map(w => `${n}-${w}.webp ${w}w`).join(', '); } m.decoding = 'async'; m.src = u; };

// The three looks, shared by the home page and project pages
const LOOKS = [
  ['Royal ivory', 'रॉयल आइवरी', 'linear-gradient(90deg,#efe6d8 50%,#0f4a3d 0)', 'living.jpg', 'bedroom.jpg'],
  ['Dark walnut', 'डार्क वॉलनट', 'linear-gradient(90deg,#4a2a18 50%,#7d2c3c 0)', 'walnut-living.jpg', 'walnut-bedroom.jpg'],
  ['Light modern', 'लाइट मॉडर्न', 'linear-gradient(90deg,#f4f3ef 50%,#9db39a 0)', 'modern-living.jpg', 'modern-bedroom.jpg']];
let look = 0, bed = 0;
const pics = (box, room) => LOOKS.forEach((l, i) => { const m = new Image(); m.loading = 'lazy'; m.dataset.u = l[3 + room]; m.alt = l[0] + (room ? ' bedroom' : ' living and dining room'); m.dataset.k = i + '' + room; if (!room) m.style.objectPosition = '64% 50%'; else m.style.objectPosition = '36% 50%'; box.append(m); });
all('.arch.x').forEach(b => pics(b, +b.dataset.room));
pics($('stage'), 0); pics($('stage'), 1); all('#stage img').forEach(m => m.style.objectPosition = '');
// Only the look on show is loaded. The rest follow when the reader gets near.
const fill = m => { if (m.dataset.u && !m.src) src(m, m.dataset.u, m.closest('#stage') ? '(max-width:900px) 160vw, 92vw' : '(max-width:900px) 118vw, 50vw'); };
const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { all('img', e.target).forEach(m => { m.loading = 'eager'; fill(m); }); near.unobserve(e.target); } }), { rootMargin: '300px' });
all('.arch.x,#stage').forEach(b => near.observe(b));
function drawLook() {
  all('.pick').forEach(p => { if (!p.children.length) LOOKS.forEach((l, i) => { const b = el('button'), s = el('i'); s.style.background = l[2]; b.append(s, el('span')); b.onclick = () => { look = i; drawLook(); }; p.append(b); });
    [...p.children].forEach((b, i) => { b.setAttribute('aria-pressed', i == look); b.lastChild.textContent = T(LOOKS[i][0], LOOKS[i][1]); }); });
  all('.arch.x img').forEach(m => { const on = m.dataset.k[0] == look; if (on) fill(m); m.classList.toggle('on', on); m.setAttribute('aria-hidden', !on); });
  all('#stage img').forEach(m => { const on = m.dataset.k == look + '' + bed; if (on) fill(m); m.classList.toggle('on', on); m.setAttribute('aria-hidden', !on); });
  $('rm').textContent = bed ? T('Show the living room', 'लिविंग रूम देखें') : T('Show the bedroom', 'बेडरूम देखें');
  link($('ls'), `Hi ARED, I like the "${LOOKS[look][0]}" look${now ? ' for ' + now.name + ', ' + now.sector : ''}. Please tell me more.`);
}
$('rm').onclick = () => { bed = 1 - bed; drawLook(); };

// Projects: equal cards, with a filter on the home page and groups by type on the projects page
const TYPES = { 'Low-rise': 'लो-राइज़', 'High-rise': 'हाई-राइज़', 'Commercial': 'कमर्शियल' };
const TONES = [['#0d3229', '#dcb878', '#17453a'], ['#e6ece4', '#0d3229', '#fbfcfa'], ['#d9bd8b', '#0d3229', '#ead7b4'], ['#24483f', '#f0e2c4', '#33594f'], ['#efe7d9', '#86611f', '#fffaf1'], ['#8fa699', '#0d3229', '#b4c5bb'], ['#0d3229', '#e8eee9', '#1d4a3f']];
// Drawings for projects without a picture: stilt plus four floors, or a pair of towers
function art(p) {
  const n = P.filter(x => !x.image).indexOf(p), [bg, ink, wall] = TONES[n % TONES.length], hr = p.type == 'High-rise'; let o = '';
  const R = (x, y, w, h, f = 'none', r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  if (hr) {
    for (const [x, w, top] of n % 2 ? [[92, 96, 190], [200, 116, 84]] : [[96, 120, 70], [228, 82, 176]]) {
      o += R(x, top, w, 440 - top, wall) + R(x + w * .3, top - 16, w * .4, 16, wall);
      for (let y = top + 14; y < 415; y += 17) o += `<path d="M${x} ${y}h${w}"/>` + R(x + 10, y + 4, w * .3, 9, bg) + R(x + w - 10 - w * .3, y + 4, w * .3, 9, bg);
    }
  } else {
    const x = 96, w = 208, f = 64, top = 132, k = n % 5; o += R(x, top, w, f * 4, wall) + R(x - 8, top - 14, w + 16, 14, wall);
    for (let i = 0; i < 4; i++) { const y = top + i * f; if (i) o += `<path d="M${x} ${y}h${w}"/>`;
      if (k == 0) o += [0, 1, 2].map(j => `<path fill="${bg}" d="M${x + 18 + j * 62} ${y + 64}v-32a24 24 0 0 1 48 0v32"/>`).join('');
      if (k == 1) o += R(x + 14, y + 14, 112, 36, bg) + R(x + 144, y + 8, 48, 56, bg) + `<path d="M${x + 70} ${y + 14}v36M${x + 168} ${y + 8}v56"/>`;
      if (k == 2) o += R(x + 16, y + 10, 76, 54, bg) + R(x + 116, y + 10, 76, 54, bg) + `<path d="M${x + 16} ${y + 42}h76M${x + 116} ${y + 42}h76M${x + 54} ${y + 10}v32M${x + 154} ${y + 10}v32"/>`;
      if (k == 3) o += `<path fill="${bg}" d="M${x + 14} ${y + 64}v-26a26 26 0 0 1 26-26h68a26 26 0 0 1 26 26v26"/>` + [0, 1, 2, 3].map(j => `<path d="M${x + 150 + j * 14} ${y + 8}v48"/>`).join('');
      if (k == 4) o += [0, 1, 2, 3].map(j => R(x + 14 + j * 47, y + 12, 38, 40, bg, 2)).join(''); }
    o += R(x, 388, 10, 52, wall) + R(x + 99, 388, 10, 52, wall) + R(x + w - 10, 388, 10, 52, wall);
  }
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="${bg}" d="M0 0h400v500H0z"/><g stroke="${ink}" stroke-width="1.6" fill="none">${o}<path d="M0 440h400"/></g></svg>`;
}
const picture = (box, p) => { box.innerHTML = ''; if (p.image) { const m = new Image(), top = box.id == 'pi'; if (!top) m.loading = 'lazy'; src(m, p.image, top ? '(max-width:900px) 92vw, 45vw' : '(max-width:900px) 46vw, 30vw'); m.alt = p.stage == 'completed' ? p.name : p.name + ', artist’s impression'; m.style.objectPosition = '46% 62%'; box.append(m); } else box.innerHTML = art(p); };
const card = p => { const a = el('a', 'card'), i = el('div', 'arch'); a.href = '#' + p.id; picture(i, p); a.append(i, el('div', 'big', T(p.name, p.nameHi)), el('p', 's', T(p.type, TYPES[p.type]) + ', ' + T(p.sector, p.sectorHi)), el('p', 'dot', T(p.status, p.statusHi))); return a; };
const FILTERS = [['All', 'सभी', () => true], ['Available', 'उपलब्ध', p => p.stage == 'available'], ['Upcoming', 'जल्द आ रहे हैं', p => p.stage == 'soon'], ['Completed', 'पूरे हो चुके', p => p.stage == 'completed'], ...Object.entries(new Set(P.map(p => p.type)).size > 1 ? TYPES : {}).map(([e, h]) => [e, h, p => p.type == e])];
let pick = 'All';
function drawProjects() {
  const box = document.querySelector('.types'); box.textContent = ''; $('grid').textContent = ''; $('groups').textContent = '';
  for (const [e, h, f] of FILTERS) { if (!P.some(f)) continue; const b = el('button', '', T(e, h)); b.setAttribute('aria-pressed', e == pick); b.onclick = () => { pick = e; drawProjects(); all('.types button').find(x => x.getAttribute('aria-pressed') == 'true').focus(); }; box.append(b); if (e == pick) P.filter(f).forEach(p => $('grid').append(card(p))); }
  for (const [e, h] of Object.entries(TYPES)) { const ps = P.filter(p => p.type == e); if (!ps.length) continue; const s = el('section', 'st'), g = el('div', 'cards'); g.append(...ps.map(card)); s.append(el('h2', '', T(e, h)), g); $('groups').append(s); }
}
let now = null, page = 'home';
// The floating WhatsApp button waits until the first screen is passed, and steps aside at the footer
const float = () => {
  const end = document.querySelector('footer').getBoundingClientRect().top < innerHeight - 40;
  const r = $('plan').getBoundingClientRect(), onPlan = page == 'project' && !$('plan').hidden && r.top < innerHeight - 60 && r.bottom > innerHeight - 90;
  $('wa').hidden = onPlan || page == 'visit' || scrollY < innerHeight * .7 || end;
  $('dock').classList.toggle('off', page == 'visit' || (page == 'home' && $('book').getBoundingClientRect().bottom > 90)); // on phones
};
addEventListener('scroll', float, { passive: true });
// Priority list: a building you pick a floor from
let floor = 0;
const NTH = [, ['1st floor', 'पहली मंज़िल'], ['2nd floor', 'दूसरी मंज़िल'], ['3rd floor', 'तीसरी मंज़िल'], ['4th floor', 'चौथी मंज़िल']];
const ARCHES = '<svg viewBox="0 0 170 70" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 70V30a23 23 0 0 1 46 0v40M62 70V30a23 23 0 0 1 46 0v40M120 70V30a23 23 0 0 1 46 0v40M27 7v63M85 7v63M143 7v63"/></svg>';
function drawPriority() {
  const p = now, on = !!(p && p.priority); $('pre').hidden = !on; if (!on) return;
  const taken = p.priority.taken || []; if (taken.includes(floor)) floor = 0; $('fl4').textContent = '';
  for (const n of [4, 3, 2, 1]) { const b = el('button'), t = taken.includes(n); b.innerHTML = ARCHES; b.prepend(el('span', '', T(...NTH[n]) + (t ? T(', taken', ', लिया जा चुका') : ''))); b.disabled = t; b.setAttribute('aria-pressed', n == floor); b.onclick = () => { floor = n == floor ? 0 : n; drawPriority(); $('fl4').children[4 - n].focus(); }; $('fl4').append(b); }
  $('rs').textContent = floor ? T('Reserve my place, ' + NTH[floor][0], NTH[floor][1] + ' के लिए जगह रखें') : T('Reserve my place', 'मेरी जगह रखें');
  link($('rs'), `Hi ARED, please add me to the priority list for ${p.name}, ${p.sector}. ${floor ? 'I would like the ' + NTH[floor][0] + '.' : 'I am open to any floor.'}`);
}
function drawProject() {
  const p = now; if (!p) return;
  $('pn').textContent = T(p.name, p.nameHi); $('pl').textContent = T(p.sector, p.sectorHi) + (hi ? '। ' : '. ') + T(p.line, p.lineHi);
  $('ps').textContent = [T(p.status, p.statusHi), p.rera && 'RERA ' + p.rera].filter(Boolean).join(', ');
  $('pa').textContent = p.type == 'High-rise' ? T('WhatsApp enquiry', 'व्हाट्सऐप पर पूछें') : p.stage == 'soon' ? T('Join the early list', 'शुरुआती सूची में जुड़ें') : p.stage == 'completed' ? T('Ask about a home like this', 'ऐसे घर के बारे में पूछें') : T('Schedule a viewing', 'समय तय करें');
  link($('pa'), p.type == 'High-rise' ? `Hi ARED, please share details of ${p.name}, ${p.sector}.` : p.stage == 'soon' ? `Hi ARED, please add me to the early list for ${p.name}, ${p.sector}.` : `Hi ARED, I am interested in ${p.name}, ${p.sector}. Please share the details.`);
  $('pa').onclick = p.priority ? e => { e.preventDefault(); $('pre').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } : null;
  if (p.priority) { $('pa').textContent = T('Choose your floor', 'अपना फ्लोर चुनें'); $('pa').href = '#' + p.id; $('pa').removeAttribute('target'); }
  drawPriority();
  if (p.stage == 'available') { $('pa').href = '#visit'; $('pa').removeAttribute('target'); }
  $('pt').hidden = !p.tour; if ($('pg')) $('pg').hidden = p.stage != 'soon'; $('looks').hidden = !p.looks; $('pp').hidden = !p.plan; $('pp').href = '#' + p.id + '-plan';
  if (p.plan && !window.planWanted) { window.planWanted = true; const add = u => new Promise(ok => { const s = el('script'); s.src = u; s.onload = ok; document.body.append(s); }); add('plandata.js?v=b72a38a9').then(() => add('plan.js?v=b72a38a9')).then(() => { toPlan(); return add('views.js?v=b72a38a9'); }); }
  if (window.drawPlan) drawPlan(!!p.plan); else $('plan').hidden = !p.plan;
  $('pi').parentElement.classList.toggle('has3', !!p.plan); window.viewsWanted = !!p.plan; if (window.drawViews) drawViews(!!p.plan); else { $('views').hidden = !p.plan; $('pi').hidden = !!p.plan; }
  if (p.plan) link($('psh'), `Floor plan, room sizes and direction of ${p.name}, ${p.sector}: ${location.href.split('#')[0]}#${p.id}-plan`, true); picture($('pi'), p);
  $('pf').textContent = ''; for (const f of p.facts || []) { const l = el('li'); l.append(el('b', '', T(f[0], f[2])), el('span', 's', T(f[1], f[3]))); $('pf').append(l); }
  $('gal').textContent = ''; $('gal').hidden = !(p.gallery || []).length; for (const [s, e, h] of p.gallery || []) { const f = el('figure'), m = new Image(); m.loading = 'lazy'; src(m, s, '(max-width:760px) 120vw, 46vw'); m.alt = e; f.append(m, el('figcaption', '', T(e, h))); $('gal').append(f); }
  $('gn').textContent = T(p.note, p.noteHi) || ''; $('gn').parentElement.hidden = !p.note;
}

// Pages: #home, #projects, #visit, #about, or a project's id
let wantPlan = false; const toPlan = () => { if (wantPlan && !$('plan').hidden) { wantPlan = false; setTimeout(() => $('plan').scrollIntoView(), 60); } };
function route(first) {
  document.documentElement.classList.remove('deep');
  let h = location.hash.slice(1) || 'home'; wantPlan = h.endsWith('-plan'); h = h.replace(/-plan$/, ''); const p = P.find(x => x.id == h), v = p ? 'project' : ['home', 'projects', 'visit', 'about'].includes(h) ? h : 'home';
  if (v == 'visit' && now) $('v4').value = now.stage == 'available' ? now.name : UP; now = p || null; floor = 0; drawProject(); drawLook(); visit();
  all('main').forEach(m => m.hidden = m.id != 'v-' + v); all('#bar nav a').forEach(a => a.hash == '#' + (p ? 'projects' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  page = v; float(); toPlan(); if (first !== true) { if (location.hash.endsWith('-plan')) return; scrollTo(0, 0); $('v-' + v).querySelector('h1').focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);

// Visit request: the button is a WhatsApp link that follows the fields
const UP = 'your upcoming projects', ANY = 'your projects';
function days() {
  const x = new Date(), iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); x.setDate(x.getDate() + 1);
  all('.vd').forEach(o => { o.min = iso(x); if (!o.value) o.value = iso(x); });
  all('.vt').forEach(o => { const k = o.value; o.textContent = ''; for (const [e, h] of C.visitTimes) o.add(new Option(T(e, h), e)); if (k) o.value = k; });
  all('.vp').forEach(o => { const k = o.value; o.textContent = ''; o.add(new Option(T('Any project', 'कोई भी प्रोजेक्ट'), ANY)); for (const p of P) if (p.stage == 'available') o.add(new Option(T(p.name, p.nameHi) + ', ' + T(p.sector, p.sectorHi), p.name)); o.add(new Option(T('Upcoming projects', 'आने वाले प्रोजेक्ट'), UP)); if (k) o.value = k; });
}
const ask = (a, n, p, d, t) => link(a, `Hi ARED${n ? ', I am ' + n : ''}. I would like to schedule a viewing of ${$(p).value}${$(d).value ? ' on ' + new Date($(d).value + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : ''}, ${$(t).value.toLowerCase()} preferred.`);
function visit() { ask($('vs'), $('v1').value.trim(), 'v4', 'v2', 'v3'); ask($('bs'), '', 'b1', 'b2', 'b3'); }
$('v-visit').oninput = $('book').oninput = visit;
if (C.phone) { const a = el('a', '', C.phone); a.href = 'tel:' + C.phone; $('tel').append(a); $('tel').hidden = false; }
all('.ig').forEach(a => { if (!C.instagram) { a.remove(); return; } a.href = 'https://www.instagram.com/' + (C.instagram ? encodeURIComponent(C.instagram.replace('@', '')) + '/' : ''); a.target = '_blank'; a.rel = 'noopener'; });

// 360 walkthrough
let back, pushed = false;
const shut = () => { $('ov').classList.remove('on'); document.body.style.overflow = ''; back && back.focus({ preventScroll: true }); };
const close = () => { if (!$('ov').classList.contains('on')) return; if (pushed) { pushed = false; history.back(); } shut(); };
const tour = (b, room) => {
  back = b; const fr = $('ov').querySelector('iframe'); if (fr && room) fr.contentWindow.postMessage({ room }, '*');
  if (!$('ov').querySelector('iframe')) { const f = el('iframe'); f.src = 'tour.html?v=b72a38a9' + (room ? '#' + room : ''); f.title = '360 degree walkthrough'; f.allow = 'fullscreen'; $('ov').prepend(f); }
  $('ov').classList.add('on'); document.body.style.overflow = 'hidden'; $('cl').focus(); try { history.pushState({ tour: 1 }, ''); pushed = true; } catch (e) {}
};
all('.tour').forEach(b => b.onclick = () => tour(b)); $('prt').onclick = e => tour(e.target, e.target.dataset.room);
addEventListener('popstate', () => { if ($('ov').classList.contains('on')) { pushed = false; shut(); } }); // the phone's back button closes the tour
$('cl').onclick = close; addEventListener('keydown', e => e.key == 'Escape' && close());

// Office address and public ratings
function drawOffice() {
  const o = C.office; $('office').hidden = !o; if (!o) return;
  all('.oa').forEach(a => a.textContent = T(o.address, o.addressHi)); all('.om').forEach(a => { a.href = o.map; a.target = '_blank'; a.rel = 'noopener'; });
  $('oh').textContent = T(o.hours, o.hoursHi); $('on').textContent = T(`On the map, look for ${o.listed}.`, `मैप पर ${o.listed} नाम से खोजें।`);
  $('rt').textContent = ''; $('rl').textContent = '';
  o.ratings.forEach(([n, r, c, u], i) => {
    const a = el('a'), s = el('span'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; s.append(T(`from ${c} reviews on `, `${c} रिव्यू, `), el('u', '', n)); a.append(el('b', '', r), s); $('rt').append(a);
    const l = el('a', '', `${r} ${T('on', '')} ${n}`.replace(/  +/g, ' ')); l.href = u; l.target = '_blank'; l.rel = 'noopener'; $('rl').append(i ? ', ' : T('Rated ', 'रेटिंग '), l);
  });
  $('rt').append(el('p', 'note', T('Out of 5, as of ' + o.asOf + '.', '5 में से, ' + o.asOfHi + ' तक।')));
}

// English and Hindi
const en = new Map();
// About page: the family section shows once people are added in site.js
function drawPeople() {
  const L = C.people || []; $('ppl').hidden = !L.length; $('pg2').textContent = '';
  for (const p of L) { const d = el('div'); if (p.photo) { const m = new Image(); m.src = p.photo; m.alt = p.name; d.append(m); } d.append(el('h3', '', T(p.name, p.nameHi)), el('p', 's', T(p.role, p.roleHi))); $('pg2').append(d); }
}
function lang() {
  document.documentElement.lang = hi ? 'hi' : 'en'; all('[data-hi]').forEach(e => { if (!en.has(e)) en.set(e, e.textContent); e.textContent = hi ? e.dataset.hi : en.get(e); if (!C.whatsapp && /व्हाट्सऐप/.test(e.dataset.hi)) e.textContent = T('Call our office', 'ऑफिस में कॉल करें'); });
  $('lang').textContent = hi ? 'English' : 'हिंदी'; $('lang').lang = hi ? 'en' : 'hi'; days(); drawProjects(); drawProject(); drawPeople(); drawOffice(); drawLook(); visit();
}
$('lang').onclick = () => { hi = !hi; lang(); try { localStorage.setItem('ared-lang', hi ? 'hi' : 'en'); } catch (e) {} };
lang();
const F = ['v1', 'v2', 'v3', 'v4', 'b1', 'b2', 'b3'], hot = window.claude?.hot; // keeps typed values if the preview reloads
hot?.snapshot?.(() => Object.fromEntries(F.map(i => [i, $(i).value]))); const put = d => { for (const i of F) if (d?.[i]) $(i).value = d[i]; visit(); }; put(hot?.data); hot?.ready?.(put);
route(true);
}
