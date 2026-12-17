import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sky from './components/Sky'
import BottomNav from './components/BottomNav'
import QuickAdd from './components/QuickAdd'
import TodayPage from './pages/TodayPage'
import ComingSoon from './pages/ComingSoon'
import HabitsPage from './pages/HabitsPage'
import JournalPage from './pages/JournalPage'
import { useSkyPhase } from './hooks/useSkyPhase'

export default function App() {
  const phase = useSkyPhase()

  return (
    <BrowserRouter>
      <Sky phase={phase} />
      <main className="max-w-md mx-auto px-5 pt-10 pb-32 min-h-screen">
        <Routes>
          <Route path="/" element={<TodayPage phase={phase} />} />
          <Route path="/habitos" element={<HabitsPage />} />
          <Route path="/diario" element={<JournalPage />} />
          <Route path="/meditar" element={<ComingSoon title="Meditar" />} />
          <Route path="/arbol" element={<ComingSoon title="Tu Árbol" />} />
        </Routes>
      </main>
      <QuickAdd />
      <BottomNav />
    </BrowserRouter>
  )
}
