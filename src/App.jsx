import { Canvas } from '@react-three/fiber';
import BarChart from './components/BarChart';
import Globe from './components/Globe';
import { ic3IncidentData } from './datasets/data';



export default function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center font-sans p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Cybersecurity Dashboard</h1>
        <p className="text-lg text-gray-400">Reported Incidents per Year (IC3)</p>
      </header>
      <Canvas style={{ width: '100vw', height: '100vh', background: '#111827' }}>
        <Globe />
        <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
          <BarChart data={ic3IncidentData} />
        </div>
      </Canvas>
    </div>
  );
}