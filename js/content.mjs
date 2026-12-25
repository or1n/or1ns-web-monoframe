// Everything the Monoframe front page says, in English and Dutch. The page (site.mjs) only lays it out.
// Only business contact details are public here: the Monoframe email and phone, WhatsApp and GitHub.

export const CONTACT = {
  email: "info@monoframe.nl",
  phone: "+31 (0) 6 8275 0609", tel: "+31682750609",
  whatsapp: "https://wa.me/31682750609", whatsappText: "wa.me/31682750609",
  github: "https://github.com/or1n", githubText: "github.com/or1n",
  kvk: "99511150",
};

const STACK = {
  design: ["Illustrator", "InDesign", "Photoshop", "After Effects", "Adobe XD"],
  photo: ["Lightroom", "Premiere Pro", "Mirrorless", "DSLR", "Studio lighting"],
  cad: ["AutoCAD", "Revit", "Civil 3D", "Dynamo", "Autodesk Vault"],
  code: ["Python", "C#", "C", "JavaScript", "TypeScript", "HTML", "CSS", "PowerShell", "SQL", "VBA", "YAML"],
  data: ["Vault", "DefDoc", "SharePoint", "MySQL", "Linux", "NAS", "Git"],
  art: ["Drawing", "Painting", "Ceramics"],
};

