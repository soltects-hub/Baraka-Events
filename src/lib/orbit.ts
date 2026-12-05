/**
 * The work orbit, rebuilt on the reference's interaction model.
 *
 * The headline is the axis of a leaning cylinder; the projects are curved
 * screens wrapped round it, and the camera looks at it from in front. The
 * front screen passes over the type while its neighbours turn away round the
 * sides, where they break up into the site's 4px accent dots and are gone
 * before they reach the back.
 *
 * The ring's angle is the page scroll through the pinned section plus an
 * eased drag offset. Dragging or flicking turns it and lets go on the nearest
 * screen; the arrows and the arrow keys step it one screen. Stepping or
 * snapping moves the real scroll position (while the stage is pinned), so
 * the ring and the scrollbar never drift apart. While it turns, the screens
 * tip over along the ring and straighten up again when it stops.
 *
 * The render loop only runs while something is still moving and the stage is
 * on screen.
 */
import * as THREE from 'three';
import type Lenis from 'lenis';

export interface OrbitItem {
  src?: string;
  /** a screen drawn in place of a photo (the "your event" slot) */
  card?: { title: string; sub: string };
}

export interface OrbitHooks {
  /** the screen nearest the front changed */
  onIndex(index: number): void;
  /** nothing at the front (before the first screen arrives / after the last leaves) */
  onEmpty(empty: boolean): void;
  /** the pointer is over a screen that can be opened */
  onPointing(pointing: boolean): void;
  onDragging(dragging: boolean): void;
  /** a screen was clicked (not dragged) */
  onOpen(index: number): void;
  /** pointer position inside the stage, for the "View" cursor */
  onPointer(x: number, y: number): void;
}

export interface OrbitApi {
  /** turn one screen forward or back */
  step(dir: 1 | -1): void;
  destroy(): void;
}

// Geometry (world units / radians)
const RADIUS = 6; // the cylinder the screens wrap round; the headline is on its axis
const CAMERA_Z = 19; // camera distance from the axis
const CARD_W = 5.6; // arc length of one screen
const CARD_H = CARD_W / 1.6;
const STEP = 1.2; // angle between neighbouring screens
const TILT = 0.2; // lean of the ring's axis, so screens travel bottom-left to top-right
const LEAN_BACK = 0.1; // and tipped back a little, so the path reads as a ring
const TIP_BACK = 2; // tipping while turning back is stronger, to read against the lean
const LEAN_SPEED = 0.02; // ring speed (rad/frame) at which the screens lie fully along it
const FADE_FROM = 1.15; // angle from the front where a screen starts to dissolve…
const FADE_TO = 1.62; // …and where it is gone
const SEG = 64;
const SPAN = CARD_W / RADIUS; // angle one screen covers

const VERT = /* glsl */ `
uniform float uAlong;
uniform float uSpan;
varying vec2 vUv;
varying float vEdge;
void main() {
  vUv = uv;
  // how far round the cylinder this vertex is from facing the camera
  vEdge = abs(uAlong + (uv.x - 0.5) * uSpan);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec4 uCrop;      // texture scale (xy) and offset (zw): cover-fit of the photo
uniform float uAspect;
uniform float uRadius;
uniform float uReady;
uniform vec2 uFade;
uniform float uCell;
uniform vec3 uDot;
varying vec2 vUv;
varying float vEdge;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float hash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = roundedBox(p, vec2(uAspect, 1.0) * 0.5, uRadius);
  // the edge is smoothed here, entirely inside the screen's outline, so the
  // canvas needs no multisampling (which roughly doubled the GPU's work)
  float aa = fwidth(d);
  float mask = 1.0 - smoothstep(-2.0 * aa, 0.0, d);
  vec4 tex = texture2D(uTex, vUv * uCrop.xy + uCrop.zw);
  // The screen is built from the 4px dot grid: each cell grows from a 2px
  // accent dot to the full cell as the screen comes round to the front (or
  // finishes loading), each at its own moment. Full cells show the photo.
  float cover = (1.0 - smoothstep(uFade.x, uFade.y, vEdge)) * uReady;
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 f = fract(gl_FragCoord.xy / uCell) - 0.5;
  float v = cover * 1.5 - hash(cell) * 0.45;
  float side = v >= 1.0 ? 1.0 : (v > 0.0 ? mix(0.5, 1.0, v) : 0.0);
  float inDot = side > 0.0 ? step(max(abs(f.x), abs(f.y)), side * 0.5) : 0.0;
  vec3 col = v >= 1.0 ? tex.rgb : uDot;
  // photos are sampled as stored (sRGB) and written out unchanged: no decode
  // to linear light and re-encode per pixel, which only cancelled out
  gl_FragColor = vec4(col, mask * inDot);
  // a soft diagonal glare and a faint rim, added in screen colour
  float sheen = smoothstep(0.55, 0.0, abs(vUv.x - vUv.y * 0.35 - 0.45)) * 0.09;
  float rim = 1.0 - smoothstep(0.0, 0.012, -d);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.9, rim * 0.5) + sheen;
  if (gl_FragColor.a < 0.002) discard;
}`;

