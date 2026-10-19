/* ============ НАСТОЯЩЕЕ 3D ДЛЯ ПУБЛИЧНОЙ СТРАНИЦЫ ============
   Загружается лениво (только когда сцена видна). Свет: окружение-«комната» для отражений,
   тёплый ключевой свет и холодный контровой. Подписи и управление остаются HTML-кнопками. */
import * as THREE from './vendor/three/three.module.min.js';
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';

const DEG = Math.PI / 180;

/* ---------- материалы ---------- */
function makeMaterials(cheap = false) {
  return {
    metal: new THREE.MeshPhysicalMaterial({ color: 0xe4e5e8, metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.15 }),
    dark: new THREE.MeshPhysicalMaterial({ color: 0x2a2c31, metalness: 1, roughness: 0.32 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9b77a, metalness: 1, roughness: 0.24 }),
    // В живой сцене стекло без transmission: это отдельный проход рендера, слишком дорогой для слабых машин.
    glass: cheap ? new THREE.MeshPhysicalMaterial({ color: 0xdfe8ff, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.38, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }) : new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, thickness: 0.9, ior: 1.5, clearcoat: 1, attenuationColor: new THREE.Color(0xb8ccff), attenuationDistance: 2.4, envMapIntensity: 1.4 }),
    ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf2f0ec, roughness: 0.45, clearcoat: 0.4 }),
    paper: new THREE.MeshPhysicalMaterial({ color: 0xf1ebdf, roughness: 0.8 }),
    leaf: new THREE.MeshPhysicalMaterial({ color: 0x6fae6a, roughness: 0.4, clearcoat: 0.5 }),
    red: new THREE.MeshPhysicalMaterial({ color: 0xd2483a, roughness: 0.35, clearcoat: 0.6 }),
    blue: new THREE.MeshPhysicalMaterial({ color: 0x7aa7ff, metalness: 0.9, roughness: 0.22 }),
    glow: new THREE.MeshBasicMaterial({ color: 0xffd48a }),
  };
}

