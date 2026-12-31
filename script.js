import {
  profile, services, studio, amigo, timo, eseqr, jobfinder, carhome, dashboard, capstones, projects, skills, experience, education, certificates, eligibility, cvVersions, assistantUrl,
} from "./content.js";
import { icon } from "./icons.js";
import { lookUp } from "./lookup.js";

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const all = (selector) => [...document.querySelectorAll(selector)];
const isVisible = (el) => el.getClientRects().length > 0 && !el.closest(".skip");

/* Small helper that builds elements. Text is always added as text, never as HTML. */
function h(tag, attributes, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes || {})) {
    if (value != null) el.setAttribute(name, value);
  }
  el.append(...children.flat().filter((child) => child != null));
  return el;
}

/* Page content */
all("[data-icon]").forEach((el) => el.prepend(icon(el.dataset.icon)));

const columns = { Built: "first", Tested: "second", Designed: "third" };
const points = (items) => (items ? h("ul", { class: "points" }, items.map((item) => h("li", null, item))) : null);

/* One line of a list: a title, what is under it, and a short note on the right */
const row = ({ title, sub, side, items, symbol, picture, more = [] }) => h("li", null,
  picture ?? (symbol ? icon(symbol) : null),
  h("div", null,
    h("h3", null, title),
    sub ? h("p", null, sub) : null,
    points(items),
    more),
  side ? h("p", { class: "side" }, side) : null);

$("tagline").textContent = profile.tagline;
$("lead").textContent = profile.lead;
$("about").textContent = profile.about;
const shownProjects = projects.filter((p) => p.work !== false);
const featured = shownProjects.filter((p) => p.image);
const projectPicture = (p) => h("figure", null,
  h("img", { src: p.image, alt: p.alt, loading: "lazy" }),
  p.caption ? h("figcaption", null, p.caption) : null);
const projectText = (p) => [
  h("h3", null, p.title),
  p.status ? h("p", { class: "status" }, p.status) : null,
  h("p", null, p.text),
  p.result ? h("p", { class: "result" }, h("b", null, "Result: "), p.result) : null,
  p.link ? h("p", { class: "more" }, h("a", { href: p.link.url }, p.link.label)) : null,
];
const projectRow = (p) => h("li", null,
  p.image ? projectPicture(p) : icon(p.icon),
  h("div", null, projectText(p)),
  h("p", { class: "roles" }, p.roles.flatMap((role) => [h("span", { class: columns[role] }, p.status && role === "Built" ? "Building" : role), " "])));
$("featured-projects").append(...featured.map(projectRow));
$("projects").append(...shownProjects.filter((p) => !p.image).map(projectRow));
$("home-projects").append(...featured.slice(0, 3).map((p) => h("li", null, projectPicture(p), projectText(p))));
$("service-list").append(...services.map((s) => row({
  title: s.title, sub: s.text, symbol: s.icon,
  more: s.link ? [h("p", { class: "more" }, h("a", { href: s.link.url }, s.link.label))] : [],
})));
$("skill-list").append(...skills.map((s) => h("div", null, icon(s.icon), h("h3", null, s.title), h("p", null, s.text))));

/* Certificates: each one opens in a preview, and can be downloaded or checked with its issuer */
const downloadLink = (c, className) => h("a", { href: c.file, download: "", class: className, "aria-label": `Download ${c.title}` }, "Download");
function openPreview(c) {
  $("preview-title").textContent = c.title;
  $("preview-image").src = c.preview;
  $("preview-image").alt = c.title;
  $("preview-actions").replaceChildren(...[
    c.file ? downloadLink(c, "button") : null,
    c.verify ? h("a", { href: c.verify, class: "button plain" }, "Verify on Coursera") : null,
  ].filter(Boolean));
  $("preview").showModal();
}
const previewButton = (c, attributes, ...children) => {
  const button = h("button", { type: "button", ...attributes }, children);
  button.addEventListener("click", () => openPreview(c));
  return button;
};
const certificateActions = (c) => (c.preview || c.file ? h("p", { class: "certificate-actions" },
  c.preview ? previewButton(c, { "aria-label": `Preview ${c.title}` }, "Preview") : null,
  c.file ? downloadLink(c) : null) : null);
