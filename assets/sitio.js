/* Americana de Inflables: menú, video, carrusel y cotizador.
   Para cambiar el número o el correo, edita estas dos líneas: */
const WHATSAPP = '573118880110';
const CORREO = 'figurasam@hotmail.com';

{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Dibujos (alto 100, piso en y=100) ---------- */
const R = '#e5322d', A = '#ffc21a', Z = '#0a78c2', M = '#d6337c', V = '#23a455', N = '#101c3f', B = '#fff';
const DIB = {
 castillo: [130, `<path d="M8 100V44h22v56zM100 100V44h22v56z" fill="${R}"/><path d="M5 46 19 14l14 32zM97 46l14-32 14 32z" fill="${Z}"/><rect x="26" y="52" width="78" height="14" rx="7" fill="${A}"/><path d="M30 66h70v20H30z" fill="${Z}" opacity=".25"/><rect x="2" y="82" width="126" height="18" rx="9" fill="${A}"/><path d="M50 84V72a15 15 0 0 1 30 0v12z" fill="${M}"/>`],
 tobogan: [140, `<path d="M84 100V8a8 8 0 0 1 8-8h30a10 10 0 0 1 10 10v90z" fill="${Z}"/><path d="M96 6C74 40 48 76 8 84v16h88z" fill="${A}"/><path d="M92 14C70 48 44 78 12 88" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"/><path d="M104 24h18M104 40h18M104 56h18M104 72h18" stroke="${B}" stroke-width="5" stroke-linecap="round"/><rect x="2" y="88" width="136" height="12" rx="6" fill="${M}"/>`],
 pista: [170, `<rect x="4" y="30" width="162" height="22" rx="11" fill="${R}"/><path d="M14 50h142v36H14z" fill="#7fd0ff"/><path d="M85 50v36" stroke="${A}" stroke-width="10"/><rect x="0" y="78" width="170" height="22" rx="11" fill="${A}"/><circle cx="20" cy="20" r="16" fill="${Z}"/><circle cx="150" cy="20" r="16" fill="${V}"/><circle cx="50" cy="64" r="5" fill="${B}"/><circle cx="116" cy="68" r="6" fill="${B}"/>`],
 dummy: [70, `<rect x="16" y="76" width="16" height="24" rx="7" fill="${N}"/><rect x="38" y="76" width="16" height="24" rx="7" fill="${N}"/><path d="M14 46 3 62M56 46l10-18" stroke="${R}" stroke-width="11" stroke-linecap="round"/><rect x="12" y="38" width="46" height="46" rx="17" fill="${R}"/><circle cx="35" cy="22" r="21" fill="#ffd9a8"/><path d="M14 18a21 21 0 0 1 42 0z" fill="${Z}"/><circle cx="28" cy="24" r="2.8" fill="${N}"/><circle cx="42" cy="24" r="2.8" fill="${N}"/><path d="M27 31q8 7 16 0" fill="none" stroke="${N}" stroke-width="2.6" stroke-linecap="round"/><circle cx="35" cy="59" r="9" fill="${B}"/>`],
 llamador: [60, `<rect x="16" y="86" width="28" height="14" rx="6" fill="${N}"/><path d="M30 88C18 70 42 58 30 40" fill="none" stroke="${M}" stroke-width="17" stroke-linecap="round"/><path d="M28 48 8 32M34 46l18-22" stroke="${A}" stroke-width="7" stroke-linecap="round"/><circle cx="31" cy="20" r="15" fill="${A}"/><path d="M24 6 20 0M31 5V-1M38 6l4-6" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/><circle cx="26" cy="19" r="2.4" fill="${N}"/><circle cx="36" cy="19" r="2.4" fill="${N}"/><path d="M25 26q6 5 12 0" fill="none" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/>`],
 arco: [150, `<path d="M14 100V54L50 13h50l36 41v46" fill="none" stroke="${Z}" stroke-width="26" stroke-linejoin="round"/><path d="M50 13h50" stroke="${A}" stroke-width="26" stroke-linecap="round"/><path d="M56 13h38" stroke="${B}" stroke-width="6" stroke-linecap="round"/><path d="M14 66v18M136 66v18" stroke="${R}" stroke-width="12"/>`],
 replica: [44, `<rect x="14" y="0" width="16" height="10" rx="4" fill="${A}"/><path d="M15 9h14v14q12 9 12 24v43a10 10 0 0 1-10 10H13A10 10 0 0 1 3 90V47q0-15 12-24z" fill="${M}"/><rect x="3" y="48" width="38" height="26" fill="${B}"/><circle cx="22" cy="61" r="8" fill="${A}"/><path d="M10 88V84" stroke="${B}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`],
 muro: [140, `<path d="M6 100V26a8 8 0 0 1 8-8h32q24-34 48 0h32a8 8 0 0 1 8 8v74z" fill="${Z}"/><rect x="20" y="34" width="100" height="44" rx="6" fill="${B}"/><circle cx="46" cy="56" r="13" fill="${M}"/><path d="M68 50h40M68 63h28" stroke="${N}" stroke-width="6" stroke-linecap="round"/><rect x="0" y="86" width="140" height="14" rx="7" fill="${R}"/>`],
 carpa: [150, `<path d="M12 100Q14 40 74 18M138 100Q136 40 76 18M52 96Q50 50 75 18M98 96q2-46-23-78" fill="none" stroke="${Z}" stroke-width="13" stroke-linecap="round"/><path d="M75 4C44 6 26 30 21 56q14-9 27 0 13-10 27 0 14-10 27 0 13-9 27 0C124 30 106 6 75 4z" fill="${R}"/>`],
 parque: [160, `<path d="M56 100V34M100 100V34" stroke="${N}" stroke-width="6"/><path d="M46 36 78 2l32 34z" fill="${Z}"/><rect x="54" y="52" width="48" height="16" rx="4" fill="${A}"/><path d="M56 70C40 74 34 96 6 96" fill="none" stroke="${R}" stroke-width="11" stroke-linecap="round"/><path d="M100 60c28 0 16 34 52 34" fill="none" stroke="${V}" stroke-width="14" stroke-linecap="round"/><path d="M68 72v26M88 72v26M68 80h20M68 90h20" stroke="${M}" stroke-width="4"/>`],
 motor: [130, `<circle cx="52" cy="50" r="42" fill="${A}"/><circle cx="52" cy="50" r="25" fill="${N}"/><path d="M52 28v44M30 50h44M37 35l30 30M67 35 37 65" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M56 8h62a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H92z" fill="${R}"/><path d="M28 86 18 100h68L76 86z" fill="${Z}"/>`],
 trampolin: [160, `<path d="M16 62V8M144 62V8M80 58V2" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M16 12Q80-6 144 12v48H16z" fill="${Z}" opacity=".22"/><ellipse cx="80" cy="64" rx="76" ry="14" fill="${M}"/><ellipse cx="80" cy="62" rx="58" ry="8" fill="${N}"/><path d="M24 72v26M136 72v26M60 77v22M100 77v22" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`],
 globo: [84, `<path d="M42 0a40 40 0 0 1 40 40c0 20-16 32-26 42H28C18 72 2 60 2 40A40 40 0 0 1 42 0z" fill="${R}"/><path d="M42 0c14 8 20 22 20 40s-6 32-12 42H34c-6-10-12-24-12-42S28 8 42 0z" fill="${A}"/><path d="M42 0c5 8 7 22 7 40s-2 32-4 42h-6c-2-10-4-24-4-42S37 8 42 0z" fill="${Z}"/><rect x="24" y="82" width="36" height="18" rx="7" fill="${M}"/>`],
 otro: [100, `<circle cx="50" cy="52" r="44" fill="${A}"/><path d="M34 40a16 16 0 1 1 22 15q-6 3-6 11" fill="none" stroke="${N}" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="82" r="6.5" fill="${N}"/>`],
 pelotas: [150, `<circle cx="40" cy="46" r="15" fill="${R}"/><circle cx="68" cy="38" r="15" fill="${A}"/><circle cx="98" cy="44" r="15" fill="${V}"/><circle cx="54" cy="60" r="15" fill="${Z}"/><circle cx="86" cy="60" r="15" fill="${M}"/><circle cx="116" cy="60" r="13" fill="${A}"/><circle cx="26" cy="62" r="13" fill="${V}"/><rect x="2" y="66" width="146" height="34" rx="17" fill="${Z}"/><rect x="14" y="74" width="122" height="7" rx="3.5" fill="#fff" opacity=".4"/>`]
};
const svg = k => { const [w, d] = DIB[k]; return `<svg viewBox="-2 -4 ${w + 4} 106" aria-hidden="true">${d}</svg>`; };
$$('[data-dib]').forEach(e => { e.innerHTML = svg(e.dataset.dib); });

/* ---------- Tipos del cotizador: [clave, nombre, alto mínimo, inicial, máximo en metros] ---------- */
const TIPOS = [
 ['castillo', 'Castillo inflable', 2, 4, 8], ['tobogan', 'Tobogán inflable', 3, 6, 12], ['dummy', 'Dummy o muñeco', 2, 3, 10],
 ['llamador', 'Llamador', 2, 4, 8], ['replica', 'Réplica gigante', 2, 4, 10], ['arco', 'Arco inflable', 3, 5, 9],
 ['muro', 'Muro o valla inflable', 2, 3, 8], ['carpa', 'Carpa', 2, 4, 7], ['globo', 'Globo gigante', 2, 4, 8], ['pista', 'Pista jabonosa'],
 ['pelotas', 'Piscina de pelotas'], ['parque', 'Parque infantil'], ['motor', 'Motor para inflable'], ['trampolin', 'Trampolín'], ['otro', 'Otra idea']
];
const T = Object.fromEntries(TIPOS.map(t => [t[0], t]));

/* ---------- Lista de cotización (se recuerda entre páginas) ---------- */
let L = [], foco = -1;
try { L = JSON.parse(localStorage.getItem('americana-lista') || '[]').filter(x => x && T[x.t] && typeof x.n === 'string'); } catch (e) {}
foco = L.length - 1;
const guardar = () => { try { localStorage.setItem('americana-lista', JSON.stringify(L)); } catch (e) {} };
const poner = (n, t) => {
 const i = L.findIndex(x => x.n === n);
 if (i >= 0) { L.splice(i, 1); foco = L.length - 1; } else { L.push({ n, t, h: T[t][3] || 0 }); foco = L.length - 1; }
 guardar(); pintar(true);
};
const wa = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const F = $('#cotizador');

const fecha = v => { const [a, m, d] = v.split('-').map(Number); return new Date(a, m - 1, d).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }); };
const mensaje = () => {
 const v = k => F.elements[k].value.trim(), l = [];
 l.push(v('nombre') ? `Hola, soy ${v('nombre')}. Quiero cotizar:` : 'Hola, quiero cotizar:');
 L.forEach(x => l.push(`• ${x.n}${x.h ? `, de unos ${x.h} m de alto` : ''}`));
 if (!L.length) l.push('• (elige un producto)');
 l.push(`Modalidad: ${v('modo')}`);
 if (v('fecha')) l.push(`Fecha: ${fecha(v('fecha'))}`);
 if (v('ciudad')) l.push(`Lugar: ${v('ciudad')}`);
 if (v('detalle')) l.push(v('detalle'));
 if (v('contacto')) l.push(`Mi contacto: ${v('contacto')}`);
 return l.join('\n');
};

