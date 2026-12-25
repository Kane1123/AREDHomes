/* The two 3D views at the top of a project page: the building, and inside one floor.
   A still picture shows first. The live model replaces it as soon as it is ready. */
{
const $ = i => document.getElementById(i), T = (e, h) => document.documentElement.lang == 'hi' && h ? h : e;
const V = { b: { box: $('v3b'), view: 'all', m: null, on: false }, f: { box: $('v3f'), view: 'floor', m: null, on: true } };
const phone = () => matchMedia('(max-width:900px)').matches; let face = 'b', shown = false, kit = null;
const script = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
const tools = () => kit || (kit = script('three.min.js?v=b72a38a9').then(() => script('OrbitControls.js?v=b72a38a9')).then(() => script('model.js?v=b72a38a9')));
async function start(k) {
  const v = V[k]; if (v.m || v.busy || !shown) return; v.busy = true;
  try { await tools(); if (!v.box.clientWidth) return; v.m = startModel(v.box.querySelector('.cv'), v.box.querySelector('.lb'), id => window.showRoom && showRoom(id), T, v.view); v.m.show(v.view); v.box.classList.add('live'); }
  catch (e) { v.box.classList.add('still'); } finally { v.busy = false; }
}
function paint() {
  $('vn').textContent = $('pn').textContent;
  $('views').dataset.face = face; document.querySelectorAll('#vt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == face));
  for (const k in V) { const v = V[k]; v.box.dataset.view = v.view; v.box.dataset.on = v.on; document.querySelectorAll(`.vc[data-k=${k}] [data-v]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v == v.view)); document.querySelectorAll(`.vc[data-k=${k}] [data-x]`).forEach(b => { b.setAttribute('aria-pressed', v.on); b.hidden = k == 'b' && v.view != 'all'; }); }
}
document.querySelectorAll('.vc').forEach(c => c.onclick = async e => {
  const b = e.target, k = c.dataset.k, v = V[k]; if (!b.dataset.v && !b.dataset.x) return; await start(k); if (!v.m) return;
  if (b.dataset.v) { v.view = b.dataset.v; v.m.show(v.view); } else { v.on = !v.on; k == 'b' ? v.m.evening(v.on) : v.m.furniture(v.on); } paint();
});
document.querySelectorAll('#views .zm button').forEach(b => b.onclick = async () => { const k = b.closest('.vw').id == 'v3b' ? 'b' : 'f'; await start(k); V[k].m && V[k].m.zoom(+b.dataset.z); });
document.querySelectorAll('#views .vw').forEach(w => w.addEventListener('pointerdown', () => start(w.id == 'v3b' ? 'b' : 'f')));
$('vt').onclick = e => { const k = e.target.dataset.k; if (k) { face = k; paint(); start(k); } };
window.drawViews = async on => {
  shown = on; $('views').hidden = !on; $('pi').hidden = on; if (!on) return; paint(); for (const k in V) if (V[k].m) V[k].m.words();
  const c = navigator.connection; if (c && c.saveData) return; // on data saver, the model waits for a tap
  await start(phone() ? face : 'b'); if (!phone()) await start('f');
};
if (window.viewsWanted) drawViews(true);
}
