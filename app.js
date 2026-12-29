/* ============ CONFIG: edit everything here ============ */
const CONFIG = {
  fontUrl: "",   // e.g. "assets/MyCoptic.ttf" (empty = use the @font-face in styles.css)
  modelUrl: "",  // e.g. "assets/sweatshirt.glb" (.glb or .gltf; empty = placeholder)

  // Small verse under the hero. Paste your approved text here.
  heroVerse: { text: 'لأَنَّهُ يُولَدُ لَنَا وَلَدٌ وَنُعْطَى ابْنًا، وَتَكُونُ الرِّيَاسَةُ عَلَى كَتِفِهِ، وَيُدْعَى اسْمُهُ عَجِيبًا، مُشِيرًا، إِلَهًا قَدِيرًا، أَبًا أَبَدِيًّا، رَئِيسَ السَّلاَمِ.', reference: "(إش 9: 6)" },

  signatureImage: "assets/signature.png",
  nativityImage: "assets/nativity.webp",  // e.g. "assets/nativity.jpg" (empty = placeholder frame)

  verses: [
    { reference: "سفر إشعياء النبي (إش 7: 14)", text: "وَلكِنْ يُعْطِيكُمُ السَّيِّدُ نَفْسُهُ آيَةً: هَا الْعَذْرَاءُ تَحْبَلُ وَتَلِدُ ابْنًا وَتَدْعُو اسْمَهُ «عِمَّانُوئِيلَ».", commentary: `بتولية القديسة مريم هي برهان على إيماننا بالسيد المسيح أنه ليس من زرع بشر… لقد حملت "عمانوئيل" الذي يعني "الله معنا"؛ نزل إلينا متجسدًا في الأحشاء البتولية لتحمل طبيعتنا ويصير واحدًا معنا.

«الذين أعلنوا أنه عمانوئيل المولود من البتول (إش 7: 14) أعلنوا أيضًا اتحاد كلمة الله بصنعة يديه.»
— القديس إيريناؤس

«ميلادك الإلهي يا رب قد وهب البشرية كلها ميلادًا… المجد لك يا من صرت طفلًا لكي تجعل الكل جديدًا.»
— القديس مار أفرام السرياني

«إننا نؤكد أن الابن وحيد الجنس قد صار إنسانًا… حتى إذ يولد من امرأة حسب الجسد يعيد الجنس البشري فيه من جديد.»
— القديس كيرلس الكبير

المصدر: تفسير سفر إشعياء، القمص تادرس يعقوب ملطي ` },
    { reference: "إنجيل متى الرسول (مت 1: 23)", text: '«هُوَذَا الْعَذْرَاءُ تَحْبَلُ وَتَلِدُ ابْنًا، وَيَدْعُونَ اسْمَهُ عِمَّانُوئِيلَ» الَّذِي تَفْسِيرُهُ: اَللهُ مَعَنَا.', commentary: `يذكّرنا متى بنبوة إشعياء (إش 7: 14)… ويفسر لنا معنى "عِمَّانُوئِيلَ" أي أن الله يتجسد ويصير بشرا بيننا، ويفدينا ويكون معنا ويسكن فينا.

إن كان الله يعلن اسمه عمانوئيل، أي الله معنا، فهو في حبه يريد أن يقترب إلينا، ويكون معنا ليخلّصنا من كل خطايانا ومتاعبنا.
— الموسوعة الكنسية لتفسير العهد الجديد، كنيسة مارمرقس بمصر الجديدة

«شعبه ليس هم اليهود وحدهم، وإنما يشمل كل من يقتربون إليه، ويتقبّلون المعرفة الصادرة عنه.»
— القديس يوحنا الذهبي الفم

المصدر: تفسير إنجيل متى، القمص تادرس يعقوب ملطي ` },
  ],

  credit: "هذه الصفحة جزء تفاعلي من القطعة، نتأمل من خلالها في ميلاد السيد المسيح ونستفيد منه: الله صار معنا.",
  author: "",
  authorCoptic: ":wmac",

  links: {
    snapchat:  "https://www.snapchat.com/add/toma153mk", 
    instagram: "https://instagram.com/thomas_elmukhtar/",
    facebook:  "https://facebook.com/tomas.samy.315",
    whatsapp: "https://wa.me/Thomas_Samy",  
    phone:     "tel:+201272853511",
  },
};
/* ====================================================== */

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || "", textContent: text || "" });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n) => Math.min(1, Math.max(0, n));

