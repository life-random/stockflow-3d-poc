import { Canvas } from '@react-three/fiber'
import './App.css'

function App() {
  return (
      <main className="app">
        <h1>React 안의 3D 큐브</h1>
        <p>아래 3D 장면을 살펴보세요.</p>

        <div className="scene">
          <Canvas>
            <ambientLight intensity={1} />
            <directionalLight position={[3, 4, 5]} intensity={1.5} />

            <mesh position={[1, 0, 3]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="orange" />
            </mesh>
          </Canvas>
        </div>
      </main>
  )
}

export default App