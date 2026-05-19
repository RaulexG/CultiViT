// ============================================================
// storage.js – Manejo del historial en localStorage
// CultiViT – Prototipo demostrativo
// ============================================================

const STORAGE_KEY = 'cultivit_historial'

/**
 * Obtiene todos los análisis guardados.
 * @returns {Array} lista de análisis
 */
export function getAnalyses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/**
 * Guarda un nuevo análisis al inicio del historial.
 * @param {object} analysis – objeto completo del análisis
 * @returns {string} id generado
 */
export function saveAnalysis(analysis) {
  const analyses = getAnalyses()
  const id = `cv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  const record = { ...analysis, id, guardadoEn: new Date().toISOString() }
  analyses.unshift(record)
  // Máximo 20 registros en historial
  const trimmed = analyses.slice(0, 20)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
  return id
}

/**
 * Elimina un análisis individual por su id.
 * @param {string} id
 */
export function deleteAnalysis(id) {
  const analyses = getAnalyses().filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses))
}

/**
 * Elimina todos los análisis del historial.
 */
export function clearAnalyses() {
  localStorage.removeItem(STORAGE_KEY)
}
