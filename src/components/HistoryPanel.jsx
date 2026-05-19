// HistoryPanel.jsx – Panel de historial de análisis guardados en localStorage
import { useState, useEffect } from 'react'
import { Trash2, Eye, Clock, AlertTriangle, CheckCircle, XCircle, Leaf, PlusCircle, Archive } from 'lucide-react'
import { getAnalyses, deleteAnalysis, clearAnalyses } from '../utils/storage'

function RiesgoPill({ riesgo }) {
  const e = {
    'Bajo':  { bg: '#DCFCE7', color: '#166534', icon: CheckCircle },
    'Medio': { bg: '#FEF9C3', color: '#854D0E', icon: AlertTriangle },
    'Alto':  { bg: '#FEE2E2', color: '#991B1B', icon: XCircle },
  }[riesgo] || { bg: '#F3F4F6', color: '#6B7280', icon: CheckCircle }
  const Icon = e.icon
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{ background: e.bg, color: e.color }}>
      <Icon size={10} />
      {riesgo}
    </span>
  )
}

function formatFecha(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('es-MX', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

const CULTIVOS_LABEL = {
  tomate: 'Tomate', maiz: 'Maíz', chile: 'Chile',
  frijol: 'Frijol', cafe: 'Café', otro: 'Otro',
}

export default function HistoryPanel({ onVerReporte, onNuevoAnalisis }) {
  const [analisis, setAnalisis] = useState([])
  const [confirmandoBorrarTodo, setConfirmandoBorrarTodo] = useState(false)

  useEffect(() => {
    setAnalisis(getAnalyses())
  }, [])

  const handleEliminar = (id) => {
    deleteAnalysis(id)
    setAnalisis(getAnalyses())
  }

  const handleLimpiarHistorial = () => {
    clearAnalyses()
    setAnalisis([])
    setConfirmandoBorrarTodo(false)
  }

  return (
    <main className="min-h-screen py-10 px-4" style={{ background: '#E1F5EE' }}>
      <div className="max-w-2xl mx-auto">

        {/* Encabezado */}
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: '#04342C' }}>
              Historial de análisis
            </h1>
            <p className="text-sm" style={{ color: '#085041' }}>
              {analisis.length > 0
                ? `${analisis.length} análisis guardado${analisis.length !== 1 ? 's' : ''} en este dispositivo`
                : 'Sin análisis registrados aún'}
            </p>
          </div>
          {analisis.length > 0 && (
            <button
              onClick={onNuevoAnalisis}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-all active:scale-95"
              style={{ background: '#1D9E75', color: '#ffffff' }}
              onMouseEnter={e => e.currentTarget.style.background = '#085041'}
              onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
            >
              <PlusCircle size={14} />
              Nuevo
            </button>
          )}
        </div>

        {/* Estado vacío */}
        {analisis.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                 style={{ background: '#9FE1CB' }}>
              <Archive size={34} style={{ color: '#085041' }} />
            </div>
            <p className="text-base font-semibold mb-2" style={{ color: '#04342C' }}>
              Aún no hay análisis registrados
            </p>
            <p className="text-sm mb-7" style={{ color: '#085041' }}>
              Los análisis que realices aparecerán aquí guardados localmente.
            </p>
            <button
              onClick={onNuevoAnalisis}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold shadow-md transition-all active:scale-95"
              style={{ background: '#1D9E75', color: '#ffffff' }}
              onMouseEnter={e => e.currentTarget.style.background = '#085041'}
              onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
            >
              <PlusCircle size={16} />
              Iniciar primer análisis
            </button>
          </div>
        )}

        {/* Lista de análisis */}
        {analisis.length > 0 && (
          <div className="space-y-4">
            {analisis.map((item) => (
              <AnalisisCard
                key={item.id}
                item={item}
                onVer={() => onVerReporte(item)}
                onEliminar={() => handleEliminar(item.id)}
              />
            ))}

            {/* Limpiar historial */}
            <div className="pt-4 border-t" style={{ borderColor: '#9FE1CB' }}>
              {!confirmandoBorrarTodo ? (
                <button
                  onClick={() => setConfirmandoBorrarTodo(true)}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition-colors"
                  style={{ color: '#DC2626' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <Trash2 size={13} />
                  Limpiar todo el historial
                </button>
              ) : (
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl"
                     style={{ background: '#FEE2E2', border: '1px solid #FECACA' }}>
                  <p className="text-xs flex-1" style={{ color: '#991B1B' }}>
                    ¿Eliminar todos los {analisis.length} análisis? Esta acción no se puede deshacer.
                  </p>
                  <button
                    onClick={handleLimpiarHistorial}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: '#DC2626', color: '#ffffff' }}
                  >
                    Eliminar todo
                  </button>
                  <button
                    onClick={() => setConfirmandoBorrarTodo(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: '#ffffff', color: '#374151', border: '1px solid #D1D5DB' }}
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

// ── Tarjeta individual ────────────────────────────────────────────────────
function AnalisisCard({ item, onVer, onEliminar }) {
  const [confirmando, setConfirmando] = useState(false)
  const cultivoLabel = CULTIVOS_LABEL[item.cultivo] || item.cultivo || 'Cultivo'

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid #9FE1CB' }}>
      <div className="flex gap-4 p-4">
        {/* Miniatura */}
        <div className="shrink-0">
          {item.imagen ? (
            <img
              src={item.imagen}
              alt="miniatura"
              className="w-16 h-16 rounded-xl object-cover"
              style={{ border: '1px solid #E1F5EE' }}
            />
          ) : (
            <div className="w-16 h-16 rounded-xl flex items-center justify-center"
                 style={{ background: '#E1F5EE' }}>
              <Leaf size={24} style={{ color: '#1D9E75' }} />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-sm font-semibold truncate" style={{ color: '#04342C' }}>
              {item.diagnostico?.diagnostico || 'Diagnóstico no disponible'}
            </p>
            <RiesgoPill riesgo={item.diagnostico?.riesgo} />
          </div>

          <div className="flex flex-wrap gap-2 text-xs mb-2" style={{ color: '#6B7280' }}>
            <span className="flex items-center gap-1">
              <Leaf size={11} style={{ color: '#1D9E75' }} />
              {cultivoLabel}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {formatFecha(item.fecha)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: '#E1F5EE', color: '#1D9E75' }}>
              Confianza: {item.diagnostico?.confianza}
            </span>
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="flex gap-px border-t" style={{ borderColor: '#E1F5EE' }}>
        <button
          onClick={onVer}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold transition-colors"
          style={{ color: '#1D9E75' }}
          onMouseEnter={e => e.currentTarget.style.background = '#E1F5EE'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <Eye size={13} />
          Ver reporte
        </button>

        <div className="w-px" style={{ background: '#E1F5EE' }} />

        {!confirmando ? (
          <button
            onClick={() => setConfirmando(true)}
            className="px-4 py-2.5 flex items-center justify-center transition-colors"
            style={{ color: '#9CA3AF' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FEE2E2'; e.currentTarget.style.color = '#DC2626' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9CA3AF' }}
            title="Eliminar"
          >
            <Trash2 size={14} />
          </button>
        ) : (
          <div className="flex gap-1 px-2 items-center">
            <button
              onClick={onEliminar}
              className="px-2 py-1 rounded text-xs font-semibold"
              style={{ background: '#DC2626', color: '#ffffff' }}
            >
              Eliminar
            </button>
            <button
              onClick={() => setConfirmando(false)}
              className="px-2 py-1 rounded text-xs"
              style={{ color: '#6B7280' }}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