// Небольшие предметы-символы, все примерно в единичном кубе.
function buildSymbol(type, m) {
  const g = new THREE.Group();
  const add = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos); mesh.rotation.set(...rot);
    if (scale) mesh.scale.set(...scale);
    g.add(mesh); return mesh;
  };
  switch (type) {
    case 'prism': add(new THREE.CylinderGeometry(0.5, 0.5, 1.1, 3, 1), m.glass, [0, 0, 0], [0, 0.4, 0]); add(new THREE.CylinderGeometry(0.16, 0.16, 1.12, 3), m.metal, [0, 0, 0], [0, 0.4, 0]); break;
    case 'ring': add(new THREE.TorusGeometry(0.46, 0.13, 48, 128), m.gold, [0, 0, 0], [0.5, 0.3, 0]); break;
    case 'compass': {
      const face = new THREE.Group(); face.rotation.x = 1.15; g.add(face);
      const put = (geo, mat, pos, rot) => { const mesh = new THREE.Mesh(geo, mat); mesh.position.set(...pos); mesh.rotation.set(...rot); face.add(mesh); };
      put(new THREE.CylinderGeometry(0.56, 0.56, 0.14, 64), m.metal, [0, 0, 0], [0, 0, 0]);
      put(new THREE.CylinderGeometry(0.48, 0.48, 0.02, 64), m.ceramic, [0, 0.07, 0], [0, 0, 0]);
      put(new THREE.ConeGeometry(0.07, 0.4, 4), m.red, [0, 0.1, -0.2], [-Math.PI / 2, 0, 0]);
      put(new THREE.ConeGeometry(0.07, 0.4, 4), m.dark, [0, 0.1, 0.2], [Math.PI / 2, 0, 0]);
      put(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 24), m.gold, [0, 0.11, 0], [0, 0, 0]);
      face.rotation.z = 0.5;
      break;
    }
    case 'book': add(new THREE.BoxGeometry(0.48, 0.07, 0.68), m.paper, [-0.24, 0, 0], [0, 0, 0.22]); add(new THREE.BoxGeometry(0.48, 0.07, 0.68), m.paper, [0.24, 0, 0], [0, 0, -0.22]); add(new THREE.BoxGeometry(0.5, 0.04, 0.7), m.red, [-0.25, -0.05, 0], [0, 0, 0.22]); add(new THREE.BoxGeometry(0.5, 0.04, 0.7), m.red, [0.25, -0.05, 0], [0, 0, -0.22]); g.rotation.x = 0.5; break;
    case 'sprout': add(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 12), m.leaf, [0, -0.05, 0]); add(new THREE.SphereGeometry(0.22, 32, 16), m.leaf, [-0.18, 0.3, 0], [0, 0, 0.7], [1, 0.45, 0.6]); add(new THREE.SphereGeometry(0.2, 32, 16), m.leaf, [0.17, 0.18, 0], [0, 0, -0.6], [1, 0.45, 0.6]); add(new THREE.CylinderGeometry(0.32, 0.26, 0.26, 48), m.ceramic, [0, -0.45, 0]); break;
    case 'light': add(new THREE.SphereGeometry(0.42, 64, 32), m.glass, [0, 0.12, 0]); add(new THREE.SphereGeometry(0.14, 32, 16), m.glow, [0, 0.12, 0]); add(new THREE.CylinderGeometry(0.2, 0.24, 0.26, 48), m.metal, [0, -0.38, 0]); break;
    case 'bridge': add(new THREE.TorusGeometry(0.5, 0.05, 16, 96, Math.PI), m.metal, [0, -0.15, 0]); add(new THREE.BoxGeometry(1.3, 0.07, 0.24), m.dark, [0, -0.17, 0]); for (const x of [-0.3, 0, 0.3]) add(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8), m.metal, [x, 0.02, 0]); g.rotation.x = 0.35; break;
    case 'key': add(new THREE.TorusGeometry(0.22, 0.07, 24, 64), m.gold, [-0.32, 0, 0]); add(new THREE.CylinderGeometry(0.055, 0.055, 0.75, 24), m.gold, [0.18, 0, 0], [0, 0, Math.PI / 2]); add(new THREE.BoxGeometry(0.08, 0.18, 0.06), m.gold, [0.42, -0.09, 0]); add(new THREE.BoxGeometry(0.08, 0.13, 0.06), m.gold, [0.28, -0.07, 0]); g.rotation.set(0.4, 0.3, 0.3); break;
    case 'mountain': add(new THREE.ConeGeometry(0.6, 0.85, 5), m.ceramic, [0, -0.05, 0]); add(new THREE.ConeGeometry(0.2, 0.3, 5), m.metal, [0, 0.24, 0]); add(new THREE.ConeGeometry(0.38, 0.55, 5), m.dark, [0.45, -0.2, -0.1]); break;
    case 'wave': add(new THREE.TorusKnotGeometry(0.32, 0.09, 200, 24, 2, 3), m.blue); break;
    case 'spark': add(new THREE.OctahedronGeometry(0.55, 0), m.metal, [0, 0, 0], [0, 0.6, 0], [0.55, 1, 0.55]); add(new THREE.OctahedronGeometry(0.3, 0), m.glass, [0, 0, 0], [0, 0.6, 0], [1, 0.4, 1]); break;
    default: add(new THREE.SphereGeometry(0.46, 64, 32), m.glass); add(new THREE.SphereGeometry(0.18, 48, 24), m.metal);
  }
  return g;
}

function baseRenderer(canvas, { alpha = true, lite = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha, antialias: !lite, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}
function lightScene(scene, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const key = new THREE.DirectionalLight(0xfff1e0, 2.2); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb8ff, 2.4); rim.position.set(-4, 2, -5); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.15));
  return { pmrem, env };
}
function softShadow(size = 1, opacity = 0.55) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(0,0,0,${opacity})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}
function disposeScene(scene) {
  scene.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) [].concat(o.material).forEach(mat => { if (mat.map) mat.map.dispose(); mat.dispose(); });
  });
}

