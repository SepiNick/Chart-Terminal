// Documentation: the readable list of every feature and skill (☰ › Documentation) and the first-run intro card.
// Texts come from src/docs/data.ts, in the interface language. Uses the same dialog as the other settings screens.
import { dialog, injectStyle } from './login.ts';
import { esc } from './store.ts';
import { GROUPS, SECTIONS, docEntries, type Entry } from './docs/data.ts';
import { introPending, markSeen, setIntrosOff } from './docflags.ts';

const CSS = `dialog.docs{width:min(720px,96vw);max-height:88vh}dialog.docs[open]{display:flex;flex-direction:column}dialog.docs form{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden}
dialog.docs .dc-body{overflow:auto;min-height:0;flex:1;-webkit-overflow-scrolling:touch}dialog.docs h4{margin:12px 0 4px;font-size:13px;color:var(--muted)}dialog.docs h5{margin:12px 0 2px;font-size:13px;color:var(--accent)}dialog.docs p{margin:0;line-height:1.7}
.dc-i{display:block;width:100%;text-align:start;padding:8px 10px;margin:2px 0;border:1px solid var(--line);border-radius:6px;background:none;color:var(--text);font:inherit}.dc-i:hover{background:var(--bg)}.dc-i span{display:inline-block;width:1.8em}
.dc-chk{display:flex;gap:6px;align-items:center;font-size:12px}`;
let styled = false;
const css = () => { if (styled) return; styled = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s] };
const lang = () => (document.documentElement.lang === 'fa' ? 'fa' : 'en' as const);
const T = { en: { title: 'Documentation', search: 'Search features and skills…', none: 'Nothing found.', back: '← All', close: 'Close', ok: 'Got it', open: 'Open Documentation', off: "Don't show feature intros again", intro: 'Introduction' },
  fa: { title: 'داکیومنت', search: 'جستجو در امکانات و مهارت‌ها…', none: 'چیزی پیدا نشد.', back: '→ همه', close: 'بستن', ok: 'متوجه شدم', open: 'باز کردن داکیومنت', off: 'معرفی امکانات را دیگر نشان نده', intro: 'معرفی' } };

const detail = (e: Entry, l: 'en' | 'fa', head = true) => `${head ? `<h3>${e.icon} ${esc(e.name)}</h3>` : ''}${e.sec.map((t, i) => `<h5>${SECTIONS[l][i]}</h5><p>${esc(t)}</p>`).join('')}`;
const modal = (cls: string, title: string, html: string, wire: Parameters<typeof dialog>[2]) => {
  injectStyle(); css();
  dialog(title, html, (f, close) => { f.parentElement!.classList.add('docs', cls); wire(f, close) });
};

/** The Documentation dialog; `id` opens that entry straight away. */
export function openDocs(id?: string) {
  const l = lang(), all = docEntries(l), t = T[l];
  modal('dc-main', t.title, '<div class="row"><input type="search" data-q class="grow" autocomplete="off"><button type="button" data-x>' + t.close + '</button></div><div class="dc-body" data-b></div>', (f, close) => {
    const b = f.querySelector<HTMLElement>('[data-b]')!, q = f.querySelector<HTMLInputElement>('[data-q]')!;
    q.placeholder = t.search; q.setAttribute('aria-label', t.search);
    f.querySelector<HTMLButtonElement>('[data-x]')!.onclick = close; f.onsubmit = e => e.preventDefault();
    const list = () => {
      const k = q.value.trim().toLowerCase(), hit = (e: Entry) => !k || (e.name + ' ' + e.sec.join(' ')).toLowerCase().includes(k);
      b.innerHTML = GROUPS.map(g => { const r = all.filter(e => e.group === g.id && hit(e)); return r.length ? `<h4>${esc(g[l])}</h4>${r.map(e => `<button type="button" class="dc-i" data-id="${esc(e.id)}"><span>${e.icon}</span>${esc(e.name)}</button>`).join('')}` : '' }).join('') || `<p class="muted">${t.none}</p>`;
    };
    const show = (e: Entry) => { q.hidden = true; b.innerHTML = `<button type="button" data-back>${t.back}</button>${detail(e, l)}`; b.scrollTop = 0 };
    b.onclick = ev => {
      const el = ev.target as HTMLElement;
      if (el.closest('[data-back]')) { q.hidden = false; list(); return }
      const it = el.closest<HTMLElement>('[data-id]'), e = all.find(x => x.id === it?.dataset.id); if (e) show(e);
    };
    q.oninput = list;
    const first = all.find(e => e.id === id);
    if (first) show(first); else list();
  });
}

/** The first-run card of one feature. Marked as seen when it is shown, so it never comes back on its own. */
export function showIntro(id: string) {
  if (!introPending(id) || document.querySelector('dialog.dc-intro[open], #tour')) return;
  const l = lang(), e = docEntries(l).find(x => x.id === id), t = T[l]; if (!e) return;
  markSeen(id);
  modal('dc-intro', e.name, `<div class="dc-body">${detail(e, l, false)}</div><label class="dc-chk"><input type="checkbox" data-off> ${t.off}</label><div class="row"><button type="button" data-d>${t.open}</button><span class="grow"></span><button type="button" data-ok class="on">${t.ok}</button></div>`, (f, close) => {
    const done = () => { if (f.querySelector<HTMLInputElement>('[data-off]')!.checked) setIntrosOff(true); close() };
    f.onsubmit = ev => ev.preventDefault();
    f.querySelector<HTMLButtonElement>('[data-ok]')!.onclick = done;
    f.querySelector<HTMLButtonElement>('[data-d]')!.onclick = () => { done(); openDocs(id) };
    f.parentElement!.addEventListener('close', () => { if (f.querySelector<HTMLInputElement>('[data-off]')?.checked) setIntrosOff(true) });
  });
}
