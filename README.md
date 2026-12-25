# 복셀 경복궁 3D 뷰어

Three.js 기반 정적 웹앱. 경복궁(근정전·광화문·경회루·훈정전·담장·돌길)을 축정렬 큐브(복셀)만으로
프로시저럴 생성해 렌더링한다. 빌드 단계 없음.

## 실행 방법

임의의 정적 서버로 연다(빌드/npm 불필요):

    python3 -m http.server 8123

브라우저에서 http://localhost:8123/ 접속. three.js는 import map으로 jsdelivr
`three@0.180.0`에 버전 고정되어 로드된다(네트워크 필요).

## 컨트롤

- 좌클릭 드래그: 카메라 각도 변경(회전/경사)
- 휠: 줌 인/아웃 (거리 클램프 25~250)
- 우클릭 드래그: 팬(선택)
- damping 활성화, 타깃은 궁 중심(0, 4, 0)

## 파일 구조

    (저장소 루트)
      index.html          # 엔트리 — pinned import map(three@0.180.0) + canvas
      README.md           # 이 문서
      js/
        main.js           # 씬·조명·OrbitControls·resize, 복셀 조립
        voxel.js          # VoxelBuilder(복셀 수집) + 색상별 InstancedMesh 생성
        geunjeongjeon.js  # buildGeunjeongjeon() — 근정전(2단 기단·계단·쌍문·겹처마)
        gwanghwamun.js    # buildGwanghwamun() — 광화문(2층 누각)
        gyeonghoeru.js    # buildGyeonghoeru() — 경회루(2층 누각·정사각 연못)
        hunjeongjeon.js   # buildHunjeongjeon() — 훈정전(내궁 전각)
        walls.js          # buildWalls() — 경계 담장 순환 + 돌길 + 지면

## QA 참고

전체 복셀 수는 `window.__turtle.voxelCount`(InstancedMesh.count 합계)로 브라우저에서
판정 가능하다.