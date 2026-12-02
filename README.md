# Three.js 점포 선택 PoC

React·Vite 독립 샘플에서 점주가 가상 점포를 선택하는 경험을 검증하기 위한 프로젝트입니다. Three.js 화면에서 점포를 선택할 수 있는지, 키보드와 터치로도 사용할 수 있는지, WebGL을 사용할 수 없는 환경에서 일반 카드 목록으로 같은 점포를 선택할 수 있는지 확인합니다.

## 현재 상태

기본 React·Vite 프로젝트와 Three.js 렌더링 의존성이 준비되어 있습니다. 점포 선택 화면과 데스크톱·모바일 검증은 아직 구현 전이며, 작업 단계와 재현 절차는 [`docs/technical-validation/threejs-store-selection.md`](docs/technical-validation/threejs-store-selection.md)에 정리되어 있습니다.

## 기술 스택

- React 19, TypeScript
- Vite 8
- Three.js, React Three Fiber, Drei

## 시작하기

Node.js와 npm을 설치한 뒤 저장소 루트에서 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시된 로컬 주소를 브라우저에서 엽니다. 모바일 기기에서 같은 개발 서버를 확인하려면 다음처럼 LAN 연결을 허용해 실행하고, PC의 LAN 주소와 출력된 포트를 모바일 브라우저에서 엽니다.

```bash
npm run dev -- --host 0.0.0.0
```

모바일 접속이 되지 않으면 PC와 모바일 기기가 같은 네트워크에 있는지, 방화벽이 Vite 포트를 차단하지 않는지 확인합니다.

## 명령어

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | TypeScript 검사 후 프로덕션 빌드 생성 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 검사 |

## 검증 범위

샘플 구현 시 아래 항목을 확인합니다.

- 가상 점포 2곳을 마우스, 터치, 키보드로 선택하고 점포 ID를 호출 화면에 전달
- 키보드 탐색 시 초점 위치와 점포 이름 확인
- WebGL 사용 불가 또는 Three.js 초기화 실패 시 일반 카드 목록에서 동일한 점포 선택
- 점원 전용 모드에서 배정된 점포 한 곳만 표시
- 데스크톱·모바일 환경별 첫 선택 가능 시점과 조작 중 프레임률 측정
- 화면을 반복해서 열고 닫은 뒤 렌더 루프와 사용 리소스가 정리되는지 확인

실측 결과는 [`docs/technical-validation/threejs-store-selection.md`](docs/technical-validation/threejs-store-selection.md)의 환경 및 결과 표에 기록합니다. 구현 전 측정값은 미측정으로 표시합니다.

## 범위

이 PoC는 입력 방식, fallback 동작, 선택 이벤트, 성능과 수명주기를 확인하는 데 초점을 둡니다. 최종 점포 그래픽 제작과 본 서비스 라우팅 연동은 후속 작업입니다.