/* Font override */
if (CONFIG.fontUrl) {
  new FontFace("CopticConfig", `url("${CONFIG.fontUrl}")`).load().then((f) => {
    document.fonts.add(f);
    document.documentElement.style.setProperty("--title-font", '"CopticConfig", serif');
  }).catch(() => console.warn("Font not found:", CONFIG.fontUrl));
}

/* Hero verse */
const hv = $("#heroVerse");
hv.append(CONFIG.heroVerse.text, el("cite", "", CONFIG.heroVerse.reference));

/* Verse cards */
const NAME = /(ع[\u064B-\u0652]*م[\u064B-\u0652]*ا[\u064B-\u0652]*ن[\u064B-\u0652]*و[\u064B-\u0652]*ئ[\u064B-\u0652]*ي[\u064B-\u0652]*ل[\u064B-\u0652]*)/;
const marked = (cls, text) => {
  const p = el("p", cls);
  text.split(NAME).forEach((part, i) => p.append(i % 2 ? el("mark", "", part) : part));
  return p;
};
CONFIG.verses.forEach((v, i) => {
  const card = el("article", "card"), btn = el("button");
  const panel = el("div", "panel"), wrap = el("div"), inner = el("div", "inner");
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "panel" + i);
  btn.append(el("span", "ref", v.reference), el("span", "plus"));
  panel.id = "panel" + i;
  inner.append(el("h3", "", "التفسير"));
  // blank line = new block; a line starting with — is the author
  v.commentary.split(/\n\s*\n/).forEach((block) => {
    const [body, author] = block.split("\n— ");
    const q = el("div", author ? "quote" : body.startsWith("المصدر") ? "source" : "plain");
    q.append(el("p", "", body));
    if (author) q.append(el("cite", "", author));
    inner.append(q);
  });
  const rest = [...inner.children].slice(2); // after the heading and first passage
  if (rest.length) {
    const box = el("div"), more = el("button", "more", "اقرأ المزيد");
    more.type = "button";
    box.hidden = true;
    box.append(...rest);
    more.onclick = () => {
      box.hidden = !box.hidden;
      more.textContent = box.hidden ? "اقرأ المزيد" : "عرض أقل";
    };
    inner.append(box, more);
  }
  btn.onclick = () => btn.setAttribute("aria-expanded", card.classList.toggle("open"));
  wrap.append(inner); panel.append(wrap);
  card.append(btn, marked("verse", v.text), panel);
  card.dataset.reveal = "";
  $("#cards").append(card);
});

/* Size the name to fill the screen width, whatever the font */
function fitName() {
  const h1 = $("h1"), used = [...h1.children].reduce((w, s) => w + s.offsetWidth, 0);
  if (used) h1.style.fontSize = parseFloat(getComputedStyle(h1).fontSize) * Math.min(innerWidth * 0.92, 760) / used + "px";
}
document.fonts.ready.then(fitName);
document.fonts.addEventListener("loadingdone", fitName);
addEventListener("resize", fitName);

if (CONFIG.signatureImage) Object.assign($("#signature"), { src: CONFIG.signatureImage, hidden: false });

/* Nativity picture */
if (CONFIG.nativityImage) {
  $("#nativity").append(Object.assign(el("img"), { src: CONFIG.nativityImage, alt: "ميلاد السيد المسيح", loading: "lazy" }));
} else {
  $("#nativity").previousElementSibling.remove();
  $("#nativity").remove();
}

