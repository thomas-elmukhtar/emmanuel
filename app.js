/* ============ CONFIG: edit everything here ============ */
const CONFIG = {
  fontUrl: "",   // e.g. "assets/MyCoptic.ttf" (empty = use the @font-face in styles.css)
  modelUrl: "assets/sweatshirt.glb",  // e.g. "assets/sweatshirt.glb" (.glb or .gltf; empty = placeholder)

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
  s.style.animationDelay = 0.05 + i * 0.025 + "s";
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

// drag helper: sideways rotates, up/down still scrolls the page (iOS needs the touch events)
function drag(node, turn, hold) {
  let lastX = null, startX = 0, startY = 0, axis = null;
  const release = () => { lastX = null; hold(false); };
  node.addEventListener("touchstart", (e) => {
    startX = lastX = e.touches[0].clientX; startY = e.touches[0].clientY; axis = null; hold(true);
  }, { passive: true });
  node.addEventListener("touchmove", (e) => {
    const { clientX: x, clientY: y } = e.touches[0];
    const dx = Math.abs(x - startX), dy = Math.abs(y - startY);
    if (!axis && Math.max(dx, dy) > 4) axis = dx > dy * 0.8 ? "x" : "y";
    if (axis !== "x") return;
    e.preventDefault();
    turn((x - lastX) * 0.8); lastX = x;
  }, { passive: false });
  node.addEventListener("touchend", release);
  node.addEventListener("touchcancel", release);
  node.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    lastX = e.clientX; hold(true); node.setPointerCapture(e.pointerId);
  });
  node.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch" && lastX !== null) { turn((e.clientX - lastX) * 0.6); lastX = e.clientX; }
  });
  node.addEventListener("pointerup", (e) => { if (e.pointerType !== "touch") release(); });
}

function viewButtons(show) {
  const views = el("div", "views");
  for (const [label, deg] of [["الضهر", 180], ["القدام", 0]]) {
    const btn = el("button", "", label);
    btn.type = "button";
    btn.onclick = () => show(deg);
    views.append(btn);
  }
  return views;
}

function placeholder() {
  const shape = "M75 30Q100 48 125 30L155 40L188 150L164 158L146 95L146 165L54 165L54 95L36 158L12 150L45 40Z";
  const ghost = el("div", "ghost"), spin = el("div", "spin");
  for (let z = -10; z <= 10; z += 4) {
    spin.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 200 200" style="transform:translateZ(${z}px)" aria-hidden="true"><path d="${shape}"/></svg>`);
  }
  ghost.append(spin);
  stage.replaceChildren(ghost);
  let angle = -20;
  drag(ghost, (d) => spin.style.setProperty("--a", (angle += d) + "deg"), (on) => ghost.classList.toggle("held", on));
}

