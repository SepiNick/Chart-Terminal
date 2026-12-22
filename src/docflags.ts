// First-run feature intros: which features the user has already been introduced to (this device only, see LOCAL_KEYS in
// sync.ts) and the global "don't show intros" switch. The texts and the dialog are lazy-loaded from docsui.ts.
import { store } from './store.ts';

export interface Flags { get<T>(k: string, f: T): T; set(k: string, v: unknown): unknown }
const SEEN = 'docsSeen', OFF = 'docsOff';

export const introPending = (id: string, s: Flags = store) => !s.get(OFF, false) && !s.get<Record<string, number>>(SEEN, {})[id];
export const markSeen = (id: string, s: Flags = store) => { s.set(SEEN, { ...s.get<Record<string, number>>(SEEN, {}), [id]: 1 }) };
export const introsOff = (s: Flags = store) => s.get(OFF, false);
export const setIntrosOff = (off: boolean, s: Flags = store) => { s.set(OFF, off) };
export const resetIntros = (s: Flags = store) => { s.set(SEEN, {}); s.set(OFF, false) };

let introGeneration = 0;
/** Invalidate delayed cards, including imports in flight, when the user moves on. */
export function intro(id: string) {
  const generation = ++introGeneration;
  if (!document.getElementById('tour') && introPending(id)) setTimeout(async () => {
    if (generation !== introGeneration) return;
    const docs = await import('./docsui.ts');
    if (generation === introGeneration) docs.showIntro(id);
  }, 400);
}

// Where each feature is opened from: a click anywhere inside the selector shows that feature's intro the first time.
const CLICK: [string, string][] = [['#indBtn', 'indicators'], ['#tplBtn', 'indicators'], ['#alertBtn', 'alerts'], ['#replayBtn', 'replay'], ['#ofBtn', 'orderflow'], ['#layoutBtn', 'layouts'], ['#syncBtn', 'layouts'], ['#layoutsBtn', 'layouts'],
  ['#srvBtn', 'notify'], ['#monBtn', 'desktop'], ['#tools', 'drawing'], ['#bTabs [data-tab=pine]', 'pine'], ['#bTabs [data-tab=python]', 'python'], ['#bTabs [data-tab=tester]', 'tester'], ['#tsNoCode', 'tester'], ['#acctBtn', 'account']];
export function initIntros() {
  const cancel = () => { introGeneration++ };
  document.addEventListener('pointerdown', cancel, true);
  document.addEventListener('keydown', cancel, true);
  document.addEventListener('click', e => { const el = e.target as Element | null; for (const [sel, id] of CLICK) if (el?.closest?.(sel)) return intro(id) }, true);
}
/** A side panel was opened: its intro (first time) and a "?" in its title that reopens its page of the documentation. */
let armed = false;   // the panel restored at startup is not "opened by the user": no intro for it
export const armIntros = () => { armed = true };
export function sideOpened(name: string) {
  if (armed) intro(name);
  const p = document.getElementById('s-' + name); if (!p || p.querySelector('.dochelp')) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'x dochelp'; b.textContent = '?'; b.title = 'Documentation'; b.setAttribute('aria-label', 'Documentation');
  b.onclick = () => void import('./docsui.ts').then(m => m.openDocs(name));
  const h = p.querySelector('h3'); if (h) h.append(b); else p.prepend(b);
}