/** a strip of the cylinder: curved across, straight up and down, origin at its front centre */
function screenGeometry() {
  const g = new THREE.BufferGeometry();
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= SEG; i++) {
    const u = i / SEG;
    const a = (u - 0.5) * SPAN;
    const x = RADIUS * Math.sin(a);
    const z = RADIUS * Math.cos(a) - RADIUS;
    pos.push(x, -CARD_H / 2, z, x, CARD_H / 2, z);
    uv.push(u, 0, u, 1);
  }
  for (let i = 0; i < SEG; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** the "your event" slot, drawn on the screen's 16:10 canvas */
function slotTexture(title: string, sub: string, accent: string) {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 1000;
  const x = c.getContext('2d')!;
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, c.width, c.height);
  x.setLineDash([18, 14]);
  x.lineWidth = 4;
  x.strokeStyle = accent;
  x.strokeRect(40, 40, c.width - 80, c.height - 80);
  x.setLineDash([]);
  x.fillStyle = accent;
  x.beginPath();
  x.arc(c.width / 2, 360, 70, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = '#fff';
  x.lineWidth = 9;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(c.width / 2 - 28, 360);
  x.lineTo(c.width / 2 + 28, 360);
  x.moveTo(c.width / 2, 332);
  x.lineTo(c.width / 2, 388);
  x.stroke();
  x.textAlign = 'center';
  x.font = '500 104px "Overused Grotesk", Helvetica, Arial, sans-serif';
  x.fillStyle = '#111111';
  x.fillText(title, c.width / 2, 600);
  x.fillStyle = '#686868';
  x.fillText(sub, c.width / 2, 710);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export function createOrbit(
  section: HTMLElement,
  stage: HTMLElement,
  canvas: HTMLCanvasElement,
  items: OrbitItem[],
  hooks: OrbitHooks,
  getLenis: () => Lenis | null,
  accent = '#ff960b'
): OrbitApi {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  // touch screens draw at up to 1.5x: on 3x phones that is half the pixels of
  // 2x for the same look at arm's length (the dot pattern scales with it)
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, finePointer ? 2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, CAMERA_Z);

  // the ring's frame: where each screen's spot on the leaning ring is worked out
  const ring = new THREE.Object3D();
  ring.rotation.order = 'ZXY';
  ring.rotation.z = -TILT;
  ring.rotation.x = LEAN_BACK;
  ring.updateMatrixWorld();
  const yAxis = new THREE.Vector3(0, 1, 0);
  const qUpright = new THREE.Quaternion();
  const qTipped = new THREE.Quaternion();
  const qForward = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, TILT, 'ZXY'));
  const qBack = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, -TILT * TIP_BACK, 'ZXY'));

  const geometry = screenGeometry();
  // Photos are decoded off the main thread (img.decode) and uploaded as soon
  // as each one arrives, one per task, ahead of the ring coming into view.
  // TextureLoader left both to the first visible frame: the decode and six
  // uploads landed together and froze the page on entering the section.
  const loadPhoto = (src: string, onLoad: (tex: THREE.Texture) => void) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.decode().then(
      () => {
        if (destroyed) return;
        const tex = new THREE.Texture(img);
        tex.needsUpdate = true;
        onLoad(tex);
        renderer.initTexture(tex);
      },
      () => new THREE.TextureLoader().load(src, onLoad)
    );
  };
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const textures: THREE.Texture[] = [];
  const screenAspect = CARD_W / CARD_H;

  type Screen = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> & { userData: { index: number; hover: number; ready: number; loaded: boolean } };
  const meshes: Screen[] = items.map((item, i) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      uniforms: {
        uTex: { value: null },
        uCrop: { value: new THREE.Vector4(1, 1, 0, 0) },
        uAspect: { value: screenAspect },
        uRadius: { value: 0.045 },
        uReady: { value: 0 },
        uFade: { value: new THREE.Vector2(FADE_FROM, FADE_TO) },
        uAlong: { value: 0 },
        uSpan: { value: SPAN },
        uCell: { value: 4 * renderer.getPixelRatio() },
        uDot: { value: new THREE.Color().setStyle(accent, THREE.LinearSRGBColorSpace) },
      },
    });
    const mesh = new THREE.Mesh(geometry, mat) as unknown as Screen;
    mesh.userData = { index: i, hover: 0, ready: 0, loaded: false };
    scene.add(mesh);
    const done = (tex: THREE.Texture) => {
      tex.anisotropy = maxAniso;
      // cover-fit the photo into the 16:10 screen
      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) {
        const photo = img.width / img.height;
        const crop = mat.uniforms.uCrop.value as THREE.Vector4;
        if (photo > screenAspect) {
          const k = screenAspect / photo;
          crop.set(k, 1, (1 - k) / 2, 0);
        } else {
          const k = photo / screenAspect;
          crop.set(1, k, 0, (1 - k) / 2);
        }
      }
      mat.uniforms.uTex.value = tex;
      textures.push(tex);
      mesh.userData.loaded = true;
      wake();
    };
    if (item.card) {
      const { title, sub } = item.card;
      const draw = () => done(slotTexture(title, sub, accent));
      (document.fonts?.load ? document.fonts.load('500 104px "Overused Grotesk"') : Promise.resolve()).then(draw, draw);
    } else if (item.src) {
      loadPhoto(item.src, done);
    }
    return mesh;
  });

  // MARK: motion state — the angle is the pinned scroll plus an eased drag offset
  const N = items.length;
  const span = (N - 1) * STEP;
  // start and end with every screen out of sight: turn far enough past both
  // ends that the first (and last) screen's trailing edge has fully dissolved
  const lead = SPAN / 2 + FADE_TO + 0.05;
  let scrollRot = -lead;
  let drag = 0;
  let dragTarget = 0;
  let rot = -lead;
  let lean = 0; // -1 tipped back … 0 upright … 1 tipped forward
  let current = -1;
  let empty = true;
  let running = false;
  let visible = false;
  let destroyed = false;
  let hovered: Screen | null = null;
  let pointing = false;
  const pointer = new THREE.Vector2(-9, -9);

  // read on resize, not every frame: a computed-style read per frame forced a
  // style recalculation in the middle of scrolling
  let pad = 0;
  const pinned = () => {
    const r = section.getBoundingClientRect();
    return { total: r.height - pad - window.innerHeight, into: -(r.top + pad) };
  };
  const readScroll = () => {
    const { total, into } = pinned();
    const p = total > 0 ? Math.min(1, Math.max(0, into / total)) : 0;
    scrollRot = -lead + p * (span + lead * 2);
  };

  const resize = () => {
    pad = parseFloat(getComputedStyle(section).paddingTop) || 0;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // a wider lens on portrait screens, so a whole screen still fits across
    camera.fov = camera.aspect < 1 ? 58 : 32;
    camera.updateProjectionMatrix();
    wake();
  };

  const nearest = (angle: number) => Math.min(N - 1, Math.max(0, Math.round(angle / STEP)));

  const raycaster = new THREE.Raycaster();
  const pick = (): Screen | null => {
    if (pointer.x < -2) return null;
    raycaster.setFromCamera(pointer, camera);
    for (const h of raycaster.intersectObjects(meshes, false)) {
      // only the part of the ring still showing counts (measured as the shader does)
      const u = (h.object as Screen).material.uniforms;
      const a = Math.abs(u.uAlong.value + ((h.uv?.x ?? 0.5) - 0.5) * u.uSpan.value);
      if (a < FADE_FROM) return h.object as Screen;
    }
    return null;
  };

  let dragging = false;

  // Adaptive resolution, touch screens only: while the ring turns, if most
  // frames take longer than ~28ms (under ~36fps) the canvas steps down to
  // fewer pixels per CSS pixel (1.5 → 1.25 → 1), never below 1. Phones that
  // keep up stay at full sharpness; the dot grid stays 4 CSS px either way.
  let lastFrame = 0;
  let sampled = 0;
  let slow = 0;
  const adapt = (now: number) => {
    if (finePointer) return;
    const dt = lastFrame ? now - lastFrame : 0;
    lastFrame = now;
    if (!dt || dt > 120 || !meshes.every((m) => m.userData.loaded)) return;
    sampled++;
    if (dt > 28) slow++;
    if (sampled < 45) return;
    const pr = renderer.getPixelRatio();
    if (slow > sampled / 2 && pr > 1) {
      const next = Math.max(1, pr - 0.25);
      renderer.setPixelRatio(next);
      for (const m of meshes) m.material.uniforms.uCell.value = 4 * next;
      resize();
    }
    sampled = slow = 0;
  };

  const frame = (now: number) => {
    if (!running || destroyed) return;
    adapt(now);
    readScroll();
    drag += (dragTarget - drag) * 0.12;
    const goal = scrollRot + drag;
    const before = rot;
    rot += (goal - rot) * 0.14;
    // tip over quickly as the ring picks up speed, straighten up slowly
    const want = Math.max(-1, Math.min(1, (rot - before) / LEAN_SPEED));
    lean += (want - lean) * (Math.abs(want) > Math.abs(lean) ? 0.12 : 0.045);
    if (Math.abs(lean) < 0.0005 && want === 0) lean = 0;

    for (const m of meshes) {
      const along = m.userData.index * STEP - rot;
      // a screen that has fully dissolved (its nearest edge past FADE_TO) draws
      // nothing, so it is not drawn at all
      m.visible = Math.abs(along) - SPAN / 2 < FADE_TO;
      m.position.set(RADIUS * Math.sin(along), 0, RADIUS * Math.cos(along)).applyQuaternion(ring.quaternion);
      qUpright.setFromAxisAngle(yAxis, along);
      qTipped.copy(lean < 0 ? qBack : qForward).multiply(qUpright);
      m.quaternion.copy(qUpright).slerp(qTipped, Math.abs(lean));
      const u = m.material.uniforms;
      u.uAlong.value = along;
      // nearer screens draw last, so the front one covers its neighbours
      m.renderOrder = Math.round(Math.cos(along) * 100);
      m.userData.hover += ((m === hovered ? 1 : 0) - m.userData.hover) * 0.15;
      const s = 1 + m.userData.hover * 0.035;
      m.scale.set(s, s, s);
      if (m.userData.loaded) m.userData.ready += (1 - m.userData.ready) * 0.06;
      u.uReady.value = m.userData.ready;
    }

    const idx = nearest(rot);
    if (idx !== current) {
      current = idx;
      hooks.onIndex(idx);
    }
    const nowEmpty = Math.abs(rot - idx * STEP) > STEP * 0.75;
    if (nowEmpty !== empty) {
      empty = nowEmpty;
      hooks.onEmpty(empty);
    }
    hovered = dragging ? null : pick();
    if (!!hovered !== pointing) {
      pointing = !!hovered;
      hooks.onPointing(pointing);
    }

    renderer.render(scene, camera);

    const settled =
      Math.abs(goal - rot) < 0.0005 &&
      Math.abs(dragTarget - drag) < 0.0005 &&
      Math.abs(lean) < 0.001 &&
      meshes.every((m) => m.userData.loaded && m.userData.ready > 0.995 && Math.abs(m.userData.hover - (m === hovered ? 1 : 0)) < 0.005);
    if (settled || !visible) {
      running = false;
      lastFrame = 0;
      return;
    }
    requestAnimationFrame(frame);
  };
  function wake() {
    if (running || !visible || destroyed) return;
    running = true;
    requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) wake();
    },
    { rootMargin: '10% 0px' }
  );
  io.observe(stage);
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  window.addEventListener('scroll', wake, { passive: true });

  // Turn the ring to angle `to` by moving the page scroll there rather than
  // leaving an offset on top of it. While pinned the page doesn't visibly
  // move, so the scroll can jump; the ring still eases because the jump is
  // handed to the drag offset, which eases back to 0. Outside the pin it
  // falls back to the offset so the page never jumps under the visitor.
  const settleTo = (to: number) => {
    const { total, into } = pinned();
    if (total <= 0 || into < -1 || into > total + 1) {
      dragTarget += to - (scrollRot + dragTarget);
      wake();
      return;
    }
    const p = Math.min(1, Math.max(0, (to + lead) / (span + lead * 2)));
    const y = window.scrollY + (p * total - into);
    const goalNow = scrollRot + drag;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    readScroll();
    drag = goalNow - scrollRot;
    dragTarget = 0;
    wake();
  };
  const snap = () => settleTo(nearest(scrollRot + dragTarget) * STEP);
  const step = (dir: 1 | -1) => settleTo(Math.min(N - 1, Math.max(0, nearest(scrollRot + dragTarget) + dir)) * STEP);

  // MARK: input — horizontal drag / flick turns the ring; a click (not a drag) opens
  let startX = 0;
  let startTarget = 0;
  let lastX = 0;
  let moved = 0;
  let vel = 0;
  let lastT = 0;
  const toNdc = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    hooks.onPointer(e.clientX - r.left, e.clientY - r.top);
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragging = true;
    startX = lastX = e.clientX;
    startTarget = dragTarget;
    moved = 0;
    vel = 0;
    lastT = performance.now();
    canvas.setPointerCapture(e.pointerId);
    hooks.onDragging(true);
    wake();
  };
  const onMove = (e: PointerEvent) => {
    toNdc(e);
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      // one stage width of drag turns the ring about one and a half screens
      const k = (STEP * 1.5) / stage.clientWidth;
      dragTarget -= dx * k;
      const now = performance.now();
      vel = ((-dx * k) / Math.max(1, now - lastT)) * 16;
      lastT = now;
    }
    wake();
  };
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    hooks.onDragging(false);
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    // a cancel without a sideways drag means the browser took the touch as a
    // page scroll: leave the scroll alone (snapping here moved the page under
    // the finger and stopped its fling) and undo any sideways jitter
    if (e.type === 'pointercancel' && moved < 24) {
      dragTarget = startTarget;
      wake();
      return;
    }
    if (moved < 6 && e.type === 'pointerup') {
      const hit = pick();
      if (hit) {
        hooks.onOpen(hit.userData.index);
        return;
      }
    }
    // carry a flick a little further, then land on a screen
    if (performance.now() - lastT < 90) dragTarget += vel * 10;
    snap();
    wake();
  };
  const onLeave = () => {
    pointer.set(-9, -9);
    wake();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', onLeave);
  stage.addEventListener('keydown', onKey);

  resize();
  readScroll();
  rot = scrollRot;
  hooks.onEmpty(true);

  return {
    step,
    destroy() {
      destroyed = true;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', wake);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', release);
      canvas.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('keydown', onKey);
      geometry.dispose();
      meshes.forEach((m) => m.material.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
