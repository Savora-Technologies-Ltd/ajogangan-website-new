import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * One Ajo round, on a loop: every token drops a coin in the bowl (the receiver included),
 * the full pot goes to the lime token, then the turn moves to the next one.
 * Everything is a function of `time`, so the still poster is simply the frame at START.
 */
const MEMBERS = 10;
const RING = 3.1;
const PAY = 5; // seconds in which all coins are dropped
const HOLD = 6.1; // the full pot rests until here
const GIVE = 8.4; // the pot has reached the receiver
const TURN = 10.2; // the next round starts
export const START = 5.6;

const FOREST = ["#004f3e", "#005f4b", "#004435", "#056350", "#005543"];
const LIME = new THREE.Color("#99e56a");

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

/** A minted coin: milled edge, raised rim, two stamped rings and a small raised centre. */
function coinGeometry(radius: number, height: number, reeds: number, perReed = 4) {
  const r = radius, h = height, b = Math.min(h * 0.24, r * 0.09), low = h - r * 0.07;
  const p: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(r - b, 0)];
  for (let i = 1; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); p.push(new THREE.Vector2(r - b + Math.sin(a) * b, b - Math.cos(a) * b)); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); p.push(new THREE.Vector2(r - b + Math.cos(a) * b, h - b + Math.sin(a) * b)); }
  const step = r * 0.025;
  const relief: [number, number][] = [[0.84, h], [0.84, low], [0.66, low], [0.66, h - r * 0.02], [0.58, h - r * 0.02], [0.58, low], [0.27, low], [0.27, h - r * 0.01], [0, h - r * 0.01]];
  relief.forEach(([x, y], i) => {
    const before = i ? relief[i - 1] : null;
    p.push(new THREE.Vector2(before && before[0] === x ? x * r - step : x * r, y));
  });
  const geometry = new THREE.LatheGeometry(p, reeds * perReed);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i), y = position.getY(i);
    if (Math.hypot(x, z) < r - b * 0.5 || y < b * 0.5 || y > h - b * 0.5) continue;
    const squeeze = 1 - 0.022 * (0.5 + 0.5 * Math.cos(Math.atan2(x, z) * reeds));
    position.setXYZ(i, x * squeeze, y, z * squeeze);
  }
  geometry.computeVertexNormals();
  // The first and last columns meet: share their normals so no seam shows.
  const normal = geometry.attributes.normal, last = reeds * perReed * p.length;
  const n = new THREE.Vector3(), m = new THREE.Vector3();
  for (let j = 0; j < p.length; j++) {
    n.fromBufferAttribute(normal, j).add(m.fromBufferAttribute(normal, last + j)).normalize();
    normal.setXYZ(j, n.x, n.y, n.z);
    normal.setXYZ(last + j, n.x, n.y, n.z);
  }
  return geometry;
}

function bowlGeometry() {
  const points = [[0, 0], [0.75, 0], [0.86, 0.05], [1.3, 0.3], [1.52, 0.62], [1.56, 0.7], [1.5, 0.74], [1.42, 0.68], [1.2, 0.4], [0.8, 0.19], [0, 0.15]];
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.LatheGeometry(curve.getPoints(48).map((v) => { v.x = Math.max(0, v.x); return v; }), 72);
}

const tokenAngle = (i: number) => (i / MEMBERS) * Math.PI * 2 + 0.94;
const tokenPosition = (i: number, y = 0) => new THREE.Vector3(Math.sin(tokenAngle(i)) * RING, y, Math.cos(tokenAngle(i)) * RING);

// Where each coin comes to rest: six around, three above, one on top.
const PILE = Array.from({ length: MEMBERS }, (_, i) => {
  if (i < 6) { const a = (i / 6) * Math.PI * 2; return { p: new THREE.Vector3(Math.cos(a) * 0.76, 0.36, Math.sin(a) * 0.76), tilt: new THREE.Vector2(Math.sin(a) * -0.24, Math.cos(a) * 0.24) }; }
  if (i < 9) { const a = ((i - 6) / 3) * Math.PI * 2 + 0.5; return { p: new THREE.Vector3(Math.cos(a) * 0.44, 0.56, Math.sin(a) * 0.44), tilt: new THREE.Vector2(0.1 * (i - 7), 0.12) }; }
  return { p: new THREE.Vector3(0.05, 0.76, 0.04), tilt: new THREE.Vector2(0.1, -0.08) };
});

