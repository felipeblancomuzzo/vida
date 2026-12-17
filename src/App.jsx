import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import TodayPage from './pages/TodayPage'
import ComingSoon from './pages/ComingSoon'

export default function App() {
  return (
    <BrowserRouter>
      <main className="max-w-md mx-auto px-5 pt-10 pb-28 min-h-screen">
        <Routes>
          <Route path="/" element={<TodayPage />} />
          <Route path="/habitos" element={<ComingSoon title="Hábitos" />} />
          <Route path="/diario" element={<ComingSoon title="Diario" />} />
          <Route path="/meditar" element={<ComingSoon title="Meditar" />} />
          <Route path="/arbol" element={<ComingSoon title="Tu Árbol" />} />
        </Routes>
      </main>
      <BottomNav />
    </BrowserRouter>
  )
}
