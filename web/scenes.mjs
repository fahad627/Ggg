import * as THREE from 'three';

const palette = {
  night: 0x101c35,
  sky: 0x91c9e8,
  sunset: 0xff9270,
  cream: 0xf8f4ea,
  mint: 0xa8d5ba,
};

const games = new Set([
  'story', 'mind', 'lines', 'moments', 'unspoken',
  'sync', 'timed', 'curtain', 'messages', 'afterhours',
]);

function seeded(seed = 27) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function surface(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.4,
    metalness: 0.18,
    ...options,
  });
}

function glow(color, strength = 1) {
  return surface(color, { emissive: color, emissiveIntensity: strength, roughness: 0.24 });
}

function mesh(geometry, material, parent, position = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function sphere(parent, radius, material, position) {
  return mesh(new THREE.SphereGeometry(radius, 24, 16), material, parent, position);
}

function box(parent, width, height, depth, material, position) {
  return mesh(new THREE.BoxGeometry(width, height, depth), material, parent, position);
}

function ring(parent, radius, tube, material, position, rotation = [0, 0, 0]) {
  const object = mesh(new THREE.TorusGeometry(radius, tube, 8, 48), material, parent, position);
  object.rotation.set(...rotation);
  return object;
}

function beam(parent, from, to, width, material) {
  const first = new THREE.Vector3(...from);
  const last = new THREE.Vector3(...to);
  const direction = last.clone().sub(first);
  const object = mesh(
    new THREE.CylinderGeometry(width, width, direction.length(), 10),
    material,
    parent,
  );
  object.position.copy(first.add(last).multiplyScalar(0.5));
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return object;
}

function animated(object, options = {}) {
  object.userData.motion = { home: object.position.clone(), phase: 0, float: 0, speed: 0.5, ...options };
  return object;
}

function markSelectable(object, id, index) {
  object.userData.selectable = { id, index };
  return object;
}

function makeStars(parent, count = 100, radius = 12) {
  const random = seeded(403);
  const points = new Float32Array(count * 3);
  for (let index = 0; index < count; index++) {
    points[index * 3] = (random() - 0.5) * radius * 2;
    points[index * 3 + 1] = random() * radius + 1.5;
    points[index * 3 + 2] = (random() - 0.5) * radius * 2 - 5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
  const stars = new THREE.Points(geometry, new THREE.PointsMaterial({ color: palette.cream, size: 0.035, transparent: true, opacity: 0.65, sizeAttenuation: true }));
  parent.add(stars);
  return stars;
}

function pedestal(parent, radius = 2.4, height = 0.2) {
  mesh(new THREE.CylinderGeometry(radius, radius * 0.94, height, 64), surface(palette.night, { metalness: 0.45 }), parent, [0, -0.8, 0]);
  ring(parent, radius, 0.015, glow(palette.sky, 0.55), [0, -0.69, 0], [Math.PI / 2, 0, 0]);
}

function arch(parent, width, height, color, position = [0, 0, 0]) {
  const group = new THREE.Group();
  group.position.set(...position);
  parent.add(group);
  const curve = new THREE.EllipseCurve(0, height - width / 2, width / 2, width / 2, 0, Math.PI, false, 0);
  const points = curve.getPoints(32).map(point => new THREE.Vector3(point.x, point.y, 0));
  const material = glow(color, 0.6);
  const curved = new THREE.CatmullRomCurve3(points);
  mesh(new THREE.TubeGeometry(curved, 32, 0.055, 8, false), material, group);
  beam(group, [-width / 2, 0, 0], [-width / 2, height - width / 2, 0], 0.055, material);
  beam(group, [width / 2, 0, 0], [width / 2, height - width / 2, 0], 0.055, material);
  return group;
}

function island(parent, position, scale, color, index) {
  const group = new THREE.Group();
  parent.add(group);
  group.position.set(...position);
  group.scale.setScalar(scale);
  const rock = mesh(new THREE.ConeGeometry(0.94, 1.2, 7), surface(0x334664, { roughness: 0.85, flatShading: true }), group, [0, -0.56, 0]);
  rock.rotation.z = Math.PI;
  mesh(new THREE.CylinderGeometry(0.94, 0.83, 0.19, 7), surface(color, { roughness: 0.68, flatShading: true }), group, [0, 0.1, 0]);
  ring(group, 0.79, 0.02, glow(color, 0.4), [0, 0.21, 0], [Math.PI / 2, 0, 0]);
  const portal = arch(group, 0.66, 0.95, index === 4 ? palette.sunset : palette.cream, [0, 0.18, 0]);
  portal.rotation.y = -0.1;
  const light = sphere(group, 0.055, glow(palette.cream, 1.8), [0, 0.69, 0]);
  animated(light, { float: 0.06, speed: 1, phase: index });
  markSelectable(group, 'island', index);
  return group;
}

function bridge(parent, from, to, active) {
  const material = surface(active ? palette.cream : 0x42516c, { roughness: 0.8 });
  const origin = new THREE.Vector3(...from);
  const target = new THREE.Vector3(...to);
  for (let index = 1; index < 9; index++) {
    const t = index / 9;
    const point = origin.clone().lerp(target, t);
    point.y += Math.sin(t * Math.PI) * 0.1;
    const plank = box(parent, 0.22, 0.055, 0.4, material, point.toArray());
    plank.rotation.y = Math.atan2(target.x - origin.x, target.z - origin.z) + Math.PI / 2;
  }
  beam(parent, [from[0], from[1] + 0.13, from[2] - 0.22], [to[0], to[1] + 0.13, to[2] - 0.22], 0.011, material);
  beam(parent, [from[0], from[1] + 0.13, from[2] + 0.22], [to[0], to[1] + 0.13, to[2] + 0.22], 0.011, material);
}

function storyWorld(parent, stage) {
  const positions = [[-3.25, 0.1, 0.7], [-1.65, 0.65, -0.45], [0, 0.1, 0.55], [1.75, 0.55, -0.6], [3.2, 0.2, 0.5]];
  const colors = [palette.sky, palette.mint, palette.cream, palette.sunset, palette.sky];
  const islands = positions.map((position, index) => island(parent, position, index === stage - 1 ? 1.12 : 0.88, index < stage ? colors[index] : 0x61718a, index));
  for (let index = 0; index < positions.length - 1; index++) {
    bridge(parent, [positions[index][0] + 0.65, positions[index][1] + 0.2, positions[index][2]], [positions[index + 1][0] - 0.65, positions[index + 1][1] + 0.2, positions[index + 1][2]], index < stage - 1);
  }
  const clouds = surface(palette.sky, { transparent: true, opacity: 0.11, roughness: 1 });
  for (const [x, z] of [[-3, 0], [-1, -2], [2, -1], [3, 2]]) {
    const cloud = sphere(parent, 0.75, clouds, [x, -1.25, z]);
    cloud.scale.set(2, 0.18, 1);
  }
  return islands;
}

function mindWorld(parent) {
  pedestal(parent, 2.8);
  for (const [side, color] of [[-1, palette.sky], [1, palette.sunset]]) {
    const world = new THREE.Group();
    parent.add(world);
    world.position.x = side * 1.45;
    const orb = sphere(world, 0.85, surface(color, { metalness: 0.6, roughness: 0.14 }), [0, 0.55, 0]);
    animated(orb, { float: 0.12, phase: side, speed: 0.7 });
    const orbit = ring(world, 1.1, 0.025, glow(color, 0.6), [0, 0.55, 0], [Math.PI / 2.6, 0.2 * side, side * 0.4]);
    animated(orbit, { spin: 0.09 * side });
    ring(world, 0.24, 0.035, glow(palette.cream), [0, 0.55, 0.84]);
  }
  for (let index = 0; index < 9; index++) {
    const bead = sphere(parent, 0.045, glow(palette.cream, 1.7), [(index - 4) * 0.2, 0.55, 0]);
    animated(bead, { float: 0.13, phase: index * 0.5, speed: 1.5 });
  }
}

function linesWorld(parent) {
  pedestal(parent, 2.8);
  const colors = [palette.sky, palette.cream, palette.sunset];
  for (let index = 0; index < 3; index++) {
    const panel = new THREE.Group();
    panel.position.set((index - 1) * 1.45, 0.5 + (index % 2) * 0.4, (index % 2) * -0.35);
    panel.rotation.y = (1 - index) * 0.22;
    parent.add(panel);
    box(panel, 1.13, 1.7, 0.12, surface(0x243654, { metalness: 0.35 }), [0, 0, 0]);
    box(panel, 1.02, 1.57, 0.035, surface(palette.night), [0, 0, 0.08]);
    for (let line = 0; line < 5; line++) {
      const width = [0.69, 0.56, 0.75, 0.44, 0.64][(line + index) % 5];
      box(panel, width, 0.035, 0.025, glow(colors[index], 0.75), [0.03, 0.45 - line * 0.21, 0.12]);
    }
    const point = sphere(panel, 0.075, glow(colors[index], 1.6), [0.37, -0.56, 0.13]);
    animated(point, { float: 0.04, speed: 1.2, phase: index });
    animated(panel, { float: 0.1, phase: index * 1.6, speed: 0.45 });
  }
  const pen = beam(parent, [1.9, -0.1, 1], [2.45, 1.3, 0.7], 0.07, surface(palette.cream, { metalness: 0.45 }));
  pen.rotation.z += 0.08;
}

function momentsWorld(parent) {
  const timeline = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.8, -0.45, 0.3), new THREE.Vector3(-1.8, -0.1, -0.1),
    new THREE.Vector3(0, 0.15, 0.3), new THREE.Vector3(1.7, 0.7, -0.4), new THREE.Vector3(3.6, 0.4, 0.2),
  ]);
  mesh(new THREE.TubeGeometry(timeline, 48, 0.035, 8, false), glow(palette.sky, 0.7), parent);
  for (let index = 0; index < 5; index++) {
    const x = (index - 2) * 1.55;
    const y = [0.5, 0.9, 1.25, 1.65, 1.2][index];
    const frame = new THREE.Group();
    frame.position.set(x, y, (index % 2) * -0.55);
    frame.rotation.z = (index % 2 ? -1 : 1) * 0.08;
    parent.add(frame);
    box(frame, 1.09, 1.35, 0.12, surface(palette.cream), [0, 0, 0]);
    box(frame, 0.9, 0.91, 0.04, surface(index % 2 ? palette.sky : palette.mint, { roughness: 0.8 }), [0, 0.09, 0.085]);
    const sun = sphere(frame, 0.12, glow(palette.sunset, 0.5), [0.24, 0.34, 0.13]);
    sun.scale.z = 0.15;
    const mountain = mesh(new THREE.ConeGeometry(0.4, 0.48, 3), surface(0x426879, { flatShading: true }), frame, [-0.12, -0.12, 0.16]);
    mountain.scale.z = 0.1;
    box(frame, 0.43, 0.035, 0.025, surface(0x65707a), [0, -0.5, 0.09]);
    beam(parent, [x, y - 0.68, frame.position.z], [x, y - 1.05, frame.position.z], 0.012, glow(palette.sky, 0.4));
    markSelectable(frame, 'memory', index);
    animated(frame, { float: 0.045, phase: index, speed: 0.45 });
  }
}

