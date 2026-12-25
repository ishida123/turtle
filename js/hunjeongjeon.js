import { PALETTE as P } from './voxel.js';

// hunjeongjeon: 근정전 북측 내궁 전각 — 석축 단 위 몸체(기둥·벽)·처마·주 마루.
// 위치(ox,oz)는 전각 중심 기준 로컬 좌표.
export function buildHunjeongjeon(builder, ox, oz) {
  const at = (x, y, z, c) => builder.add(ox + x, y, oz + z, c);
  const box = (x0, x1, y0, y1, z0, z1, c) => builder.box(ox + x0, ox + x1, y0, y1, oz + z0, oz + z1, c);

  // ── 석축 단(2단) + 남측 계단 ──
  box(-8, 8, 0, 0, -5, 5, P.stone);
  box(-7, 7, 1, 1, -4, 4, P.stone);
  box(-2, 2, 0, 0, 6, 6, P.stoneDark);
  box(-2, 2, 1, 1, 5, 5, P.stoneDark);

  // ── 몸체(y=2..5): 후면·측면·전면 벽, 쌍문, 기둥 행 ──
  box(-6, 6, 2, 3, -3, -3, P.wall);                                // 후면 벽(빨강)
  box(-6, -6, 2, 3, -2, -2, P.wall); box(-6, -6, 2, 3, 2, 2, P.wall);   // 서측 벽 끝 열
  box(6, 6, 2, 3, -2, -2, P.wall); box(6, 6, 2, 3, 2, 2, P.wall);       // 동측 벽 끝 열
  box(-6, -3, 2, 3, 3, 3, P.wall); box(3, 6, 2, 3, 3, 3, P.wall);       // 전면 벽 분절
  box(-2, -2, 2, 3, 3, 3, P.lattice);                              // 문틀(어두운 격자)
  box(2, 2, 2, 3, 3, 3, P.lattice);
  box(-1, -1, 2, 3, 3, 3, P.door); box(1, 1, 2, 3, 3, 3, P.door);       // 쌍문 패널
  box(0, 0, 2, 3, 3, 3, P.lattice);                                // 중앙창살
  // 측면 창호: 격자 세 틀 + 유리
  box(-6, -6, 2, 3, -1, -1, P.lattice); box(-6, -6, 2, 3, 1, 1, P.lattice);
  box(-6, -6, 2, 3, 0, 0, P.glass);
  box(6, 6, 2, 3, -1, -1, P.lattice); box(6, 6, 2, 3, 1, 1, P.lattice);
  box(6, 6, 2, 3, 0, 0, P.glass);
  // 단청 띠: 파랑(y=4)·초록(y=5)
  box(-6, 6, 4, 4, -3, -3, P.dancheongBlue);
  box(-6, -6, 4, 4, -2, 2, P.dancheongBlue); box(6, 6, 4, 4, -2, 2, P.dancheongBlue);
  box(-6, 6, 4, 4, 3, 3, P.dancheongBlue);
  box(-6, 6, 5, 5, -3, -3, P.dancheongGreen);
  box(-6, -6, 5, 5, -2, 2, P.dancheongGreen); box(6, 6, 5, 5, -2, 2, P.dancheongGreen);
  box(-6, 6, 5, 5, 3, 3, P.dancheongGreen);
  // 전면 기둥 행(z=4) — 문 여구(±2)는 비움
  for (const x of [-6, -2, 2, 6]) box(x, x, 2, 6, 4, 4, P.pillar);

  // ── 처마(y=6): 전후 끝 줄은 기와 무늬(roof/roofDark 교대) ──
  box(-8, 8, 6, 6, -5, 5, P.roof);
  for (let x = -8; x <= 8; x++) {
    at(x, 6, -6, x % 2 === 0 ? P.roof : P.roofDark);
    at(x, 6, 6, x % 2 === 0 ? P.roof : P.roofDark);
  }
  at(-8, 7, -6, P.roofDark); at(8, 7, -6, P.roofDark);             // 처마 모서리 들림
  at(-8, 7, 6, P.roofDark); at(8, 7, 6, P.roofDark);

  // ── 주 마루(y=7) + 양 끝 금장식 ──
  box(-6, 6, 7, 7, 0, 0, P.ridge);
  for (const sx of [-7, 7]) {
    at(sx, 7, 0, P.gold);
    at(sx, 8, 0, P.gold);
  }
}