import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sky from './components/Sky'
import BottomNav from './components/BottomNav'
import QuickAdd from './components/QuickAdd'
import TodayPage from './pages/TodayPage'
import ComingSoon from './pages/ComingSoon'
import HabitsPage from './pages/HabitsPage'
import JournalPage from './pages/JournalPage'
import MeditatePage from './pages/MeditatePage'
import SettingsPage from './pages/SettingsPage'
import { useEffect } from 'react'
import { requestPersistence } from './data/backup'
import { useKeyboardAware } from './hooks/useViewport'
import { useSkyPhase } from './hooks/useSkyPhase'

export default function App() {
  const phase = useSkyPhase()
  useKeyboardAware()

  // Con la app instalada, pedir que el navegador no borre los datos
  useEffect(() => {
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone
    if (standalone) requestPersistence()
  }, [])

  return (
    <BrowserRouter>
      <Sky phase={phase} />
      <main className="max-w-md mx-auto px-5 pt-[max(2.5rem,calc(env(safe-area-inset-top)+1rem))] pb-36 min-h-screen">
        <Routes>
          <Route path="/" element={<TodayPage phase={phase} />} />
          <Route path="/habitos" element={<HabitsPage />} />
          <Route path="/diario" element={<JournalPage />} />
          <Route path="/meditar" element={<MeditatePage />} />
          <Route path="/arbol" element={<ComingSoon title="Tu Árbol" />} />
          <Route path="/ajustes" element={<SettingsPage />} />
        </Routes>
      </main>
      <QuickAdd />
      <BottomNav />
    </BrowserRouter>
  )
}