function unspokenWorld(parent) {
  const floor = mesh(new THREE.CylinderGeometry(2.7, 2.82, 0.35, 48), surface(0x23334d), parent, [0, -0.58, 0]);
  floor.receiveShadow = true;
  ring(parent, 2.55, 0.025, glow(palette.sunset, 0.8), [0, -0.39, 0], [Math.PI / 2, 0, 0]);
  const curtainMaterial = surface(palette.sky, { roughness: 0.65 });
  for (const side of [-1, 1]) {
    for (let fold = 0; fold < 4; fold++) {
      const x = side * (1.85 + fold * 0.17);
      const foldObject = mesh(new THREE.CylinderGeometry(0.15, 0.22, 2.8, 10), curtainMaterial, parent, [x, 0.95, -0.85]);
      foldObject.scale.z = 0.7;
    }
  }
  beam(parent, [-2.55, 2.5, -0.85], [2.55, 2.5, -0.85], 0.06, surface(palette.cream));
  const performer = new THREE.Group();
  parent.add(performer);
  sphere(performer, 0.24, surface(palette.cream), [0, 1.2, 0]);
  mesh(new THREE.CylinderGeometry(0.19, 0.26, 0.63, 12), surface(palette.mint), performer, [0, 0.68, 0]);
  beam(performer, [-0.12, 0.4, 0], [-0.32, -0.32, 0.03], 0.065, surface(palette.cream));
  beam(performer, [0.12, 0.4, 0], [0.32, -0.32, 0.03], 0.065, surface(palette.cream));
  beam(performer, [-0.15, 0.9, 0], [-0.75, 1.32, 0], 0.06, surface(palette.cream));
  beam(performer, [0.15, 0.9, 0], [0.75, 1.1, 0.15], 0.06, surface(palette.cream));
  animated(performer, { turn: 0.08, speed: 0.9 });
  const spotlight = new THREE.SpotLight(palette.cream, 20, 12, 0.36, 0.7);
  spotlight.position.set(-1, 5, 3);
  spotlight.target.position.set(0, 0.5, 0);
  parent.add(spotlight, spotlight.target);
}

