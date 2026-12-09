import { Camera, Vector3 } from "three";
export class OrbitControls {
  constructor(camera: Camera, element: HTMLElement);
  target: Vector3; enablePan: boolean; enableZoom: boolean; enableDamping: boolean;
  dampingFactor: number; rotateSpeed: number; minPolarAngle: number; maxPolarAngle: number;
  autoRotateSpeed: number; autoRotate: boolean; touches: { ONE: number; TWO: number };
  update(deltaTime?: number): boolean; dispose(): void;
}
