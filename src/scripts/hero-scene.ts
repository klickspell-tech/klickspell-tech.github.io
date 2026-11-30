// Interactive 3D version of the hero artwork (Hero.astro, desktop only). Built from primitives so
// there's no model file to download: frosted glass cubes and disc (physical transmission), matte
// white and glossy blue spheres, two orbit rings with dots travelling along them.
// Click and drag turns the whole composition; it coasts to a stop, then eases back to the
// designed view. Loaded on demand (dynamic import) so it never affects page load.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Object3D, Color, PMREMGenerator,
  SphereGeometry, CylinderGeometry, TorusGeometry, PlaneGeometry, MeshPhysicalMaterial, MeshBasicMaterial,
  HemisphereLight, DirectionalLight, NeutralToneMapping, Vector3, CanvasTexture, SRGBColorSpace,
  Quaternion, Matrix4, Euler,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// The canvas covers this crop of the original 1536 x 1024 artwork (image pixels), so objects
// can be placed where they sit in the picture. 100 image px = 1 world unit at z = 0.
// Keep in sync with .hx-3d-canvas in Hero.astro.
export const CROP = { x: 700, y: 40, w: 836, h: 880 };
// The canvas is opaque in the hero's background colour (--bg): frosted glass needs something
// real behind it to blur, and a transparent canvas makes it render as flat white.
const BG = 0xf2f0ec;
const FOV = 28;
const DIST = (CROP.h / 200) / Math.tan((FOV * Math.PI) / 360);
const CX = CROP.x + CROP.w / 2, CY = CROP.y + CROP.h / 2;
// Pivot for dragging: the big cube's centre in the picture
const PIVOT = new Vector3((1135 - CX) / 100, -(475 - CY) / 100, 0);

/** World position for an image-pixel location at depth z (keeps the on-screen spot), relative to the pivot. */
const at = (x: number, y: number, z = 0) => {
  const k = (DIST - z) / DIST;
  return new Vector3(((x - CX) / 100) * k, (-(y - CY) / 100) * k, z).sub(PIVOT);
};
/** World size for an image-pixel size at depth z. */
const px = (n: number, z = 0) => (n / 100) * ((DIST - z) / DIST);