function syncWorld(parent) {
  pedestal(parent, 2.9);
  for (const [row, color] of [[-0.45, palette.sky], [0.45, palette.mint]]) {
    const line = new THREE.Group();
    parent.add(line);
    for (let index = 0; index < 23; index++) {
      const x = (index - 11) * 0.23;
      const height = 0.35 + (Math.sin(index * 0.58) + 1) * 0.7;
      const bar = box(line, 0.09, height, 0.13, glow(color, 0.38), [x, height / 2 - 0.35, row]);
      animated(bar, { pulse: 0.22, speed: 1.5, phase: index * 0.4 });
    }
  }
  ring(parent, 0.53, 0.035, glow(palette.cream, 1), [0, 1.75, -0.03]);
  const dot = sphere(parent, 0.09, glow(palette.sunset, 1.5), [0, 1.75, 0]);
  animated(dot, { float: 0.08, speed: 0.6 });
}

function timedWorld(parent) {
  pedestal(parent, 2.4);
  const frameMaterial = surface(palette.cream, { metalness: 0.6, roughness: 0.25 });
  for (const y of [-0.35, 2.3]) {
    mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.15, 48), frameMaterial, parent, [0, y, 0]);
    ring(parent, 0.93, 0.025, glow(palette.sky, 0.55), [0, y, 0], [Math.PI / 2, 0, 0]);
  }
  for (let index = 0; index < 3; index++) {
    const angle = index * Math.PI * 2 / 3;
    beam(parent, [Math.cos(angle) * 0.73, -0.3, Math.sin(angle) * 0.73], [Math.cos(angle) * 0.73, 2.25, Math.sin(angle) * 0.73], 0.035, frameMaterial);
  }
  const glass = surface(palette.sky, { transparent: true, opacity: 0.17, metalness: 0.1, roughness: 0.08, side: THREE.DoubleSide, depthWrite: false });
  const upper = mesh(new THREE.ConeGeometry(0.65, 1.18, 40, 1, true), glass, parent, [0, 1.65, 0]);
  upper.rotation.z = Math.PI;
  mesh(new THREE.ConeGeometry(0.65, 1.18, 40, 1, true), glass, parent, [0, 0.3, 0]);
  const upperSand = mesh(new THREE.ConeGeometry(0.43, 0.75, 32), surface(palette.sunset, { roughness: 0.85 }), parent, [0, 1.7, 0]);
  upperSand.rotation.z = Math.PI;
  upperSand.userData.progressPart = 'upper-sand';
  const lowerSand = mesh(new THREE.ConeGeometry(0.52, 0.55, 32), surface(palette.sunset, { roughness: 0.85 }), parent, [0, -0.01, 0]);
  lowerSand.userData.progressPart = 'lower-sand';
  beam(parent, [0, 0.1, 0], [0, 1.18, 0], 0.013, glow(palette.sunset, 0.7));
  for (let index = 0; index < 10; index++) {
    const grain = sphere(parent, 0.022, glow(palette.cream, 0.8), [0, 0.15 + index * 0.1, 0]);
    animated(grain, { grain: true, phase: index * 0.11, speed: 0.3 });
  }
}

