/* The title note unfolds out of a paper ball lying on the Find button (Irina 26.12.2026: on the portfolio
 * home the notes crumple into balls; here it goes the other way, a ball opens into the note).
 *
 * The crumple is the Houdini Vellum simulation baked as VAT by nagasawa (ITEM Inc.) for the Codrops demo
 * «Paper Crumple», https://github.com/item-develop/paper-crumple-demo, MIT licence (vendor/paper-crumple/LICENSE).
 * Their loader paper-vat.js is used unchanged. The scene is the one from the portfolio (drafts/swiss/assets/paper3d.js):
 * a transparent overlay over the page, an orthographic camera in CSS pixels, a sheet painted from the note itself.
 *
 * Contract with the page: the page adds class p3wait to <html> at once (the note is hidden), and waits for the
 * event «p3:on» on document. If it does not come in time, the page shows the note with its plain flight.
 * ?flat in the URL switches this file off, ?slow3d plays it six times slower.
 */
import * as THREE from "three";
import { loadVATData } from "./vendor/paper-crumple/src/paper-vat.js";

const root = document.documentElement;
const note = document.querySelector(".hero .hst");
const pad = document.querySelector(".fbox .pad");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (note && pad && !still && !/[?&]flat/.test(location.search)) start().catch(e => console.warn("[kit-paper] off:", e));