// Small built-in WebGL viewer for the sweatshirt model: no external library needed
async function cutoutViewer(buffer, json, binStart) {
  const canvas = el("canvas", "shirt"), gl = canvas.getContext("webgl");
  if (!gl || !gl.getExtension("OES_element_index_uint")) throw new Error("WebGL unavailable");
  const view = (i) => ({ start: binStart + json.bufferViews[i].byteOffset, length: json.bufferViews[i].byteLength });
  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, "attribute vec3 p;attribute vec2 u;uniform float a;uniform vec2 s;varying vec2 v;void main(){float x=p.x*cos(a)+p.z*sin(a),z=p.z*cos(a)-p.x*sin(a);v=u;gl_Position=vec4(x*s.x,p.y*s.y,-z*.5,1.-z*.35);}"],
    [gl.FRAGMENT_SHADER, "precision mediump float;uniform sampler2D t;varying vec2 v;void main(){vec4 c=texture2D(t,v);if(c.a<.5)discard;gl_FragColor=vec4(c.rgb,1.);}"],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.linkProgram(program); gl.useProgram(program);
  const buf = (target, accessor) => {
    const a = json.accessors[accessor], v = view(a.bufferView), b = gl.createBuffer();
    gl.bindBuffer(target, b);
    gl.bufferData(target, new Uint8Array(buffer, v.start, v.length), gl.STATIC_DRAW);
    return { b, count: a.count, type: a.componentType };
  };
  const parts = await Promise.all(json.meshes[0].primitives.map(async (prim) => {
    const material = json.materials[prim.material];
    const source = json.textures[material.pbrMetallicRoughness.baseColorTexture.index].source;
    const v = view(json.images[source].bufferView), img = new Image();
    img.src = URL.createObjectURL(new Blob([new Uint8Array(buffer, v.start, v.length)], { type: "image/png" }));
    await img.decode();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return {
      tex,
      pos: buf(gl.ARRAY_BUFFER, prim.attributes.POSITION),
      uv: buf(gl.ARRAY_BUFFER, prim.attributes.TEXCOORD_0),
      idx: buf(gl.ELEMENT_ARRAY_BUFFER, prim.indices),
    };
  }));
  const box = json.accessors[json.meshes[0].primitives[0].attributes.POSITION];
  const width = box.max[0] - box.min[0], height = box.max[1] - box.min[1];
  const locP = gl.getAttribLocation(program, "p"), locU = gl.getAttribLocation(program, "u");
  gl.enableVertexAttribArray(locP); gl.enableVertexAttribArray(locU);
  gl.enable(gl.DEPTH_TEST);

  let angle = 180, target = null, held = false, idleSince = 0, last = 0, visible = true;
  const stop = () => { idleSince = performance.now(); };
  drag(canvas, (d) => { angle += d; target = null; stop(); }, (on) => { held = on; stop(); });
  const frame = (now) => {
    const dt = Math.min(50, now - last); last = now;
    if (target !== null) angle += (target - angle) * Math.min(1, dt / 150);
    else if (!calm && !held && now - idleSince > 2500) angle += dt * 0.014; // slow showcase turn
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    const k = Math.min(w / (width * 1.08), h / (height * 1.12));
    gl.uniform2f(gl.getUniformLocation(program, "s"), (2 * k) / w, (2 * k) / h);
    gl.uniform1f(gl.getUniformLocation(program, "a"), (angle * Math.PI) / 180);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const part of parts) {
      gl.bindTexture(gl.TEXTURE_2D, part.tex);
      gl.bindBuffer(gl.ARRAY_BUFFER, part.pos.b); gl.vertexAttribPointer(locP, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, part.uv.b); gl.vertexAttribPointer(locU, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.idx.b);
      gl.drawElements(gl.TRIANGLES, part.idx.count, part.idx.type, 0);
    }
    if (visible) requestAnimationFrame(frame);
  };
  stage.replaceChildren(canvas, viewButtons((deg) => {
    target = deg + 360 * Math.round((angle - deg) / 360); // shortest way round
    stop();
  }));
  new IntersectionObserver(([entry]) => {
    const was = visible; visible = entry.isIntersecting;
    if (visible && !was) requestAnimationFrame(frame);
  }).observe(stage);
  requestAnimationFrame(frame);
}

// any other .glb / .gltf you swap in later is shown with <model-viewer>
function libraryViewer() {
  const script = el("script");
  script.type = "module";
  script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
  script.onerror = placeholder;
  document.head.append(script);
  const viewer = el("model-viewer");
  const attrs = { src: CONFIG.modelUrl, alt: "مجسم ثلاثي الأبعاد للقطعة", "camera-controls": "", "touch-action": "pan-y", "disable-zoom": "", ...(calm ? {} : { "auto-rotate": "" }) };
  for (const [k, v] of Object.entries(attrs)) viewer.setAttribute(k, v);
  viewer.addEventListener("error", placeholder);
  stage.replaceChildren(viewer);
}

async function loadModel() {
  try {
    const buffer = await (await fetch(CONFIG.modelUrl)).arrayBuffer();
    const data = new DataView(buffer);
    if (data.getUint32(0, true) !== 0x46546c67) return libraryViewer();
    const length = data.getUint32(12, true);
    const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, length)));
    if (json.asset.generator !== "cutout") return libraryViewer();
    await cutoutViewer(buffer, json, 20 + length + 8);
  } catch (error) {
    console.warn("3D model not shown:", error);
    placeholder();
  }
}

placeholder();
if (CONFIG.modelUrl) loadModel();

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