function curtainWorld(parent) {
  mesh(new THREE.CylinderGeometry(3.4, 3.55, 0.17, 64), surface(0x1b2e49), parent, [0, -0.72, 0]);
  const colors = [palette.sky, palette.sunset, palette.mint];
  for (let index = 0; index < 3; index++) {
    const x = (index - 1) * 2;
    const door = new THREE.Group();
    door.position.set(x, -0.62, Math.abs(index - 1) * 0.5 - 0.8);
    door.rotation.y = (1 - index) * 0.17;
    parent.add(door);
    arch(door, 1.15, 2.3, colors[index]);
    box(door, 1.05, 1.7, 0.12, surface(0x263b56, { metalness: 0.45, roughness: 0.28 }), [0, 0.88, 0]);
    const top = sphere(door, 0.51, surface(0x263b56, { metalness: 0.45, roughness: 0.28 }), [0, 1.7, 0]);
    top.scale.set(1, 1, 0.1);
    sphere(door, 0.055, glow(colors[index], 1.1), [0.28, 0.95, 0.12]);
    for (let step = 0; step < 5; step++) {
      box(parent, 0.75, 0.035, 0.3, surface(step % 2 ? 0x344962 : 0x2a3d58), [x, -0.61, door.position.z + 0.55 + step * 0.43]);
    }
    markSelectable(door, 'door', index);
    const dot = sphere(door, 0.065, glow(colors[index], 2), [0, 2.55, 0]);
    animated(dot, { float: 0.09, phase: index * 1.6, speed: 0.9 });
  }
}

