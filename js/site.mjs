// Monoframe: the pages (by the address #photo, #design ...), the accent colour, and the Dutch interface.
import { initTabs } from '/shared/js/ui.mjs';
import { translatePage } from '/shared/js/i18n-dom.mjs';

const VIEWS = ['home', 'photo', 'design', 'maker', 'contact'];
const show = (v) => {
  if (!VIEWS.includes(v)) v = 'home';
  document.querySelectorAll('.mf-view').forEach((s) => { s.hidden = s.dataset.page !== v; });
  document.querySelectorAll('#tabs .tab').forEach((t) => { const on = t.dataset.view === v; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  if (location.hash.slice(1) !== v) history.replaceState(null, '', v === 'home' ? location.pathname : '#' + v);
};
initTabs(document.getElementById('tabs'), (v) => show(v));
addEventListener('hashchange', () => show(location.hash.slice(1)));
show(location.hash.slice(1));

// accent colour: the visitor's choice, remembered on this device
const ACCENTS = [['Teal', '#0ea5a4'], ['Indigo', '#6366f1'], ['Coral', '#fb7185'], ['Amber', '#f59e0b'], ['Green', '#34d399'], ['Rose', '#f43f5e']];
const host = document.querySelector('.mf-accent');
const read = () => { try { return localStorage.getItem('monoframe.accent'); } catch { return null; } };
const apply = (c) => { if (c) document.documentElement.style.setProperty('--mono-accent', c); else document.documentElement.style.removeProperty('--mono-accent'); host.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === c))); };
host.innerHTML = ACCENTS.map(([n, c]) => `<button type="button" data-c="${c}" style="--c:${c}" title="${n}" aria-label="Accent colour: ${n}" aria-pressed="false"></button>`).join('');
host.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('monoframe.accent', b.dataset.c); } catch { /* storage blocked */ } apply(b.dataset.c); });
apply(read());

translatePage({
  base: 'en',
  skip: ['.brand__game', 'h1', '.app-links', '.apps-menu', '.mf-hero__title'],
  words: {
    'Design and photography': 'Vormgeving en fotografie', 'design and photography': 'vormgeving en fotografie', 'Pages': "Pagina's", 'Home': 'Home', 'Photo': 'Foto', 'Design': 'Ontwerp',
    'Maker': 'Maker', 'Contact': 'Contact', 'Placeholder.': 'Tijdelijke aanduiding.', 'Email': 'E-mail', 'Phone': 'Telefoon', 'WhatsApp': 'WhatsApp', 'Accent colour': 'Accentkleur',
    'Teal': 'Blauwgroen', 'Indigo': 'Indigo', 'Coral': 'Koraal', 'Amber': 'Amber', 'Green': 'Groen', 'Rose': 'Roze',
  },
  patterns: [[/^Accent colour: (.+)$/, (_, n) => `Accentkleur: ${n}`]],
});
