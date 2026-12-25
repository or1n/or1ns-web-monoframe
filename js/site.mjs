// Monoframe front page: lays out the content of content.mjs as a bento grid, in English or Dutch.
// Theme, language, spotlight, reveal, copy and the vCard come from the shared site kit (/shared/js/site-kit.mjs).
//
// Layout (12 columns on desktop, 6 on tablets, 1 on phones):
//   hero (8) + contact (4)
//   "What I do": six capability cards (4 each)
//   "Selected work": five project cards (first two 6, then 4 each)
//   "Experience and education": a filterable timeline (8) + roots (4)
import { initSite, vcard, download } from "/shared/js/site-kit.mjs";
import { TEXT, CONTACT, STACK } from "./content.mjs";
import { html, svg as svgT, nothing, draw, sty } from "/shared/js/view.mjs";
/** @param {string} s @returns {any} */
const $ = (s) => document.querySelector(s);
const pad = (n) => String(n).padStart(2, "0");

// line icons (stroke = currentColor), one per capability and contact line
const ICON = {
  design: svgT`<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>`,
  photo: svgT`<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>`,
  cad: svgT`<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/>`,
  code: svgT`<path d="m8 16-4-4 4-4M16 8l4 4-4 4M14 4l-4 16"/>`,
  data: svgT`<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>`,
  art: svgT`<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.9 1-1.8-.6-1-.1-2.2 1.1-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8" r="1"/>`,
  mail: svgT`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
  phone: svgT`<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>`,
  chat: svgT`<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/>`,
  copy: svgT`<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>`,
  arrow: svgT`<path d="M7 17 17 7M9 7h8v8"/>`,
};
const svg = (k) => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const GITHUB = html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>`;

let filter = "all";

function render(lang) {
  const t = TEXT[lang];
  document.title = t.title;
  $('meta[name="description"]').setAttribute("content", t.description);
  $(".sk-dock").setAttribute("aria-label", t.dock.nav);
  $("#status").textContent = t.status;

  const hero = html`<section class="sk-card mf-hero" ${sty("--span:8")}>
      <span class="sk-kicker">Monoframe</span>
      <h1 class="mf-name">${t.name}</h1>
      <ul class="mf-roles">${t.roles.map((r) => html`<li>${r}</li>`)}</ul>
      <p class="mf-bio">${t.bio}</p>
      <ul class="sk-meta">${t.meta.map((m, i) => html`<li class=${"sk-chip" + (i === 0 ? " sk-chip--accent" : "")}>${m}</li>`)}</ul>
    </section>`;

  const c = t.contact;
  const line = (icon, label, href, text, copy, ext) => html`<li class="sk-row">
      <span class="sk-row__label">${label}</span>
      <a class="sk-row__value" href=${href} target=${ext ? "_blank" : nothing} rel=${ext ? "noopener" : nothing}>${text}</a>
      ${copy ? html`<button type="button" class="sk-btn sk-btn--icon sk-noprint" data-sk-copy=${copy} data-sk-copied=${c.copied} aria-label=${c.copy + ": " + text}>${svg("copy")}</button>` : html`<a class="sk-btn sk-btn--icon sk-noprint" href=${href} target=${ext ? "_blank" : nothing} rel=${ext ? "noopener" : nothing} aria-label=${label}>${icon}</a>`}
    </li>`;
  const contact = html`<section class="sk-card mf-contact" id="contact" ${sty("--span:4")}>
      <span class="sk-kicker">${c.kicker}</span>
      <ul class="sk-rows">
        ${line(svg("mail"), c.email, "mailto:" + CONTACT.email, CONTACT.email, CONTACT.email)}
        ${line(svg("phone"), c.phone, "tel:" + CONTACT.tel, CONTACT.phone, CONTACT.tel)}
        ${line(svg("chat"), c.whatsapp, CONTACT.whatsapp, CONTACT.whatsappText, null, true)}
        ${line(GITHUB, c.github, CONTACT.github, CONTACT.githubText, null, true)}
      </ul>
      <div class="mf-actions sk-noprint">
        <a class="sk-btn sk-btn--primary" href=${"mailto:" + CONTACT.email}>${svg("mail")}${c.mail}</a>
        <button type="button" class="sk-btn" data-vcf>${c.save}</button>
        <a class="sk-btn sk-btn--icon" href=${CONTACT.github} target="_blank" rel="noopener" aria-label="GitHub">${GITHUB}</a>
      </div>
    </section>`;

  const caps = t.caps.map((x, i) => html`<article class="sk-card mf-cap sk-reveal" ${sty("--span:4;--span-md:3")}>
      <span class="sk-index">${pad(i + 1)}</span>
      <span class="mf-ico">${svg(x.k)}</span>
      <h3>${x.t}</h3>
      <p>${x.d}</p>
      <ul class="sk-meta">${STACK[x.k].map((v) => html`<li class="sk-chip">${v}</li>`)}</ul>
    </article>`);

  const projects = t.projects.map((p, i) => html`<article class="sk-card mf-project sk-reveal" ${sty(`--span:${i < 2 ? 6 : 4};--span-md:${i < 2 ? 6 : 3}`)}>
      <span class="sk-index">${pad(i + 1)}</span>
      <h3>${p.t}</h3>
      <p>${p.d}</p>
      <ul class="sk-meta">${p.tags.map((v) => html`<li class="sk-chip">${v}</li>`)}</ul>
    </article>`);

  const f = t.filters;
  const timeline = html`<section class="sk-card mf-path sk-reveal" ${sty("--span:8")}>
      <div class="mf-path__head">
        <span class="sk-seg sk-noprint" role="group" aria-label=${t.sections.path}>${["all", "work", "edu"].map((k) => html`<button type="button" data-filter=${k} aria-pressed=${String(filter === k)}>${f[k]}</button>`)}</span>
      </div>
      <ol class="sk-timeline">${t.timeline.map((e) => html`<li class="sk-tl" data-kind=${e.kind} ?hidden=${filter !== "all" && filter !== e.kind}>
          <span class="sk-tl__when">${e.y}</span>
          <div><div class="sk-tl__what">${e.t}</div><div class="sk-tl__where">${e.w}</div></div>
          ${e.d ? html`<p class="sk-tl__body">${e.d}</p>` : nothing}
        </li>`)}</ol>
    </section>`;
  const roots = html`<section class="sk-card mf-roots sk-reveal" ${sty("--span:4")}>
      <span class="sk-kicker">${t.sections.roots}</span>
      <p class="mf-roots__big">2002 → ${new Date().getFullYear()}</p>
      <p>${t.roots}</p>
    </section>`;

  // the first draw replaces the no-script text; a language switch only updates the words, so nothing fades in again
  draw(html`${hero}${contact}<h2 class="sk-section-title">${t.sections.what}</h2>${caps}<h2 class="sk-section-title">${t.sections.work}</h2>${projects}<h2 class="sk-section-title">${t.sections.path}</h2>${timeline}${roots}`, $("#app"));
  $("#foot").textContent = `© ${new Date().getFullYear()} ${t.footer}`;

  // dock labels and tooltips follow the language (the site kit sets the [data-sk-label] ones from dockLabels)
  $("#dock-contact .sk-btn__label").textContent = t.dock.contact;
}

// timeline filter: only hides rows, no redraw
document.addEventListener("click", (e) => {
  const b = /** @type {any} */ (e.target).closest("[data-filter]"); if (!b) return;
  filter = b.dataset.filter;
  b.parentElement.querySelectorAll("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  document.querySelectorAll(".sk-tl").forEach((li) => { /** @type {any} */ (li).hidden = filter !== "all" && /** @type {any} */ (li).dataset.kind !== filter; });
});

// save contact: a vCard made in the page
const saveVcf = () => download("monoframe.vcf", vcard({ first: "Orin", last: "Mons", name: "Orin Nickolay Mons", org: "Monoframe", title: TEXT[site.lang].roles.slice(0, 3).join(", "), email: CONTACT.email, phone: CONTACT.tel, url: CONTACT.github, city: "Harderwijk", country: "Netherlands", note: "KvK " + CONTACT.kvk }), "text/vcard");
document.addEventListener("click", (e) => { if (/** @type {any} */ (e.target).closest("[data-vcf], #dock-vcf")) saveVcf(); });

const dockLabels = (l) => { const d = TEXT[l].dock; return { theme: d.theme, lang: d.lang, pos: d.pos, bug: d.bug, contact: d.contact, save: d.save, langNames: d.names }; };
// the buttons that need scripts are hidden in the page itself
document.querySelectorAll(".sk-dock [hidden]").forEach((el) => el.removeAttribute("hidden"));
const site = initSite({ key: "monoframe", suite: "monoframe", render, labels: dockLabels });
