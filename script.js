const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const all = (selector) => [...document.querySelectorAll(selector)];
const isVisible = (el) => el.getClientRects().length > 0 && !el.closest(".skip");

/* Theme */
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const labelTheme = () => { $("theme").textContent = isDark() ? "Light mode" : "Dark mode"; };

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
    find: () => all("button, .button, nav a, .social a").filter(isVisible),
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
    find: () => all("h1 span, h2, h3, p, .button, .roles, .checks").filter(isVisible),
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
    row.button.lastChild.textContent = failed.length ? `${failed.length} of ${found.length} failed` : `${found.length} passed`;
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
const email = $("email").getAttribute("href");
let planted = 0;

$("bug").addEventListener("click", () => {
  if (root.dataset.bug) {
    delete root.dataset.bug;
  } else {
    root.dataset.bug = bugs[planted % bugs.length];
    planted += 1;
  }
  $("email").setAttribute("href", root.dataset.bug === "link" ? "#" : email);
  $("bug").textContent = root.dataset.bug ? "Fix the bug" : "Plant a bug";
  runChecks();
});

/* Run now, and again whenever the answer could change */
const refresh = () => { labelTheme(); runChecks(); };
let resizing;
addEventListener("resize", () => { clearTimeout(resizing); resizing = setTimeout(refresh, 200); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
new MutationObserver(refresh).observe(root, { attributeFilter: ["data-theme"] });

$("bug").hidden = false;
labelTheme();
document.fonts.ready.then(() => Promise.allSettled(document.getAnimations().map((a) => a.finished))).then(runChecks);