function capsule(parent, color, position, tilt) {
  const group = new THREE.Group();
  group.position.set(...position);
  group.rotation.z = tilt;
  parent.add(group);
  const shell = surface(color, { metalness: 0.44, roughness: 0.22 });
  mesh(new THREE.CapsuleGeometry(0.5, 0.95, 8, 24), shell, group);
  ring(group, 0.51, 0.03, glow(palette.cream, 0.75), [0, 0, 0], [Math.PI / 2, 0, 0]);
  box(group, 0.47, 0.32, 0.035, surface(palette.cream), [0, 0.09, 0.49]);
  for (let line = 0; line < 3; line++) {
    box(group, 0.28 - line * 0.04, 0.018, 0.012, surface(palette.night), [0, 0.17 - line * 0.065, 0.515]);
  }
  animated(group, { float: 0.16, phase: tilt * 4, speed: 0.55 });
  return group;
}

function messagesWorld(parent) {
  pedestal(parent, 2.9);
  capsule(parent, palette.sky, [-1.35, 0.95, 0], -0.2);
  capsule(parent, palette.sunset, [1.35, 1.25, -0.2], 0.2);
  for (let index = 0; index < 7; index++) {
    const angle = index * Math.PI * 2 / 7;
    const spark = sphere(parent, 0.045, glow(palette.cream, 1.5), [Math.cos(angle) * 2.5, 1 + Math.sin(angle) * 0.7, -0.6]);
    animated(spark, { float: 0.06, phase: angle, speed: 0.6 });
  }
  ring(parent, 0.27, 0.025, glow(palette.mint, 0.9), [0, 1, 0.3]);
}

