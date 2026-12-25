// 엔트리 — 씬/카메라/조명 구성, 복셀 모델 조립, OrbitControls(드래그=각도, 휠=줌).
// QA 판정 경로: window.__turtle.voxelCount 에 InstancedMesh.count 합계를 노출한다.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VoxelBuilder, buildInstancedMeshes } from './voxel.js';
import { buildGeunjeongjeon } from './geunjeongjeon.js';
import { buildGwanghwamun } from './gwanghwamun.js';
import { buildGyeonghoeru } from './gyeonghoeru.js';
import { buildHunjeongjeon } from './hunjeongjeon.js';
import { buildWalls } from './walls.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0e1420);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
camera.position.set(60, 45, 75);

// 조명: ambient + directional(SHOULD, 그림자)
scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const sun = new THREE.DirectionalLight(0xfff2e0, 1.1);
sun.position.set(60, 90, 40);
sun.castShadow = true;
sun.shadow.camera.left = -80;
sun.shadow.camera.right = 80;
sun.shadow.camera.top = 80;
sun.shadow.camera.bottom = -80;
scene.add(sun);

// 복셀 조립 — 근정전(0,-10), 훈정전(0,-26 내궁 북측), 경회루(21,-8 동측 내궁), 광화문(0,20), 담장·돌길·지면
const builder = new VoxelBuilder();
buildGeunjeongjeon(builder, 0, -10);
buildHunjeongjeon(builder, 0, -26);
buildGyeonghoeru(builder, 21, -8);
buildGwanghwamun(builder, 0, 20);
buildWalls(builder);
const meshes = buildInstancedMeshes(scene, builder.voxels);

// 마우스 카메라 — 좌클릭 드래그=각도, 휠=줌, damping, 거리 클램프, 타깃=궁 중심
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 4, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 25;
controls.maxDistance = 250;
controls.maxPolarAngle = Math.PI / 2 - 0.05; // 지면 아래로 내려가지 않게
controls.update();

// resize 대응(MUST)
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// QA 노출: InstancedMesh.count 합계
window.__turtle = {
  scene,
  meshes,
  voxelCount: meshes.reduce((sum, m) => sum + m.count, 0),
};

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});