"use strict";

const $ = (id) => document.getElementById(id);
const app = $("app");
const narrow = matchMedia("(max-width: 760px)");

/* ---------- cut-out lettering ---------- */
const RN_FONTS = ["'Anton'", "'Playfair Display'", "'Archivo Black'", "'Oswald'"];
const RN_COL = [["#fff", "#0a0a0a"], ["#0a0a0a", "#fff"], ["#e5001a", "#fff"], ["#fff", "#e5001a"], ["#0a0a0a", "#fff"]];

function ransom(text) {
  let k = 0;
  const letters = [...text].map((ch, i) => {
    if (ch === " ") return '<span class="sp"></span>';
    const r = (i * 37 + ch.charCodeAt(0) * 17 + text.length * 11) % 97;
    const [bg, fg] = RN_COL[r % RN_COL.length];
    const font = RN_FONTS[(r >> 1) % RN_FONTS.length];
    const size = (0.88 + (r % 6) / 18).toFixed(2);
    return `<span class="rn" style="--k:${k++};font-family:${font},Impact,sans-serif;font-weight:900;background:${bg};color:${fg};transform:rotate(${(r % 13) - 6}deg) translateY(${(r % 7) - 3}px);font-size:${size}em">${ch.toUpperCase()}</span>`;
  });
  // screen readers get the plain word, not one letter at a time
  return `<span class="sr">${text}</span><span class="rl" aria-hidden="true">${letters.join("")}</span>`;
}