const certificateRow = (symbol) => (c) => row({
  title: c.title, sub: c.issuer, side: c.status, symbol,
  picture: c.preview ? previewButton(c, { class: "thumbnail", "aria-hidden": "true", tabindex: "-1" }, h("img", { src: c.preview, alt: "", loading: "lazy" })) : null,
  more: [certificateActions(c), c.courses ? h("details", null,
    h("summary", null, "Certificates for each course"),
    h("ul", { class: "courses" }, c.courses.map((course) => h("li", null,
      h("h4", null, course.title), h("p", null, course.status), certificateActions(course))))) : null],
});
const placeRow = (e) => row({
  title: e.title, sub: e.place, side: e.dates, items: e.points,
  more: [
    e.link ? h("p", { class: "more" }, h("a", { href: e.link.url }, e.link.label)) : null,
    ...(e.document ? [h("p", { class: "document" }, e.document.title), certificateActions(e.document)] : []),
  ],
});
$("job-list").append(...experience.map(placeRow));
$("education-list").append(...education.map(placeRow));
$("certificate-list").append(...certificates.map(certificateRow("award")));
const papers = [...experience, ...education].filter((e) => e.document);
$("paper-list").append(...papers.map((e) => certificateRow("file-text")({ ...e.document, issuer: e.title, status: e.dates })));
$("papers").hidden = !papers.length;
$("eligibility-list").append(...eligibility.map(certificateRow("check")));
$("preview-close").addEventListener("click", () => $("preview").close());
$("preview").addEventListener("click", (event) => { if (event.target === $("preview")) $("preview").close(); });

$("social").append(...profile.links.flatMap((l) => [h("a", { href: l.url }, l.label), " "]));

/* Studio LandTao. TikTok's player only loads when a visitor asks for it. */
const tiktok = `https://www.tiktok.com/@${studio.tiktok}`;
$("studio-tagline").textContent = studio.tagline;
$("studio-text").textContent = studio.text;
$("studio-tiktok").href = tiktok;
if (studio.facebook) {
  $("studio-facebook").href = studio.facebook;
  $("studio-facebook").hidden = false;
}
$("videos-button").addEventListener("click", () => {
  $("videos-button").hidden = true;
  $("videos-note").textContent = "Loading the videos from TikTok…";
  const featured = studio.videos.map((id, i) => h("iframe", {
    src: `https://www.tiktok.com/player/v1/${id}?rel=0&description=1`,
    title: `Studio LandTao video ${i + 1} on TikTok`, allow: "fullscreen", allowfullscreen: "",
  }));
  $("videos").replaceChildren(...featured, h("blockquote", {
    class: "tiktok-embed", cite: tiktok, "data-unique-id": studio.tiktok, "data-embed-type": "creator",
  }, h("section")));
  const player = h("script", { src: "https://www.tiktok.com/embed.js" });
  player.addEventListener("load", () => { $("videos-note").textContent = "A featured video, then the latest ones from TikTok. If they don’t show up here, open TikTok instead."; });
  player.addEventListener("error", () => {
    $("videos").lastElementChild.remove();
    $("videos-button").hidden = false;
    $("videos-note").textContent = "Some videos could not load here. Try again, or open TikTok instead.";
  });
  document.body.append(player);
});

