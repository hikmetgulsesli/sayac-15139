import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import CounterPage from './pages/CounterPage'
import HistoryPage from './pages/HistoryPage'
import StatsPage from './pages/StatsPage'
import SettingsPage from './pages/SettingsPage'

function Navigation() {
  const location = useLocation()

  return (
    <>
      {/* Desktop Top Navigation */}
      <header className="hidden md:flex bg-surface justify-between items-center w-full px-6 py-4 max-w-xl mx-auto z-40 border-b border-outline-variant">
        <div className="text-2xl font-black tracking-tighter text-primary">Sayac</div>
        <nav className="flex gap-6 items-center">
          <Link
            to="/"
            className={`font-bold hover:opacity-80 transition-opacity ${
              location.pathname === '/' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            Sayaç
          </Link>
          <Link
            to="/history"
            className={`font-medium hover:opacity-80 transition-opacity ${
              location.pathname === '/history' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            Geçmiş
          </Link>
          <Link
            to="/stats"
            className={`font-medium hover:opacity-80 transition-opacity ${
              location.pathname === '/stats' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            İstatistik
          </Link>
        </nav>
        <Link
          to="/settings"
          aria-label="Ayarlar"
          className="text-primary hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined">settings</span>
        </Link>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center px-4 pb-6 pt-3">
        <Link
          to="/history"
          className={`flex flex-col items-center justify-center px-6 py-2 w-1/3 ${
            location.pathname === '/history' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-2xl mb-1">history</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Geçmiş</span>
        </Link>
        <Link
          to="/"
          className={`flex flex-col items-center justify-center bg-primary text-on-primary rounded-2xl px-6 py-2 w-1/3 transform -translate-y-4 shadow-lg ${
            location.pathname === '/' ? 'bg-primary' : 'bg-primary'
          }`}
        >
          <span className="material-symbols-outlined text-2xl mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Sayaç</span>
        </Link>
        <Link
          to="/stats"
          className={`flex flex-col items-center justify-center px-6 py-2 w-1/3 ${
            location.pathname === '/stats' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-2xl mb-1">leaderboard</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">İstatistik</span>
        </Link>
      </nav>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow flex flex-col items-center justify-center p-6 w-full max-w-xl mx-auto pb-32 md:pb-6">
          <Routes>
            <Route path="/" element={<CounterPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
