/** Local declaration surface for the pinned r170 APIs used by this project. */
export const PCFSoftShadowMap: number;
export const SRGBColorSpace: string;
export const ACESFilmicToneMapping: number;
export const TOUCH: { ROTATE: number; PAN: number; DOLLY_PAN: number; DOLLY_ROTATE: number };
export const MathUtils: { clamp(value: number, min: number, max: number): number; lerp(a: number, b: number, t: number): number };
export class Vector2 { constructor(x?: number, y?: number); x: number; y: number; set(x: number, y: number): this; }
export class Vector3 {
  constructor(x?: number, y?: number, z?: number);
  x: number; y: number; z: number;
  set(x: number, y: number, z: number): this; setScalar(value: number): this;
  copy(vector: Vector3): this; clone(): this; add(vector: Vector3): this;
  sub(vector: Vector3): this; normalize(): this; multiplyScalar(value: number): this;
  addScaledVector(vector: Vector3, scale: number): this;
  lerp(vector: Vector3, alpha: number): this; distanceTo(vector: Vector3): number;
}
export class Euler { x: number; y: number; z: number; set(x: number, y: number, z: number): this; }
export class Quaternion { setFromUnitVectors(from: Vector3, to: Vector3): this; }
export class Matrix4 { clone(): this; invert(): this; multiplyMatrices(a: Matrix4, b: Matrix4): this; }
export class Object3D {
  position: Vector3; rotation: Euler; scale: Vector3; quaternion: Quaternion;
  matrixWorld: Matrix4; parent: Object3D | null; children: Object3D[];
  userData: Record<string, unknown>; visible: boolean; castShadow: boolean; receiveShadow: boolean;
  add(...objects: Object3D[]): this; removeFromParent(): this;
  lookAt(target: Vector3): void; updateMatrixWorld(force?: boolean): void;
  traverse(callback: (object: Object3D) => void): void;
}
export class Scene extends Object3D {}
export class Group extends Object3D {}
export class Camera extends Object3D {}
export class OrthographicCamera extends Camera {
  constructor(left?: number, right?: number, top?: number, bottom?: number, near?: number, far?: number);
  left: number; right: number; top: number; bottom: number; near: number; far: number; zoom: number;
  updateProjectionMatrix(): void;
}
export class HemisphereLight extends Object3D { constructor(skyColor?: number, groundColor?: number, intensity?: number); }
export class DirectionalLight extends Object3D {
  constructor(color?: number, intensity?: number);
  shadow: { mapSize: Vector2; camera: OrthographicCamera; normalBias: number; bias: number; radius: number };
}
export class BufferGeometry {
  index: unknown | null;
  clone(): this; toNonIndexed(): BufferGeometry; applyMatrix4(matrix: Matrix4): this; dispose(): void;
}
export class BoxGeometry extends BufferGeometry { constructor(width?: number, height?: number, depth?: number); }
export class CylinderGeometry extends BufferGeometry { constructor(radiusTop?: number, radiusBottom?: number, height?: number, radialSegments?: number, heightSegments?: number, openEnded?: boolean, thetaStart?: number, thetaLength?: number); }
export class ConeGeometry extends BufferGeometry { constructor(radius?: number, height?: number, radialSegments?: number); }
export class IcosahedronGeometry extends BufferGeometry { constructor(radius?: number, detail?: number); }
export class PlaneGeometry extends BufferGeometry { constructor(width?: number, height?: number); }
export class TorusGeometry extends BufferGeometry { constructor(radius?: number, tube?: number, radialSegments?: number, tubularSegments?: number, arc?: number); }
export class ExtrudeGeometry extends BufferGeometry { constructor(shape: Shape, options?: { depth?: number; bevelEnabled?: boolean }); }
export class ShapeGeometry extends BufferGeometry { constructor(shape: Shape); }
export class Shape { moveTo(x: number, y: number): this; lineTo(x: number, y: number): this; closePath(): this; }
export class Texture { colorSpace: string; dispose(): void; }
export class CanvasTexture extends Texture { constructor(canvas: HTMLCanvasElement); }
export class Material { opacity: number; transparent: boolean; dispose(): void; }
export class MeshStandardMaterial extends Material { constructor(parameters?: { color?: number; roughness?: number }); }
export class MeshBasicMaterial extends Material { constructor(parameters?: { color?: number; map?: Texture; transparent?: boolean; opacity?: number }); map: Texture | null; }
export class ShadowMaterial extends Material { constructor(parameters?: { opacity?: number }); }
export class Mesh<G extends BufferGeometry = BufferGeometry, M extends Material | Material[] = Material | Material[]> extends Object3D {
  constructor(geometry?: G, material?: M); geometry: G; material: M;
}
export class Raycaster {
  setFromCamera(coords: Vector2, camera: Camera): void;
  intersectObjects(objects: Object3D[], recursive?: boolean): { object: Object3D; distance: number; point: Vector3 }[];
}
export class WebGLRenderer {
  constructor(parameters?: { antialias?: boolean; alpha?: boolean; powerPreference?: "default" | "high-performance" | "low-power" });
  domElement: HTMLCanvasElement;
  shadowMap: { enabled: boolean; type: number }; outputColorSpace: string;
  toneMapping: number; toneMappingExposure: number;
  setPixelRatio(ratio: number): void; setClearColor(color: number, alpha?: number): void;
  setSize(width: number, height: number, updateStyle?: boolean): void;
  render(scene: Scene, camera: Camera): void; dispose(): void; forceContextLoss(): void;
}
