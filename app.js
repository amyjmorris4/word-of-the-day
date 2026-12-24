// Settings. The publishable key is meant to be public: the database rules decide what it can reach.
// Never put a Supabase secret key in this file.
const SUPABASE_URL = 'https://gldkzuzztsxhtvtojbsb.supabase.co';
const SUPABASE_KEY = 'sb_publishable__DMTNOiMaitYR5c44Dnzpg_95mK4ImD';
{
const L = { en: ['English', 'en-CA'], hu: ['Hungarian', 'hu-HU'], fr: ['French', 'fr-CA'] };
const K = Object.keys(L), $ = i => document.getElementById(i);
const DAY = 864e5, FIRST = Date.UTC(2026, 11, 23) / DAY; // Day 1
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); // search ignores accents
const msg = t => { $('msg').textContent = t; if (t) $('msg').scrollIntoView({ block: 'nearest' }); };
const id = o => o.k + ':' + o.w;

// Start with the built-in words, so the app still works if the database can't be reached.
let W = {}, N = 0;
const useWords = w => { W = w; N = Math.min(...K.map(k => w[k].length)); };
useWords(Object.fromEntries(K.map(k => [k, WORDS[k].trim().split('\n').map(r => {
  const [w, pos, say, mean, ex, tr] = r.split('|'); return { k, w, pos, say, mean, ex, tr };
})])));

// Whole local calendar days, so the words change at the viewer's own midnight.
const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; };
const onDay = (k, d) => W[k][(((d - FIRST) % N) + N) % N];
const find = i => W[i.slice(0, 2)]?.find(o => id(o) === i);
const dateText = (d, o) => new Date(d * DAY).toLocaleDateString('en-CA', { ...o, timeZone: 'UTC' });
let cur = today(), last = cur, user = null, favs = new Set();

// Favorites: in the database when signed in, in this browser when not.
const LOCAL = 'wotd-saved';
const readLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL)) || []; } catch { return []; } };
const writeLocal = a => { try { localStorage.setItem(LOCAL, JSON.stringify(a)); return true; } catch { return false; } };
favs = new Set(readLocal());
const db = window.supabase?.createClient(SUPABASE_URL, SUPABASE_KEY);

const example = o => `<p class="x" lang="${o.k}">${esc(o.ex)}</p>${o.tr ? `<p>${esc(o.tr)}</p>` : ''}`;
const favButton = o => { const s = favs.has(id(o)); return `<button data-fav="${esc(id(o))}" aria-pressed="${s}"><span>${s ? '★ Favorite' : '☆ Favorite'}</span></button>`; };
const sayButton = o => `<button data-say="${esc(id(o))}">Listen</button>`;

function draw() {
  $('date').textContent = dateText(cur, { weekday: 'long', month: 'long', day: 'numeric' });
  $('prev').disabled = cur <= FIRST; $('next').disabled = $('now').disabled = cur >= today();
  $('words').innerHTML = K.map(k => { const o = onDay(k, cur); return `<section class="${k}"><div class="in"><h2>${L[k][0]}</h2><p class="w" lang="${k}">${esc(o.w)}</p><p>${esc(o.pos)}, ${esc(o.say)}</p><p class="m">${esc(o.mean)}</p>${example(o)}<div class="b">${sayButton(o)}${favButton(o)}</div></div></section>`; }).join('');
}
function list() {
  const q = fold($('q').value.trim()), lang = $('lang').value, from = $('from').value, to = $('to').value, only = $('fav').checked;
  const open = new Set([...document.querySelectorAll('#list details[open]')].map(e => e.dataset.row));
  const rows = [];
  for (let d = today(); d >= FIRST; d--) {
    const iso = new Date(d * DAY).toISOString().slice(0, 10);
    if ((from && iso < from) || (to && iso > to)) continue;
    for (const k of K) {
      const o = onDay(k, d);
      if ((lang && lang !== k) || (only && !favs.has(id(o))) || (q && !fold(o.w + ' ' + o.mean).includes(q))) continue;
      rows.push([d, o]);
    }
  }
  $('count').textContent = rows.length ? `${rows.length} word${rows.length > 1 ? 's' : ''}` : 'No words match. Try changing the filters.';
  $('list').innerHTML = rows.map(([d, o]) => { const r = d + id(o); return `<details data-row="${esc(r)}"${open.has(r) ? ' open' : ''}><summary><i style="background:var(--${o.k})"></i><b lang="${o.k}">${esc(o.w)}</b><small>${favs.has(id(o)) ? '★ ' : ''}${dateText(d, { month: 'short', day: 'numeric' })}</small><span>${esc(o.mean)}</span></summary><div><p>${L[o.k][0]}, ${esc(o.pos)}, ${esc(o.say)}</p>${example(o)}<div class="b">${sayButton(o)}${favButton(o)}</div></div></details>`; }).join('');
}
function account() {
  $('who').textContent = user ? `Signed in as ${user.email}. Your favorites are stored online.`
    : 'Favorites are kept in this browser only. Sign in to store them online and see them on your other devices.';
  $('signin').hidden = !!user || !db; $('signout').hidden = !user;
}
const refresh = () => { draw(); list(); account(); };