export function createAjoCircle(canvas: HTMLCanvasElement, options: { force?: boolean; onReady: () => void }) {
  // Throws where WebGL is missing or only emulated in software; the caller then keeps the still image.
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: !options.force });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(25, 1.2, 1, 40);
  camera.position.set(0, 11.6, 11.2);
  camera.lookAt(0, 0.1, 0.28);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.05);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.42;
  room.dispose();
  pmrem.dispose();

  const sun = new THREE.DirectionalLight("#fff8ec", 2.2);
  sun.position.set(-5, 7, 1.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const table = new THREE.Group();
  scene.add(table);

  const tokenMaterial = new THREE.MeshStandardMaterial({ roughness: 0.36, metalness: 0.25 });
  const coinMaterial = new THREE.MeshStandardMaterial({ color: "#99e56a", roughness: 0.36, metalness: 0.15 });
  const bowlMaterial = new THREE.MeshStandardMaterial({ color: "#a9cdbd", roughness: 0.6, side: THREE.DoubleSide });
  const floorMaterial = new THREE.ShadowMaterial({ color: "#00382c", opacity: 0.26 });

  const tokens = new THREE.InstancedMesh(coinGeometry(0.84, 0.34, 44), tokenMaterial, MEMBERS);
  const coins = new THREE.InstancedMesh(coinGeometry(0.42, 0.15, 24, 3), coinMaterial, MEMBERS);
  const bowl = new THREE.Mesh(bowlGeometry(), bowlMaterial);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  for (const mesh of [tokens, coins, bowl]) mesh.castShadow = mesh.receiveShadow = true;
  floor.receiveShadow = true;
  tokens.frustumCulled = coins.frustumCulled = false; // their instances move every frame
  table.add(tokens, coins, bowl, floor);

  const base = Array.from({ length: MEMBERS }, (_, i) => new THREE.Color(FOREST[i % FOREST.length]));
  const starts = Array.from({ length: MEMBERS }, (_, i) => tokenPosition(i, 0.3));
  const dummy = new THREE.Object3D();
  const colour = new THREE.Color();
  const from = new THREE.Vector3();
  const to = new THREE.Vector3();

  function update(time: number) {
    const turn = Math.floor(time / TURN);
    const t = time % TURN;
    const receiver = turn % MEMBERS;
    const next = (receiver + 1) % MEMBERS;
    const passing = ease((t - GIVE - 0.5) / 1);

    for (let i = 0; i < MEMBERS; i++) {
      const order = (i - receiver + MEMBERS) % MEMBERS;
      const leaves = order * ((PAY - 1.15) / (MEMBERS - 1));
      const lime = i === receiver ? 1 - passing : i === next ? passing : 0;

      // Tokens dip as they give; the receiver sits a little higher than the rest.
      const dip = Math.sin(clamp((t - leaves + 0.25) / 0.6) * Math.PI);
      dummy.position.copy(starts[i]).setY(lime * 0.2 - dip * 0.07 + 0.07);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1 + lime * 0.1);
      dummy.updateMatrix();
      tokens.setMatrixAt(i, dummy.matrix);
      tokens.setColorAt(i, colour.copy(base[i]).lerp(LIME, lime));

      const rest = PILE[order];
      const drop = clamp((t - leaves) / 1.15);
      const giveStart = HOLD + (MEMBERS - 1 - order) * 0.11;
      const give = clamp((t - giveStart) / 1.15);
      if (give > 0) {
        from.copy(rest.p);
        to.copy(starts[receiver]).setY(0.56 + (MEMBERS - 1 - order) * 0.02);
        dummy.position.lerpVectors(from, to, ease(give));
        dummy.position.y += Math.sin(give * Math.PI) * 1.05;
        dummy.rotation.set(rest.tilt.x * (1 - give), 0, rest.tilt.y * (1 - give));
        dummy.scale.setScalar(1 - ease((give - 0.86) / 0.14));
      } else {
        from.copy(starts[i]);
        dummy.position.lerpVectors(from, rest.p, ease(drop));
        dummy.position.y += Math.sin(drop * Math.PI) * 1.25;
        dummy.rotation.set(rest.tilt.x * drop + Math.sin(drop * Math.PI) * 0.7, 0, rest.tilt.y * drop);
        dummy.scale.setScalar(ease(drop / 0.16));
      }
      dummy.scale.addScalar(0.0001);
      dummy.updateMatrix();
      coins.setMatrixAt(i, dummy.matrix);
    }
    tokens.instanceMatrix.needsUpdate = coins.instanceMatrix.needsUpdate = true;
    if (tokens.instanceColor) tokens.instanceColor.needsUpdate = true;
    table.rotation.y = Math.sin((time - START) * 0.12) * 0.12;
  }

  let elapsed = START;
  let last = 0;
  let ready = false;

  function draw() {
    update(elapsed);
    renderer.render(scene, camera);
  }
  function frame(now: number) {
    elapsed += last ? Math.min((now - last) / 1000, 0.05) : 0; // no jump after a pause
    last = now;
    draw();
    if (!ready) { ready = true; options.onReady(); }
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  return {
    run(on: boolean) {
      last = 0;
      renderer.setAnimationLoop(on ? frame : null);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      for (const mesh of [tokens, coins, bowl, floor]) mesh.geometry.dispose();
      tokens.dispose();
      coins.dispose();
      for (const material of [tokenMaterial, coinMaterial, bowlMaterial, floorMaterial]) material.dispose();
      sun.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}
