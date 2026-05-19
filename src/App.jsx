// App.jsx – Controlador principal de flujo de CultiViT
import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Landing from './components/Landing'
import UploadAnalysis from './components/UploadAnalysis'
import ProcessingModal from './components/ProcessingModal'
import ReportResult from './components/ReportResult'
import HistoryPanel from './components/HistoryPanel'
import { detectSimulatedCrop, generateFakeDiagnosis } from './utils/fakeDiagnosis'
import { saveAnalysis } from './utils/storage'

// Vistas posibles: 'landing' | 'nuevo' | 'procesando' | 'resultado' | 'historial'
const VISTAS = {
  LANDING:    'landing',
  NUEVO:      'nuevo',
  PROCESANDO: 'procesando',
  RESULTADO:  'resultado',
  HISTORIAL:  'historial',
}

export default function App() {
  const [vista, setVista] = useState(VISTAS.LANDING)
  const [datosPendientes, setDatosPendientes] = useState(null)  // datos del form mientras procesa
  const [analisisActual, setAnalisisActual] = useState(null)    // análisis completo para el reporte

  // ── Iniciar análisis: guardar datos y pasar a procesamiento ─
  const handleAnalizar = useCallback((datos) => {
    setDatosPendientes(datos)
    setVista(VISTAS.PROCESANDO)
  }, [])

  // ── Procesamiento completo: generar diagnóstico y guardar ──
  const handleProcesamientoCompleto = useCallback(() => {
    if (!datosPendientes) return

    const cultivoDetectado = detectSimulatedCrop(datosPendientes.imagenNombre)
    const diagnostico = generateFakeDiagnosis(cultivoDetectado)
    const analisis = {
      ...datosPendientes,
      cultivo: cultivoDetectado,
      ubicacion: '',
      observaciones: '',
      deteccionCultivo: 'Detección automática simulada a partir de la imagen cargada.',
      fecha: new Date().toISOString(),
      diagnostico,
    }

    // Guardar en historial
    saveAnalysis(analisis)
    setAnalisisActual(analisis)
    setDatosPendientes(null)
    setVista(VISTAS.RESULTADO)
  }, [datosPendientes])

  // ── Ver reporte desde historial ─────────────────────────────
  const handleVerReporteHistorial = useCallback((item) => {
    setAnalisisActual(item)
    setVista(VISTAS.RESULTADO)
  }, [])

  // ── Navegación ──────────────────────────────────────────────
  const irALanding       = () => setVista(VISTAS.LANDING)
  const irANuevo         = () => setVista(VISTAS.NUEVO)
  const irAHistorial     = () => setVista(VISTAS.HISTORIAL)
  const irANuevoDesdeRes = () => { setAnalisisActual(null); setVista(VISTAS.NUEVO) }

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Navbar siempre visible */}
      <Navbar
        vista={vista}
        onInicio={irALanding}
        onNuevoAnalisis={irANuevo}
        onVerHistorial={irAHistorial}
      />

      {/* Contenido principal */}
      <div className="flex-1">
        {vista === VISTAS.LANDING && (
          <Landing
            onNuevoAnalisis={irANuevo}
            onVerHistorial={irAHistorial}
          />
        )}

        {vista === VISTAS.NUEVO && (
          <UploadAnalysis
            onAnalizar={handleAnalizar}
            onVolver={irALanding}
          />
        )}

        {vista === VISTAS.RESULTADO && analisisActual && (
          <ReportResult
            analysis={analisisActual}
            onNuevoAnalisis={irANuevoDesdeRes}
          />
        )}

        {vista === VISTAS.HISTORIAL && (
          <HistoryPanel
            onVerReporte={handleVerReporteHistorial}
            onNuevoAnalisis={irANuevo}
          />
        )}
      </div>

      {/* Modal de procesamiento (overlay sobre todo) */}
      {vista === VISTAS.PROCESANDO && (
        <ProcessingModal onComplete={handleProcesamientoCompleto} />
      )}
    </div>
  )
}
