/**
 * The work orbit: curved screens on a slowly leaning cylinder, turned by the
 * page scroll, by dragging, or by the arrow buttons. three.js is loaded only
 * when the section comes near the screen.
 */
import * as THREE from 'three';

export interface OrbitItem {
  src?: string;
  /** a card drawn in place of a photo (the "your event" slot) */
  card?: { title: string; sub: string };
}

export interface OrbitApi {
  /** 0 … items.length-1, may be fractional */
  setTarget(pos: number): void;
  destroy(): void;
}

export function createOrbit(
  canvas: HTMLCanvasElement,
  items: OrbitItem[],
  hooks: { onHover(index: number | null, x: number, y: number): void; onClick(index: number): void; onDragDelta(d: number): void }
): OrbitApi {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9.2);

  const N = items.length;
  const R = 3.1;
  const slot = (Math.PI * 2) / Math.max(N, 7);
  const arc = slot * 0.82;
  const H = (R * arc) / 1.45; // 16:11-ish screens

  const lean = new THREE.Group();
  lean.rotation.z = -0.12;
  lean.rotation.x = 0.1;
  scene.add(lean);
  const ring = new THREE.Group();
  lean.add(ring);

  const loader = new THREE.TextureLoader();
  const meshes: THREE.Mesh[] = [];
  const materials: THREE.MeshBasicMaterial[] = [];
  const textures: THREE.Texture[] = [];

  const cardTexture = (title: string, sub: string) => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 704;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f2f2f2';
    g.fillRect(0, 0, c.width, c.height);
    g.setLineDash([18, 14]);
    g.strokeStyle = 'rgba(17,17,17,.35)';
    g.lineWidth = 4;
    g.beginPath();
    g.roundRect(24, 24, c.width - 48, c.height - 48, 36);
    g.stroke();
    g.fillStyle = '#ff960b';
    g.beginPath();
    g.arc(c.width / 2, 250, 56, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#111';
    g.setLineDash([]);
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(c.width / 2 - 22, 250);
    g.lineTo(c.width / 2 + 22, 250);
    g.moveTo(c.width / 2, 228);
    g.lineTo(c.width / 2, 272);
    g.stroke();
    g.textAlign = 'center';
    g.fillStyle = '#111';
    g.font = '500 64px "Overused Grotesk", Helvetica, Arial, sans-serif';
    g.fillText(title, c.width / 2, 400);
    g.fillStyle = '#686868';
    g.font = '500 40px "Overused Grotesk", Helvetica, Arial, sans-serif';
    g.fillText(sub, c.width / 2, 460);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  items.forEach((item, i) => {
    // a strip of the cylinder, centred on angle 0 and placed by rotating the ring
    const geo = new THREE.CylinderGeometry(R, R, H, 40, 1, true, -arc / 2, arc);
    const mat = new THREE.MeshBasicMaterial({ color: 0xdddddd, side: THREE.DoubleSide, transparent: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.y = i * slot;
    mesh.userData.index = i;
    ring.add(mesh);
    meshes.push(mesh);
    materials.push(mat);
    const apply = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      // cover-fit the photo into the screen (U runs left to right across the front)
      const img = tex.image as { width: number; height: number } | undefined;
      if (img && img.width && img.height) {
        const screen = (R * arc) / H;
        const photo = img.width / img.height;
        if (photo > screen) {
          const k = screen / photo;
          tex.repeat.x = k;
          tex.offset.x = (1 - k) / 2;
        } else {
          tex.repeat.y = photo / screen;
          tex.offset.y = (1 - photo / screen) / 2;
        }
      }
      mat.map = tex;
      mat.color.set(0xffffff);
      mat.needsUpdate = true;
      textures.push(tex);
    };
    if (item.card) apply(cardTexture(item.card.title, item.card.sub));
    else if (item.src) loader.load(item.src, apply);
  });

  let pos = 0;
  let target = 0;
  let drag = 0;
  let visible = true;
  let raf = 0;
  const pointer = new THREE.Vector2(2, 2);
  const ray = new THREE.Raycaster();
  let hovered: number | null = null;
  let px = 0;
  let py = 0;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the ring's width on narrow screens
    camera.position.z = w / h < 0.8 ? 14.5 : w / h < 1.2 ? 11.5 : 9.2;
    camera.updateProjectionMatrix();
    kick();
  };

  const tick = () => {
    raf = 0;
    const goal = target + drag;
    const before = pos;
    pos += (goal - pos) * 0.085;
    if (Math.abs(goal - pos) < 0.0005) pos = goal;
    ring.rotation.y = -pos * slot;
    // only the current screen and its neighbours show; the ring does not wrap,
    // so before the first screen the stage is empty and the title stands alone
    meshes.forEach((m, i) => {
      const d = Math.abs(i - pos);
      const t = Math.min(1, Math.max(0, (d - 1.15) / 0.8));
      const near = 1 - t * t * (3 - 2 * t);
      const facing = Math.max(0, Math.cos((i - pos) * slot));
      const o = near * (0.35 + 0.65 * facing);
      materials[i].opacity = o;
      m.visible = o > 0.01;
    });
    if (hovered !== null || pointer.x < 1.5) {
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(meshes.filter((m) => m.visible), false).find((h) => (materials[h.object.userData.index].opacity ?? 1) > 0.7);
      const idx = hit ? (hit.object.userData.index as number) : null;
      if (idx !== hovered) {
        hovered = idx;
      }
      hooks.onHover(hovered, px, py);
    }
    renderer.render(scene, camera);
    if (visible && (Math.abs(pos - before) > 0.00001 || pos !== target + drag)) raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf && visible) raf = requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      kick();
    }
  });
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // drag: horizontal movement turns the ring on top of the scroll position
  let down = false;
  let lastX = 0;
  let moved = 0;
  const onDown = (e: PointerEvent) => {
    down = true;
    moved = 0;
    lastX = e.clientX;
  };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
    pointer.set((px / r.width) * 2 - 1, -(py / r.height) * 2 + 1);
    if (down) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      drag -= dx / (r.width * 0.35);
      hooks.onDragDelta(drag);
    }
    kick();
    if (!raf) tick();
  };
  const onUp = () => {
    if (!down) return;
    down = false;
    // settle on the nearest screen
    const goal = Math.min(N - 1, Math.max(0, Math.round(target + drag)));
    drag = goal - target;
    hooks.onDragDelta(drag);
    kick();
  };
  const onLeave = () => {
    pointer.set(2, 2);
    hovered = null;
    hooks.onHover(null, 0, 0);
    onUp();
  };
  const onClick = () => {
    if (moved > 6) return;
    if (hovered !== null) hooks.onClick(hovered);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);

  resize();

  return {
    setTarget(p: number) {
      target = p;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
      meshes.forEach((m) => m.geometry.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
