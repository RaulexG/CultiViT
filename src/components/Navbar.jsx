// Navbar.jsx – Barra de navegación principal
import { PlusCircle, Clock, Home } from 'lucide-react'
import Logo from './Logo'

export default function Navbar({ onNuevoAnalisis, onVerHistorial, onInicio, vista }) {
  return (
    <nav className="w-full sticky top-0 z-50 shadow-lg" style={{ background: '#04342C' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={onInicio}
          className="flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none"
          aria-label="Inicio CultiViT"
        >
          <Logo variant="full" darkMode size="sm" />
        </button>

        {/* Acciones */}
        <div className="flex items-center gap-2 sm:gap-3">
          {vista !== 'landing' && (
            <button
              onClick={onInicio}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              style={{ color: '#9FE1CB' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(29,158,117,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Home size={15} />
              <span className="hidden sm:inline">Inicio</span>
            </button>
          )}

          <button
            onClick={onVerHistorial}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            style={{ color: '#9FE1CB' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(29,158,117,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Clock size={15} />
            <span className="hidden sm:inline">Historial</span>
          </button>

          <button
            onClick={onNuevoAnalisis}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
            style={{ background: '#1D9E75', color: '#ffffff' }}
            onMouseEnter={e => e.currentTarget.style.background = '#085041'}
            onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
          >
            <PlusCircle size={15} />
            <span>Nuevo análisis</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