export const TEXT = {
  en: {
    title: "Monoframe · Design, CAD/BIM and photography in Harderwijk",
    description: "Designer, CAD/BIM engineer, photographer, software and automation developer and data manager from Harderwijk.",
    status: "Available for projects · Harderwijk, NL",
    name: "Orin Nickolay Mons",
    roles: ["Designer", "CAD/BIM engineer", "Photographer", "Software & automation developer", "Data manager"],
    bio: "Curious maker from Harderwijk, the Netherlands. Independent designer and photographer since 2012 under the name Monoframe, and working in business operations, CAD/BIM and data management at the Royal Netherlands Army. I like solving problems: a smarter workflow, a tool I build myself, or simply making something look better.",
    meta: ["KvK " + CONTACT.kvk, "Harderwijk, NL", "Since 2012", "Dutch · English"],
    contact: { kicker: "Contact", email: "Email", phone: "Phone", whatsapp: "WhatsApp", github: "GitHub", copy: "Copy", copied: "Copied", save: "Save contact", mail: "Send an email" },
    sections: { what: "What I do", work: "Selected work", path: "Experience and education", roots: "Roots" },
    caps: [
      { k: "design", t: "Graphic & UI/UX design", d: "Brand identities, logos, print, typography, interface design and clickable prototypes. Advice on marketing, SEO and SEA." },
      { k: "photo", t: "Photography & video", d: "Products, portraits, atmosphere and events. Lighting, colour grading and retouching; photo and video reports." },
      { k: "cad", t: "CAD, BIM & technical drawing", d: "2D and 3D drawings, Revit families and nested families, modular and smart building standards, Dynamo automation and project dossiers. Autodesk certified, basic to expert." },
      { k: "code", t: "Software, web & automation", d: "Web apps, modern front-ends, desktop tools (WinUI 3, PyQt6), userscripts, and scripting for Office, Adobe and CAD." },
      { k: "data", t: "Data, systems & infrastructure", d: "Engineering data management, authorisations and contact for partners, self-hosted Linux servers and NAS, databases, smart home, Arduino and 3D printing." },
      { k: "art", t: "Fine art & craft", d: "Drawing and sketching on paper, painting and ceramics: an own studio with clay and kiln courses, and every year at Buitenkunst." },
    ],
    projects: [
      { t: "Document and invoice builder", d: "Data and layout kept apart, live A4 preview, PDF export through print CSS, English and Dutch, light and dark.", tags: ["JavaScript", "Print CSS", "i18n"] },
      { t: "Resume builder", d: "One structured profile, several templates and a layout that prints the same every time.", tags: ["JavaScript", "Templates"] },
      { t: "Visual monitor toolkit", d: "Screen monitoring with image matching, state checks, overlays, alerts and hotkeys.", tags: ["Python", "PyQt6"] },
      { t: "Windows desktop tools", d: "Batch renamer, monitor dimming and tray tools for sound and renaming.", tags: ["C#", "WinUI 3", "PowerShell"] },
      { t: "Planning app", d: "A planning web app, self-hosted on my own NAS and domain.", tags: ["In progress", "Self-hosted"] },
    ],
    filters: { all: "All", work: "Work", edu: "Education & certificates" },
    timeline: [
      { y: "2025 – now", kind: "work", t: "Senior business operations & support", w: "Geniewerken, 101 Geniebataljon, Royal Netherlands Army · Wezep", d: "Data manager for Autodesk Vault and functional admin of DefDoc; ICT, authorisations and network; drawing in AutoCAD, Revit and Civil 3D; house style, communication and photo and video reports." },
      { y: "2012 – now", kind: "work", t: "Independent designer and photographer", w: "Monoframe · Harderwijk", d: "Brand identities, websites, print, product and event photography, programming, technical drawing and advice on marketing, SEO and SEA." },
      { y: "2024", kind: "edu", t: "AutoCAD and Revit, basic to expert", w: "TEC CADCollege · Nijmegen", d: "7 certificates at an Autodesk Authorized Training Center." },
      { y: "2021 – 2023", kind: "work", t: "Co-founder and head of the media committee", w: "Stichting Onkruid · Harderwijk", d: "Festival concepts, every design online and offline including stands and decor in 3D, planning and event photography." },
      { y: "2020 – 2021", kind: "edu", t: "Bachelor Communication and Multimedia Design", w: "Hogeschool Utrecht" },
      { y: "2016 – 2017", kind: "edu", t: "Bachelor Graphic Design", w: "ArtEZ University of the Arts · Zwolle" },
      { y: "2012 – 2016", kind: "edu", t: "MBO 4 Media designer", w: "Landstede · Harderwijk" },
      { y: "2007 – 2020", kind: "work", t: "Earlier work", w: "Harderwijk", d: "Assistant manager with building, ICT and system admin at MFC de Kiekmure (2018–2020); graphic designer at MyStore and Stickermaster (2013–2016); kitchen and service (2007–2012)." },
    ],
    roots: "Building on the web since 2006, writing code and automation since 2018, smart home and Arduino robotics, Android and Linux tinkering, and as a teenager game servers, Flash games and reverse engineering.",
    footer: "Monoframe · KvK " + CONTACT.kvk + " · Harderwijk, the Netherlands",
    dock: { nav: "Page controls", theme: "Switch between light and dark", contact: "Contact", save: "Save contact", lang: "Language", pos: "Move this menu: bottom, left or right", bug: "Report a bug on GitHub", names: { en: "EN: English", nl: "NL: Dutch (Nederlands)" } },
  },
  nl: {
    title: "Monoframe · Ontwerp, CAD/BIM en fotografie in Harderwijk",
    description: "Ontwerper, CAD/BIM-engineer, fotograaf, software- en automatiseringsontwikkelaar en datamanager uit Harderwijk.",
    status: "Beschikbaar voor opdrachten · Harderwijk",
    name: "Orin Nickolay Mons",
    roles: ["Ontwerper", "CAD/BIM-engineer", "Fotograaf", "Software- en automatiseringsontwikkelaar", "Datamanager"],
    bio: "Nieuwsgierige maker uit Harderwijk. Sinds 2012 zelfstandig ontwerper en fotograaf onder de naam Monoframe, en bij Defensie bezig met bedrijfsvoering, CAD/BIM en datamanagement. Ik haal energie uit problemen oplossen: een proces slimmer inrichten, een eigen programma bouwen of iets er gewoon beter uit laten zien.",
    meta: ["KvK " + CONTACT.kvk, "Harderwijk", "Sinds 2012", "Nederlands · Engels"],
    contact: { kicker: "Contact", email: "E-mail", phone: "Telefoon", whatsapp: "WhatsApp", github: "GitHub", copy: "Kopieer", copied: "Gekopieerd", save: "Contact opslaan", mail: "Stuur een e-mail" },
    sections: { what: "Wat ik doe", work: "Werk in de kijker", path: "Werk en opleiding", roots: "Wortels" },
    caps: [
      { k: "design", t: "Grafisch & UI/UX-ontwerp", d: "Huisstijlen, logo's, drukwerk, typografie, interfaceontwerp en klikbare prototypes. Advies over marketing, SEO en SEA." },
      { k: "photo", t: "Fotografie & video", d: "Producten, portretten, sfeerbeelden en evenementen. Belichting, kleurcorrectie en retouche; foto- en videoreportages." },
      { k: "cad", t: "CAD, BIM & technisch tekenwerk", d: "2D- en 3D-tekenwerk, Revit-families en geneste families, modulair en slim bouwen, Dynamo-automatisering en projectdossiers. Autodesk-gecertificeerd, basis tot expert." },
      { k: "code", t: "Software, web & automatisering", d: "Webapps, moderne front-ends, bureaubladtools (WinUI 3, PyQt6), userscripts en scripts voor Office, Adobe en CAD." },
      { k: "data", t: "Data, systemen & infrastructuur", d: "Datamanagement voor engineering, autorisaties en aanspreekpunt voor ketenpartners, eigen Linux-servers en NAS, databases, domotica, Arduino en 3D-printen." },
      { k: "art", t: "Beeldende kunst & ambacht", d: "Tekenen en schetsen op papier, schilderen en keramiek: een eigen atelier met cursussen in klei en stoken, en jaarlijks naar Buitenkunst." },
    ],
    projects: [
      { t: "Document- en factuurbouwer", d: "Data en opmaak los van elkaar, live A4-voorbeeld, pdf-export via print-CSS, Nederlands en Engels, licht en donker.", tags: ["JavaScript", "Print-CSS", "i18n"] },
      { t: "Cv-bouwer", d: "Eén gestructureerd profiel, meerdere sjablonen en een opmaak die elke keer hetzelfde print.", tags: ["JavaScript", "Sjablonen"] },
      { t: "Visuele monitortoolkit", d: "Schermbewaking met beeldherkenning, statuscontroles, overlays, meldingen en sneltoetsen.", tags: ["Python", "PyQt6"] },
      { t: "Windows-bureaubladtools", d: "Batch-hernoemer, monitordimmer en tray-tools voor geluid en hernoemen.", tags: ["C#", "WinUI 3", "PowerShell"] },
      { t: "Planningsapp", d: "Een planningswebapp, zelf gehost op mijn eigen NAS en domein.", tags: ["In ontwikkeling", "Zelf gehost"] },
    ],
    filters: { all: "Alles", work: "Werk", edu: "Opleiding & certificaten" },
    timeline: [
      { y: "2025 – heden", kind: "work", t: "Senior bedrijfsvoering & support", w: "Geniewerken, 101 Geniebataljon, Koninklijke Landmacht · Wezep", d: "Datamanager Autodesk Vault en functioneel beheer van DefDoc; ICT, autorisaties en netwerk; tekenwerk in AutoCAD, Revit en Civil 3D; huisstijl, communicatie en foto- en videoreportages." },
      { y: "2012 – heden", kind: "work", t: "Zelfstandig ontwerper en fotograaf", w: "Monoframe · Harderwijk", d: "Huisstijlen, websites, drukwerk, product- en evenementfotografie, programmeren, technisch tekenwerk en advies over marketing, SEO en SEA." },
      { y: "2024", kind: "edu", t: "AutoCAD en Revit, basis tot expert", w: "TEC CADCollege · Nijmegen", d: "7 certificaten bij een Autodesk Authorized Training Center." },
      { y: "2021 – 2023", kind: "work", t: "Medeoprichter en hoofd Commissie Media", w: "Stichting Onkruid · Harderwijk", d: "Festivalconcepten, alle uitingen online en offline inclusief stands en decor in 3D, planning en fotografie op evenementen." },
      { y: "2020 – 2021", kind: "edu", t: "HBO Communication and Multimedia Design", w: "Hogeschool Utrecht" },
      { y: "2016 – 2017", kind: "edu", t: "HBO Graphic Design", w: "ArtEZ University of the Arts · Zwolle" },
      { y: "2012 – 2016", kind: "edu", t: "MBO 4 Mediavormgever", w: "Landstede · Harderwijk" },
      { y: "2007 – 2020", kind: "work", t: "Eerdere werkervaring", w: "Harderwijk", d: "Assistent beheerder met pand-, ICT- en systeembeheer bij MFC de Kiekmure (2018–2020); grafisch vormgever bij MyStore en Stickermaster (2013–2016); keuken en bediening (2007–2012)." },
    ],
    roots: "Sinds 2006 bouw ik aan het web, sinds 2018 schrijf ik code en automatisering, met domotica en Arduino-robotica, Android- en Linux-projecten, en als tiener gameservers, Flash-games en reverse engineering.",
    footer: "Monoframe · KvK " + CONTACT.kvk + " · Harderwijk",
    dock: { nav: "Paginaknoppen", theme: "Wisselen tussen licht en donker", contact: "Contact", save: "Contact opslaan", lang: "Taal", pos: "Verplaats dit menu: onder, links of rechts", bug: "Meld een fout op GitHub", names: { en: "EN: Engels (English)", nl: "NL: Nederlands" } },
  },
};

export { STACK };
