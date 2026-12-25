import { PALETTE as P } from './voxel.js';

// 경회루: 높은 석축 기단 위 2층 누각 — 정사각 연못(물 복셀)을 곁에 두는 수상 누각 구조.
// 위치(ox,oz)는 누각 중심 기준 로컬 좌표. ponds(연못)는 남측(z 양수)에 배치.
export function buildGyeonghoeru(builder, ox, oz) {
  const at = (x, y, z, c) => builder.add(ox + x, y, oz + z, c);
  const box = (x0, x1, y0, y1, z0, z1, c) => builder.box(ox + x0, ox + x1, y0, y1, oz + z0, oz + z1, c);

  // ── 높은 석축 기단(2단) + 남측 계단 ──
  box(-7, 7, 0, 0, -6, 6, P.stone);
  box(-6, 6, 1, 1, -5, 5, P.stone);
  box(-2, 2, 0, 0, 7, 7, P.stoneDark);
  box(-2, 2, 1, 1, 6, 6, P.stoneDark);

  // ── 1층 몸체(y=2..6): 후면·측면 벽, 전면 기둥 행, 쌍문 ──
  box(-5, 5, 2, 3, -4, -4, P.wall);            // 후면 벽(빨강)
  box(-5, -5, 2, 3, -3, 3, P.wall);            // 서측 벽
  box(5, 5, 2, 3, -3, 3, P.wall);              // 동측 벽
  box(-4, -1, 2, 3, 4, 4, P.wall);             // 전면 서 벽(문 여구)
  box(1, 4, 2, 3, 4, 4, P.wall);               // 전면 동 벽
  box(-1, 1, 2, 3, 4, 4, P.door);              // 쌍문(어두운 갈색)
  // 단청 띠: 파랑(y=4)·초록(y=5)·흰(y=6) 고리 전체
  box(-5, 5, 4, 4, -4, -4, P.dancheongBlue);
  box(-5, -5, 4, 4, -3, 3, P.dancheongBlue);
  box(5, 5, 4, 4, -3, 3, P.dancheongBlue);
  box(-4, 4, 4, 4, 4, 4, P.dancheongBlue);
  box(-5, 5, 5, 5, -4, -4, P.dancheongGreen);
  box(-5, -5, 5, 5, -3, 3, P.dancheongGreen);
  box(5, 5, 5, 5, -3, 3, P.dancheongGreen);
  box(-4, 4, 5, 5, 4, 4, P.dancheongGreen);
  box(-5, 5, 6, 6, -4, -4, P.dancheongWhite);
  box(-5, -5, 6, 6, -3, 3, P.dancheongWhite);
  box(5, 5, 6, 6, -3, 3, P.dancheongWhite);
  box(-4, 4, 6, 6, 4, 4, P.dancheongWhite);
  // 전면 기둥 행(z=5) + 모서리 기둥(±5, 4)
  for (let x = -5; x <= 5; x += 2) box(x, x, 2, 6, 5, 5, P.pillar);
  box(-5, -5, 2, 6, 4, 4, P.pillar);
  box(5, 5, 2, 6, 4, 4, P.pillar);

  // ── 중처마(1층 지붕, y=7): 전후 끝 줄은 기와 무늬(roof/roofDark 교대) ──
  box(-8, 8, 7, 7, -6, 6, P.roof);
  for (let x = -8; x <= 8; x++) {
    at(x, 7, -7, x % 2 === 0 ? P.roof : P.roofDark);
    at(x, 7, 7, x % 2 === 0 ? P.roof : P.roofDark);
  }
  at(-8, 8, -7, P.roofDark); at(8, 8, -7, P.roofDark);   // 처마 모서리 들림
  at(-8, 8, 7, P.roofDark); at(8, 8, 7, P.roofDark);

  // ── 2층 몸체(y=8..10): 흰 벽 + 전면 창호(유리+격자 틀) ──
  box(-4, 4, 8, 9, -3, -3, P.wallLight);       // 후면 벽
  box(-4, -4, 8, 9, -2, 2, P.wallLight);       // 서측 벽
  box(4, 4, 8, 9, -2, 2, P.wallLight);         // 동측 벽
  box(-4, -4, 8, 9, 3, 3, P.wallLight);        // 전면 모서리 열
  box(4, 4, 8, 9, 3, 3, P.wallLight);
  box(-3, -3, 8, 9, 3, 3, P.lattice);          // 격자 세 틀
  box(-1, -1, 8, 9, 3, 3, P.lattice);
  box(1, 1, 8, 9, 3, 3, P.lattice);
  box(3, 3, 8, 9, 3, 3, P.lattice);
  box(-2, -2, 8, 9, 3, 3, P.glass);            // 유리(크림)
  box(0, 0, 8, 9, 3, 3, P.glass);
  box(2, 2, 8, 9, 3, 3, P.glass);
  // 단청 초록 띠(y=10) 고리
  box(-4, 4, 10, 10, -3, -3, P.dancheongGreen);
  box(-4, -4, 10, 10, -2, 2, P.dancheongGreen);
  box(4, 4, 10, 10, -2, 2, P.dancheongGreen);
  box(-4, 4, 10, 10, 3, 3, P.dancheongGreen);

  // ── 상처마(y=11) + 주 마루(y=12) + 양 끝 금장식 ──
  box(-7, 7, 11, 11, -5, 5, P.roof);
  for (let x = -7; x <= 7; x++) {
    at(x, 11, -6, x % 2 === 0 ? P.roof : P.roofDark);
    at(x, 11, 6, x % 2 === 0 ? P.roof : P.roofDark);
  }
  at(-7, 12, -6, P.roofDark); at(7, 12, -6, P.roofDark);
  at(-7, 12, 6, P.roofDark); at(7, 12, 6, P.roofDark);
  box(-5, 5, 12, 12, 0, 0, P.ridge);           // 주 마루
  for (const sx of [-6, 6]) {                  // 마루 끝 금장식
    at(sx, 12, 0, P.gold);
    at(sx, 13, 0, P.gold);
  }

  // ── 정사각 연못(남측): 돌 테(11×11 둘레) + 물(9×9) ──
  box(-5, 5, 0, 0, 8, 8, P.stone);             // 연못 북쪽 테
  box(-5, 5, 0, 0, 18, 18, P.stone);           // 연못 남쪽 테
  box(-5, -5, 0, 0, 9, 17, P.stone);           // 연못 서쪽 테
  box(5, 5, 0, 0, 9, 17, P.stone);             // 연못 동쪽 테
  box(-4, 4, 0, 0, 9, 17, P.water);            // 물(파랑) — 정사각 9×9
}