function say(o) {
  const s = window.speechSynthesis, c = L[o.k][1]; msg('');
  const vs = s ? s.getVoices() : [], norm = v => v.lang.replace('_', '-');
  const v = vs.find(v => norm(v) === c) || vs.find(v => v.lang.startsWith(o.k));
  if (!s || (vs.length && !v)) return msg(`This device has no ${L[o.k][0]} voice installed. You can add one in its text-to-speech settings.`);
  s.cancel(); const u = new SpeechSynthesisUtterance(o.w + '. ' + o.ex); u.lang = c; if (v) u.voice = v; u.rate = .85; s.speak(u);
}
const busy = new Set();
async function toggle(i) {
  if (busy.has(i)) return;
  busy.add(i); msg('');
  const add = !favs.has(i), flip = on => { on ? favs.add(i) : favs.delete(i); draw(); list(); };
  flip(add);
  if (user) {
    const { error } = add ? await db.from('favorites').upsert({ word_id: i }, { onConflict: 'user_id,word_id', ignoreDuplicates: true })
      : await db.from('favorites').delete().eq('word_id', i);
    if (error) { flip(!add); msg('That change could not be saved. Check your connection and try again.'); }
  } else if (!writeLocal([...favs])) msg('Favorites can\'t be kept in this browser after you close the page.');
  busy.delete(i);
}

async function loadWords() {
  // One request per language: the database returns at most 1,000 rows at a time.
  const res = await Promise.all(K.map(k => db.from('words').select('*').eq('lang', k).order('day_number')));
  if (res.some(r => r.error || !r.data)) return;
  const w = Object.fromEntries(K.map((k, i) => [k, res[i].data.map(r => ({ k, w: r.word, pos: r.part_of_speech, say: r.pronunciation, mean: r.meaning, ex: r.example, tr: r.example_translation }))]));
  if (K.every(k => w[k].length)) { useWords(w); draw(); list(); }
}
async function loadFavorites() {
  const u = user; if (!u) return;
  // Move favorites chosen before signing in to the account.
  const local = readLocal().filter(find);
  if (local.length) {
    const { error } = await db.from('favorites').upsert(local.map(word_id => ({ word_id })), { onConflict: 'user_id,word_id', ignoreDuplicates: true });
    if (!error) writeLocal([]);
  }
  const { data, error } = await db.from('favorites').select('word_id');
  if (user?.id !== u.id) return;
  if (error) return msg('Your favorites could not be loaded. Check your connection and refresh the page.');
  favs = new Set(data.map(r => r.word_id)); draw(); list();
}
function setUser(u) {
  if (u?.id === user?.id) return;
  user = u; favs = new Set(u ? [] : readLocal()); refresh(); loadFavorites();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say) say(find(b.dataset.say));
  if (b.dataset.fav) {
    const area = b.closest('main') ? 'main' : `[data-row="${CSS.escape(b.closest('details').dataset.row)}"]`, i = b.dataset.fav;
    toggle(i); document.querySelector(`${area} [data-fav="${CSS.escape(i)}"]`)?.focus({ preventScroll: true });
  }
});
$('prev').onclick = () => { cur--; draw(); }; $('next').onclick = () => { cur++; draw(); }; $('now').onclick = () => { cur = today(); draw(); };
$('filters').addEventListener('input', list); $('filters').addEventListener('submit', e => e.preventDefault());
$('signin').addEventListener('submit', async e => {
  e.preventDefault(); const b = e.target.querySelector('button'); b.disabled = true; msg('');
  const { error } = await db.auth.signInWithOtp({ email: $('email').value.trim(), options: { emailRedirectTo: location.origin + location.pathname } });
  b.disabled = false;
  if (!error) msg('Check your email and open the sign-in link on this device.');
  else if (error.code === 'over_email_send_rate_limit' || error.status === 429) msg('Too many sign-in emails were sent. Wait a while, then try again.');
  else if (error.code === 'email_address_not_authorized') msg('Sign-in emails can only go to the address on your Supabase account.');
  else msg('The sign-in email could not be sent: ' + error.message);
});
$('signout').onclick = async () => { const { error } = await db.auth.signOut({ scope: 'local' }); if (error) msg('Could not sign out. Try again.'); };
const tick = () => { const t = today(); if (t !== last) { if (cur === last) cur = t; last = t; draw(); list(); } };
setInterval(tick, 30000); document.addEventListener('visibilitychange', tick);
window.speechSynthesis?.getVoices();

const linkError = new URLSearchParams(location.hash.slice(1)).get('error_description');
refresh();
if (linkError) { msg('That sign-in link did not work. Request a new one. (' + linkError + ')'); history.replaceState(null, '', location.pathname); }
if (db) {
  loadWords();
  // Supabase asks that other calls not run inside this callback, so they wait for the next tick.
  db.auth.onAuthStateChange((_e, s) => setTimeout(() => setUser(s?.user ?? null), 0));
}
}
