import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import Dashboard from './pages/Dashboard'
import SatelliteAnalysis from './pages/SatelliteAnalysis'
import GeologicalAnalysis from './pages/GeologicalAnalysis'
import GroundScanner from './pages/GroundScanner'
import ProbabilityMap from './pages/ProbabilityMap'
import FieldOptimization from './pages/FieldOptimization'
import WellRecommendations from './pages/WellRecommendations'
import ProblemDiagnosis from './pages/ProblemDiagnosis'
import ProductionForecast from './pages/ProductionForecast'
import EconomicAnalysis from './pages/EconomicAnalysis'
import LiveMonitoring from './pages/LiveMonitoring'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <TopBar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/satellite" element={<SatelliteAnalysis />} />
            <Route path="/geological" element={<GeologicalAnalysis />} />
            <Route path="/ground-scanner" element={<GroundScanner />} />
            <Route path="/probability-map" element={<ProbabilityMap />} />
            <Route path="/optimization" element={<FieldOptimization />} />
            <Route path="/recommendations" element={<WellRecommendations />} />
            <Route path="/diagnosis" element={<ProblemDiagnosis />} />
            <Route path="/forecast" element={<ProductionForecast />} />
            <Route path="/economics" element={<EconomicAnalysis />} />
            <Route path="/monitoring" element={<LiveMonitoring />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