/* ---------- снимки символов для разделов «Сейчас» и «Принципы» ---------- */
let symbolCache = null;
export async function renderSymbolImages(types, { size = 320, format = 'image/png' } = {}) {
  symbolCache = symbolCache || {};
  const need = [...new Set(types)].filter(t => !symbolCache[t]);
  if (!need.length) return symbolCache;
  const canvas = document.createElement('canvas');
  const renderer = baseRenderer(canvas, { alpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(size, size, false);
  const scene = new THREE.Scene();
  const { pmrem, env } = lightScene(scene, renderer);
  const m = makeMaterials();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.9, 3.2); camera.lookAt(0, 0, 0);
  const shadow = softShadow(1.6, 0.6); shadow.position.y = -0.62; scene.add(shadow);
  for (const type of need) {
    const obj = buildSymbol(type, m);
    obj.rotation.y += -0.5;
    scene.add(obj);
    renderer.render(scene, camera);
    symbolCache[type] = canvas.toDataURL(format, 0.88);
    scene.remove(obj);
    obj.traverse(o => o.geometry && o.geometry.dispose());
  }
  disposeScene(scene); Object.values(m).forEach(mat => mat.dispose());
  env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss();
  return symbolCache;
}

/* ---------- сцена идей ---------- */
// Скульптура для облегчённой сцены — заранее отрендеренная картинка.
export function renderSculptureImage({ size = 720, format = 'image/webp' } = {}) {
  const canvas = document.createElement('canvas');
  const renderer = baseRenderer(canvas, { alpha: true });
  renderer.setPixelRatio(1); renderer.setSize(size, size, false);
  const scene = new THREE.Scene();
  const { pmrem, env } = lightScene(scene, renderer);
  const m = makeMaterials();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 1.4, 7.4); camera.lookAt(0, -0.15, 0);
  const g = buildSculpture(m); scene.add(g);
  const shadow = softShadow(4.2, 0.75); shadow.position.y = -1.7; scene.add(shadow);
  renderer.render(scene, camera);
  const url = canvas.toDataURL(format, 0.9);
  disposeScene(scene); Object.values(m).forEach(mat => mat.dispose());
  env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss();
  return url;
}
function buildSculpture(m) {
  const sculpture = new THREE.Group();
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.17, 320, 40, 2, 3), m.metal); knot.rotation.set(0.3, 0.5, 0); sculpture.add(knot);
  sculpture.add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 96, 48), m.glass));
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.018, 16, 200), m.gold); ringA.rotation.x = Math.PI / 2.3; sculpture.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.01, 16, 200), m.metal); ringB.rotation.set(1.2, 0.5, 0); sculpture.add(ringB);
  return sculpture;
}