/* ---------- views ---------- */
const newTab = '<span class="sr"> (opens in a new tab)</span>';
const bullets = (items) => `<ul>${items.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const paper = (inner, cls = "") => `<div class="cw ${cls}"><div class="card">${inner}</div></div>`;

function listDetail(rows) {
  const items = rows
    .map((row) => `<li class="lw"><button class="li" type="button" aria-controls="det">${row}</button></li>`)
    .join("");
  return `<div class="ld"><ul class="list">${items}</ul>${paper("", "panel")}</div>`;
}

const VIEWS = [
  {
    slug: "profile",
    title: "Profile",
    line: "Senior frontend engineer. Accessibility focused.",
    html: () =>
      `<div class="two">${paper(
        '<span class="kind">Character data</span><h2>frontalspy</h2><dl class="st">' +
          "<dt>Class</dt><dd>Senior Frontend Engineer</dd><dt>Level</dt><dd>10+ years</dd><dt>Now</dt><dd>Senior Frontend Engineer at Corto</dd>" +
          "<dt>Specialty</dt><dd>React, TypeScript, design systems</dd><dt>Training</dt><dd>BSc Information Technology, UTS</dd>" +
          "<dt>Languages</dt><dd>English, Cantonese</dd><dt>Base</dt><dd>Sydney, Australia</dd></dl>",
      )}${paper(
        '<h2 class="kind">Briefing</h2><p>Senior Frontend Engineer specialising in React, TypeScript, and design systems. I\'ve spent 10+ years building high-traffic apps and leading teams to ship good software.</p><p>Lately I\'ve been deep in AI-augmented development, using agentic workflows to turn requirements into production-ready code and multiply what a small team can deliver.</p><p>I care about clean architecture, accessible UIs, quality code and developer tools, and an engineering culture that actually makes people better at their jobs.</p><p>Outside work I build tools around the games I play, and run a homelab to host them.</p>',
      )}</div>`,
  },
  {
    slug: "missions",
    title: "Missions",
    line: "Seven public projects, from campaign notes to Discord bots.",
    html: () => listDetail(DATA.quests.map((q) => q.name)),
    detail: (i) => {
      const q = DATA.quests[i];
      return `<span class="kind">${q.kind}</span><h2>${q.name}</h2><p>${q.text}</p><ul class="chips">${q.stack.map((s) => `<li>${s}</li>`).join("")}</ul><a class="more" href="${q.repo || DATA.contact.github}" target="_blank" rel="noopener">${q.repo ? "View repo on GitHub" : "More on GitHub"}${newTab}</a>`;
    },
  },
  {
    slug: "arsenal",
    title: "Arsenal",
    line: "React, TypeScript and the rest of the loadout.",
    html: () => listDetail(DATA.gear.map((g) => `<em>${g.tag}</em>${g.name}`)),
    detail: (i) => {
      const g = DATA.gear[i];
      return `<span class="kind">${g.tag}</span><h2>${g.name}</h2><p>${g.note}</p>`;
    },
  },
  {
    slug: "history",
    title: "History",
    line: "Where I've worked so far.",
    html: () => listDetail(DATA.jobs.map((j) => `<em>${j.yr}</em>${j.name}`)),
    detail: (i) => {
      const j = DATA.jobs[i];
      return `<span class="kind">${j.role}</span><h2>${j.name}</h2><p class="when">${j.when} / ${j.where}</p>${j.pts.length ? bullets(j.pts) : `<p>${j.note}</p>`}`;
    },
  },
  {
    slug: "contact",
    title: "Contact",
    line: "Say hello.",
    html: () => {
      const c = DATA.contact;
      const link = (href, label, sub, external) =>
        `<li class="lw"><a class="cbtn" href="${href}"${external ? ' target="_blank" rel="noopener"' : ""}>${label}<small>${sub}</small>${external ? newTab : ""}</a></li>`;
      return (
        paper(
          `<h2 class="kind">Why work with me</h2>${bullets([
            "I ship on time: multiple React and Next.js launches reaching tens of thousands of monthly users.",
            "Accessible by default: 50 accessibility issues down to 0 within two sprints.",
            "I make teams faster: mentoring juniors and better tooling lifted delivery by 40%.",
            "I build for fun too: bots, servers and tools, many of them self-hosted.",
          ])}`,
          "why",
        ) +
        `<ul class="list links">${link(c.github, "GitHub", "Code and projects", true)}${link(c.linkedin, "LinkedIn", "Career history", true)}</ul>`
      );
    },
  },
  {
    slug: "resume",
    title: "Resume",
    line: "Download the PDF.",
    file: "frontalspy-resume.pdf", // a download, not a screen
  },
];

/* ---------- preferences and sound ---------- */
function readPref(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === "on" || value === "off" ? value === "on" : fallback;
  } catch {
    return fallback; // storage can be blocked
  }
}
function savePref(key, on) {
  try {
    localStorage.setItem(key, on ? "on" : "off");
  } catch {
    // the choice then lasts for this visit only
  }
}

let sound = readPref("sound", true);
let motion = readPref("motion", !matchMedia("(prefers-reduced-motion: reduce)").matches);
let audio;

function applyPrefs() {
  $("snd").setAttribute("aria-pressed", String(sound));
  $("motion").setAttribute("aria-pressed", String(motion));
  document.documentElement.classList.toggle("still", !motion);
}

function tone(type, from, to, duration, volume, at) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, at + duration);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(at);
  osc.stop(at + duration);
}

function sfx(kind) {
  // browsers block audio until the visitor has interacted with the page
  if (!sound || navigator.userActivation?.hasBeenActive === false) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const t = audio.currentTime;
    if (kind === "move") tone("square", 620, 760, 0.05, 0.03, t);
    if (kind === "ok") {
      tone("square", 523, 523, 0.06, 0.035, t);
      tone("square", 784, 784, 0.1, 0.035, t + 0.06);
    }
    if (kind === "back") tone("square", 500, 300, 0.12, 0.03, t);
    if (kind === "wipe") tone("sawtooth", 160, 1500, 0.34, 0.025, t);
  } catch {
    // sound is decoration; never break navigation over it
  }
}

/* ---------- selection ---------- */
let menuIndex = 0;
let itemIndex = 0;
let view = null;

const menuLinks = () => [...$("menu").querySelectorAll(".mi")];
const listItems = () => [...$("vb").querySelectorAll(".list .li, .list .cbtn")];

function selectMenu(i) {
  menuIndex = (i + VIEWS.length) % VIEWS.length;
  menuLinks().forEach((link, k) => link.parentElement.classList.toggle("sel", k === menuIndex));
  $("pvNum").textContent = `0${menuIndex + 1}`;
  $("pvName").innerHTML = ransom(VIEWS[menuIndex].title);
  $("pvLine").textContent = VIEWS[menuIndex].line;
  const pv = $("pv");
  pv.classList.remove("pop");
  void pv.offsetWidth; // restart the animation
  pv.classList.add("pop");
}

// Wide screens show the detail beside the list; narrow ones open it under the tapped item.
// itemIndex -1 means every item is collapsed (narrow only).
function showDetail(i) {
  itemIndex = i;
  const panel = $("vb").querySelector(".panel");
  listItems().forEach((button, k) => {
    button.parentElement.classList.toggle("sel", k === i);
    button.removeAttribute("aria-current");
    button.removeAttribute("aria-expanded");
    if (narrow.matches) button.setAttribute("aria-expanded", String(k === i));
    else if (k === i) button.setAttribute("aria-current", "true");
  });
  panel.hidden = i < 0;
  if (i < 0) return;
  panel.firstElementChild.innerHTML = view.detail(i);
  panel.id = "det";
  const host = narrow.matches ? listItems()[i].parentElement : $("vb").querySelector(".ld");
  host.append(panel);
}

/* ---------- routing ---------- */
const currentRoute = () => {
  const hash = location.hash.slice(1);
  if (!hash) return "splash";
  return VIEWS.some((v) => v.slug === hash && !v.file) ? hash : "menu";
};

let shown = null;
let busy = false;
let cameFromMenu = false;

function render() {
  const previous = shown;
  shown = currentRoute();
  view = VIEWS.find((v) => v.slug === shown) ?? null;
  const state = view ? "view" : shown === "menu" ? "home" : "splash";
  app.dataset.s = state;
  $("splash").hidden = state !== "splash";
  $("home").hidden = state !== "home";
  $("view").hidden = state !== "view";
  document.title = view ? `${view.title} | frontalspy` : "Brendon Ngan (frontalspy) | Portfolio";

  if (view) {
    menuIndex = VIEWS.indexOf(view);
    $("vt").innerHTML = ransom(view.title);
    $("vb").innerHTML = view.html();
    if (view.detail) showDetail(narrow.matches ? -1 : 0);
    else itemIndex = 0;
  }
  if (state === "home") selectMenu(menuIndex);
  scrollTo(0, 0);

  // move focus with the screen, but leave it alone on first load
  if (previous === null) return;
  if (view) $("vt").focus({ preventScroll: true });
  if (state === "home") menuLinks()[menuIndex].focus();
  if (state === "splash") $("press").focus({ preventScroll: true });
}

function transition() {
  if (busy) return; // the running wipe re-checks the route when it finishes
  if (!motion) {
    render();
    return;
  }
  busy = true;
  sfx("wipe");
  for (const [el, name] of [[$("flash"), "fl"], [$("wipe"), "run"]]) {
    el.classList.remove(name);
    void el.offsetWidth;
    el.classList.add(name);
  }
  setTimeout(render, 360);
  setTimeout(() => {
    $("wipe").classList.remove("run");
    busy = false;
    if (shown !== currentRoute()) transition();
  }, 800);
}

function back() {
  sfx("back");
  if (cameFromMenu) history.back();
  else location.replace("#menu");
}

const start = () => {
  sfx("ok");
  location.replace("#menu");
};

/* ---------- events ---------- */
addEventListener("hashchange", (e) => {
  cameFromMenu = new URL(e.oldURL).hash === "#menu" && currentRoute() !== "menu";
  transition();
});
narrow.addEventListener("change", () => {
  if (view?.detail) showDetail(narrow.matches ? itemIndex : Math.max(itemIndex, 0));
});

$("splash").addEventListener("click", start);
$("bk").addEventListener("click", (e) => {
  e.preventDefault();
  back();
});
$("snd").addEventListener("click", () => {
  sound = !sound;
  savePref("sound", sound);
  applyPrefs();
  sfx("ok");
});
$("motion").addEventListener("click", () => {
  motion = !motion;
  savePref("motion", motion);
  applyPrefs();
});

$("menu").addEventListener("click", () => sfx("ok"));
$("menu").addEventListener("focusin", (e) => {
  const i = menuLinks().indexOf(e.target);
  if (i >= 0 && i !== menuIndex) {
    selectMenu(i);
    sfx("move");
  }
});
$("menu").addEventListener("pointerover", (e) => {
  if (e.pointerType !== "mouse") return;
  const i = menuLinks().indexOf(e.target.closest(".mi"));
  if (i >= 0 && i !== menuIndex) {
    selectMenu(i);
    sfx("move");
  }
});

$("vb").addEventListener("click", (e) => {
  const button = e.target.closest(".li");
  if (!button) return;
  const i = listItems().indexOf(button);
  showDetail(narrow.matches && i === itemIndex ? -1 : i);
  sfx("move");
  // closing the previous item can push the tapped one off screen
  if (narrow.matches) button.scrollIntoView({ block: "nearest" });
});

const ARROWS = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };
const LETTERS = { w: -1, a: -1, s: 1, d: 1 };

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const target = e.target;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const onBody = target === document.body;

  if (shown === "splash") {
    if (onBody && (key.length === 1 || key === "Enter" || key in ARROWS)) {
      e.preventDefault();
      start();
    }
    return;
  }

  // letter shortcuts only work while a game menu has focus (WCAG 2.1.4)
  const inMenu = Boolean(target.closest?.("#menu, .list"));
  const step = ARROWS[key] ?? (inMenu ? LETTERS[key] : undefined);

  if (view && (key === "Escape" || key === "Backspace" || (inMenu && key === "x"))) {
    e.preventDefault();
    if (!e.repeat) back();
    return;
  }
  if (inMenu && (key === "z" || (key === " " && target.tagName === "A"))) {
    e.preventDefault();
    target.click();
    return;
  }
  if (step === undefined) {
    if (shown === "menu" && onBody && key === "Enter") menuLinks()[menuIndex].click();
    return;
  }

  if (shown === "menu" && (inMenu || onBody)) {
    e.preventDefault();
    const links = menuLinks();
    links[(menuIndex + step + links.length) % links.length].focus();
    return;
  }

  // elsewhere the arrow keys keep scrolling the page
  const items = view ? listItems() : [];
  if (!items.length || !(inMenu || target === $("vt"))) return;
  e.preventDefault();
  const from = inMenu ? items.indexOf(target) : -1;
  const next = from < 0 ? 0 : (from + step + items.length) % items.length;
  if (view.detail) showDetail(next);
  items[next].focus();
  sfx("move");
});

/* ---------- setup ---------- */
$("menu").innerHTML = VIEWS.map(
  (v, i) =>
    `<li class="mw" style="--i:${i}"><a class="mi" ${v.file ? `href="${v.file}" download` : `href="#${v.slug}"`} aria-labelledby="t-${v.slug}" aria-describedby="d-${v.slug}"><i aria-hidden="true">0${i + 1}</i><span id="t-${v.slug}">${v.title}</span><small id="d-${v.slug}">${v.line}</small></a></li>`,
).join("");
$("logo").innerHTML = ransom("frontalspy");
$("star").setAttribute(
  "points",
  Array.from({ length: 32 }, (_, i) => {
    const r = i % 2 ? 66 : 98;
    const a = (i * Math.PI) / 16;
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  }).join(" "),
);
$("shards").innerHTML = Array.from({ length: 14 }, (_, i) => {
  const delay = ((i * 2.3) % 12).toFixed(1);
  return `<b style="--w:${18 + ((i * 29) % 46)}px;--c:${i % 3 ? "#0a0a0a" : "#fff"};--d:${10 + ((i * 3) % 9)}s;--dl:-${delay}s;left:${(i * 71) % 100}%"></b>`;
}).join("");
// jagged edges for the wipe strips
$("wipe").querySelectorAll("i").forEach((strip, k) => {
  const rows = Array.from({ length: 15 }, (_, j) => [(j + k) % 2, (j * 100) / 14]);
  const left = rows.map(([odd, y]) => `${odd ? 0 : 6}% ${y}%`);
  const right = rows.map(([odd, y]) => `${odd ? 100 : 94}% ${y}%`).reverse();
  strip.style.clipPath = `polygon(${[...left, ...right].join(",")})`;
});

const today = new Date();
$("hudDate").textContent = `${today.getMonth() + 1}/${today.getDate()}`;
$("hudDay").textContent = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][today.getDay()];
if (matchMedia("(pointer: coarse)").matches) $("press").textContent = "TAP TO START";

if (matchMedia("(hover: hover)").matches) {
  addEventListener("pointermove", (e) => {
    if (!motion) return;
    app.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
    app.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
  });
}

history.scrollRestoration = "manual";
applyPrefs();
render();
