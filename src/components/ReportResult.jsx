// ReportResult.jsx – Pantalla de resultado y reporte técnico preliminar
import { useState } from 'react'
import { Download, PlusCircle, CheckCircle, AlertTriangle, XCircle, Leaf, Calendar, Shield, TrendingUp, ListChecks, BookOpen, ScanSearch, Sprout, ThermometerSun, Mountain, Droplets, FlaskConical, ClipboardList } from 'lucide-react'
import { generateReportPdf } from '../utils/pdfGenerator'
import { getCropLabel, getCropTechnicalProfile } from '../utils/fakeDiagnosis'

function RiesgoBadge({ riesgo }) {
  const estilos = {
    'Bajo':  { bg: '#DCFCE7', color: '#166534', icon: CheckCircle,   label: 'Riesgo Bajo' },
    'Medio': { bg: '#FEF9C3', color: '#854D0E', icon: AlertTriangle,  label: 'Riesgo Medio' },
    'Alto':  { bg: '#FEE2E2', color: '#991B1B', icon: XCircle,        label: 'Riesgo Alto' },
  }
  const e = estilos[riesgo] || estilos['Bajo']
  const Icon = e.icon
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ background: e.bg, color: e.color }}>
      <Icon size={13} />
      {e.label}
    </span>
  )
}

