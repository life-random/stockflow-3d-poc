# React와 Three.js 첫 실습 학습 노트

- 학습일: 2026-12-02
- 목표: React 화면 안에 3D 큐브를 띄우고 값을 직접 바꾸며 동작을 이해한다.
- 실습 Issue: [#1 React 화면에 Three.js 큐브 띄우기](https://github.com/life-random/stockflow-3d-poc/issues/1)

## 1. 사용하는 도구의 역할

| 도구 | 이 프로젝트에서 맡는 역할 |
|---|---|
| Node.js | 컴퓨터에서 JavaScript로 만든 개발 도구를 실행한다. 이 프로젝트에서는 Vite 실행에 사용한다. |
| npm | 프로젝트에 필요한 패키지를 설치하고 `package.json`에 등록된 명령을 실행한다. |
| Vite | 개발 서버를 실행하고 소스 변경을 브라우저 화면에 빠르게 반영한다. |
| React | 컴포넌트로 화면을 구성하고 상태가 바뀌면 화면을 갱신한다. |
| TypeScript | 값과 함수의 타입을 검사해 잘못된 사용을 미리 알려준다. |
| Three.js | 브라우저에서 3D 장면과 물체를 그린다. |
| React Three Fiber(R3F) | Three.js 장면을 React 컴포넌트 문법으로 작성하고 관리하게 해준다. |

실습에서 사용한 명령:

```powershell
node --version
npm --version
npm install
npm run dev
```

`npm run dev` 실행 후 터미널에 표시된 주소를 브라우저에서 연다. 개발 서버는 터미널에서 실행 중이어야 하고, 종료할 때는 `Ctrl+C`를 누른다. 소스 파일을 저장하면 Vite가 변경 내용을 화면에 반영한다.

## 2. 화면이 연결되는 순서

```text
index.html의 <div id="root">
  → src/main.tsx가 root 요소를 찾아 React 앱을 연결
    → <App />을 렌더링
      → src/App.tsx가 정의한 화면 표시
```

`main.tsx`에서 다음 코드가 React 화면을 연결한다.

```tsx
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(<App />)
```

`App.tsx`의 `export default App`은 다른 파일에서 `App`을 가져올 수 있게 한다. 화면에 연결하는 작업은 `main.tsx`의 `render`에서 수행한다.

기본 내보내기는 가져올 때 다른 이름을 붙일 수도 있다.

```tsx
import StorePage from './App.tsx'

// render 안에서 <StorePage />로 사용 가능
```

다른 파일을 화면에 띄우려면 import 경로와 사용할 컴포넌트를 맞춘다. 그 파일은 React 컴포넌트를 내보내야 하며, JSX에서 컴포넌트 이름은 대문자로 시작한다.

## 3. 컴포넌트, TSX, CSS

컴포넌트는 화면의 한 부분을 정의하는 부품이다. 이 실습의 `App`도 화면을 반환하는 함수 컴포넌트다.

```tsx
function App() {
  return <h1>React 안의 3D 큐브</h1>
}

export default App
```

| 작성 위치 | 주로 정하는 내용 |
|---|---|
| TSX | 화면의 구성 요소, 표시할 데이터, 클릭 동작, 상태에 따른 화면 변화 |
| CSS | 화면 요소의 크기, 여백, 색, 테두리와 배치 |
| Canvas 내부의 R3F 코드 | 3D 물체의 모양, 공간상의 위치, 재질과 조명 |

예를 들어 `.scene`의 CSS `height`는 3D 장면을 담는 화면 영역의 높이다. 큐브 자체의 높이는 `boxGeometry`의 값으로 바꾼다. CSS도 hover 효과 같은 반응을 표현할 수 있으므로 역할 구분은 기본적인 기준으로 이해한다.

파일 하나에 작성할 때는 import → 타입 → 작은 컴포넌트 → App → export 순서로 읽으면 이해하기 쉽다. 재사용할 컴포넌트 함수는 보통 App 함수 밖이나 별도 파일에 둔다.

## 4. 타입과 실제 값의 차이

`type`은 값이 가져야 할 형태를 설명한다. 객체를 생성하거나 초기화하는 코드는 아니다.

```tsx
type Store = {
  id: string
  name: string
}

const store: Store = {
  id: 'store-hongdae',
  name: '홍대점',
}
```

`Store`는 id와 name이 문자열이어야 한다는 규칙이고, `const store`가 실제 값을 만든다. TypeScript의 타입 검사는 개발 중 오류를 알려주는 기능이며, 외부에서 받은 데이터를 실행 중에 자동 검증해 주지는 않는다.

## 5. 상태와 클릭 이벤트

처음 Vite 화면의 카운터로 상태를 배웠다.

```tsx
const [count, setCount] = useState(0)

<button onClick={() => setCount((count) => count + 1)}>
  Count is {count}
</button>
```

- `useState(0)`: 처음 값이 0인 상태를 만든다.
- `count`: 현재 값이다.
- `setCount`: React에 상태 변경을 요청하는 함수다.
- `onClick`: 버튼이 활성화될 때 실행할 동작을 연결한다.
- `{count}`: JavaScript 값을 화면 글자에 넣는다.

버튼 클릭 → 이전 값에 1을 더하도록 요청 → React가 새 상태를 반영한 화면을 렌더링하는 순서다. 여기의 `count`는 `const`로 선언되어 직접 재할당할 수 없으며, React 상태는 setter를 통해 갱신한다.

## 6. props, 콜백과 배열 목록

props는 컴포넌트가 부모에게서 받는 입력이다. 점포 목록을 받는 자식 컴포넌트는 선택 시 부모가 전달한 함수를 호출할 수 있다.

```text
App → stores와 onSelect 함수를 자식에게 전달
StoreSelector → 클릭 시 onSelect(store.id) 호출
App → 전달받은 ID로 상태 갱신
```

```tsx
type StoreSelectorProps = {
  stores: Store[]
  onSelect: (storeId: string) => void
}
```

`onSelect`는 문자열 ID를 받아 호출자에게 반환할 값 없이 동작하는 함수라는 뜻이다. 선택 결과를 알리는 콜백 역할을 한다.

```tsx
{stores.map((store) => (
  <button key={store.id} onClick={() => onSelect(store.id)}>
    {store.name}
  </button>
))}
```

`map`은 배열의 각 점포를 버튼으로 바꿔 새 배열을 만든다. 점포 객체 하나를 추가하면 버튼도 하나 늘어난다. `key`는 React가 목록 항목을 구분하는 표식이므로 고유하고 안정적인 ID를 사용한다. 이 예제의 StoreSelector는 오늘 개념으로 살펴봤으며 현재 큐브 실습 화면에는 아직 구현하지 않았다.

## 7. React 화면에 3D 장면 넣기

Three.js 자체를 React 컴포넌트로 부르는 것은 아니며, R3F를 통해 Three.js 객체를 컴포넌트처럼 선언한다.

```tsx
import { Canvas } from '@react-three/fiber'

<div className="scene">
  <Canvas>
    <ambientLight intensity={1} />
    <directionalLight position={[3, 4, 5]} intensity={1.5} />

    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  </Canvas>
</div>
```

위 코드는 App의 화면 안에 넣는 부분을 발췌한 것이다. `div`는 일반 HTML 요소이고, `Canvas` 안의 `mesh` 등은 Three.js 객체로 다뤄진다.

| 요소 | 역할 |
|---|---|
| `Canvas` | 3D를 그리는 환경을 준비한다. 이번에는 기본 카메라를 사용한다. |
| `mesh` | 모양과 재질을 결합한 3D 물체 |
| `boxGeometry` | 상자의 모양과 치수 |
| `meshStandardMaterial` | 빛의 영향을 받는 재질. color는 기본색 |
| `ambientLight` | 전체를 균일하게 비추는 빛 |
| `directionalLight` | 한 방향에서 평행하게 비추는 빛 |

## 8. 오늘의 핵심: 위치·크기·빛

```tsx
<directionalLight position={[3, 4, 5]} intensity={1.5} />

<mesh position={[1, 1, 2]}>
  <boxGeometry args={[1, 1, 1]} />
</mesh>
```

| 설정 | 배열·값의 의미 | 바꿨을 때의 효과 |
|---|---|---|
| 조명의 `position` | 광원의 `[x, y, z]` 위치 | directionalLight가 비추는 방향을 결정하는 요소 |
| 조명의 `intensity` | 빛의 세기 | 표면의 밝기에 영향을 줌 |
| mesh의 `position` | 물체 중심의 `[x, y, z]` 위치 | 물체가 이동함 |
| boxGeometry의 `args` | `[가로, 세로, 깊이]` | 상자의 치수가 바뀜 |

이번처럼 부모 공간을 회전하지 않은 상태에서는 x의 양수 방향은 오른쪽, y의 양수 방향은 위쪽이다. z는 앞뒤 깊이 방향이며, 이번 기본 카메라는 z의 양수 쪽에서 원점을 보기 때문에 양수 쪽으로 이동하면 카메라에 가까워진다.

**position의 세 번째 값은 z좌표이며 물체의 크기를 뜻하지 않는다.** 다만 원근감을 표현하는 카메라에서는 가까운 물체가 크게 보인다. 치수를 바꾼 경우와 거리에 따라 겉보기 크기가 바뀐 경우를 구분한다.

directionalLight의 기본 목표 지점은 원점이다. 광원 위치와 목표 지점의 관계로 빛이 비추는 방향이 결정된다. 점광원과 달리 멀리 옮긴 거리만으로 빛이 약해지는 방식이 아니다.

## 9. 값을 바꾸며 확인하는 방법

매번 「예상하기 → 한 곳만 변경 → 저장 → 브라우저에서 확인 → 원래 값으로 복원」 순서로 진행한다.

| 바꾸는 값 | 기준값 → 실험값 | 예상 변화 |
|---|---|---|
| 상자 치수 | `[1, 1, 1]` → `[2, 1, 1]` | 가로로 긴 상자가 됨 |
| 물체 위치 | `[0, 0, 0]` → `[1, 0, 0]` | 오른쪽으로 이동함 |
| 재질 색 | `orange` → `royalblue` | 표면의 기본색이 바뀜 |
| 방향광 세기 | `1.5` → `0` | 방향광의 효과가 사라짐. ambientLight는 남음 |

읽어 본 시점의 `src/App.tsx`에는 `mesh position={[1, 0, 3]}`, `boxGeometry args={[1, 1, 1]}`이 들어 있다. 한 변의 길이는 1인 상태로 오른쪽으로 1, z의 양수 방향으로 3 이동한 설정이다. 위 실험을 할 때는 위치를 먼저 `[0, 0, 0]`으로 되돌리면 변화를 따라가기 쉽다.

## 10. 오늘 확인한 내용과 앞으로 확인할 내용

- 개발 서버에서 React·Vite 초기 화면이 정상적으로 보인 것은 사용자가 확인했다.
- 저장 시점의 소스에 Canvas, 광원, 상자의 geometry, 재질 코드와 높이 400px의 `.scene` 스타일이 있는 것을 확인했다.
- 이 학습 노트 작성 시점에는 큐브의 실제 렌더링이나 각 값의 변경 결과를 브라우저에서 다시 확인하지 않았다.
- 학습 정리 이후 커밋 준비 단계에서 `npm run build`와 `npm run lint`를 실행했고, 두 명령 모두 종료 코드 0으로 통과했다.
- 빌드 시 JavaScript 묶음이 500kB를 초과한다는 경고가 발생했다. 현재 실습의 빌드는 성공했으며, 묶음 크기 최적화는 수행하지 않았다.
- 검사에 사용한 Codex 실행 환경에서는 npm이 PATH에 없어 `C:\Program Files\nodejs\npm.cmd`의 전체 경로로 명령을 실행했다.

다음 실습에서는 값의 변경 결과를 자기 말로 기록하고, 이후 클릭 이벤트와 React 상태를 연결한다. 점포 선택과 WebGL 실패 시 카드 표시는 그다음 학습 과제로 둔다.