/* ---------- Pintar ---------- */
const ESC = 262; // alto útil del dibujo
function escena(anima) {
 const x = L[foco], caja = $('#czTam');
 const t = x && T[x.t];
 caja.hidden = !(t && t[4]);
 if (caja.hidden) return;
 const px = ESC / t[4], alto = x.h * px, [w, d] = DIB[x.t], k = alto / 100, per = 1.7 * px;
 let g = '';
 for (let m = 2; m <= t[4]; m += 2) g += `<path d="M44 ${290 - m * px}H600" stroke="#fff" stroke-width="2" stroke-dasharray="3 7"/><text x="10" y="${295 - m * px}" font-size="15" font-weight="700" fill="#24506e">${m} m</text>`;
 $('#czEsc').innerHTML = `${g}<rect y="290" width="600" height="30" fill="#6cc04a"/>
 <g transform="translate(${330 - w * k / 2} ${290 - alto}) scale(${k})"><g id="czFig" class="${anima ? 'inf' : ''}">${d}</g></g>
 <g transform="translate(74 ${290 - per}) scale(${per / 100})" fill="#101c3f"><circle cx="20" cy="11" r="11"/><rect x="6" y="25" width="28" height="42" rx="11"/><rect x="8" y="58" width="11" height="42" rx="5"/><rect x="21" y="58" width="11" height="42" rx="5"/></g>`;
 const r = $('#czAlto'); r.min = t[2]; r.max = t[4]; r.value = x.h;
 $('#czM').textContent = `${x.h} metros`; $('#czQ').textContent = x.n;
}
function pintar(anima) {
 $$('.add').forEach(b => { const si = L.some(x => x.n === b.dataset.n); b.classList.toggle('si', si); b.setAttribute('aria-pressed', si); b.textContent = si ? 'Agregado, quitar' : 'Agregar a mi cotización'; });
 const c = $('#floC'); if (c) { c.hidden = !L.length; $('i', c).textContent = L.length; }
 if (!F) return;
 $$('.tipos button').forEach(b => b.setAttribute('aria-pressed', L.some(x => x.n === T[b.dataset.t][1])));
 const ul = $('#czLista'); ul.textContent = '';
 L.forEach((x, i) => {
  const li = document.createElement('li'), s = document.createElement('span'); s.textContent = x.n + (x.h ? ` · ${x.h} m` : ''); li.append(s);
  if (T[x.t][4] && L.length > 1) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Tamaño'; b.setAttribute('aria-label', `Cambiar tamaño de ${x.n}`); if (i === foco) b.className = 'act'; b.onclick = () => { foco = i; pintar(true); }; li.append(b); }
  const q = document.createElement('button'); q.type = 'button'; q.textContent = 'Quitar'; q.setAttribute('aria-label', `Quitar ${x.n}`); q.onclick = () => poner(x.n, x.t); li.append(q); ul.append(li);
 });
 escena(anima); texto();
}
function texto() { const m = mensaje(); $('#czMsj').textContent = m; $('#czWa').href = wa(m); }
const estado = (t, c = '') => { const e = $('#czEst'); e.className = 'est ' + c; e.textContent = t; };