function afterhoursWorld(parent, stage) {
  const horizon = ring(parent, 3.4, 0.035, glow(palette.sky, 0.6), [0, -0.35, -1.5], [Math.PI / 2.8, 0, 0]);
  horizon.scale.y = 0.75;
  const moon = sphere(parent, 0.74, glow(palette.cream, 0.5), [1.6, 2.5, -2]);
  moon.scale.z = 0.15;
  for (let index = 0; index < 3; index++) {
    const ribbon = ring(parent, 1.2 + index * 0.6, 0.022, glow(index % 2 ? palette.mint : palette.sky, 0.5), [0, 0.4 + index * 0.1, -0.2], [Math.PI / 2.5, 0, index * 0.2]);
    animated(ribbon, { spin: 0.025 * (index % 2 ? -1 : 1) });
  }
  for (const [x, color] of [[-0.65, palette.sky], [0.65, palette.sunset]]) {
    const lantern = new THREE.Group();
    parent.add(lantern);
    lantern.position.set(x, 0.2, 0.5);
    sphere(lantern, 0.3, glow(color, 0.8 + stage * 0.08), [0, 0, 0]);
    ring(lantern, 0.4, 0.018, surface(palette.cream), [0, 0, 0], [Math.PI / 2, 0, 0]);
    animated(lantern, { float: 0.2, phase: x * 2, speed: 0.4 });
  }
  makeStars(parent, 75, 6);
}

const builders = {
  story: storyWorld,
  mind: mindWorld,
  lines: linesWorld,
  moments: momentsWorld,
  unspoken: unspokenWorld,
  sync: syncWorld,
  timed: timedWorld,
  curtain: curtainWorld,
  messages: messagesWorld,
  afterhours: afterhoursWorld,
};

function disposeGroup(group) {
  const geometries = new Set();
  const materials = new Set();
  group.traverse(object => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.material) {
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
    }
  });
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
  group.clear();
}

