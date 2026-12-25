// 광화문 — 경복궁 정문(정문) 복셀 모델. 2층 누각 구조.
// 하층: red 담벽 + 중앙 통로(열려 있음) + 기둥, 중처마로 격리.
// 상층: white 담벽 + 회청색 지붕(처마 2단 + 주 마루 + 양 끝 장식).
// 로컬 좌표 원점(ox, oz)은 문 중앙이며 z+가 남쪽(외부).
import { PALETTE } from './voxel.js';

export function buildGwanghwamun(builder, ox = 0, oz = 0) {
  const P = PALETTE;
  const at = (x, y, z, color) => builder.add(ox + x, y, oz + z, color);
  const box = (x0, x1, y0, y1, z0, z1, color) =>
    builder.box(ox + x0, ox + x1, y0, y1, oz + z0, oz + z1, color);

  // 석축(기단) + 남면 계단
  box(-7, 7, 0, 0, -3, 3, P.stone);
  box(-2, 2, 0, 0, 4, 4, P.stoneDark);

  // 하층 담벽 — 중앙 통로(x -1..1, y 1..2)는 열어 둔다
  box(-6, -2, 1, 3, 2, 2, P.wall);   // 전면 서측
  box(2, 6, 1, 3, 2, 2, P.wall);     // 전면 동측
  box(-1, 1, 3, 3, 2, 2, P.wall);    // 전면 문래(통로 상단)
  box(-6, -2, 1, 3, -2, -2, P.wall); // 후면 서측
  box(2, 6, 1, 3, -2, -2, P.wall);   // 후면 동측
  box(-1, 1, 3, 3, -2, -2, P.wall);  // 후면 문래
  box(-6, -6, 1, 3, -1, 1, P.wall);  // 서측 면
  box(6, 6, 1, 3, -1, 1, P.wall);    // 동측 면

  // 하층 기둥 — 전면 벽면 바로 앞(z=3)
  for (const x of [-6, -3, 3, 6]) {
    box(x, x, 1, 3, 3, 3, P.pillar);
  }

  // 중처마 — 두 층을 격리(지붕 y=4)
  box(-8, 8, 4, 4, -4, 4, P.roof);

  // 상층 담벽(white) — x -5..5, z -2..2, y 5..7
  box(-5, 5, 5, 7, 2, 2, P.wallLight);   // 전면
  box(-5, 5, 5, 7, -2, -2, P.wallLight); // 후면
  box(-5, -5, 5, 7, -1, 1, P.wallLight); // 서측 면
  box(5, 5, 5, 7, -1, 1, P.wallLight);   // 동측 면

  // 상층 지붕 — 처마 2단 + 주 마루 + 코너 올림 + 양 끝 장식
  box(-7, 7, 8, 8, -4, 4, P.roof);   // 1단 처마
  box(-6, 6, 9, 9, -3, 3, P.roof);   // 2단 처마
  box(-5, 5, 10, 10, 0, 0, P.ridge); // 주 마루
  for (const [cx, cz] of [[-7, -4], [-7, 4], [7, -4], [7, 4]]) {
    at(cx, 9, cz, P.roofDark); // 코너 올림 단차
  }
  at(-6, 10, 0, P.gold); // 양 끝 장식
  at(6, 10, 0, P.gold);

  // ── 디테일 보강(단청 띠·격자 창호·기와 무늬) ──
  // 하층 측면 창호 — 서/동 면(x=±6) 격자+유리(y 1..2, 단청 띠 아래)
  box(-6, -6, 1, 2, -1, -1, P.lattice); box(-6, -6, 1, 2, 0, 0, P.glass); box(-6, -6, 1, 2, 1, 1, P.lattice);
  box(6, 6, 1, 2, -1, -1, P.lattice); box(6, 6, 1, 2, 0, 0, P.glass); box(6, 6, 1, 2, 1, 1, P.lattice);
  // 상층 측면 창호 — 서/동 면(x=±5) 격자+유리(y 5..6, 단청 띠 아래)
  box(-5, -5, 5, 6, -1, -1, P.lattice); box(-5, -5, 5, 6, 0, 0, P.glass); box(-5, -5, 5, 6, 1, 1, P.lattice);
  box(5, 5, 5, 6, -1, -1, P.lattice); box(5, 5, 5, 6, 0, 0, P.glass); box(5, 5, 5, 6, 1, 1, P.lattice);
  // 단청 띠 — 하층 벽 상단(파랑, y=3)·상층 벽 상단(초록, y=7)
  box(-6, -2, 3, 3, 2, 2, P.dancheongBlue); box(2, 6, 3, 3, 2, 2, P.dancheongBlue);    // 하층 전면
  box(-6, -2, 3, 3, -2, -2, P.dancheongBlue); box(2, 6, 3, 3, -2, -2, P.dancheongBlue); // 하층 후면
  box(-6, -6, 3, 3, -1, 1, P.dancheongBlue); box(6, 6, 3, 3, -1, 1, P.dancheongBlue);   // 하층 측면
  box(-5, 5, 7, 7, 2, 2, P.dancheongGreen); box(-5, 5, 7, 7, -2, -2, P.dancheongGreen); // 상층 전면·후면
  box(-5, -5, 7, 7, -1, 1, P.dancheongGreen); box(5, 5, 7, 7, -1, 1, P.dancheongGreen); // 상층 측면
  // 1단 처마 기와 무늬 — 전후 끝 줄 교대(파랑/회청)
  for (let x = -7; x <= 7; x++) {
    at(x, 8, 4, x % 2 === 0 ? P.roof : P.roofDark);
    at(x, 8, -4, x % 2 === 0 ? P.roof : P.roofDark);
  }
}