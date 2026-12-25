// 근정전 — 경복궁 정전(正殿) 복셀 모델.
// 2단 석축(기단)+남면 석계단, red 담벽/기둥(전면 기둥 현관), 단청 띠(파랑/초록)·격자 창호·쌍문 문틀,
// 회청색 처마 3단(1단 끝 줄 기와 무늬)+주 마루+양 끝 금장식(3단).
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

  // 담벽(y=2..3 빨강): 후면(z=-5), 측면(x=±9, 창호 구간 z=-2..2 비움), 전면(z=4, 문 여구 x -2..2)
  box(-9, 9, 2, 3, -5, -5, P.wall);
  box(-9, -9, 2, 3, -4, -3, P.wall); box(-9, -9, 2, 3, 3, 4, P.wall);
  box(9, 9, 2, 3, -4, -3, P.wall); box(9, 9, 2, 3, 3, 4, P.wall);
  box(-8, -3, 2, 3, 4, 4, P.wall); // 전면 서측 구간
  box(3, 8, 2, 3, 4, 4, P.wall);   // 전면 동측 구간
  // 측면 격자 창호: 세 창살(z=-2,0,2) + 유리(z=-1,1)
  box(-9, -9, 2, 3, -2, -2, P.lattice); box(-9, -9, 2, 3, 0, 0, P.lattice); box(-9, -9, 2, 3, 2, 2, P.lattice);
  box(-9, -9, 2, 3, -1, -1, P.glass); box(-9, -9, 2, 3, 1, 1, P.glass);
  box(9, 9, 2, 3, -2, -2, P.lattice); box(9, 9, 2, 3, 0, 0, P.lattice); box(9, 9, 2, 3, 2, 2, P.lattice);
  box(9, 9, 2, 3, -1, -1, P.glass); box(9, 9, 2, 3, 1, 1, P.glass);
  // 쌍문: 문틀(격자 ±2) + 패널(±1) + 중앙창살(0)
  box(-2, -2, 2, 3, 4, 4, P.lattice);
  box(2, 2, 2, 3, 4, 4, P.lattice);
  box(-1, -1, 2, 3, 4, 4, P.door); box(1, 1, 2, 3, 4, 4, P.door);
  box(0, 0, 2, 3, 4, 4, P.lattice);
  // 단청 띠: 파랑(y=4)·초록(y=5) 고리 전체
  box(-9, 9, 4, 4, -5, -5, P.dancheongBlue);
  box(-9, -9, 4, 4, -4, 4, P.dancheongBlue); box(9, 9, 4, 4, -4, 4, P.dancheongBlue);
  box(-8, 8, 4, 4, 4, 4, P.dancheongBlue);   // 전면 전폭(문 위)
  box(-9, 9, 5, 5, -5, -5, P.dancheongGreen);
  box(-9, -9, 5, 5, -4, 4, P.dancheongGreen); box(9, 9, 5, 5, -4, 4, P.dancheongGreen);
  box(-8, 8, 5, 5, 4, 4, P.dancheongGreen);

  // 기둥: 전면 기둥 열(z=5, x -9..9 step 3), 처마를 받침(y=2..5)
  for (const x of [-9, -6, -3, 0, 3, 6, 9]) {
    box(x, x, 2, 5, 5, 5, P.pillar);
  }

  // 처마: 3단 겹처마(y=6,7,8) + 주 마루(y=9, z=0)
  box(-12, 12, 6, 6, -7, 7, P.roof);   // 1단(가장 바깥 처마) — 전후 끝 줄은 아래 루프
  for (let x = -12; x <= 12; x++) {    // 기와 무늬: 1단 끝 줄 교대 색
    at(x, 6, -8, x % 2 === 0 ? P.roof : P.roofDark);
    at(x, 6, 8, x % 2 === 0 ? P.roof : P.roofDark);
  }
  box(-11, 11, 7, 7, -7, 7, P.roof);   // 2단
  box(-9, 9, 8, 8, -5, 5, P.roof);     // 3단
  box(-8, 8, 9, 9, 0, 0, P.ridge);     // 주 마루
  // 처마 끝 올림 단차(4코너)
  for (const [cx, cz] of [[-12, -8], [-12, 8], [12, -8], [12, 8]]) {
    at(cx, 7, cz, P.roofDark);
  }
  // 양 끝 장식(주 마루 끝 위, 3단으로 보강)
  for (const sx of [-9, 9]) {
    at(sx, 9, 0, P.gold);
    at(sx, 10, 0, P.gold);
    at(sx, 11, 0, P.gold);
  }
}