/* Projects with their own page */
function fillProject(id, project, link) {
  for (const part of ["name", "type", "status", "note", "problem", "role", "tools", "stage", "result"]) {
    if (project[part]) $(`${id}-${part}`).textContent = project[part];
  }
  for (const part of ["features", "learned", "results", "steps"]) {
    if (project[part]) $(`${id}-${part}`).append(...project[part].map((item) => h("li", null, item)));
  }
  if (project[link]) {
    $(`${id}-${link}`).href = project[link];
    $(`${id}-${link}`).hidden = false;
  }
  if (project.screens) $(`${id}-screens`).append(...project.screens.map((s) => h("figure", s.phone ? { class: "phone" } : null,
    h("img", { src: s.image, width: s.width, height: s.height, alt: s.sample === false ? s.alt : `${s.alt} Sample data.`, loading: "lazy" }),
    h("figcaption", null, s.sample === false ? s.text : `${s.text} (sample data)`))));
}
fillProject("amigo", amigo, "figma");
fillProject("timo", timo);
fillProject("eseqr", eseqr, "website");
fillProject("jobfinder", jobfinder);
fillProject("carhome", carhome);
$("carhome-versions-note").textContent = carhome.versionsNote;
$("carhome-versions").append(...carhome.versions.map((v) => h("li", null,
  h("img", { src: v.image, width: 1024, height: 550, alt: v.alt, loading: "lazy" }),
  h("h3", null, `Version ${v.title}`),
  h("p", null, v.text))));
fillProject("dashboard", dashboard, "live");
fillProject("capstones", capstones);
$("capstones-groups").append(...capstones.groups.flatMap((group) => [
  h("h2", null, group.title),
  h("ul", { class: "systems" }, group.systems.map((s) => h("li", null, h("h3", null, s.title), s.text ? h("p", null, s.text) : null))),
]));

/* CV */
let version = cvVersions[0];

const cvPart = (title, items) => (items.length ? h("section", null, h("h3", null, title), items) : null);
const cvItem = ({ title, side, text, items }) => h("div", { class: "cv-item" },
  h("h4", null, title), side ? h("p", { class: "side" }, side) : null, text ? h("p", null, text) : null, points(items));

function renderCv() {
  const { role } = version;
  const fits = (skill) => !role || skill.role === role;
  $("sheet").replaceChildren(...[
    h("header", null,
      h("h2", null, profile.name),
      h("p", { class: "cv-title" }, version.title),
      h("p", { class: "cv-contact" },
        h("a", { href: `mailto:${profile.email}` }, profile.email),
        " ", h("a", { href: `mailto:${profile.otherEmail}` }, profile.otherEmail),
        profile.links.filter((l) => l.label !== "Instagram")
          .flatMap((l) => [" ", h("a", { href: l.url }, l.url.replace(/^https:\/\/(www\.)?/, ""))]),
        " ", h("span", null, "Portfolio: ", h("a", { href: profile.site }, profile.site.replace(/^https:\/\/|\/$/g, ""))))),
    cvPart("Summary", [h("p", null, version.summary)]),
    cvPart("Experience", experience.map((e) => cvItem({ title: e.title, side: e.dates, text: e.place, items: e.points }))),
    cvPart("Skills", [...skills.filter(fits), ...skills.filter((s) => !fits(s))].map((s) => cvItem({ title: s.title, text: s.text }))),
    cvPart("Projects", projects.filter((p) => p.cv !== false && (role ? p.roles.includes(role) : p.roles.length)).map((p) => cvItem({ title: p.status ? `${p.title} (${p.status.toLowerCase()})` : p.title, text: p.text }))),
    cvPart("Education", education.map((e) => cvItem({ title: e.title, side: e.dates, text: e.place }))),
    cvPart("Certificates, training and eligibility", [...certificates, ...eligibility].map((c) => cvItem({ title: [c.title, c.issuer].filter(Boolean).join(", "), side: c.status }))),
  ].filter(Boolean));
  for (const button of $("versions").children) button.setAttribute("aria-pressed", String(button.textContent === version.label));
}

$("versions").append(...cvVersions.map((v) => {
  const button = h("button", { type: "button" }, v.label);
  button.addEventListener("click", () => { version = v; renderCv(); });
  return button;
}));
renderCv();

const siteTitle = document.title;
let pageTitle = siteTitle;
$("print").addEventListener("click", () => window.print());
// Browsers use the page title as the name of the saved PDF.
addEventListener("beforeprint", () => {
  if (!$("cv").hidden) document.title = `${profile.name} CV${version.role ? ` - ${version.label}` : ""}`;
});
addEventListener("afterprint", () => { document.title = pageTitle; });

