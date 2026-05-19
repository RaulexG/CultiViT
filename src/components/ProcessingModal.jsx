// ProcessingModal.jsx – Modal de procesamiento simulado con progreso animado
import { useEffect, useState } from 'react'
import Logo from './Logo'

const PASOS = [
  { texto: 'Cargando imagen del cultivo…',       duracion: 1000 },
  { texto: 'Extrayendo patrones visuales…',       duracion: 1200 },
  { texto: 'Comparando síntomas observados…',     duracion: 1300 },
  { texto: 'Evaluando nivel de afectación…',      duracion: 1000 },
  { texto: 'Generando reporte técnico…',          duracion: 1500 },
]

const DURACION_TOTAL = PASOS.reduce((a, p) => a + p.duracion, 0)

export default function ProcessingModal({ onComplete }) {
  const [pasoActual, setPasoActual] = useState(0)
  const [progreso, setProgreso] = useState(0)

  useEffect(() => {
    let elapsed = 0
    let pasoIndex = 0
    let tiempoEnPaso = 0

    // Barra de progreso suave (actualiza cada 50 ms)
    const id = setInterval(() => {
      elapsed += 50
      tiempoEnPaso += 50

      const porcentaje = Math.min(Math.round((elapsed / DURACION_TOTAL) * 100), 99)
      setProgreso(porcentaje)

      if (tiempoEnPaso >= PASOS[pasoIndex]?.duracion) {
        tiempoEnPaso = 0
        pasoIndex++
        if (pasoIndex < PASOS.length) {
          setPasoActual(pasoIndex)
        }
      }

      if (elapsed >= DURACION_TOTAL) {
        clearInterval(id)
        setProgreso(100)
        setTimeout(() => onComplete(), 500)
      }
    }, 50)

    return () => clearInterval(id)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(4,52,44,0.85)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-md rounded-2xl p-8 shadow-2xl"
           style={{ background: '#ffffff', border: '1px solid #9FE1CB' }}>

        {/* Logo centrado */}
        <div className="flex justify-center mb-6">
          <Logo variant="full" size="sm" />
        </div>

        {/* Título */}
        <div className="text-center mb-6">
          <h2 className="text-lg font-bold mb-1" style={{ color: '#04342C' }}>
            Procesamiento visual simulado
          </h2>
          <p className="text-xs" style={{ color: '#6B7280' }}>
            Simulación de análisis · Prototipo demostrativo
          </p>
        </div>

        {/* Icono animado */}
        <div className="flex justify-center mb-6">
          <div className="relative w-20 h-20">
            {/* Anillo giratorio */}
            <svg className="w-20 h-20 absolute" style={{ animation: 'spin 2s linear infinite' }} viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="36" fill="none" stroke="#E1F5EE" strokeWidth="4"/>
              <circle cx="40" cy="40" r="36" fill="none" stroke="#1D9E75" strokeWidth="4"
                strokeDasharray="60 166" strokeLinecap="round"/>
            </svg>
            {/* Icono hoja central */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 90 90">
                <rect x="8" y="8" width="74" height="74" rx="20" fill="#085041"/>
                <path d="M45 70 C30 58 16 44 25 24 C34 5 64 10 67 32 C70 54 60 63 45 70Z" fill="#1D9E75"/>
                <path d="M45 70 L45 24" stroke="#E1F5EE" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
                <path d="M45 54 L29 42" stroke="#E1F5EE" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                <path d="M45 46 L60 34" stroke="#E1F5EE" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Paso actual */}
        <div className="text-center mb-5 min-h-[24px]">
          <p className="text-sm font-medium" style={{ color: '#085041' }}>
            {PASOS[pasoActual]?.texto}
          </p>
        </div>

        {/* Barra de progreso */}
        <div className="mb-2">
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: '#E1F5EE' }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progreso}%`,
                background: 'linear-gradient(90deg, #1D9E75, #5DCAA5)',
                transition: 'width 0.15s ease',
              }}
            />
          </div>
        </div>
        <div className="flex justify-between text-xs" style={{ color: '#9CA3AF' }}>
          <span>Analizando…</span>
          <span className="font-semibold" style={{ color: '#1D9E75' }}>{progreso}%</span>
        </div>

        {/* Pasos */}
        <div className="mt-5 space-y-1.5">
          {PASOS.map((paso, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                   style={{
                     background: i < pasoActual ? '#1D9E75' : i === pasoActual ? '#E1F5EE' : '#F3F4F6',
                     border: i === pasoActual ? '2px solid #1D9E75' : 'none',
                   }}>
                {i < pasoActual && (
                  <svg width="8" height="8" viewBox="0 0 8 8">
                    <path d="M1 4 L3 6 L7 2" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  </svg>
                )}
                {i === pasoActual && (
                  <div className="w-2 h-2 rounded-full" style={{ background: '#1D9E75', animation: 'pulse 1s infinite' }} />
                )}
              </div>
              <span style={{
                color: i <= pasoActual ? '#085041' : '#9CA3AF',
                fontWeight: i === pasoActual ? 600 : 400,
              }}>
                {paso.texto}
              </span>
            </div>
          ))}
        </div>

        {/* Nota prototipo */}
        <p className="mt-5 text-center text-xs" style={{ color: '#9CA3AF' }}>
          Simulación de análisis visual · No utiliza IA real en este prototipo
        </p>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
      `}</style>
    </div>
  )
}