document.addEventListener('click', e => {
 const a = e.target.closest('.add'); if (a) poner(a.dataset.n, a.dataset.t);
 const q = e.target.closest('[data-cotiza]');
 if (q) { const [n, t] = q.dataset.cotiza.split('|'); if (!L.some(x => x.n === n)) poner(n, t); $('#cotizar').scrollIntoView(); }
});

if (F) {
 $('.tipos').innerHTML = TIPOS.map(t => `<button type="button" data-t="${t[0]}">${svg(t[0])}${t[1]}</button>`).join('');
 $('.tipos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { poner(T[b.dataset.t][1], b.dataset.t); estado(''); } });
 $('#czAlto').addEventListener('input', e => { L[foco].h = +e.target.value; guardar(); escena(false); $('#czLista').children[foco].firstChild.textContent = `${L[foco].n} · ${L[foco].h} m`; texto(); });
 F.addEventListener('input', texto);
 const hoy = new Date(); F.elements.fecha.min = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
 const falta = () => { if (L.length) return false; estado('Elige primero qué quieres cotizar.', 'mal'); $('.tipos').scrollIntoView({ block: 'center' }); $('.tipos button').focus({ preventScroll: true }); return true; };
 $('#czWa').addEventListener('click', e => { if (falta()) e.preventDefault(); else estado('Se abrió WhatsApp con tu mensaje. Toca enviar allá para que nos llegue.', 'ok'); });
 F.addEventListener('submit', async e => {
  e.preventDefault(); if (falta()) return;
  const c = F.elements.contacto;
  if (!c.value.trim()) { estado('Escribe tu celular o tu correo para poder responderte.', 'mal'); c.focus(); return; }
  if (F.elements._honey.value) return;
  const b = $('#czMail'); b.disabled = true; estado('Enviando…');
  try {
   const r = await fetch(`https://formsubmit.co/ajax/${CORREO}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: 'Cotización desde la página web', _template: 'table', Nombre: F.elements.nombre.value, Contacto: c.value, Solicitud: mensaje() }), signal: AbortSignal.timeout(12000) });
   const j = await r.json(); if (!r.ok || String(j.success) !== 'true') throw 0;
   estado('Recibimos tu solicitud. Te respondemos al contacto que dejaste.', 'ok');
  } catch (_) {
   estado('No pudimos enviarla desde aquí. ', 'mal');
   const a = document.createElement('a'); a.href = `mailto:${CORREO}?subject=${encodeURIComponent('Cotización desde la página web')}&body=${encodeURIComponent(mensaje())}`; a.textContent = `Ábrela en tu correo (${CORREO}) y envíala, o usa WhatsApp.`; $('#czEst').append(a);
  }
  b.disabled = false;
 });
}
pintar(false);

/* Los botones flotantes se esconden mientras se llena el cotizador */
if (F) new IntersectionObserver(([x]) => $('.flo').classList.toggle('no', x.isIntersecting), { rootMargin: '-30% 0px -30% 0px' }).observe($('#cotizar'));

/* ---------- Menú, video y carrusel ---------- */
const mb = $('.menu'), nv = $('.top nav');
mb.addEventListener('click', () => mb.setAttribute('aria-expanded', nv.classList.toggle('ab')));
nv.addEventListener('click', () => { nv.classList.remove('ab'); mb.setAttribute('aria-expanded', false); });
const vid = $('#vid');
if (vid) {
 if (matchMedia('(prefers-reduced-motion:reduce)').matches) { vid.removeAttribute('autoplay'); vid.pause(); vid.controls = true; }
 const s = $('.son');
 s.addEventListener('click', () => { vid.muted = !vid.muted; if (!vid.muted) { vid.currentTime = 0; vid.play(); } s.textContent = vid.muted ? 'Ver con sonido' : 'Quitar sonido'; });
}
$$('.flechas button').forEach(b => b.addEventListener('click', () => $('.riel').scrollBy({ left: +b.dataset.d * 330, behavior: 'smooth' })));
}