export function mountOrbit(orbit, { lite = false, reduced = false, getCamera }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'sx-orbit-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = baseRenderer(canvas, { alpha: true, lite });
  const scene = new THREE.Scene();
  const { pmrem, env } = lightScene(scene, renderer);
  const m = makeMaterials(true);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const world = new THREE.Group(); scene.add(world);

  // Центральная скульптура: металлический узел, стеклянная сфера и тонкие кольца.
  const sculpture = new THREE.Group(); world.add(sculpture);
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.17, 320, 40, 2, 3), m.metal); sculpture.add(knot);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 96, 48), m.glass); sculpture.add(orb);
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.018, 16, 200), m.gold); ringA.rotation.x = Math.PI / 2.3; sculpture.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.01, 16, 200), m.metal); ringB.rotation.set(1.2, 0.5, 0); sculpture.add(ringB);
  const ground = softShadow(4.5, 0.7); ground.position.y = -1.7; world.add(ground);

  let nodes = [];
  const R = 3.3;
  function bindNodes() {
    world.children.filter(o => o.userData.idea).forEach(o => { world.remove(o); o.traverse(c => c.geometry && c.geometry.dispose()); });
    nodes = [...orbit.querySelectorAll('.sx-node')].map(el => {
      const angle = parseFloat(el.style.getPropertyValue('--a')) || 0;
      const lift = (parseFloat(el.style.getPropertyValue('--lift')) || 0) / 100;
      const symbol = el.dataset.symbol;
      const holder = new THREE.Group();
      holder.position.set(Math.sin(angle * DEG) * R, -lift * 1.1, Math.cos(angle * DEG) * R);
      holder.userData.idea = true;
      if (symbol) { const obj = buildSymbol(symbol, m); obj.scale.setScalar(0.85); holder.add(obj); }
      const shadow = softShadow(1.1, 0.45); shadow.position.y = -0.62; holder.add(shadow);
      world.add(holder);
      return { el, holder, spin: Math.random() * Math.PI * 2, scale: 1 };
    });
  }

  let w = 0, h = 0;
  function resize() {
    const r = orbit.getBoundingClientRect();
    if (!r.width || !r.height) return;
    w = r.width; h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);

  function attach(target) {
    orbit = target;
    if (!orbit) return;
    const stage = orbit.querySelector('.sx-orbit-stage');
    stage.prepend(canvas);
    orbit.classList.add('is-webgl');
    ro.disconnect(); ro.observe(orbit);
    resize(); bindNodes();
  }

  const v = new THREE.Vector3();
  let raf = 0, running = false, last = 0;
  function frame(time) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (time - (last || time)) / 1000); last = time;
    const { yaw, pitch, zoom, selected } = getCamera();
    world.rotation.y += ((yaw * DEG) - world.rotation.y) * (reduced ? 1 : Math.min(1, dt * 8));
    // Камера всегда смотрит в центр и держит все объекты в кадре.
    const halfW = (R + 0.9) / (Math.tan(camera.fov * DEG / 2) * camera.aspect);
    const el = -pitch * DEG;
    const halfH = (R * Math.sin(el) + 1.7) / Math.tan(camera.fov * DEG / 2);
    const dist = Math.max(halfW, halfH, 6.5) / zoom;
    camera.position.set(0, Math.sin(el) * dist, Math.cos(el) * dist);
    camera.lookAt(0, -0.2, 0);
    if (!reduced) { knot.rotation.y += dt * 0.25; knot.rotation.x += dt * 0.08; ringB.rotation.z += dt * 0.15; }
    for (const n of nodes) {
      const active = n.el.dataset.idea === selected;
      n.scale += ((active ? 1.35 : 1) - n.scale) * Math.min(1, dt * 10);
      n.holder.scale.setScalar(n.scale);
      if (!reduced && n.holder.children[0]) n.holder.children[0].rotation.y = (n.spin += dt * 0.4);
      n.holder.getWorldPosition(v);
      const depth = v.clone().applyMatrix4(camera.matrixWorldInverse).z;
      v.y -= 0.62 * n.scale; // подпись — под предметом
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      n.el.style.setProperty('--sx', `${x.toFixed(1)}px`);
      n.el.style.setProperty('--sy', `${y.toFixed(1)}px`);
      n.el.style.zIndex = String(1000 + Math.round(depth * 10));
      n.el.style.setProperty('--depth', String(Math.max(0.18, Math.min(1, 1.1 + (depth + dist) / (R * 1.4)))));
    }
    renderer.render(scene, camera);
  }
  function start() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  attach(orbit);
  return {
    attach, start, stop,
    dispose() {
      stop(); ro.disconnect();
      disposeScene(scene); Object.values(m).forEach(mat => mat.dispose());
      env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss();
      canvas.remove();
      orbit && orbit.classList.remove('is-webgl');
    },
  };
}