/* Emmanuel letter by letter */
const name = $("h1");
name.setAttribute("aria-label", "Ⲉⲙⲙⲁⲛⲟⲩⲏⲗ");
name.replaceChildren(...[...name.textContent].map((c, i) => {
  const s = el("span", "", c);
  s.style.animationDelay = 0.25 + i * 0.05 + "s";
  return s;
}));

/* Footer */
const icons = {
  snapchat: ["Snapchat", '<path d="M12 3c3.3 0 5 2.4 5 5.5v2l2-.5c1 .5 0 1.6-1.5 2 .5 2 2 3.5 4 4-.5 1-2 1-3 1.2l-.5 1.6c-1.5-.3-2.5 0-3.5 1-1.6 1.3-3.4 1.3-5 0-1-1-2-1.3-3.5-1l-.5-1.6C4.5 17 3 17 2.5 16c2-.5 3.5-2 4-4C5 11.6 4 10.5 5 10l2 .5v-2C7 5.4 8.7 3 12 3z"/>'],
  instagram: ["Instagram", '<path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.2-3.4a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>'],
  facebook: ["Facebook", '<path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z"/>'],
  whatsapp: ["WhatsApp", '<path d="M12 2a10 10 0 00-8.6 15L2 22l5.1-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zM8.700 7.500c.4-.2 1-.2 1.2.3l.9 2.1-.8 1.1c.8 1.600 2 2.800 3.700 3.600l.9-1.100 2.100 1c.2 1-.7 2.200-1.9 2.300-3 .2-7.300-4-7.300-6.900 0-1.100.5-2 1.200-2.400z"/>'],
  phone: ["Phone", '<path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.1.37 2.3.57 3.6.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.3.2 2.5.6 3.6a1 1 0 01-.25 1z"/>'],
};
for (const k of ["credit", "author", "authorCoptic"]) $("#" + k).textContent = CONFIG[k];
for (const [key, [label, path]] of Object.entries(icons)) {
  const a = el("a");
  a.href = CONFIG.links[key];
  a.setAttribute("aria-label", label);
  if (key !== "phone") { a.target = "_blank"; a.rel = "noopener"; }
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  $("#social").append(a);
}

/* 3D viewer */
const stage = $("#stage");
function placeholder() {
  const shape = "M75 30Q100 48 125 30L155 40L188 150L164 158L146 95L146 165L54 165L54 95L36 158L12 150L45 40Z";
  const ghost = el("div", "ghost"), spin = el("div", "spin");
  for (let z = -10; z <= 10; z += 4) {
    spin.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 200 200" style="transform:translateZ(${z}px)" aria-hidden="true"><path d="${shape}"/></svg>`);
  }
  ghost.append(spin);
  stage.replaceChildren(ghost);
  stage.tabIndex = 0;
  stage.setAttribute("role", "img");
  stage.setAttribute("aria-label", "مجسم مؤقت للقطعة");
  let angle = -20, lastX = null;
  const turn = (d) => spin.style.setProperty("--a", (angle += d) + "deg");
  stage.onpointerdown = (e) => { lastX = e.clientX; stage.setPointerCapture(e.pointerId); };
  stage.onpointermove = (e) => { if (lastX !== null) { turn((e.clientX - lastX) * 0.6); lastX = e.clientX; } };
  stage.onpointerup = stage.onpointercancel = () => (lastX = null);
  stage.onkeydown = (e) => {
    if (e.key === "ArrowLeft") turn(-15);
    if (e.key === "ArrowRight") turn(15);
  };
}
function loadModel() {
  const script = el("script");
  script.type = "module";
  script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
  script.onerror = placeholder;
  document.head.append(script);
  const viewer = el("model-viewer");
  const attrs = { src: CONFIG.modelUrl, alt: "مجسم ثلاثي الأبعاد للقطعة", "camera-controls": "", "touch-action": "pan-y", "disable-zoom": "", "shadow-intensity": "1", ...(calm ? {} : { "auto-rotate": "", "auto-rotate-delay": "1500", "rotation-per-second": "14deg" }) };
  for (const [k, v] of Object.entries(attrs)) viewer.setAttribute(k, v);
  viewer.addEventListener("error", placeholder);
  stage.replaceChildren(viewer);
}
placeholder();
if (CONFIG.modelUrl) {
  // load the 3D library only when the visitor gets close
  new IntersectionObserver(([entry], io) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    stage.onpointerdown = stage.onpointermove = stage.onkeydown = null;
    stage.removeAttribute("role"); stage.removeAttribute("tabindex");
    loadModel();
  }, { rootMargin: "400px" }).observe(stage);
}

