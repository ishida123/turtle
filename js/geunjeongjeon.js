// 근정전 — 경복궁 정전(正殿) 복셀 모델.
// 2단 석축(기단)+남면 석계단, red 담벽/기둥(전면 기둥 현관), 회청색 처마 3단+주 마루+양 끝 장식.
// 로컬 좌표 원점(ox, oz)은 전 중앙이며 z+가 남쪽(광화문 방향).
import { PALETTE } from './voxel.js';

export function buildGeunjeongjeon(builder, ox = 0, oz = 0) {
  const P = PALETTE;
  const at = (x, y, z, color) => builder.add(ox + x, y, oz + z, color);
  const box = (x0, x1, y0, y1, z0, z1, color) =>
    builder.box(ox + x0, ox + x1, y0, y1, oz + z0, oz + z1, color);

  // 석축(기단): 1단(y=0) x -11..11 z -7..7, 2단(y=1) x -10..10 z -6..6
  box(-11, 11, 0, 0, -7, 7, P.stone);
  box(-10, 10, 1, 1, -6, 6, P.stone);
  // 남면 석계단: 지면 1단(z=8) + 기단 위 2단(z=7)
  box(-3, 3, 0, 0, 8, 8, P.stoneDark);
  box(-2, 2, 1, 1, 7, 7, P.stoneDark);

  // 담벽: 후면(z=-5), 측면(x=±9, z -4..4), 전면는 한 칸 안쪽(z=4)
  box(-9, 9, 2, 5, -5, -5, P.wall);
  box(-9, -9, 2, 5, -4, 4, P.wall);
  box(9, 9, 2, 5, -4, 4, P.wall);
  box(-8, -2, 2, 5, 4, 4, P.wall); // 전면 서측 구간
  box(2, 8, 2, 5, 4, 4, P.wall);   // 전면 동측 구간
  box(-1, 1, 5, 5, 4, 4, P.wall);  // 문래(문 상단)
  box(-1, 1, 2, 4, 4, 4, P.door);  // 쌍문(두 개의 문판)

  // 기둥: 전면 기둥 열(z=5, x -9..9 step 3), 처마를 받침(y=2..5)
  for (const x of [-9, -6, -3, 0, 3, 6, 9]) {
    box(x, x, 2, 5, 5, 5, P.pillar);
  }

  // 처마: 3단 겹처마(y=6,7,8) + 주 마루(y=9, z=0)
  box(-12, 12, 6, 6, -8, 8, P.roof);   // 1단(가장 바깥 처마)
  box(-11, 11, 7, 7, -7, 7, P.roof);   // 2단
  box(-9, 9, 8, 8, -5, 5, P.roof);     // 3단
  box(-8, 8, 9, 9, 0, 0, P.ridge);     // 주 마루
  // 처마 끝 올림 단차(4코너)
  for (const [cx, cz] of [[-12, -8], [-12, 8], [12, -8], [12, 8]]) {
    at(cx, 7, cz, P.roofDark);
  }
  // 양 끝 장식(주 마루 끝 위)
  for (const sx of [-9, 9]) {
    at(sx, 9, 0, P.gold);
    at(sx, 10, 0, P.gold);
  }
}