function formatFecha(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

export default function ReportResult({ analysis, onNuevoAnalisis }) {
  const [descargando, setDescargando] = useState(false)
  const { imagen, cultivo, fecha, diagnostico, deteccionCultivo } = analysis

  const handleDescargar = async () => {
    setDescargando(true)
    try {
      await generateReportPdf(analysis)
    } catch (err) {
      console.error('Error al generar PDF:', err)
      alert('Hubo un problema al generar el PDF. Intenta de nuevo.')
    } finally {
      setDescargando(false)
    }
  }

  const cultivoLabel = getCropLabel(cultivo)
  const profile = getCropTechnicalProfile(cultivo)

  return (
    <main className="min-h-screen py-10 px-4" style={{ background: '#E1F5EE' }}>
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Encabezado del reporte */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid #9FE1CB' }}>
          <div className="px-6 py-5" style={{ background: 'linear-gradient(135deg, #04342C, #085041)' }}>
            <p className="text-xs font-semibold mb-1 tracking-widest uppercase" style={{ color: '#5DCAA5' }}>
              CultiViT · Prototipo demostrativo
            </p>
            <h1 className="text-xl font-bold text-white mb-1">Reporte técnico preliminar</h1>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#9FE1CB' }}>
              <Calendar size={12} />
              {formatFecha(fecha)}
            </div>
          </div>

          {/* Metadatos */}
          <div className="px-6 py-4 grid gap-3 sm:grid-cols-2">
            <MetaDato icon={Leaf} label="Cultivo detectado" valor={cultivoLabel} />
            <MetaDato
              icon={ScanSearch}
              label="Origen del dato"
              valor={deteccionCultivo || 'Detección automática simulada'}
            />
          </div>
        </div>

        {/* Imagen analizada */}
        {imagen && (
          <div className="bg-white rounded-2xl shadow-sm p-5" style={{ border: '1px solid #9FE1CB' }}>
            <h2 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: '#04342C' }}>
              <BookOpen size={13} style={{ color: '#1D9E75' }} />
              Imagen analizada
            </h2>
            <img
              src={imagen}
              alt="Imagen del cultivo analizado"
              className="w-full max-h-56 object-contain rounded-xl"
              style={{ background: '#F9FFFE', border: '1px solid #E1F5EE' }}
            />
          </div>
        )}

        {/* Diagnóstico principal */}
        <div className="bg-white rounded-2xl shadow-sm p-6" style={{ border: '1px solid #9FE1CB' }}>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xs font-semibold mb-1" style={{ color: '#6B7280' }}>DIAGNÓSTICO PRELIMINAR</h2>
              <p className="text-base font-bold" style={{ color: '#04342C' }}>{diagnostico?.diagnostico}</p>
              <p className="text-sm leading-relaxed mt-2" style={{ color: '#085041' }}>
                {diagnostico?.resumenSalud}
              </p>
            </div>
            <RiesgoBadge riesgo={diagnostico?.riesgo} />
          </div>

          {/* Confianza simulada */}
          <div className="flex items-center gap-3 p-3 rounded-xl mb-1" style={{ background: '#E1F5EE' }}>
            <TrendingUp size={18} style={{ color: '#1D9E75' }} />
            <div>
              <p className="text-xs" style={{ color: '#085041' }}>Confianza simulada del modelo</p>
              <p className="text-xl font-bold" style={{ color: '#1D9E75' }}>{diagnostico?.confianza}</p>
            </div>
            <div className="flex-1 ml-2">
              <div className="h-2 rounded-full overflow-hidden" style={{ background: '#9FE1CB' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: diagnostico?.confianza,
                    background: 'linear-gradient(90deg, #1D9E75, #5DCAA5)',
                    transition: 'width 1s ease',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <MiniDato label="Prioridad de manejo" valor={diagnostico?.prioridadManejo} />
            <MiniDato label="Estado reportado" valor="Salud preliminar basada en análisis visual simulado" />
          </div>
        </div>

        {/* Patrones observados */}
        <div className="bg-white rounded-2xl shadow-sm p-6" style={{ border: '1px solid #9FE1CB' }}>
          <h2 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: '#04342C' }}>
            <ListChecks size={14} style={{ color: '#1D9E75' }} />
            PATRONES OBSERVADOS
          </h2>
          <ul className="space-y-2">
            {diagnostico?.patrones.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: '#085041' }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold"
                      style={{ background: '#E1F5EE', color: '#1D9E75' }}>
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Recomendación técnica */}
        <div className="rounded-2xl p-6" style={{ background: '#04342C' }}>
          <h2 className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: '#5DCAA5' }}>
            <Shield size={13} />
            RECOMENDACIÓN TÉCNICA
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: '#9FE1CB' }}>
            {diagnostico?.recomendacion}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6" style={{ border: '1px solid #9FE1CB' }}>
          <h2 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: '#04342C' }}>
            <ClipboardList size={14} style={{ color: '#1D9E75' }} />
            ACCIONES INMEDIATAS SUGERIDAS
          </h2>
          <ul className="space-y-2">
            {diagnostico?.accionesInmediatas?.map((accion, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm" style={{ color: '#085041' }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold"
                      style={{ background: '#E1F5EE', color: '#1D9E75' }}>
                  {index + 1}
                </span>
                {accion}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6" style={{ border: '1px solid #9FE1CB' }}>
          <h2 className="text-xs font-semibold mb-4 flex items-center gap-1.5" style={{ color: '#04342C' }}>
            <Sprout size={14} style={{ color: '#1D9E75' }} />
            CONDICIONES RECOMENDADAS DEL CULTIVO
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <MetaDato icon={Sprout} label="Suelo recomendado" valor={profile.suelo} />
            <MetaDato icon={FlaskConical} label="pH sugerido" valor={profile.ph} />
            <MetaDato icon={ThermometerSun} label="Clima y temperatura" valor={`${profile.clima} · ${profile.temperatura}`} />
            <MetaDato icon={Mountain} label="Altitud de referencia" valor={profile.altitud} />
            <MetaDato icon={Droplets} label="Humedad / riego" valor={profile.humedad} />
            <MetaDato icon={Leaf} label="Manejo recomendado" valor={profile.manejo} />
          </div>
          <div className="mt-4 rounded-xl p-4" style={{ background: '#F9FFFE', border: '1px solid #E1F5EE' }}>
            <p className="text-xs font-semibold mb-1" style={{ color: '#04342C' }}>Nutrición orientativa</p>
            <p className="text-sm leading-relaxed" style={{ color: '#085041' }}>{profile.nutricion}</p>
          </div>
        </div>

        {/* Nota de validación */}
        <div className="rounded-2xl p-4 text-xs leading-relaxed"
             style={{ background: '#FEF9C3', border: '1px solid #FDE68A', color: '#854D0E' }}>
          <strong>⚠ Nota de validación:</strong> {diagnostico?.nota}
        </div>

        {/* Advertencia prototipo */}
        <div className="rounded-xl p-3 text-xs text-center" style={{ background: '#E1F5EE', color: '#6B7280' }}>
          {diagnostico?.advertencia}
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-3 pb-4">
          <button
            onClick={onNuevoAnalisis}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all"
            style={{ border: '1.5px solid #1D9E75', color: '#1D9E75', background: '#ffffff' }}
            onMouseEnter={e => e.currentTarget.style.background = '#E1F5EE'}
            onMouseLeave={e => e.currentTarget.style.background = '#ffffff'}
          >
            <PlusCircle size={16} />
            Nuevo análisis
          </button>

          <button
            onClick={handleDescargar}
            disabled={descargando}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95 disabled:opacity-70"
            style={{ background: '#1D9E75', color: '#ffffff' }}
            onMouseEnter={e => !descargando && (e.currentTarget.style.background = '#085041')}
            onMouseLeave={e => !descargando && (e.currentTarget.style.background = '#1D9E75')}
          >
            <Download size={16} />
            {descargando ? 'Generando PDF…' : 'Descargar reporte PDF'}
          </button>
        </div>
      </div>
    </main>
  )
}

function MetaDato({ icon: Icon, label, valor }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={14} className="shrink-0 mt-0.5" style={{ color: '#1D9E75' }} />
      <div>
        <p className="text-xs" style={{ color: '#9CA3AF' }}>{label}</p>
        <p className="text-sm font-medium" style={{ color: '#04342C' }}>{valor}</p>
      </div>
    </div>
  )
}

function MiniDato({ label, valor }) {
  return (
    <div className="rounded-xl p-3" style={{ background: '#F9FFFE', border: '1px solid #E1F5EE' }}>
      <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>{label}</p>
      <p className="text-sm font-medium" style={{ color: '#04342C' }}>{valor}</p>
    </div>
  )
}