export async function mountHeroScene(host: HTMLElement): Promise<() => void> {
  const wrap = host.querySelector<HTMLElement>('.hx-3d-canvas');
  if (!wrap) throw new Error('no canvas wrapper');

  const renderer = new WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new Scene();
  scene.background = new Color(BG);
  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.95;

  const camera = new PerspectiveCamera(FOV, CROP.w / CROP.h, 0.1, 100);
  camera.position.set(0, 0, DIST);

  scene.add(new HemisphereLight(0xffffff, 0xcfd5e6, 0.7));
  const key = new DirectionalLight(0xffffff, 2.4);
  key.position.set(-4, 6, 6);
  scene.add(key);
  const rim = new DirectionalLight(0xdfe6ff, 0.5);
  rim.position.set(5, -2, 3);
  scene.add(rim);

  // Soft floor shadow (stays put while the objects turn)
  const sh = document.createElement('canvas'); sh.width = 512; sh.height = 128;
  const sctx = sh.getContext('2d')!;
  sctx.setTransform(1, 0, 0, 0.25, 0, 0);
  const grad = sctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  grad.addColorStop(0, 'rgba(58,91,224,0.34)'); grad.addColorStop(0.4, 'rgba(58,91,224,0.13)');
  grad.addColorStop(0.72, 'rgba(40,40,60,0.05)'); grad.addColorStop(1, 'rgba(40,40,60,0)');
  sctx.fillStyle = grad; sctx.fillRect(0, 0, 512, 512);
  const shTex = new CanvasTexture(sh); shTex.colorSpace = SRGBColorSpace;
  const shadow = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, toneMapped: false }));
  const shPos = at(1080, 810, -2).add(PIVOT);
  shadow.position.copy(shPos); shadow.scale.set(px(820, -2), px(130, -2), 1);
  scene.add(shadow);

  // Everything turns around the big cube
  const rig = new Group();
  rig.position.copy(PIVOT);
  scene.add(rig);

  const glass = (o: Partial<MeshPhysicalMaterial> = {}) => new MeshPhysicalMaterial({
    color: 0xffffff, transmission: 1, roughness: 0.62, thickness: 2, ior: 1.5,
    metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15, emissive: 0xffffff, emissiveIntensity: 0.07, ...o,
  });
  const white = new MeshPhysicalMaterial({ color: 0xf4f4f6, roughness: 0.6, clearcoat: 0.15, clearcoatRoughness: 0.6 });
  const blue = new MeshPhysicalMaterial({ color: 0x0f3cff, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 });

  type Floater = { obj: Object3D; base: Vector3; amp: number; speed: number; phase: number; spin?: Vector3 };
  const floaters: Floater[] = [];
  const add = (obj: Object3D, pos: Vector3, amp = 0.05, speed = 0.7, spin?: Vector3) => {
    obj.position.copy(pos); rig.add(obj);
    floaters.push({ obj, base: pos.clone(), amp, speed, phase: Math.random() * Math.PI * 2, spin });
    return obj;
  };

  // Soft blue patch: white (no tint) with a radial blue gradient. Glass tints the light passing
  // through it by its colour, so this map gives deep, soft-edged blue on the faces that use it.
  const patch = (u: number, v: number, r: number, strength = 1) => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
    const rg = g.createRadialGradient(u * 256, (1 - v) * 256, 0, u * 256, (1 - v) * 256, r * 256);
    const mix = (a: number) => Math.round(255 - (255 - a) * strength);
    rg.addColorStop(0, `rgb(${mix(18)},${mix(64)},${mix(255)})`);
    rg.addColorStop(0.5, `rgb(${mix(110)},${mix(140)},${mix(255)})`);
    rg.addColorStop(1, '#fff');
    g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
    return t;
  };
  // BoxGeometry face order (+x, -x, +y, -y, +z, -z) and each face's texture u / v directions
  const FACES = [
    { n: new Vector3(1, 0, 0), u: new Vector3(0, 0, -1), v: new Vector3(0, 1, 0) },
    { n: new Vector3(-1, 0, 0), u: new Vector3(0, 0, 1), v: new Vector3(0, 1, 0) },
    { n: new Vector3(0, 1, 0), u: new Vector3(1, 0, 0), v: new Vector3(0, 0, -1) },
    { n: new Vector3(0, -1, 0), u: new Vector3(1, 0, 0), v: new Vector3(0, 0, 1) },
    { n: new Vector3(0, 0, 1), u: new Vector3(1, 0, 0), v: new Vector3(0, 1, 0) },
    { n: new Vector3(0, 0, -1), u: new Vector3(-1, 0, 0), v: new Vector3(0, 1, 0) },
  ];
  /** Rounded glass cube with blue patches on some faces (face index into FACES, centre in UV). */
  const tintedCube = (size: number, radius: number, orient: Quaternion, base: Partial<MeshPhysicalMaterial>,
    patches: { face: number; u: number; v: number; r: number; strength?: number }[]) => {
    const mats = FACES.map(() => glass(base));
    for (const p of patches) mats[p.face] = glass({ ...base, map: patch(p.u, p.v, p.r, p.strength) });
    const mesh = new Mesh(new RoundedBoxGeometry(size, size, size, 6, radius), mats);
    mesh.quaternion.copy(orient);
    return mesh;
  };
  /** Orientation from the screen directions of the cube's local x / y / z axes (x right, y up, z to camera). */
  const basis = (x: number[], y: number[], z: number[]) =>
    new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(...x).normalize(), new Vector3(...y).normalize(), new Vector3(...z).normalize()));

  // Big frosted cube. Orientation solved from the corners of the cube in the picture: the corner
  // nearest the camera is local (+1, +1, +1), so the visible faces are +x (bottom), +y (right)
  // and +z (upper left). Blue sits on the right face towards its right corner and on the bottom
  // face towards the front edge, as in the picture; it turns with the cube.
  const cube = tintedCube(2.7, 0.15, basis([-0.294, -0.85, 0.447], [0.505, 0.258, 0.823], [-0.81, 0.465, 0.351]), { thickness: 2.6, roughness: 0.52 }, [
    { face: 2, u: 0.26, v: 0.79, r: 0.8 },
    { face: 0, u: 0.74, v: 0.62, r: 0.72 },
  ]);
  add(cube, new Vector3(0, 0, 0), 0.04, 0.5);

  // Small frosted cube (top right) with a faint blue patch
  const smallQ = new Quaternion().setFromEuler(new Euler(0.4, 0.65, 0.1)); // top, left (-x) and right (+z) faces visible
  const small = tintedCube(0.98, 0.07, smallQ, { roughness: 0.5, thickness: 1 }, [
    { face: 4, u: 0.6, v: 0.4, r: 0.85, strength: 0.35 },
  ]);
  add(small, at(1310, 258, -0.4), 0.07, 0.8, new Vector3(0.05, 0.12, 0));

  // Big white sphere (the small white and the blue sphere ride on the orbit rings, below)
  add(new Mesh(new SphereGeometry(px(108, -1.4), 48, 32), white), at(967, 296, -1.4), 0.05, 0.6);

  // Clear glass disc in front of the cube. Plain transparency, not transmission: a transmissive
  // object can't see another transmissive one (the cube) behind it, so it rendered solid.
  const discGeo = new CylinderGeometry(px(110, 1.2), px(110, 1.2), 0.1, 72, 1);
  discGeo.rotateX(Math.PI / 2);
  const discFace = new MeshPhysicalMaterial({
    color: 0xffffff, transparent: true, opacity: 0.68, roughness: 0.15, metalness: 0,
    clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false,
  });
  const discRim = new MeshPhysicalMaterial({ color: 0xe9eeff, transparent: true, opacity: 0.9, roughness: 0.1, clearcoat: 1, depthWrite: false });
  const disc = new Mesh(discGeo, [discRim, discFace, discFace]); // cylinder groups: side, top, bottom
  disc.rotation.set(0.08, 0.5, 0.05);
  add(disc, at(1307, 628, 1.2), 0.05, 0.65, new Vector3(0, 0.06, 0));

  // Orbit rings. Each ring is tilted so that it passes exactly through one sphere at that sphere's
  // spot in the picture: the small white sphere on the big ring, the blue sphere on the inner ring
  // (tilts solved offline to stay as close as possible to the earlier rings). The spheres and dots
  // are children of their ring, so they stay on the line however the scene is turned.
  const ringMat = new MeshBasicMaterial({ color: 0x7f93e6, transparent: true, opacity: 0.45 });
  const unitSphere = new SphereGeometry(1, 32, 24);
  type Orbiter = { dot: Mesh; ring: number; t: number; speed: number };
  const orbiters: Orbiter[] = [];
  const rings: { obj: Object3D; r: number }[] = [];
  const makeRing = (r: number, rot: [number, number, number]) => {
    const holder = new Object3D();
    holder.rotation.set(...rot);
    holder.add(new Mesh(new TorusGeometry(r, 0.0065, 6, 220), ringMat));
    rig.add(holder);
    return rings.push({ obj: holder, r }) - 1;
  };
  const bigRing = makeRing(3.58, [0.444, 0.4346, -0.1237]);
  const innerRing = makeRing(3.41, [-1.1461, 0.0616, -2.4435]);

  // Angle on a ring whose point lands closest, in the designed view, to a spot in the picture
  camera.updateMatrixWorld();
  rig.updateMatrixWorld(true);
  const ringAngleNear = (ring: number, x: number, y: number) => {
    const { obj, r } = rings[ring], p = new Vector3();
    let best = 0, bestD = Infinity;
    for (let k = 0; k < 1440; k++) {
      const t = (k / 1440) * Math.PI * 2;
      p.set(Math.cos(t) * r, Math.sin(t) * r, 0); obj.localToWorld(p); p.project(camera);
      const d = Math.hypot(CX + (p.x * CROP.w) / 2 - x, CY - (p.y * CROP.h) / 2 - y);
      if (d < bestD) { bestD = d; best = t; }
    }
    return best;
  };
  /** Put a sphere on a ring at the picture spot (x, y), sized to look `size` image px in radius there. */
  const onRing = (ring: number, mat: MeshPhysicalMaterial, x: number, y: number, size: number) => {
    const { obj, r } = rings[ring], t = ringAngleNear(ring, x, y);
    const mesh = new Mesh(unitSphere, mat);
    mesh.position.set(Math.cos(t) * r, Math.sin(t) * r, 0);
    obj.add(mesh);
    mesh.scale.setScalar(px(size, obj.localToWorld(mesh.position.clone()).z));
    return { mesh, t };
  };
  onRing(bigRing, white, 1430, 453, 36);
  onRing(innerRing, blue, 842, 560, 38);

  // Small dots travelling along the rings: the big ring's two start where the picture has them; the
  // inner ring's starts on a free stretch at the right, below the white sphere (the picture's spot
  // for it is where the two rings now cross, next to the white sphere)
  for (const [ring, x, y, size, speed] of [[bigRing, 1195, 108, 0.13, 0.05], [bigRing, 1000, 705, 0.11, 0.05], [innerRing, 1452, 560, 0.09, -0.06]]) {
    const dot = new Mesh(unitSphere, blue);
    dot.scale.setScalar(size);
    rings[ring].obj.add(dot);
    orbiters.push({ dot, ring, t: ringAngleNear(ring, x, y), speed });
  }

  // ---- drag to turn
  let yaw = 0, pitch = 0, vYaw = 0, vPitch = 0, dragging = false, lastX = 0, lastY = 0, lastT = 0, releasedAt = -1e9;
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; lastT = performance.now(); vYaw = vPitch = 0;
    canvas.setPointerCapture(e.pointerId); wrap.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now(), dt = Math.max(1, now - lastT) / 1000;
    const dYaw = (e.clientX - lastX) * 0.0055, dPitch = (e.clientY - lastY) * 0.0045;
    yaw += dYaw; pitch = Math.max(-0.75, Math.min(0.75, pitch + dPitch));
    vYaw = dYaw / dt; vPitch = dPitch / dt;
    lastX = e.clientX; lastY = e.clientY; lastT = now;
  });
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false; releasedAt = performance.now(); wrap.classList.remove('is-dragging');
    if (performance.now() - lastT > 80) vYaw = vPitch = 0; // held still before letting go
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  // ---- size
  const resize = () => {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  wrap.appendChild(canvas);

  // ---- loop (only while the hero is on screen)
  let visible = true, raf = 0, prev = performance.now(), elapsed = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now; elapsed += dt;
    if (!dragging) {
      yaw += vYaw * dt; pitch = Math.max(-0.75, Math.min(0.75, pitch + vPitch * dt));
      const decay = Math.exp(-3.2 * dt); vYaw *= decay; vPitch *= decay;
      if (now - releasedAt > 2600) { // drift back to the designed view (nearest full turn)
        const home = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2, k = 1 - Math.exp(-1.8 * dt);
        yaw += (home - yaw) * k; pitch += (0 - pitch) * k;
      }
    }
    const sway = Math.sin(elapsed * 0.35) * 0.06;
    rig.rotation.set(pitch + Math.sin(elapsed * 0.27) * 0.025, yaw + sway, 0);
    for (const f of floaters) {
      f.obj.position.y = f.base.y + Math.sin(elapsed * f.speed + f.phase) * f.amp;
      if (f.spin) { f.obj.rotation.x += f.spin.x * dt; f.obj.rotation.y += f.spin.y * dt; }
    }
    for (const o of orbiters) {
      o.t += o.speed * dt;
      const r = rings[o.ring].r;
      o.dot.position.set(Math.cos(o.t) * r, Math.sin(o.t) * r, 0);
    }
    renderer.render(scene, camera);
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const resume = () => { if (!raf && visible && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); });
  io.observe(wrap);
  document.addEventListener('visibilitychange', resume);

  // Compile shaders off the main thread where supported, then show the first frame
  await renderer.compileAsync(scene, camera);
  renderer.render(scene, camera);
  host.classList.add('is-on');
  host.closest('.hx')?.classList.add('is-3d');
  resume();

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', resume);
    envRT.dispose(); pmrem.dispose(); renderer.dispose(); canvas.remove();
  };
}