/** Original interactive Three.js worlds. No network, tracking, or external textures. */
export function createWorld(canvas, options = {}) {
  let renderer;
  let gameId = games.has(options.gameId) ? options.gameId : 'story';
  let stage = Math.min(5, Math.max(1, Number(options.stage) || 1));
  let progress = 0;
  let disposed = false;
  let reducedMotion = Boolean(options.reducedMotion);
  try {
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!context) throw new Error('WebGL2 is unavailable');
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    canvas.dataset.renderer = 'unavailable';
    return {
      setGame() {}, setStage() {}, setProgress() {}, resize() {},
      setReducedMotion() {}, dispose() {},
    };
  }

  canvas.dataset.renderer = 'webgl';
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.65));
  renderer.setClearColor(palette.night, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 55);
  const baseCamera = new THREE.Vector3(6.5, 4.6, 10.5);
  camera.position.copy(baseCamera);
  const lookAt = new THREE.Vector3(0, 0.7, 0);
  const ambient = new THREE.HemisphereLight(palette.sky, palette.night, 2.4);
  const key = new THREE.DirectionalLight(palette.cream, 3.2);
  key.position.set(-4, 7, 6);
  const rim = new THREE.PointLight(palette.sunset, 15, 14, 2);
  rim.position.set(3, 3, -2);
  const fill = new THREE.PointLight(palette.sky, 12, 14, 2);
  fill.position.set(-4, 2, 2);
  scene.add(ambient, key, rim, fill);
  const distantStars = new THREE.Group();
  scene.add(distantStars);
  makeStars(distantStars, 85);
  let world = new THREE.Group();
  scene.add(world);
  let motionObjects = [];
  const pointer = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  let pointerDown;
  let visible = true;
  let frame = 0;
  let lastPaint = 0;
  const startedAt = performance.now();

  function paint(time = performance.now()) {
    if (disposed) return;
    const seconds = reducedMotion ? 0 : (time - startedAt) / 1000;
    for (const object of motionObjects) {
      const motion = object.userData.motion;
      const phase = seconds * motion.speed + motion.phase;
      object.position.y = motion.home.y + Math.sin(phase) * motion.float;
      if (motion.spin) object.rotation.y = seconds * motion.spin;
      if (motion.turn) object.rotation.y = Math.sin(phase) * motion.turn;
      if (motion.pulse) object.scale.y = 1 + Math.sin(phase) * motion.pulse;
      if (motion.grain) object.position.y = 1.2 - ((seconds * motion.speed + motion.phase) % 1.1);
    }
    camera.position.set(
      baseCamera.x + (reducedMotion ? 0 : pointer.x * 0.32),
      baseCamera.y + (reducedMotion ? 0 : pointer.y * 0.18),
      baseCamera.z,
    );
    camera.lookAt(lookAt);
    renderer.render(scene, camera);
  }

  function tick(time) {
    frame = 0;
    if (disposed || !visible || document.hidden || reducedMotion) return;
    if (time - lastPaint >= 32) {
      lastPaint = time;
      paint(time);
    }
    frame = requestAnimationFrame(tick);
  }

  function schedule() {
    if (!frame && !disposed && visible && !document.hidden && !reducedMotion) frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (disposed) return;
    const width = Math.max(canvas.clientWidth, 1);
    const height = Math.max(canvas.clientHeight, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width / height < 0.75 ? 43 : 36;
    camera.updateProjectionMatrix();
    paint();
  }

  function setProgress(value) {
    const next = Math.min(1, Math.max(0, Number(value) || 0));
    if (next === progress) return;
    progress = next;
    world.traverse(object => {
      if (object.userData.progressPart === 'upper-sand') object.scale.setScalar(1 - progress * 0.6);
      if (object.userData.progressPart === 'lower-sand') object.scale.setScalar(0.45 + progress * 0.55);
    });
    rim.intensity = 12 + progress * 8;
    paint();
  }

  function rebuild() {
    scene.remove(world);
    disposeGroup(world);
    world = new THREE.Group();
    scene.add(world);
    builders[gameId](world, stage);
    motionObjects = [];
    world.traverse(object => { if (object.userData.motion) motionObjects.push(object); });
    const isWide = ['story', 'moments', 'curtain'].includes(gameId);
    baseCamera.set(isWide ? 4.5 : 5.8, gameId === 'story' ? 5.6 : 3.8, isWide ? 12.8 : 9.5);
    if (gameId === 'afterhours') baseCamera.set(3, 3, 9.8);
    key.color.set(stage >= 4 ? palette.sunset : palette.cream);
    ambient.color.set(stage >= 3 ? palette.mint : palette.sky);
    key.intensity = stage >= 4 ? 2.4 : 3.2;
    setProgress(progress);
    resize();
    schedule();
  }

  function setGame(value, nextStage = 1) {
    if (!games.has(value) || disposed) return;
    gameId = value;
    stage = Math.min(5, Math.max(1, Number(nextStage) || 1));
    progress = 0;
    rebuild();
  }

  function setStage(value) {
    const next = Math.min(5, Math.max(1, Number(value) || 1));
    if (next === stage || disposed) return;
    stage = next;
    rebuild();
  }

  function setReducedMotion(value) {
    if (reducedMotion === Boolean(value)) return;
    reducedMotion = Boolean(value);
    if (reducedMotion && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    paint();
    schedule();
  }

  function onPointerMove(event) {
    if (reducedMotion) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width - 0.5, (event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function onPointerLeave() {
    pointer.set(0, 0);
  }

  function onPointerDown(event) {
    pointerDown = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event) {
    if (!options.onSelect || !pointerDown) return;
    const moved = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
    pointerDown = undefined;
    if (moved > 8) return;
    const bounds = canvas.getBoundingClientRect();
    const position = new THREE.Vector2((event.clientX - bounds.left) / bounds.width * 2 - 1, -(event.clientY - bounds.top) / bounds.height * 2 + 1);
    raycaster.setFromCamera(position, camera);
    const hits = raycaster.intersectObjects(world.children, true);
    for (const hit of hits) {
      let object = hit.object;
      while (object && !object.userData.selectable) object = object.parent;
      if (object?.userData.selectable) {
        options.onSelect({ gameId, ...object.userData.selectable });
        return;
      }
    }
  }

  function onVisibilityChange() {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    schedule();
  }

  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  const intersectionObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    visible = entries[0]?.isIntersecting ?? true;
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    schedule();
  }, { rootMargin: '60px' }) : null;
  resizeObserver?.observe(canvas);
  intersectionObserver?.observe(canvas);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
  canvas.addEventListener('pointerup', onPointerUp, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('resize', resize);
  rebuild();

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('resize', resize);
    disposeGroup(world);
    disposeGroup(distantStars);
    scene.clear();
    renderer.dispose();
  }

  return { setGame, setStage, setProgress, setReducedMotion, resize, dispose };
}
