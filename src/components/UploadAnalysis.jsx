// UploadAnalysis.jsx – Formulario de carga de imagen y datos del análisis
import { useState, useRef, useCallback } from 'react'
import { UploadCloud, ImagePlus, X, AlertCircle, Microscope, ScanSearch } from 'lucide-react'
import Logo from './Logo'

export default function UploadAnalysis({ onAnalizar, onVolver }) {
  const [imagen, setImagen] = useState(null)      // base64 data URL
  const [imagenNombre, setImagenNombre] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  // ── Procesar archivo ────────────────────────────────────────
  const procesarArchivo = useCallback((file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('El archivo seleccionado no es una imagen válida. Usa JPG, PNG o WebP.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('La imagen es muy grande. El tamaño máximo es 10 MB.')
      return
    }
    setError('')
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagen(e.target.result)
      setImagenNombre(file.name)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleFileChange = (e) => procesarArchivo(e.target.files[0])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    procesarArchivo(file)
  }, [procesarArchivo])

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true) }
  const handleDragLeave = () => setIsDragging(false)

  const quitarImagen = () => {
    setImagen(null)
    setImagenNombre('')
    if (inputRef.current) inputRef.current.value = ''
  }

  // ── Validar y enviar ────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!imagen) {
      setError('Por favor carga una imagen del cultivo antes de continuar.')
      return
    }
    setError('')
    onAnalizar({ imagen, imagenNombre })
  }

  return (
    <main className="min-h-screen py-10 px-4" style={{ background: '#E1F5EE' }}>
      <div className="max-w-2xl mx-auto">

        {/* Encabezado */}
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <Logo variant="icon" size="md" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: '#04342C' }}>
            Nuevo análisis de cultivo
          </h1>
          <p className="text-sm" style={{ color: '#085041' }}>
            Carga una imagen y el sistema simulará la detección del cultivo y el diagnóstico preliminar automáticamente.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ── Zona de carga de imagen ── */}
          <div className="bg-white rounded-2xl shadow-sm p-6" style={{ border: '1px solid #9FE1CB' }}>
            <label className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: '#04342C' }}>
              <ImagePlus size={16} style={{ color: '#1D9E75' }} />
              Imagen del cultivo <span style={{ color: '#1D9E75' }}>*</span>
            </label>

            {!imagen ? (
              <div
                onClick={() => inputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all"
                style={{
                  borderColor: isDragging ? '#1D9E75' : '#9FE1CB',
                  background: isDragging ? '#E1F5EE' : '#F9FFFE',
                }}
              >
                <UploadCloud size={40} className="mx-auto mb-3" style={{ color: isDragging ? '#1D9E75' : '#9FE1CB' }} />
                <p className="font-medium text-sm mb-1" style={{ color: '#085041' }}>
                  Arrastra tu imagen aquí o haz clic para seleccionar
                </p>
                <p className="text-xs" style={{ color: '#6B7280' }}>
                  JPG, PNG o WebP · Máximo 10 MB
                </p>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={imagen}
                  alt="Vista previa del cultivo"
                  className="w-full max-h-64 object-contain rounded-xl"
                  style={{ background: '#F9FFFE', border: '1px solid #E1F5EE' }}
                />
                <button
                  type="button"
                  onClick={quitarImagen}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                  style={{ background: '#04342C', color: '#ffffff' }}
                  title="Quitar imagen"
                >
                  <X size={14} />
                </button>
                <p className="mt-2 text-xs font-medium truncate" style={{ color: '#085041' }}>
                  ✓ {imagenNombre}
                </p>
              </div>
            )}

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* ── Procesamiento automático ── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4" style={{ border: '1px solid #9FE1CB' }}>
            <h2 className="text-sm font-semibold" style={{ color: '#04342C' }}>Análisis automático simulado</h2>
            <div className="rounded-xl p-4" style={{ background: '#F9FFFE', border: '1px solid #E1F5EE' }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#E1F5EE' }}>
                  <ScanSearch size={18} style={{ color: '#1D9E75' }} />
                </div>
                <div className="space-y-2 text-sm" style={{ color: '#085041' }}>
                  <p className="font-semibold" style={{ color: '#04342C' }}>
                    El sistema simulará el flujo completo sin capturar datos manuales.
                  </p>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    <li>1. Detectar cultivo a partir de la imagen cargada.</li>
                    <li>2. Ejecutar procesamiento visual simulado.</li>
                    <li>3. Generar diagnóstico preliminar y reporte técnico.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ── Error ── */}
          {error && (
            <div className="flex items-start gap-2 px-4 py-3 rounded-xl text-sm"
                 style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626' }}>
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {/* ── Nota de prototipo ── */}
          <div className="px-4 py-3 rounded-xl text-xs leading-relaxed"
               style={{ background: '#E1F5EE', border: '1px solid #9FE1CB', color: '#085041' }}>
            <strong>Nota:</strong> Este prototipo simula el análisis visual y la detección automática del cultivo.
            La integración real del modelo Vision Transformer corresponde a una etapa posterior del proyecto de investigación.
          </div>

          {/* ── Botones ── */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onVolver}
              className="flex-1 py-3 rounded-xl text-sm font-semibold transition-colors"
              style={{ border: '1.5px solid #1D9E75', color: '#1D9E75', background: 'transparent' }}
              onMouseEnter={e => e.currentTarget.style.background = '#E1F5EE'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
              style={{ background: '#1D9E75', color: '#ffffff' }}
              onMouseEnter={e => e.currentTarget.style.background = '#085041'}
              onMouseLeave={e => e.currentTarget.style.background = '#1D9E75'}
            >
              <Microscope size={16} />
              Analizar imagen
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
