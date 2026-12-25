// 복셀 빌더 — (x,y,z,color) 복셀을 수집해 색상별 InstancedMesh를 생성한다.
// world 규약: 복셀 (x,y,z)는 [x,x+1) x [y,y+1) x [z,z+1) 격자를 차지하며 y=0이 지면이다.
import * as THREE from 'three';

// 경복궁 단청/석축/처마 팔레트
export const PALETTE = {
  stone: 0x9a9a8f,     // 석축(기단)
  stoneDark: 0x7d7d74, // 석계단
  path: 0xb0a99a,      // 돌길
  pillar: 0x8b2f2f,    // red 기둥(단청)
  wall: 0xa63a3a,      // red 담벽
  wallLight: 0xc4b8a0, //.white 담벽(상층)
  door: 0x5a3a22,      // dark 갈색 쌍문
  roof: 0x4a5560,      // 회청색 처마
  roofDark: 0x39434e,  // 처마 끝 올림 단차
  ridge: 0x2c343d,     // 주 마루
  gold: 0xc9a227,      // 양 끝 장식
  ground: 0x6b7f5a,    // 잔디
};

export class VoxelBuilder {
  constructor() {
    this.voxels = [];
  }

  add(x, y, z, color) {
    this.voxels.push({ x, y, z, color });
  }

  // 폐구간 box(x0..x1, y0..y1, z0..z1)을 단색 복셀로 채운다.
  box(x0, x1, y0, y1, z0, z1, color) {
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        for (let z = z0; z <= z1; z++) {
          this.voxels.push({ x, y, z, color });
        }
      }
    }
  }

  get count() {
    return this.voxels.length;
  }
}

// 색상별 InstancedMesh 하나씩 생성해 scene에 추가. mesh 배열을 반환한다.
export function buildInstancedMeshes(scene, voxels) {
  const groups = new Map();
  for (const v of voxels) {
    let list = groups.get(v.color);
    if (!list) {
      list = [];
      groups.set(v.color, list);
    }
    list.push(v);
  }

  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const matrix = new THREE.Matrix4();
  const meshes = [];
  for (const [color, list] of groups) {
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.9,
      metalness: 0.05,
    });
    const mesh = new THREE.InstancedMesh(geometry, material, list.length);
    list.forEach((v, i) => {
      matrix.setPosition(v.x + 0.5, v.y + 0.5, v.z + 0.5);
      mesh.setMatrixAt(i, matrix);
    });
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    meshes.push(mesh);
  }
  return meshes;
}