async function start() {
  const base = new URL("./vendor/paper-crumple/vat/", import.meta.url).href;
  const anim = await loadVATData(base);
  if (root.classList.contains("p3late")) return;            // the page already gave up and showed the note
  const maxFrame = anim.frameCount - 1;

  let fx = 0, fy = 0, fz = 0, n = 0;
  for (let v = 0; v < anim.vertexCount; v++) {
    if (anim.uvs[v * 2] === 0 && anim.uvs[v * 2 + 1] === 0) continue;
    fx += anim.positions[v * 3]; fy += anim.positions[v * 3 + 1]; fz += anim.positions[v * 3 + 2]; n++;
  }
  const flatC = new THREE.Vector3(fx / n, fy / n, fz / n);
  const ballC = new THREE.Vector3().fromArray(anim.crumple.center);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const cv = renderer.domElement;
  cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40";
  document.body.appendChild(cv);
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(0, 1, 0, -1, -3000, 3000);
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    cam.left = 0; cam.right = innerWidth; cam.top = 0; cam.bottom = -innerHeight; cam.updateProjectionMatrix();
  };
  resize(); addEventListener("resize", resize);
  scene.add(new THREE.AmbientLight(0xffffff, 1.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.65);
  key.position.set(-0.6, 0.9, 1.1);
  scene.add(key);

  const TEX_W = 512, TURN = /[?&]turn=-1/.test(location.search) ? -1 : 1;
  const css = getComputedStyle(note);
  const YELLOW = getComputedStyle(root).getPropertyValue("--accent").trim() || "#FFE14D";

  // the note's lines: the bold number line, then the lines between <br>
  function lines() {
    const kn = note.querySelector(".kn"), out = [], cur = [];
    for (const c of note.childNodes) {
      if (c === kn) continue;
      if (c.nodeName === "BR") { out.push(cur.join("").trim()); cur.length = 0; } else cur.push(c.textContent);
    }
    out.push(cur.join("").trim());
    return [kn ? kn.textContent.trim() : "", out.filter(Boolean)];
  }

  // the sheet's face, painted from the note at its own size (CSS px × k), turned a quarter into the sheet's UVs
  function face(w, h) {
    const k = TEX_W / w, TEX_H = Math.round(TEX_W * h / w);
    const c = document.createElement("canvas"); c.width = TEX_W; c.height = TEX_H;
    const g = c.getContext("2d");
    g.fillStyle = YELLOW; g.fillRect(0, 0, TEX_W, TEX_H);
    const serif = css.fontFamily, [top, rest] = lines();
    const padL = parseFloat(css.paddingLeft) * k, padT = parseFloat(css.paddingTop) * k;
    const knEl = note.querySelector(".kn"), kcs = knEl ? getComputedStyle(knEl) : css;
    const kSize = parseFloat(kcs.fontSize) * k, bSize = parseFloat(css.fontSize) * k;
    const bLine = (parseFloat(css.lineHeight) || parseFloat(css.fontSize) * 1.3) * k;
    g.fillStyle = "#121212"; g.textBaseline = "top";
    g.font = `italic ${kcs.fontWeight} ${kSize}px ${serif}`;
    g.fillText(top, padL, padT);
    let y = padT + kSize * 1.05 + (parseFloat(kcs.marginBottom) || 0) * k;
    g.font = `italic 400 ${bSize}px ${serif}`;
    for (const l of rest) { g.fillText(l, padL, y); y += bLine; }
    const u = document.createElement("canvas"); u.width = TEX_H; u.height = TEX_W;
    const ug = u.getContext("2d");
    ug.translate(TEX_H / 2, TEX_W / 2); ug.rotate(TURN * Math.PI / 2); ug.drawImage(c, -TEX_W / 2, -TEX_H / 2);
    const tex = new THREE.CanvasTexture(u);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.center.set(.5, .5); tex.repeat.set(1, -1);
    return new THREE.MeshStandardMaterial({ map: tex, roughness: .9, metalness: 0, side: THREE.DoubleSide });
  }

  function makeSheet(w, h) {
    const geo = new THREE.BufferGeometry();
    const pos = new THREE.BufferAttribute(new Float32Array(anim.vertexCount * 3), 3); pos.setUsage(THREE.DynamicDrawUsage);
    const nrm = new THREE.BufferAttribute(new Float32Array(anim.vertexCount * 3), 3); nrm.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", pos); geo.setAttribute("normal", nrm);
    geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(anim.uvs), 2));
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(anim.indices), 1));
    const mesh = new THREE.Mesh(geo, face(w, h));
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, pos, nrm, w, h, tumble: { x: (Math.random() - .5) * .9, y: (Math.random() - .5) * .9 } };
  }
  function drop(s) { scene.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh.material.map.dispose(); s.mesh.material.dispose(); }
  function setFrame(s, f) {
    const len = anim.vertexCount * 3, f0 = Math.floor(f), t = f - f0, f1 = Math.min(f0 + 1, maxFrame);
    const a = f0 * len, b = f1 * len, P = s.pos.array, N = s.nrm.array;
    for (let i = 0; i < len; i++) {
      P[i] = anim.positions[a + i] * (1 - t) + anim.positions[b + i] * t;
      N[i] = anim.normals[a + i] * (1 - t) + anim.normals[b + i] * t;
    }
    s.pos.needsUpdate = s.nrm.needsUpdate = true;
    s.frame = f;
  }

  const qBase = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  const qLand = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
  const qz = new THREE.Quaternion(), qt = new THREE.Quaternion(), anchor = new THREE.Vector3(), sc = new THREE.Vector3(), v3 = new THREE.Vector3();
  function extent(s) {
    const P = s.pos.array; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let v = 0; v < anim.vertexCount; v++) {
      if (anim.uvs[v * 2] === 0 && anim.uvs[v * 2 + 1] === 0) continue;
      v3.set(P[v * 3] * sc.x, P[v * 3 + 1] * sc.y, P[v * 3 + 2] * sc.z).applyQuaternion(s.mesh.quaternion);
      x0 = Math.min(x0, v3.x); x1 = Math.max(x1, v3.x); y0 = Math.min(y0, v3.y); y1 = Math.max(y1, v3.y);
    }
    return [x1 - x0, y1 - y0];
  }
  // k: 0 flat, 1 ball (shape, pivot, tumble). u: 0 the note's size, 1 the ball's size. deg: CSS rotation.
  function place(s, cx, cy, deg, k, u, ballSize, layer) {
    const ballS = ballSize * .5 / anim.crumple.radius;
    const sx = s.h / anim.flat.width, sz = s.w / anim.flat.depth;
    sc.set(sx + (ballS - sx) * u, 0, sz + (ballS - sz) * u); sc.y = (sc.x + sc.z) / 2;
    qz.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -deg * Math.PI / 180);
    qt.setFromEuler(new THREE.Euler(s.tumble.x * k, s.tumble.y * k, 0));
    s.mesh.quaternion.copy(qz).multiply(qt).multiply(qBase).multiply(qLand);
    // never bigger on screen than the note itself, tilted as it lands
    const a = Math.abs(deg * Math.PI / 180), cw = s.w * Math.cos(a) + s.h * Math.sin(a), ch = s.w * Math.sin(a) + s.h * Math.cos(a);
    for (let pass = 0; pass < 3; pass++) {
      const [ew, eh] = extent(s);
      const fw = Math.min(1, cw / ew), fh = Math.min(1, ch / eh);
      if (fw === 1 && fh === 1) break;
      sc.z *= fw; sc.x *= fh; sc.y *= Math.min(fw, fh);
    }
    anchor.lerpVectors(flatC, ballC, k).multiply(sc).applyQuaternion(s.mesh.quaternion);
    s.mesh.position.set(cx - anchor.x, -cy - anchor.y, layer - anchor.z);
    s.mesh.scale.copy(sc);
  }

  const angle = el => {   // the element's own CSS rotation in degrees
    const m = getComputedStyle(el).transform;
    if (!m || m === "none") return 0;
    const v = m.match(/matrix\(([^)]+)\)/); if (!v) return 0;
    const [a, b] = v[1].split(",").map(Number); return Math.atan2(b, a) * 180 / Math.PI;
  };
  const centre = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, vis: r.bottom > 0 && r.top < innerHeight }; };

  const FIX = (location.search.match(/[?&]t3d=([0-9.]+)/) || [])[1] != null ? +location.search.match(/[?&]t3d=([0-9.]+)/)[1] : null;
  const SLOW = /[?&]slow3d/.test(location.search) ? 6 : 1;
  const BALL = 42, REST_DEG = -14, FLY_T = 1.15 * SLOW, WAIT_T = .45 * SLOW, GROW_T = .35 * SLOW;
  const easeOut = t => 1 - Math.pow(1 - t, 3), easeIn = t => t * t * t, easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const W = () => note.offsetWidth, H = () => note.offsetHeight;
  let rest = null, fly = null, restT = 1;                  // rest: the ball lying on the button; fly: the sheet on its way
  function newRest(grow) { rest = makeSheet(W(), H()); setFrame(rest, maxFrame); restT = grow ? 0 : 1; }
  newRest(false);
  root.classList.add("p3on");
  document.dispatchEvent(new Event("p3:on"));

  function launch() {
    if (fly || !rest) return;
    fly = rest; rest = null; fly.t = -WAIT_T / FLY_T;   // lies still a moment, then opens
    note.style.opacity = "0"; root.classList.add("p3wait");
  }
  pad.addEventListener("click", e => { e.preventDefault(); launch(); });
  launch();

  let last = performance.now();
  if (/[?&]debug3d/.test(location.search)) window.__kp = () => ({ fly: fly && +fly.t.toFixed(3), rest: !!rest, frames: (window.__kpf = (window.__kpf || 0)), op: note.style.opacity, cls: root.className });
  renderer.setAnimationLoop(() => {
    window.__kpf = (window.__kpf || 0) + 1;
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    const p = centre(pad);
    if (rest) {
      if (restT < 1) restT = Math.min(1, restT + dt / GROW_T);
      const g = easeOut(restT);
      place(rest, p.x, p.y, REST_DEG, 1, 1, BALL * g + .001, -1200);
      rest.mesh.visible = p.vis;
    }
    if (fly) {
      fly.t += dt / FLY_T;
      if (FIX !== null) fly.t = FIX;                          // ?t3d=0..1: freeze the flight there, for checking frames
      const k = Math.max(0, Math.min(1, fly.t)), e = easeIO(k);
      const to = centre(note), deg = angle(note);
      setFrame(fly, (1 - easeIn(k)) * maxFrame);
      const x = p.x + (to.x - p.x) * e, y = p.y + (to.y - p.y) * e - Math.sin(Math.PI * e) * 70;
      place(fly, x, y, REST_DEG + (deg - REST_DEG) * easeOut(k), 1 - easeIn(k), 1 - easeIn(k), BALL, -1000);
      if (k > .86) { root.classList.remove("p3wait"); note.style.opacity = String(Math.min(1, (k - .86) / .14)); }
      if (fly.t >= 1 && FIX === null) {
        note.style.opacity = ""; drop(fly); fly = null;
        setTimeout(() => { if (!rest) newRest(true); }, 500 * SLOW);
      }
    }
    renderer.render(scene, cam);
  });
}
