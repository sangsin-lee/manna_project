"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type VisionPlaceId = "market" | "table" | "atelier" | "stay" | "world";

type VisionSceneProps = {
  activeId: VisionPlaceId | null;
  onSelect: (id: VisionPlaceId) => void;
  autoRotate: boolean;
  resetKey: number;
  zoom?: number;
};

const PALETTE = {
  cream: 0xfff4df,
  stone: 0xd9cdb3,
  earth: 0x9eaa85,
  grass: 0xc1cd9e,
  green: 0x3c6957,
  leaf: 0x769b72,
  leafLight: 0x9bb47c,
  wood: 0x947354,
  orange: 0xe48b55,
  clay: 0xbb624c,
  window: 0x3e6668,
  water: 0x8bc8c1,
  gold: 0xe4b95e,
};

/** A small, self-contained world: no remote assets or model downloads. */
export default function VisionScene({ activeId, onSelect, autoRotate, resetKey, zoom = 1 }: VisionSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ activeId, onSelect, autoRotate, resetKey, zoom });

  useEffect(() => {
    propsRef.current = { activeId, onSelect, autoRotate, resetKey, zoom };
  }, [activeId, onSelect, autoRotate, resetKey, zoom]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      if (fallbackRef.current) fallbackRef.current.hidden = false;
      return;
    }
    if (fallbackRef.current) fallbackRef.current.hidden = true;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-9, 9, 7, -7, 0.1, 100);
    const initialCamera = new THREE.Vector3(12, 12.2, 17);
    camera.position.copy(initialCamera);
    const target = new THREE.Vector3(0, 0.4, -0.5);
    camera.lookAt(target);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.55;
    const canvas = renderer.domElement;
    canvas.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
    canvas.setAttribute("aria-label", "만나의 미래를 담은 3D 마을. 마우스로 회전하거나 건물을 선택하세요.");
    canvas.setAttribute("role", "img");
    host.prepend(canvas);

    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(target);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.rotateSpeed = 0.55;
    controls.minPolarAngle = 0.4;
    controls.maxPolarAngle = 1.17;
    controls.autoRotateSpeed = 0.32;
    // Preserve normal vertical page scrolling on touch screens.
    controls.touches.ONE = THREE.TOUCH.ROTATE;
    canvas.style.touchAction = "pan-y";

    scene.add(new THREE.HemisphereLight(0xfff7e8, 0xb6c6ba, 2.4));
    const sunlight = new THREE.DirectionalLight(0xffeed7, 3.5);
    sunlight.position.set(-7, 16, 10);
    sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(2048, 2048);
    sunlight.shadow.camera.left = -12;
    sunlight.shadow.camera.right = 12;
    sunlight.shadow.camera.top = 12;
    sunlight.shadow.camera.bottom = -12;
    sunlight.shadow.normalBias = 0.035;
    sunlight.shadow.bias = -0.0003;
    sunlight.shadow.radius = 4;
    scene.add(sunlight);
    const fill = new THREE.DirectionalLight(0xd9ebdf, 1.1);
    fill.position.set(8, 6, -8);
    scene.add(fill);

    const materialCache = new Map<number, THREE.MeshStandardMaterial>();
    function mat(color: number) {
      if (!materialCache.has(color)) materialCache.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.88 }));
      return materialCache.get(color)!;
    }
    function mesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0) {
      const item = new THREE.Mesh(geometry, mat(color));
      item.position.set(x, y, z);
      item.castShadow = true;
      item.receiveShadow = true;
      parent.add(item);
      return item;
    }
    function box(parent: THREE.Object3D, w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0) {
      return mesh(parent, new THREE.BoxGeometry(w, h, d), color, x, y, z);
    }
    function cylinder(parent: THREE.Object3D, radius: number, height: number, color: number, x = 0, y = 0, z = 0, topRadius = radius, sides = 32) {
      return mesh(parent, new THREE.CylinderGeometry(topRadius, radius, height, sides), color, x, y, z);
    }
    function sphere(parent: THREE.Object3D, radius: number, color: number, x = 0, y = 0, z = 0) {
      return mesh(parent, new THREE.IcosahedronGeometry(radius, 1), color, x, y, z);
    }
    function beam(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, radius: number, color: number) {
      const item = cylinder(parent, radius, a.distanceTo(b), color);
      item.position.copy(a).lerp(b, 0.5);
      item.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      return item;
    }
    function roof(parent: THREE.Object3D, w: number, h: number, d: number, color: number, x: number, y: number, z: number) {
      const shape = new THREE.Shape();
      shape.moveTo(-w / 2, 0);
      shape.lineTo(0, h);
      shape.lineTo(w / 2, 0);
      shape.closePath();
      return mesh(parent, new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }), color, x, y, z - d / 2);
    }
    function tree(parent: THREE.Object3D, x: number, z: number, scale = 1, kind = 0) {
      const group = new THREE.Group();
      group.position.set(x, 0.12, z);
      group.scale.setScalar(scale);
      parent.add(group);
      cylinder(group, 0.055, 0.65, PALETTE.wood, 0, 0.32);
      if (kind === 1) {
        cylinder(group, 0.4, 0.8, PALETTE.green, 0, 0.8, 0, 0, 7);
        cylinder(group, 0.32, 0.65, PALETTE.leaf, 0, 1.16, 0, 0, 7);
      } else {
        sphere(group, 0.42, PALETTE.leaf, 0, 0.95);
        sphere(group, 0.3, PALETTE.leafLight, 0.2, 0.91, 0.08);
        sphere(group, 0.3, PALETTE.green, -0.15, 0.75, -0.12);
      }
    }
    function bush(parent: THREE.Object3D, x: number, z: number, size = 0.28) {
      sphere(parent, size, PALETTE.leaf, x, size * 0.75 + 0.1, z).scale.y = 0.7;
    }
    function windowPane(parent: THREE.Object3D, x: number, y: number, z: number, width = 0.38, height = 0.45) {
      box(parent, width + 0.08, height + 0.08, 0.045, PALETTE.cream, x, y, z);
      box(parent, width, height, 0.055, PALETTE.window, x, y, z + 0.01);
      box(parent, 0.025, height, 0.065, PALETTE.stone, x, y, z + 0.015);
      box(parent, width, 0.025, 0.065, PALETTE.stone, x, y, z + 0.015);
    }
    function sign(parent: THREE.Object3D, text: string, width: number, x: number, y: number, z: number, background = "#fff4df", color = "#31594a") {
      const surface = document.createElement("canvas");
      surface.width = 512;
      surface.height = 128;
      const context = surface.getContext("2d");
      if (!context) return;
      context.fillStyle = background;
      context.fillRect(0, 0, 512, 128);
      context.fillStyle = color;
      context.font = "600 53px Georgia, serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, 256, 67);
      const texture = new THREE.CanvasTexture(surface);
      texture.colorSpace = THREE.SRGBColorSpace;
      const item = new THREE.Mesh(new THREE.PlaneGeometry(width, width / 4), new THREE.MeshBasicMaterial({ map: texture }));
      item.position.set(x, y, z);
      parent.add(item);
    }
    function umbrella(parent: THREE.Object3D, x: number, z: number, color = PALETTE.orange, size = 1) {
      cylinder(parent, 0.026, 1.1 * size, PALETTE.wood, x, 0.65 * size, z);
      cylinder(parent, 0.55 * size, 0.22 * size, color, x, 1.25 * size, z, 0.08 * size, 10);
      cylinder(parent, 0.31 * size, 0.055, PALETTE.cream, x, 0.6 * size, z);
      for (const angle of [0, Math.PI]) {
        const cx = x + Math.cos(angle) * 0.43 * size;
        const cz = z + Math.sin(angle) * 0.43 * size;
        cylinder(parent, 0.12 * size, 0.06, PALETTE.green, cx, 0.34 * size, cz);
        cylinder(parent, 0.035, 0.27 * size, PALETTE.wood, cx, 0.17 * size, cz);
      }
    }
    function lamp(parent: THREE.Object3D, x: number, z: number) {
      cylinder(parent, 0.025, 0.8, PALETTE.green, x, 0.5, z);
      sphere(parent, 0.095, 0xffe4ae, x, 0.94, z);
    }
    function person(parent: THREE.Object3D, x: number, z: number, shirt = PALETTE.clay) {
      cylinder(parent, 0.065, 0.19, shirt, x, 0.3, z, 0.045, 8);
      sphere(parent, 0.063, 0xe2b895, x, 0.46, z);
      box(parent, 0.025, 0.15, 0.04, PALETTE.green, x - 0.03, 0.14, z);
      box(parent, 0.025, 0.15, 0.04, PALETTE.green, x + 0.03, 0.14, z);
    }

    const world = new THREE.Group();
    scene.add(world);
    const islands = new Map<VisionPlaceId, THREE.Group>();
    const rings = new Map<VisionPlaceId, THREE.Mesh>();
    function island(id: VisionPlaceId, x: number, z: number, radius: number, ground = PALETTE.grass) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.userData.businessId = id;
      world.add(group);
      islands.set(id, group);
      cylinder(group, radius * 0.88, 0.65, PALETTE.stone, 0, -0.36, 0, radius, 64);
      cylinder(group, radius, 0.12, PALETTE.cream, 0, 0.025, 0, radius, 64);
      cylinder(group, radius * 0.945, 0.035, ground, 0, 0.103, 0, radius * 0.945, 64);
      const ringMaterial = new THREE.MeshBasicMaterial({ color: PALETTE.orange, transparent: true, opacity: 0 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.07, 0.035, 6, 80), ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.13;
      group.add(ring);
      rings.set(id, ring);
      return group;
    }

    // 01 · The shop: culture to take home, from clothing to pantry goods.
    const market = island("market", -4.6, 1.15, 1.95);
    const shop = new THREE.Group();
    shop.rotation.y = 0.16;
    market.add(shop);
    box(shop, 2.05, 1.37, 1.25, PALETTE.cream, 0, 0.8, -0.28);
    roof(shop, 2.28, 0.6, 1.5, PALETTE.green, 0, 1.5, -0.28);
    box(shop, 2.2, 0.12, 1.4, PALETTE.wood, 0, 0.16, -0.25);
    windowPane(shop, -0.59, 0.83, 0.365, 0.63, 0.68);
    box(shop, 0.42, 0.93, 0.07, PALETTE.green, 0.57, 0.62, 0.38);
    box(shop, 0.28, 0.57, 0.08, PALETTE.window, 0.57, 0.75, 0.39);
    sign(shop, "MARKET", 1.43, 0, 1.33, 0.39);
    for (let i = 0; i < 9; i++) {
      const awning = box(shop, 0.235, 0.055, 0.7, i % 2 ? PALETTE.cream : PALETTE.orange, -0.94 + i * 0.235, 1.15, 0.69);
      awning.rotation.x = 0.2;
      box(shop, 0.235, 0.13, 0.045, i % 2 ? PALETTE.cream : PALETTE.orange, -0.94 + i * 0.235, 1.02, 1.025);
    }
    box(shop, 0.7, 0.32, 0.4, PALETTE.wood, -0.6, 0.31, 1.07);
    for (let i = 0; i < 4; i++) cylinder(shop, 0.06, 0.15, i % 2 ? PALETTE.gold : PALETTE.clay, -0.82 + i * 0.14, 0.54, 1.07);
    tree(market, -1.22, -0.95, 0.85);
    tree(market, 1.2, -0.7, 0.7);
    bush(market, -1.4, 0.55);
    person(market, 0.7, 1.25, PALETTE.green);
    lamp(market, 1.25, 0.9);

    // 02 · A restaurant, terrace and a long shared table at the heart of the world.
    const restaurant = island("table", 0, 1.2, 2.28, 0xd8d7b5);
    box(restaurant, 2.28, 1.5, 1.45, PALETTE.cream, -0.13, 0.9, -0.45);
    roof(restaurant, 2.58, 0.75, 1.76, PALETTE.clay, -0.13, 1.65, -0.45);
    box(restaurant, 0.25, 0.78, 0.27, PALETTE.stone, 0.55, 2.04, -0.65);
    box(restaurant, 0.33, 0.1, 0.34, PALETTE.cream, 0.55, 2.43, -0.65);
    windowPane(restaurant, -0.85, 0.9, 0.29, 0.36, 0.65);
    windowPane(restaurant, 0.58, 0.9, 0.29, 0.36, 0.65);
    box(restaurant, 0.58, 1.13, 0.07, PALETTE.green, -0.13, 0.71, 0.31);
    box(restaurant, 0.44, 0.75, 0.08, PALETTE.window, -0.13, 0.86, 0.32);
    sign(restaurant, "M A N N A", 1.65, -0.13, 1.49, 0.31);
    box(restaurant, 2.6, 0.08, 1.45, PALETTE.wood, 0, 0.15, 0.95);
    box(restaurant, 1.4, 0.065, 0.4, PALETTE.cream, -0.2, 0.57, 1.08);
    for (const x of [-0.72, 0.32]) box(restaurant, 0.05, 0.4, 0.28, PALETTE.wood, x, 0.36, 1.08);
    for (let i = 0; i < 3; i++) {
      for (const z of [0.7, 1.45]) {
        box(restaurant, 0.24, 0.07, 0.23, PALETTE.green, -0.7 + i * 0.5, 0.36, z);
        box(restaurant, 0.22, 0.32, 0.05, PALETTE.green, -0.7 + i * 0.5, 0.49, z + (z > 1 ? 0.1 : -0.1));
        box(restaurant, 0.04, 0.19, 0.15, PALETTE.wood, -0.7 + i * 0.5, 0.23, z);
      }
      cylinder(restaurant, 0.09, 0.018, PALETTE.cream, -0.7 + i * 0.5, 0.615, 1.04);
      sphere(restaurant, 0.04, PALETTE.clay, -0.7 + i * 0.5, 0.65, 1.04);
    }
    umbrella(restaurant, 1.35, 0.46, PALETTE.cream, 0.8);
    tree(restaurant, -1.65, -0.6, 1.05);
    tree(restaurant, 1.45, -1, 0.84, 1);
    bush(restaurant, -1.55, 0.65, 0.24);
    person(restaurant, 0.55, 1.7, PALETTE.orange);
    person(restaurant, 0.9, 1.5, PALETTE.green);
    lamp(restaurant, -1.27, 1.5);

    // 03 · A quiet café that changes its mood with each seasonal story.
    const cafe = island("atelier", -3.15, -3.5, 1.93, 0xc4cdae);
    cylinder(cafe, 1.02, 1.22, PALETTE.cream, 0, 0.76, -0.25, 1.02, 32);
    cylinder(cafe, 1.12, 0.14, PALETTE.green, 0, 1.4, -0.25, 1.12, 32);
    cylinder(cafe, 0.93, 0.1, PALETTE.grass, 0, 1.51, -0.25, 0.93, 32);
    for (let i = -2; i <= 2; i++) {
      const angle = i * 0.46;
      const pane = box(cafe, 0.34, 0.72, 0.06, PALETTE.window, Math.sin(angle) * 1.02, 0.76, Math.cos(angle) * 1.02 - 0.25);
      pane.rotation.y = angle;
    }
    cylinder(cafe, 0.38, 0.12, PALETTE.gold, 0, 1.6, -0.25);
    cylinder(cafe, 0.18, 0.34, PALETTE.cream, 0, 1.81, -0.25);
    cylinder(cafe, 0.17, 0.02, PALETTE.wood, 0, 1.99, -0.25);
    const cupHandle = mesh(cafe, new THREE.TorusGeometry(0.13, 0.035, 6, 18), PALETTE.cream, 0.2, 1.83, -0.25);
    cupHandle.rotation.y = 0.2;
    sign(cafe, "ATELIER", 1.05, 0, 1.29, 0.82);
    umbrella(cafe, -0.85, 1.01, PALETTE.cream, 0.72);
    umbrella(cafe, 0.67, 1.1, PALETTE.orange, 0.7);
    tree(cafe, -1.25, -0.65, 0.82);
    tree(cafe, 1.2, -0.55, 0.7, 1);
    person(cafe, -0.05, 1.5, PALETTE.clay);

    // 04 · Two local stays, a pool, and a little welcome porch.
    const stay = island("stay", 4.7, 1.2, 2.15, 0xc3d0af);
    function cottage(x: number, z: number, scale: number, color: number) {
      const building = new THREE.Group();
      building.position.set(x, 0.12, z);
      building.scale.setScalar(scale);
      stay.add(building);
      box(building, 1.22, 1.34, 1.1, PALETTE.cream, 0, 0.67);
      roof(building, 1.46, 0.74, 1.4, color, 0, 1.34, 0);
      box(building, 0.34, 0.81, 0.06, PALETTE.wood, 0.15, 0.41, 0.57);
      windowPane(building, -0.32, 0.87, 0.57, 0.27, 0.38);
      windowPane(building, 0, 1.5, 0.71, 0.22, 0.22);
      box(building, 1.4, 0.08, 0.52, PALETTE.wood, 0, 0.05, 0.75);
      box(building, 0.15, 0.14, 0.15, PALETTE.orange, 0.47, 0.15, 0.72);
      sphere(building, 0.12, PALETTE.leaf, 0.47, 0.3, 0.72);
    }
    cottage(-0.65, -0.55, 0.93, PALETTE.clay);
    cottage(0.86, -0.45, 0.8, PALETTE.green);
    box(stay, 1.67, 0.05, 0.86, PALETTE.cream, 0.1, 0.15, 0.96);
    box(stay, 1.45, 0.055, 0.65, PALETTE.water, 0.1, 0.175, 0.96);
    for (let i = 0; i < 3; i++) box(stay, 0.22, 0.008, 0.025, 0xc7ece5, -0.28 + i * 0.36, 0.208, 0.88 + (i % 2) * 0.2);
    box(stay, 0.3, 0.11, 0.63, PALETTE.cream, 1.2, 0.21, 0.9).rotation.z = -0.12;
    tree(stay, -1.48, -0.55, 0.92, 1);
    tree(stay, 1.32, -1.13, 0.9);
    tree(stay, -1.4, 0.75, 0.6);
    person(stay, 0.1, 0.27, PALETTE.green);
    lamp(stay, 1.5, 0.3);

    // 05 · Many cultures share one small festival ground.
    const festival = island("world", 2.5, -4.0, 2.55, 0xd4d6b6);
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0.25, 1.68, -0.5);
    wheelGroup.rotation.y = -0.28;
    festival.add(wheelGroup);
    const wheel = new THREE.Group();
    wheelGroup.add(wheel);
    for (const z of [-0.1, 0.1]) mesh(wheel, new THREE.TorusGeometry(1.05, 0.035, 7, 64), PALETTE.cream, 0, 0, z);
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      beam(wheel, new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(angle) * 1.05, Math.sin(angle) * 1.05, 0), 0.018, PALETTE.cream);
    }
    cylinder(wheelGroup, 0.1, 0.35, PALETTE.gold).rotation.x = Math.PI / 2;
    const gondolas: THREE.Group[] = [];
    for (let i = 0; i < 10; i++) {
      const gondola = new THREE.Group();
      const angle = (i / 10) * Math.PI * 2;
      gondola.position.set(Math.cos(angle) * 1.05, Math.sin(angle) * 1.05, 0.06);
      wheel.add(gondola);
      box(gondola, 0.24, 0.18, 0.27, i % 2 ? PALETTE.orange : PALETTE.green, 0, -0.17);
      box(gondola, 0.27, 0.055, 0.29, PALETTE.cream, 0, 0.02);
      box(gondola, 0.025, 0.19, 0.025, PALETTE.wood, -0.1, -0.04, 0.1);
      box(gondola, 0.025, 0.19, 0.025, PALETTE.wood, 0.1, -0.04, 0.1);
      gondolas.push(gondola);
    }
    for (const x of [-0.56, 0.56]) beam(festival, new THREE.Vector3(0.25 + x, 0.14, -0.35), new THREE.Vector3(0.25, 1.68, -0.5), 0.055, PALETTE.green);
    // A miniature pyramid and a tiered East Asian pavilion.
    const pyramid = mesh(festival, new THREE.ConeGeometry(0.69, 0.91, 4), PALETTE.gold, -1.25, 0.59, 0.08);
    pyramid.rotation.y = Math.PI / 4;
    const pavilion = new THREE.Group();
    pavilion.position.set(1.53, 0.13, -0.23);
    festival.add(pavilion);
    for (let level = 0; level < 2; level++) {
      box(pavilion, 0.46 - level * 0.1, 0.37, 0.46 - level * 0.1, PALETTE.cream, 0, 0.25 + level * 0.54);
      const pagodaRoof = mesh(pavilion, new THREE.ConeGeometry(0.57 - level * 0.1, 0.28, 4), PALETTE.clay, 0, 0.53 + level * 0.54);
      pagodaRoof.rotation.y = Math.PI / 4;
    }
    cylinder(pavilion, 0.025, 0.3, PALETTE.gold, 0, 1.32);
    for (let i = 0; i < 3; i++) {
      const x = -0.85 + i * 0.8;
      box(festival, 0.53, 0.36, 0.42, PALETTE.cream, x, 0.32, 1.28);
      roof(festival, 0.68, 0.28, 0.62, i % 2 ? PALETTE.green : PALETTE.orange, x, 0.67, 1.28);
      box(festival, 0.6, 0.04, 0.16, PALETTE.wood, x, 0.52, 1.54);
    }
    for (const x of [-1.6, 1.65]) cylinder(festival, 0.025, 1.55, PALETTE.wood, x, 0.9, 1.08);
    beam(festival, new THREE.Vector3(-1.6, 1.65, 1.08), new THREE.Vector3(1.65, 1.65, 1.08), 0.012, PALETTE.wood);
    for (let i = 0; i < 9; i++) {
      const flagShape = new THREE.Shape();
      flagShape.moveTo(-0.1, 0);
      flagShape.lineTo(0.1, 0);
      flagShape.lineTo(0, -0.19);
      flagShape.closePath();
      mesh(festival, new THREE.ShapeGeometry(flagShape), i % 3 === 0 ? PALETTE.clay : i % 3 === 1 ? PALETTE.gold : PALETTE.green, -1.38 + i * 0.35, 1.64, 1.08);
    }
    tree(festival, -1.64, -1.23, 0.8);
    tree(festival, 1.6, -1.38, 0.78, 1);
    bush(festival, 1.7, 0.7);
    person(festival, -0.2, 0.58, PALETTE.clay);
    person(festival, 0.4, 1.88, PALETTE.green);
    person(festival, 0.8, 1.8, PALETTE.gold);

    // Timber footbridges make the relationship between each place tangible.
    function bridge(a: VisionPlaceId, b: VisionPlaceId, radiusA: number, radiusB: number) {
      const from = islands.get(a)!.position.clone();
      const to = islands.get(b)!.position.clone();
      const direction = to.clone().sub(from).normalize();
      from.addScaledVector(direction, radiusA * 0.87);
      to.addScaledVector(direction, -radiusB * 0.87);
      const group = new THREE.Group();
      group.position.copy(from).lerp(to, 0.5);
      group.rotation.y = Math.atan2(direction.x, direction.z);
      world.add(group);
      const length = from.distanceTo(to);
      box(group, 0.61, 0.11, length, PALETTE.wood, 0, 0.02);
      for (let i = 0; i <= Math.floor(length / 0.14); i++) box(group, 0.66, 0.04, 0.115, i % 2 ? 0xb79c76 : 0xc1a784, 0, 0.1, -length / 2 + i * 0.14);
      for (const x of [-0.31, 0.31]) {
        box(group, 0.035, 0.035, length, PALETTE.wood, x, 0.38);
        for (const z of [-length / 2, length / 2]) box(group, 0.045, 0.4, 0.045, PALETTE.wood, x, 0.21, z);
      }
    }
    bridge("market", "table", 1.95, 2.28);
    bridge("table", "stay", 2.28, 2.15);
    bridge("market", "atelier", 1.95, 1.93);
    bridge("atelier", "world", 1.93, 2.55);
    bridge("table", "world", 2.28, 2.55);

    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.13 }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.95;
    shadow.receiveShadow = true;
    scene.add(shadow);

    // Tiny floating stepping stones and restrained foliage around the perimeter.
    for (const [x, z, size] of [[-5.5, 3.0, 0.3], [5.9, -0.7, 0.24], [-0.5, -5.7, 0.35], [2.2, 3.7, 0.22]]) {
      cylinder(world, size, 0.2, PALETTE.stone, x, -0.4, z, size * 1.2, 7);
      cylinder(world, size * 1.15, 0.035, PALETTE.grass, x, -0.28, z, size * 1.15, 7);
    }

    // Batch the tiny architectural details by material for modest mobile GPUs.
    scene.updateMatrixWorld(true);
    for (const [id, islandGroup] of islands) {
      const inverse = islandGroup.matrixWorld.clone().invert();
      const batches = new Map<THREE.Material, { geometry: THREE.BufferGeometry; original: THREE.Mesh }[]>();
      islandGroup.traverse((object) => {
        if (!(object instanceof THREE.Mesh) || object === rings.get(id) || Array.isArray(object.material)) return;
        let ancestor: THREE.Object3D | null = object;
        while (ancestor) {
          if (ancestor === wheelGroup) return;
          ancestor = ancestor.parent;
        }
        const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
        geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, object.matrixWorld));
        const batch = batches.get(object.material) ?? [];
        batch.push({ geometry, original: object });
        batches.set(object.material, batch);
      });
      for (const [material, items] of batches) {
        const geometry = mergeGeometries(items.map((item) => item.geometry), false);
        if (geometry) {
          const combined = new THREE.Mesh(geometry, material);
          combined.castShadow = true;
          combined.receiveShadow = true;
          islandGroup.add(combined);
          for (const item of items) {
            item.original.removeFromParent();
            item.original.geometry.dispose();
          }
        }
        for (const item of items) item.geometry.dispose();
      }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerStart = { x: 0, y: 0 };
    let lastInteraction = -5000;
    let hoveredId: VisionPlaceId | null = null;
    let isDragging = false;
    let lastReset = propsRef.current.resetKey;
    let isVisible = true;
    let contextLost = false;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    function motionChanged() { reducedMotion = motionQuery.matches; }
    motionQuery.addEventListener("change", motionChanged);

    function hit(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(Array.from(islands.values()), true);
      for (const collision of hits) {
        let object: THREE.Object3D | null = collision.object;
        while (object) {
          if (object.userData.businessId) return object.userData.businessId as VisionPlaceId;
          object = object.parent;
        }
      }
      return null;
    }
    function down(event: PointerEvent) {
      pointerStart = { x: event.clientX, y: event.clientY };
      isDragging = true;
      lastInteraction = performance.now();
    }
    function move(event: PointerEvent) {
      if (isDragging) { canvas.style.cursor = "grabbing"; return; }
      hoveredId = hit(event);
      canvas.style.cursor = hoveredId ? "pointer" : "grab";
    }
    function up(event: PointerEvent) {
      if (isDragging && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) < 6) {
        const id = hit(event);
        if (id) propsRef.current.onSelect(id);
      }
      isDragging = false;
      lastInteraction = performance.now();
      canvas.style.cursor = "grab";
    }
    function leave() { hoveredId = null; isDragging = false; canvas.style.cursor = "grab"; }
    function lost(event: Event) {
      event.preventDefault();
      contextLost = true;
      canvas.style.visibility = "hidden";
      if (fallbackRef.current) fallbackRef.current.hidden = false;
    }
    function restored() {
      contextLost = false;
      canvas.style.visibility = "visible";
      if (fallbackRef.current) fallbackRef.current.hidden = true;
    }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);

    function resize() {
      if (!host) return;
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const aspect = width / height;
      const halfHeight = Math.max(6.2, 8.7 / aspect);
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; }, { rootMargin: "150px" });
    intersectionObserver.observe(host);
    resize();

    let frame = 0;
    let previousTime = performance.now();
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      if (!isVisible || contextLost || document.hidden) return;
      const props = propsRef.current;
      if (props.resetKey !== lastReset) {
        lastReset = props.resetKey;
        camera.position.copy(initialCamera);
        controls.target.copy(target);
        lastInteraction = now;
      }
      controls.autoRotate = props.autoRotate && !reducedMotion && now - lastInteraction > 3500;
      controls.update(delta);
      const nextZoom = THREE.MathUtils.clamp(props.zoom, 0.7, 1.6);
      camera.zoom = reducedMotion ? nextZoom : THREE.MathUtils.lerp(camera.zoom, nextZoom, 0.09);
      camera.updateProjectionMatrix();
      for (const [id, islandGroup] of islands) {
        const selected = props.activeId === id;
        const targetY = selected ? 0.24 : hoveredId === id ? 0.08 : 0;
        islandGroup.position.y = reducedMotion ? targetY : THREE.MathUtils.lerp(islandGroup.position.y, targetY, 0.07);
        const ring = rings.get(id)!;
        (ring.material as THREE.MeshBasicMaterial).opacity = selected ? 0.85 : hoveredId === id ? 0.4 : 0;
      }
      if (!reducedMotion) {
        wheel.rotation.z += delta * 0.1;
        for (const gondola of gondolas) gondola.rotation.z = -wheel.rotation.z;
      }
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", motionChanged);
      controls.dispose();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        geometries.add(object.geometry);
        const list = Array.isArray(object.material) ? object.material : [object.material];
        list.forEach((material) => materials.add(material));
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => {
        if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
        material.dispose();
      });
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div ref={hostRef} className="vision-scene" style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={fallbackRef} hidden role="status" className="vision-scene-fallback" style={{ position: "absolute", inset: "35% 12%", textAlign: "center", color: "#5c6c5f", fontSize: 14, lineHeight: 1.9 }}>
        <strong style={{ display: "block", fontSize: 28, color: "#305747" }}>다섯 개의 꿈, 하나의 만나.</strong>
        이 환경에서는 3D 화면을 표시할 수 없어요.<br />아래 사업 카드를 선택해 만나의 세계를 둘러보세요.
      </div>
    </div>
  );
}