/* Stars + scroll depth */
const canvas = $("#stars"), ctx = canvas.getContext("2d");
let stars = [], w = 0, h = 0;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  if (w === canvas.clientWidth && h === canvas.clientHeight) return;
  w = canvas.clientWidth; h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  stars = Array.from({ length: Math.min(160, (w * h) / 6000) }, () => ({
    x: Math.random() * w, y: Math.random() * h, z: Math.random(), t: Math.random() * 6.3,
  }));
  if (calm) draw(0);
}
function draw(time) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  for (const s of stars) {
    const y = (((s.y - (calm ? 0 : scrollY * (0.05 + s.z * 0.2))) % h) + h) % h;
    const a = 0.2 + s.z * 0.4 + (calm ? 0 : Math.sin(time / 900 + s.t) * 0.18);
    ctx.globalAlpha = a;
    ctx.fillRect(s.x, y, 0.6 + s.z, 0.6 + s.z);
    if (s.z > 0.95) { // a few tiny four-point glints
      const r = 3 + a * 4;
      ctx.globalAlpha = a * 0.5;
      ctx.fillRect(s.x - r, y + 0.5, r * 2 + 1.5, 0.6);
      ctx.fillRect(s.x + 0.5, y - r, 0.6, r * 2 + 1.5);
    }
  }
}
const title = $("#title");
let queued = false;
const star = $(".star"), spot = $("#starSpot"), fade = $("#topfade");
// the star rides up with the hero and eases into place at the top
let eased = scrollY, starTop = 0, running = false, lastPaint = 0;
function paintStar(now) {
  const dt = now && lastPaint ? Math.min(50, now - lastPaint) : 16;
  lastPaint = now || 0;
  eased += (scrollY - eased) * (calm ? 1 : 1 - Math.exp(-dt / 120));
  const d = starTop - eased - 8;
  // soft landing: no hard stop when it reaches the top
  const y = 8 + (d > 80 ? d : d > -80 ? (d + 80) ** 2 / 320 : 0);
  let p = clamp(eased / Math.max(1, starTop + 72));
  p = p * p * (3 - 2 * p);
  const s = 1 - p * 0.5;
  star.style.transform = `translate3d(-50%, ${y - (star.clientHeight * (1 - s)) / 2}px, 0) scale(${s}) rotate(${calm ? 0 : p * 90}deg)`;
  fade.style.opacity = p;
  running = Math.abs(scrollY - eased) > 0.3;
  if (!running) lastPaint = 0;
  if (running) requestAnimationFrame(paintStar);
}
function moveStar() {
  starTop = 0;
  for (let n = spot; n; n = n.offsetParent) starTop += n.offsetTop;
  if (!running) paintStar();
}
function onScroll() {
  queued = false;
  moveStar();
  if (!calm) title.style.setProperty("--s", clamp(scrollY / (innerHeight * 0.8)));
}
addEventListener("scroll", () => {
  if (!queued) { queued = true; requestAnimationFrame(onScroll); }
}, { passive: true });

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); }
}, { threshold: 0.1 });
document.querySelectorAll("[data-reveal]").forEach((n) => seen.observe(n));

let last = 0;
function twinkle(time) {
  if (time - last > 32) { draw(time); last = time; } // ~30fps keeps phones smooth
  requestAnimationFrame(twinkle);
}
addEventListener("resize", () => { resize(); onScroll(); });
resize();
onScroll();
if (!calm) requestAnimationFrame(twinkle);
