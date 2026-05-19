// Landing.jsx – Pantalla principal de CultiViT
import { Zap, BarChart2, FileText, Users, ArrowRight, Clock, ChevronRight } from 'lucide-react'

const BENEFICIOS = [
  {
    icon: Zap,
    titulo: 'Análisis preliminar rápido',
    desc: 'Carga una imagen del cultivo y obtén un diagnóstico simulado en segundos, sin herramientas especializadas.',
  },
  {
    icon: BarChart2,
    titulo: 'Reducción de diagnósticos subjetivos',
    desc: 'Estandariza el proceso de identificación visual con un análisis sistemático y reproducible.',
  },
  {
    icon: FileText,
    titulo: 'Reportes técnicos claros',
    desc: 'Genera reportes descargables en PDF listos para compartir con técnicos o responsables del cultivo.',
  },
  {
    icon: Users,
    titulo: 'Apoyo a productores y personal técnico',
    desc: 'Diseñado para ser accesible a productores sin formación técnica avanzada, como herramienta de apoyo.',
  },
]

export default function Landing({ onNuevoAnalisis, onVerHistorial }) {
  return (
    <main className="min-h-screen" style={{ background: '#E1F5EE' }}>

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #04342C 0%, #085041 60%, #1D9E75 100%)' }}
      >
        {/* Decoración fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full border-2 border-white" />
          <div className="absolute top-32 right-32 w-32 h-32 rounded-full border border-white" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full" style={{ background: '#1D9E75', opacity: 0.3 }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Texto hero */}
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
                    style={{ background: 'rgba(93,202,165,0.2)', color: '#5DCAA5', border: '1px solid #5DCAA5' }}>
                Prototipo funcional · Exposición académica
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5 text-white">
                De una imagen del cultivo a un{' '}
                <span style={{ color: '#5DCAA5' }}>reporte técnico</span>{' '}
                en segundos
              </h1>

              <p className="text-base sm:text-lg mb-8 leading-relaxed" style={{ color: '#9FE1CB' }}>
                Prototipo funcional para simular el análisis preliminar del estado de salud de
                cultivos mediante imágenes y generación automática de reportes técnicos.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={onNuevoAnalisis}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base transition-all shadow-lg hover:shadow-xl active:scale-95"
                  style={{ background: '#1D9E75', color: '#ffffff' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#5DCAA5'}
                  onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
                >
                  <ArrowRight size={18} />
                  Nuevo análisis
                </button>

                <button
                  onClick={onVerHistorial}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base transition-all hover:bg-white/10"
                  style={{ border: '1.5px solid #5DCAA5', color: '#5DCAA5' }}
                >
                  <Clock size={18} />
                  Ver historial
                </button>
              </div>
            </div>

            {/* Mockup visual */}
            <div className="hidden lg:flex justify-center">
              <MockupCard />
            </div>
          </div>
        </div>
      </section>

      {/* ── Beneficios ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#04342C' }}>
            ¿Qué ofrece CultiViT?
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#085041' }}>
            Un flujo completo de análisis visual agrícola, desde la carga de imagen hasta el reporte descargable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFICIOS.map(({ icon: Icon, titulo, desc }) => (
            <div
              key={titulo}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border"
              style={{ borderColor: '#E1F5EE' }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                   style={{ background: '#E1F5EE' }}>
                <Icon size={22} style={{ color: '#1D9E75' }} />
              </div>
              <h3 className="font-semibold text-sm mb-2" style={{ color: '#04342C' }}>{titulo}</h3>
              <p className="text-xs leading-relaxed" style={{ color: '#6B7280' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Flujo del proceso ── */}
      <section className="py-12 sm:py-16" style={{ background: '#ffffff' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-10" style={{ color: '#04342C' }}>
            Flujo del análisis
          </h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-4 sm:gap-0">
            {['Carga imagen del cultivo', 'Captura datos básicos', 'Análisis visual simulado', 'Reporte técnico PDF'].map((paso, i) => (
              <div key={paso} className="flex sm:flex-col items-center gap-3 sm:gap-2 flex-1">
                <div className="flex items-center gap-3 sm:flex-col sm:gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                       style={{ background: '#1D9E75', color: '#ffffff' }}>
                    {i + 1}
                  </div>
                  <p className="text-sm font-medium text-center" style={{ color: '#085041' }}>{paso}</p>
                </div>
                {i < 3 && (
                  <ChevronRight size={18} className="hidden sm:block shrink-0 mx-auto" style={{ color: '#9FE1CB' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="py-14 sm:py-16 text-center" style={{ background: '#E1F5EE' }}>
        <h2 className="text-xl sm:text-2xl font-bold mb-3" style={{ color: '#04342C' }}>
          ¿Listo para analizar tu cultivo?
        </h2>
        <p className="text-sm mb-7" style={{ color: '#085041' }}>
          Carga una imagen y obtén tu diagnóstico preliminar simulado ahora.
        </p>
        <button
          onClick={onNuevoAnalisis}
          className="px-8 py-3 rounded-xl font-semibold text-base transition-all shadow-md hover:shadow-lg active:scale-95"
          style={{ background: '#1D9E75', color: '#ffffff' }}
          onMouseEnter={e => e.currentTarget.style.background = '#085041'}
          onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
        >
          Iniciar análisis
        </button>
      </section>

      {/* Pie de prototipo */}
      <footer className="py-5 text-center text-xs" style={{ background: '#04342C', color: '#5DCAA5' }}>
        CultiViT · Prototipo demostrativo · Los resultados son simulados y no sustituyen la valoración de un especialista agrícola.
      </footer>
    </main>
  )
}

// ── Mockup decorativo ──────────────────────────────────────────────────────
function MockupCard() {
  return (
    <div className="relative w-80">
      {/* Tarjeta principal */}
      <div className="rounded-2xl overflow-hidden shadow-2xl"
           style={{ background: '#ffffff', border: '1px solid #9FE1CB' }}>
        {/* Header tarjeta */}
        <div className="px-4 py-3 flex items-center gap-2" style={{ background: '#085041' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className="text-xs ml-2 font-mono" style={{ color: '#9FE1CB' }}>CultiViT · análisis</span>
        </div>

        {/* Imagen simulada */}
        <div className="m-3 rounded-xl h-32 flex items-center justify-center relative overflow-hidden"
             style={{ background: 'linear-gradient(135deg, #1D9E75, #085041)' }}>
          <svg width="80" height="80" viewBox="0 0 90 90" opacity="0.3">
            <path d="M45 70 C30 58 16 44 25 24 C34 5 64 10 67 32 C70 54 60 63 45 70Z" fill="white"/>
          </svg>
          <div className="absolute bottom-2 left-2 right-2">
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.2)' }}>
              <div className="h-full rounded-full" style={{ width: '75%', background: '#5DCAA5' }} />
            </div>
          </div>
        </div>

        {/* Diagnóstico simulado */}
        <div className="px-4 pb-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: '#04342C' }}>Diagnóstico simulado</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: '#E1F5EE', color: '#1D9E75' }}>87%</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: '#085041' }}>
            Posible presencia de enfermedad foliar
          </p>
          <div className="flex gap-2 pt-1">
            <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ background: '#FEF9C3', color: '#854D0E' }}>Riesgo Medio</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ background: '#DCFCE7', color: '#166534' }}>Tomate</span>
          </div>
          <button className="w-full mt-2 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: '#1D9E75', color: '#ffffff' }}>
            Descargar reporte PDF
          </button>
        </div>
      </div>

      {/* Badge flotante */}
      <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg"
           style={{ background: '#5DCAA5', color: '#04342C' }}>
        ✓ Análisis completado
      </div>
    </div>
  )
}