/* Pages. Each one has its own address, such as #work. */
const pages = all(".page");
function showPage() {
  const name = location.hash.slice(1);
  const page = pages.find((p) => p.id === name) || $("home");
  const changed = page.hidden;
  pages.forEach((p) => { p.hidden = p !== page; });
  all("nav a").forEach((a) => {
    const target = a.getAttribute("href").slice(1);
    if (target === page.id) a.setAttribute("aria-current", "page");
    else if (target === page.dataset.menu) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
  pageTitle = page.id === "home" ? siteTitle : `${page.querySelector("h1").textContent} | ${profile.name}`;
  document.title = pageTitle;
  if (changed) scrollTo({ top: 0, behavior: "instant" });
}

/* Assistant */
const examples = ["What has Ron tested?", "Does Ron know React?", "Where has Ron worked?"];
$("ask-note").textContent = assistantUrl
  ? "Answers are written by AI from the facts on this site, and can be wrong. Please don’t share private details."
  : "Answers are looked up from the facts on this site.";

async function askAi(question) {
  const response = await fetch(assistantUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`Assistant answered ${response.status}`);
  const { answer } = await response.json();
  if (!answer) throw new Error("Assistant sent no answer");
  return answer;
}

let latest = 0;
async function ask(question) {
  const turn = ++latest;
  const reply = h("p", null, assistantUrl ? "Writing an answer…" : lookUp(question));
  $("answer").replaceChildren(h("h3", null, question), reply);
  if (!assistantUrl) return;
  let answer;
  try {
    answer = await askAi(question);
  } catch {
    answer = `The AI is not available right now, so this was looked up on this site instead. ${lookUp(question)}`;
  }
  if (turn === latest) reply.textContent = answer;
}

$("ask-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = $("question").value.trim();
  if (question) ask(question);
});
$("suggestions").append(...examples.map((example) => {
  const button = h("button", { type: "button" }, example);
  button.addEventListener("click", () => { $("question").value = example; ask(example); });
  return h("li", null, button);
}));

/* Theme */
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const labelTheme = () => {
  $("theme").setAttribute("aria-label", isDark() ? "Light mode" : "Dark mode");
  $("theme").replaceChildren(icon(isDark() ? "sun" : "moon"));
};

$("theme").addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

/* Self-test: each check returns the elements it looked at and the ones that failed. */
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const parse = (color) => color.match(/[\d.]+/g).map(Number);
const background = (el) => {
  for (let node = el; node; node = node.parentElement) {
    const color = parse(getComputedStyle(node).backgroundColor);
    if (color.length === 3 || color[3] > 0) return color.slice(0, 3);
  }
  return [255, 255, 255];
};
const contrast = (el) => {
  const pair = [luminance(parse(getComputedStyle(el).color).slice(0, 3)), luminance(background(el))];
  return (Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05);
};
const neededContrast = (el) => {
  const style = getComputedStyle(el);
  const size = parseFloat(style.fontSize);
  return size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
};
const hasOwnText = (el) => [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.data.trim());

const checks = [
  {
    name: "Links have a destination",
    find: () => all("a").filter(isVisible),
    fails: (el) => {
      const href = el.getAttribute("href") || "#";
      if (href.startsWith("#")) return href === "#" || !$(href.slice(1));
      return href.includes("example.com");
    },
  },
  {
    name: "Text stands out from its background",
    find: () => all("body *:not(script)").filter((el) => isVisible(el) && hasOwnText(el)),
    fails: (el) => contrast(el) < neededContrast(el),
  },
  {
    name: "Buttons are big enough to tap",
    find: () => all("button, input, .button, nav a, .social a").filter(isVisible),
    fails: (el) => {
      const box = el.getBoundingClientRect();
      return box.width < 24 || box.height < 24;
    },
  },
  {
    name: "Headings go in order",
    find: () => all("h1, h2, h3, h4, h5, h6").filter(isVisible),
    fails: (el, i, list) => Number(el.tagName[1]) > (i ? Number(list[i - 1].tagName[1]) : 0) + 1,
  },
  {
    name: "Nothing runs off the screen",
    find: () => all("h1, h2, h3, p, .button, .roles, .checks, .side, input").filter(isVisible),
    fails: (el) => el.getBoundingClientRect().right > root.clientWidth + 1,
  },
];

let shown = null;

function runChecks() {
  all(".marked").forEach((el) => el.classList.remove("marked"));
  const rows = checks.map((check) => {
    const button = document.createElement("button");
    button.type = "button";
    button.append(check.name, document.createElement("b"));
    const item = document.createElement("li");
    item.append(button);
    return { check, item, button };
  });
  // Put the rows in first, so that the page also tests its own test panel.
  $("results").replaceChildren(...rows.map((row) => row.item));

  let failedChecks = 0;
  for (const row of rows) {
    const found = row.check.find();
    const failed = found.filter(row.check.fails);
    if (failed.length) failedChecks += 1;
    row.item.className = failed.length ? "failed" : "";
    row.button.lastChild.append(...(failed.length
      ? [`${failed.length} of ${found.length} failed`]
      : [icon("check"), `${found.length} passed`]));
    row.targets = failed.length ? failed : found;
    row.button.setAttribute("aria-pressed", "false");
    row.button.addEventListener("click", () => show(shown === row ? null : row, rows));
  }
  shown = null;
  $("summary").textContent = failedChecks
    ? "A check caught the bug. Select it to see where."
    : "These checks just ran in your browser. Select one to see what it looked at.";
}

function show(row, rows) {
  shown = row;
  all(".marked").forEach((el) => el.classList.remove("marked"));
  rows.forEach((r) => r.button.setAttribute("aria-pressed", String(r === row)));
  if (!row) return;
  row.targets.forEach((el) => el.classList.add("marked"));
  if (row.item.className === "failed") row.targets[0].scrollIntoView({ block: "center" });
}

/* Bugs a visitor can plant, one after another */
const bugs = ["contrast", "link", "target"];
const servicesLink = $("see-services").getAttribute("href");
let planted = 0;

$("bug").addEventListener("click", () => {
  if (root.dataset.bug) {
    delete root.dataset.bug;
  } else {
    root.dataset.bug = bugs[planted % bugs.length];
    planted += 1;
  }
  $("see-services").setAttribute("href", root.dataset.bug === "link" ? "#" : servicesLink);
  $("bug").textContent = root.dataset.bug ? "Fix the bug" : "Plant a bug";
  runChecks();
});

/* Run now, and again whenever the answer could change */
const refresh = () => { labelTheme(); runChecks(); };
let resizing;
addEventListener("resize", () => { clearTimeout(resizing); resizing = setTimeout(refresh, 200); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
new MutationObserver(refresh).observe(root, { attributeFilter: ["data-theme"] });

// Pages fade into each other where the browser supports it.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
addEventListener("hashchange", async () => {
  if (document.startViewTransition && !calm.matches) {
    await document.startViewTransition(showPage).updateCallbackDone;
  } else {
    showPage();
  }
  runChecks();
});
$("bug").hidden = false;
labelTheme();
showPage();
document.fonts.ready.then(runChecks);

/* Browsers keep a copy of this site for a while. If a newer version is online, load it. */
const files = [
  location.pathname, document.querySelector('link[rel="stylesheet"]').href, import.meta.url,
  ...["./content.js", "./lookup.js", "./icons.js"].map((file) => import.meta.resolve?.(file) ?? file),
];
const read = (cache) => Promise.all(files.map(async (file) => {
  const response = await fetch(file, { cache });
  if (!response.ok) throw new Error(`${file} answered ${response.status}`);
  return response.text();
}));
const loaded = read("force-cache");
async function update() {
  try {
    const [before, now] = [await loaded, await read("no-cache")];
    const busy = $("preview").open || $("question").value || $("answer").childElementCount;
    const justUpdated = Date.now() - Number(sessionStorage.getItem("updated")) < 60000;
    if (busy || justUpdated || now.every((text, i) => text === before[i])) return;
    sessionStorage.setItem("updated", Date.now());
    location.reload();
  } catch { /* Offline, or the browser blocks storage: keep showing this version. */ }
}
update();
document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });
