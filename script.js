{
const CONFIG = {
  name: "Afaff",
  eyebrow: "Software Engineer · Independent Developer",
  role: ["Full-Stack Developer", "AI Builder"],
  tagline: "I design and build fast, beautiful software that solves real problems — from clean backends to interactive front-ends.",
  status: "Available for freelance work",
  building: "An AI-powered SaaS",
  loader: [["The "], ["developer", 1], [" who turns "], ["ideas", 1], [" into "], ["software", 1]]
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const html = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches && !reduce;
if (fine) html.classList.add("fine");
function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = s * 16807 % 2147483647) / 2147483647;
}

const first = CONFIG.name.trim().split(/\s+/)[0];
$$("[data-bind]").forEach(el => {
  const v = CONFIG[el.dataset.bind];
  if (typeof v === "string") el.textContent = v;
});
$("[data-role]").innerHTML = CONFIG.role.map(esc).join("<i>/</i>");
$$(".logo").forEach(el => { el.innerHTML = `<b>${esc(first[0])}</b>${esc(first.slice(1))}<i>.</i>`; });
document.title = `${CONFIG.name} — Portfolio`;

const nameEl = $(".name");
nameEl.setAttribute("aria-label", CONFIG.name);
let ci = 0;
const words = CONFIG.name.trim().split(/\s+/);
nameEl.innerHTML = words.map((w, wi) =>
  `<span class="w" aria-hidden="true">${[...w].map(ch => `<span class="c" style="--i:${ci++}">${esc(ch)}</span>`).join("")}` +
  `${wi === words.length - 1 ? `<span class="c dot" style="--i:${ci++}">.</span>` : ""}</span>`
).join("");

function scramble(el, text, dur, delay) {
  const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/0123456789";
  const t0 = performance.now() + delay;
  const step = now => {
    const k = clamp((now - t0) / dur, 0, 1), n = Math.floor(k * text.length);
    let o = text.slice(0, n);
    for (let i = n; i < text.length; i++) o += text[i] === " " ? " " : pool[(Math.random() * pool.length) | 0];
    el.textContent = o;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const ld = $("#loader"), ldTxt = $(".ld-text"), ldNum = $(".ld-count b");
ldTxt.innerHTML = CONFIG.loader.map(([t, h]) => `<span${h ? ' class="hl"' : ""}></span>`).join("");
$$("span", ldTxt).forEach((sp, i) => scramble(sp, CONFIG.loader[i][0].toUpperCase(), reduce ? 1 : 1100, reduce ? 0 : 150 + i * 120));
let ldStart = performance.now(), ldDone = false;
const ldDur = reduce ? 250 : 2400;
ld.addEventListener("click", () => { ldStart = performance.now() - ldDur; }); // click to skip
function ldTick(now) {
  const k = clamp((now - ldStart) / ldDur, 0, 1);
  const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const v = Math.round(e * 100);
  ldNum.textContent = v;
  ld.style.setProperty("--lp", v);
  if (k < 1) return requestAnimationFrame(ldTick);
  if (ldDone) return;
  ldDone = true;
  ldTxt.classList.add("glitch");
  setTimeout(() => {
    ld.classList.add("out");
    html.classList.add("ready");
    html.classList.remove("loading");
    fitName();
    setTimeout(() => ld.remove(), 1200);
  }, reduce ? 0 : 420);
}
requestAnimationFrame(ldTick);

function fitName() {
  const box = $(".htext"), card = $(".hcard");
  if (!box || !card) return;
  nameEl.style.fontSize = "100px";
  const w = Math.max(...$$(".w", nameEl).map(x => x.offsetWidth)) || 1;
  const lines = $$(".w", nameEl).length, mobile = innerWidth <= 860, H = card.clientHeight;
  const maxH = mobile ? H * .4 - 190 : H * .78 - 250;
  const fs = clamp(Math.min(100 * box.clientWidth / w, maxH / (lines * .88), 200), 38, 200);
  nameEl.style.fontSize = fs.toFixed(1) + "px";
}
fitName();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);

const bg = $("#bg"), bx = bg.getContext("2d");
const sprite = document.createElement("canvas");
sprite.width = sprite.height = 64;
{
  const g = sprite.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,90,105,1)");
  gr.addColorStop(.25, "rgba(255,34,56,.75)");
  gr.addColorStop(1, "rgba(255,34,56,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
}
let BW = 0, BH = 0, parts = [];
function bgResize() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  BW = innerWidth; BH = innerHeight;
  bg.width = BW * dpr; bg.height = BH * dpr;
  bx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = BW < 700 ? 38 : 80, r = rng(42);
  parts = Array.from({ length: n }, (_, i) => {
    const z = .2 + r() * .8, big = i % 11 === 0;
    return { x: r() * BW, y: r() * BH, z, s: big ? 30 + r() * 40 : 2 + z * 7, a: big ? .12 + r() * .1 : .25 + z * .6, vx: (r() - .5) * .15, vy: -(.08 + z * .35) };
  });
}
let mx = 0, my = 0, sx = 0, sy = 0;
function bgDraw(move) {
  bx.clearRect(0, 0, BW, BH);
  bx.globalCompositeOperation = "lighter";
  for (const p of parts) {
    if (move) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -80) { p.y = BH + 80; p.x = Math.random() * BW; }
      if (p.x < -80) p.x = BW + 80;
      if (p.x > BW + 80) p.x = -80;
    }
    const x = p.x + sx * 26 * p.z;
    bx.globalAlpha = p.a;
    bx.drawImage(sprite, x - p.s, p.y - p.s, p.s * 2, p.s * 2);
  }
  bx.globalAlpha = 1;
  bx.globalCompositeOperation = "source-over";
}
bgResize();
bgDraw(false);

const Smoke = (() => {
  const c = $("#smoke");
  let gl = null;
  try { gl = c.getContext("webgl", { antialias: false, alpha: false }); } catch (e) { gl = null; }
  if (!gl) { c.remove(); return null; } 
  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec2 c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=R*p*2.03;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;vec2 p=vec2(uv.x*asp,uv.y);
 vec2 q=vec2(fbm(p*1.8+vec2(0.,-t*.12)),fbm(p*1.8+vec2(5.2,1.3)+t*.05));
 vec2 w=vec2(fbm(p*1.6+2.8*q+vec2(1.7,9.2)+m*.3-vec2(0.,t*.1)),fbm(p*1.6+2.8*q+vec2(8.3,2.8)+t*.07));
 float f=fbm(p*1.4+3.*w);
 vec2 d=(uv-c)*vec2(asp,1.);d.y*=.72;
 float mask=1.-smoothstep(.04,.78,length(d));
 float s=clamp(pow(f*1.3,3.)*mask*2.8+mask*.12,0.,1.7);
 vec3 col=mix(vec3(.035,.12,.11),vec3(.03,.035,.045),smoothstep(0.,1.,uv.x));
 col+=vec3(0.,.035,.03)*fbm(p*3.+t*.03);
 col=mix(col,vec3(.34,.01,.03),smoothstep(.05,.35,s));
 col=mix(col,vec3(.96,.07,.12),smoothstep(.32,.85,s));
 col=mix(col,vec3(1.,.48,.36),smoothstep(1.,1.6,s));
 col*=1.-.4*smoothstep(.55,1.2,length((uv-.5)*vec2(1.3,1.)));
 gl_FragColor=vec4(col,1.);
}`;
  const sh = (type, src) => {
    const o = gl.createShader(type);
    gl.shaderSource(o, src); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    return o;
  };
  let pr;
  try {
    pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error("link");
  } catch (e) { console.warn("smoke disabled", e); c.remove(); return null; }
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = { r: gl.getUniformLocation(pr, "r"), t: gl.getUniformLocation(pr, "t"), m: gl.getUniformLocation(pr, "m"), c: gl.getUniformLocation(pr, "c") };
  let cx = .74, cy = .5;
  function resize() {
    const k = .5 * Math.min(devicePixelRatio || 1, 1.5);
    c.width = Math.max(2, Math.round(c.clientWidth * k));
    c.height = Math.max(2, Math.round(c.clientHeight * k));
    gl.viewport(0, 0, c.width, c.height);
    // centre the smoke on the photo
    const cr = c.getBoundingClientRect(), ph = $(".hphoto").getBoundingClientRect();
    if (cr.width) {
      cx = (ph.left + ph.width * .55 - cr.left) / cr.width;
      cy = 1 - (ph.top + ph.height * .38 - cr.top) / cr.height;
    }
  }
  function render(t) {
    gl.uniform2f(U.r, c.width, c.height);
    gl.uniform1f(U.t, t);
    gl.uniform2f(U.m, sx, sy);
    gl.uniform2f(U.c, cx, cy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  return { resize, render };
})();
if (Smoke) { Smoke.resize(); Smoke.render(3); }

const pill = $(".pill");
function movePill(a) {
  if (!a) { pill.style.opacity = 0; return; }
  pill.style.opacity = 1;
  pill.style.width = a.offsetWidth + "px";
  pill.style.transform = `translateX(${a.offsetLeft}px)`;
}
$(".links").addEventListener("pointerover", e => { const a = e.target.closest("a"); if (a) movePill(a); });
$(".links").addEventListener("pointerleave", () => movePill(null));
const burger = $(".burger"), menu = $(".menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.classList.toggle("x", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });

const cur = $(".cur"), dot = $(".cur-dot");
let cx = -200, cy = -200, rx = -200, ry = -200;
addEventListener("pointermove", e => {
  mx = e.clientX / innerWidth * 2 - 1;
  my = e.clientY / innerHeight * 2 - 1;
  cx = e.clientX; cy = e.clientY;
  if (fine) dot.style.transform = `translate3d(${cx}px,${cy}px,0)`;
}, { passive: true });
if (fine) {
  const trail = document.createElement("div");
  trail.className = "trail";
  trail.setAttribute("aria-hidden", "true");
  trail.innerHTML = Array.from({ length: 12 }, (_, i) =>
    `<i style="--s:${(8 - i * .5).toFixed(1)}px;--o:${(.8 - i * .06).toFixed(2)}"></i>`).join("");
  document.body.appendChild(trail);
  const tdots = [...trail.children].map(el => ({ el, x: -200, y: -200 }));
  (function trailLoop() {
    let px = rx, py = ry; 
    for (const d of tdots) {
      d.x += (px - d.x) * .38;
      d.y += (py - d.y) * .38;
      d.el.style.transform = `translate3d(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px,0)`;
      px = d.x; py = d.y;
    }
    requestAnimationFrame(trailLoop);
  })();

  document.addEventListener("pointerover", e => {
    cur.classList.toggle("big", !!e.target.closest("a,button"));
    cur.classList.toggle("huge", !!e.target.closest(".name"));
  });
  addEventListener("pointerdown", () => cur.classList.add("down"));
  addEventListener("pointerup", () => cur.classList.remove("down"));
  // hide when the mouse leaves the window
  html.addEventListener("mouseleave", () => { cur.classList.add("gone"); dot.classList.add("gone"); trail.classList.add("gone"); });
  html.addEventListener("mouseenter", () => { cur.classList.remove("gone"); dot.classList.remove("gone"); trail.classList.remove("gone"); });

  // magnetic buttons
  $$(".mag").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 14}px,${((e.clientY - r.top) / r.height - .5) * 12}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

const hcard = $(".hcard");
let last = performance.now(), T = 3;
function loop(now) {
  const dt = Math.min((now - last) / 1000, .05);
  last = now; T += dt;
  if (!reduce) {
    sx += (mx - sx) * .06;
    sy += (my - sy) * .06;
    if (fine) {
      rx += (cx - rx) * .18; ry += (cy - ry) * .18;
      cur.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      hcard.style.setProperty("--ry", (sx * 2.6).toFixed(2) + "deg");
      hcard.style.setProperty("--rx", (-sy * 2).toFixed(2) + "deg");
      hcard.style.setProperty("--sx", (-sx * 16).toFixed(1) + "px");
      hcard.style.setProperty("--sy", (-sy * 10).toFixed(1) + "px");
      hcard.style.setProperty("--px", (sx * 12).toFixed(1) + "px");
      hcard.style.setProperty("--py", (sy * 6).toFixed(1) + "px");
      hcard.style.setProperty("--fx", (sx * 30).toFixed(1) + "px");
      hcard.style.setProperty("--fy", (sy * 14).toFixed(1) + "px");
    }
    if (Smoke) Smoke.render(T);
    bgDraw(true);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

let rT;
addEventListener("resize", () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    bgResize();
    if (Smoke) { Smoke.resize(); Smoke.render(T); }
    fitName();
    if (reduce) bgDraw(false);
  }, 120);
});
}
