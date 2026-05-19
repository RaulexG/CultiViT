// ============================================================
// fakeDiagnosis.js – Generador de diagnósticos simulados
// CultiViT – Prototipo demostrativo (sin IA real)
// ============================================================

const SCENARIOS = [
  {
    id: 'foliar',
    diagnostico: 'Posible presencia de enfermedad foliar',
    riesgo: 'Medio',
    confianzaMin: 80,
    confianzaMax: 90,
    patrones: [
      'Manchas irregulares en hojas',
      'Cambio de coloración en tejido foliar',
      'Posible deterioro del tejido vegetal',
      'Distribución visual anómala en la superficie foliar',
    ],
    recomendacion:
      'Realizar inspección física del cultivo, aislar plantas con síntomas visibles y consultar con personal técnico antes de aplicar tratamientos.',
  },
  {
    id: 'plaga',
    diagnostico: 'Posible presencia de plaga en etapa inicial',
    riesgo: 'Alto',
    confianzaMin: 85,
    confianzaMax: 94,
    patrones: [
      'Daño irregular en bordes de hoja',
      'Zonas con pérdida de tejido vegetal',
      'Patrón compatible con afectación por insectos',
      'Presencia de marcas características de actividad de plaga',
    ],
    recomendacion:
      'Revisar el envés de las hojas, aislar plantas afectadas y solicitar valoración técnica especializada de forma urgente.',
  },
  {
    id: 'estres',
    diagnostico: 'Posible estrés hídrico o nutricional',
    riesgo: 'Medio',
    confianzaMin: 75,
    confianzaMax: 88,
    patrones: [
      'Decoloración parcial en zona foliar',
      'Marchitez visible en bordes',
      'Textura foliar alterada respecto a lo esperado',
      'Signos de deficiencia en distribución de clorofila',
    ],
    recomendacion:
      'Verificar condiciones de riego, fertilización y exposición solar del cultivo. Revisar disponibilidad de nutrientes esenciales.',
  },
  {
    id: 'sano',
    diagnostico: 'No se observan signos críticos en la imagen',
    riesgo: 'Bajo',
    confianzaMin: 78,
    confianzaMax: 90,
    patrones: [
      'Coloración uniforme y consistente',
      'Forma foliar conservada sin deformaciones',
      'Sin manchas críticas visibles',
      'Distribución visual dentro de parámetros normales',
    ],
    recomendacion:
      'Continuar monitoreo preventivo y mantener registro fotográfico periódico del cultivo para detectar cambios a tiempo.',
  },
]

// Pesos por cultivo para sesgar ligeramente el resultado (hace la simulación más realista)
const CROP_WEIGHTS = {
  tomate:  [0.35, 0.25, 0.2,  0.2 ],
  maiz:    [0.2,  0.3,  0.25, 0.25],
  chile:   [0.3,  0.3,  0.2,  0.2 ],
  frijol:  [0.25, 0.2,  0.3,  0.25],
  cafe:    [0.3,  0.25, 0.2,  0.25],
  otro:    [0.25, 0.25, 0.25, 0.25],
}

const CROP_LABELS = {
  tomate: 'Tomate',
  maiz: 'Maíz',
  chile: 'Chile',
  frijol: 'Frijol',
  cafe: 'Café',
  otro: 'Otro',
}

const CROP_PROFILES = {
  tomate: {
    suelo: 'Franco a franco-arenoso, profundo, con buen drenaje y alto contenido de materia orgánica.',
    ph: '6.0 a 6.8',
    clima: 'Templado a cálido, con buena ventilación y baja humedad persistente.',
    temperatura: '18 a 28 °C',
    altitud: '0 a 2,000 msnm',
    humedad: 'Humedad moderada, evitando encharcamientos y condensación prolongada.',
    manejo: 'Monitorear humedad foliar, tutorado y ventilación para reducir presión de enfermedades.',
    nutricion: 'Requiere buen suministro de nitrógeno, fósforo, potasio, calcio y magnesio.',
  },
  maiz: {
    suelo: 'Franco, franco-limoso o franco-arcilloso, profundo y con buena capacidad de retención de agua.',
    ph: '5.8 a 7.2',
    clima: 'Cálido subhúmedo a templado, con buena radiación solar.',
    temperatura: '18 a 32 °C',
    altitud: '0 a 2,800 msnm',
    humedad: 'Demanda hídrica media a alta durante crecimiento vegetativo y floración.',
    manejo: 'Mantener control de malezas y revisar uniformidad del desarrollo en etapas tempranas.',
    nutricion: 'Alta demanda de nitrógeno y potasio; sensible a deficiencias de zinc en algunos suelos.',
  },
  chile: {
    suelo: 'Franco-arenoso o franco, suelto, aireado y con drenaje eficiente.',
    ph: '6.0 a 7.0',
    clima: 'Cálido a semicálido, sin heladas y con manejo cuidadoso de humedad.',
    temperatura: '20 a 30 °C',
    altitud: '0 a 2,000 msnm',
    humedad: 'Moderada, evitando exceso de agua en raíz y saturación ambiental.',
    manejo: 'Favorecer ventilación, revisar brotes tiernos y mantener sanidad del follaje.',
    nutricion: 'Responde bien a fertilización balanceada con nitrógeno, fósforo, potasio y calcio.',
  },
  frijol: {
    suelo: 'Franco a franco-arenoso, suelto, con buen drenaje y fertilidad media.',
    ph: '6.0 a 7.5',
    clima: 'Templado a cálido moderado, con lluvias bien distribuidas.',
    temperatura: '16 a 27 °C',
    altitud: '0 a 2,500 msnm',
    humedad: 'Moderada; el exceso de humedad favorece problemas sanitarios.',
    manejo: 'Evitar compactación, vigilar follaje en floración y reducir estrés hídrico en llenado de vaina.',
    nutricion: 'Demanda moderada; puede beneficiarse de fósforo y micronutrientes según análisis de suelo.',
  },
  cafe: {
    suelo: 'Franco o franco-arcilloso, profundo, rico en materia orgánica y con drenaje alto.',
    ph: '5.0 a 6.5',
    clima: 'Templado húmedo, con sombra regulada y buena distribución de lluvias.',
    temperatura: '18 a 24 °C',
    altitud: '600 a 1,800 msnm',
    humedad: 'Alta humedad ambiental con drenaje eficiente en suelo.',
    manejo: 'Regular sombra, renovar tejido vegetal afectado y vigilar hojas jóvenes y maduras.',
    nutricion: 'Requiere manejo constante de materia orgánica, nitrógeno, potasio y calcio.',
  },
  otro: {
    suelo: 'Suelo profundo, bien drenado y con contenido adecuado de materia orgánica.',
    ph: '6.0 a 7.0',
    clima: 'Condiciones templadas a cálidas, ajustadas al cultivo específico.',
    temperatura: '18 a 28 °C',
    altitud: 'Variable según especie',
    humedad: 'Humedad moderada y monitoreo constante para evitar estrés.',
    manejo: 'Ajustar manejo con base en observación de campo y validación técnica.',
    nutricion: 'Aplicar fertilización según diagnóstico de suelo y etapa fenológica.',
  },
}

function weightedRandom(weights) {
  const total = weights.reduce((a, b) => a + b, 0)
  let r = Math.random() * total
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i]
    if (r <= 0) return i
  }
  return weights.length - 1
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function normalizeText(value = '') {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function detectSimulatedCrop(fileName = '') {
  const normalized = normalizeText(fileName)

  if (normalized.includes('tomate') || normalized.includes('jitomate')) return 'tomate'
  if (normalized.includes('maiz') || normalized.includes('elote')) return 'maiz'
  if (normalized.includes('chile') || normalized.includes('aji')) return 'chile'
  if (normalized.includes('frijol')) return 'frijol'
  if (normalized.includes('cafe') || normalized.includes('cafeto')) return 'cafe'

  const availableCrops = ['tomate', 'maiz', 'chile', 'frijol', 'cafe']
  return availableCrops[randomInt(0, availableCrops.length - 1)]
}

export function getCropLabel(cropKey = 'otro') {
  return CROP_LABELS[cropKey] || cropKey
}

export function getCropTechnicalProfile(cropKey = 'otro') {
  return CROP_PROFILES[cropKey] || CROP_PROFILES.otro
}

function buildHealthSummary(scenarioId, cropLabel) {
  const summaries = {
    foliar: `La imagen presenta indicios compatibles con una alteración foliar en ${cropLabel}. El patrón visual sugiere afectación en tejido vegetal y requiere confirmación en campo para descartar evolución activa.`,
    plaga: `Se observan señales visuales compatibles con daño por plaga en ${cropLabel}. La distribución del deterioro sugiere una posible afectación inicial con riesgo de expansión si no se verifica oportunamente.`,
    estres: `La imagen sugiere un estado de estrés fisiológico en ${cropLabel}, posiblemente relacionado con agua, nutrición o manejo ambiental. El cultivo puede recuperarse si se corrigen oportunamente las condiciones predisponentes.`,
    sano: `El cultivo de ${cropLabel} no muestra signos críticos evidentes en la imagen analizada. Aun así, se recomienda mantener monitoreo preventivo para confirmar estabilidad sanitaria y fisiológica.`,
  }

  return summaries[scenarioId] || summaries.sano
}

function buildImmediateActions(scenarioId, cropLabel) {
  const actions = {
    foliar: [
      `Inspeccionar hojas bajas, medias y nuevas del ${cropLabel} para validar si las manchas progresan.`,
      'Separar o marcar plantas con síntomas visibles para facilitar seguimiento técnico.',
      'Evitar aplicaciones correctivas sin diagnóstico presencial o validación agronómica.',
    ],
    plaga: [
      `Revisar envés de hojas y brotes tiernos del ${cropLabel} para identificar presencia de insectos o daño activo.`,
      'Priorizar monitoreo diario en los sectores donde se observa mayor irregularidad visual.',
      'Implementar medidas de contención y consultar con personal técnico antes de intervenir.',
    ],
    estres: [
      `Verificar humedad del suelo, uniformidad de riego y respuesta general del ${cropLabel}.`,
      'Revisar coloración, vigor y posible desbalance nutricional en el lote.',
      'Comparar plantas afectadas con plantas sanas para ubicar el factor predisponente.',
    ],
    sano: [
      `Mantener monitoreo fotográfico periódico del ${cropLabel} para detectar cambios tempranos.`,
      'Conservar manejo preventivo de riego, nutrición y sanidad.',
      'Reforzar bitácora de campo para correlacionar futuras variaciones visuales.',
    ],
  }

  return actions[scenarioId] || actions.sano
}

function buildManagementPriority(riesgo) {
  if (riesgo === 'Alto') return 'Atención prioritaria en corto plazo'
  if (riesgo === 'Medio') return 'Seguimiento técnico recomendado'
  return 'Monitoreo preventivo'
}

/**
 * Genera un diagnóstico simulado basado en el cultivo.
 * @param {string} cultivo – clave del cultivo ('tomate', 'maiz', etc.)
 * @returns {object} – objeto con todos los campos del reporte
 */
export function generateFakeDiagnosis(cultivo = 'otro') {
  const key = cultivo.toLowerCase()
  const weights = CROP_WEIGHTS[key] || CROP_WEIGHTS['otro']
  const scenarioIndex = weightedRandom(weights)
  const scenario = SCENARIOS[scenarioIndex]
  const cropLabel = getCropLabel(key)

  const confianza = randomInt(scenario.confianzaMin, scenario.confianzaMax)

  return {
    escenario: scenario.id,
    diagnostico: scenario.diagnostico,
    riesgo: scenario.riesgo,
    confianza: `${confianza}%`,
    patrones: [...scenario.patrones],
    resumenSalud: buildHealthSummary(scenario.id, cropLabel),
    prioridadManejo: buildManagementPriority(scenario.riesgo),
    accionesInmediatas: buildImmediateActions(scenario.id, cropLabel),
    recomendacion: scenario.recomendacion,
    nota: 'El resultado es preliminar y debe validarse con un especialista agrícola. Este análisis no reemplaza una evaluación técnica presencial.',
    advertencia:
      'Prototipo demostrativo: los resultados mostrados son simulados para representar el funcionamiento esperado del sistema. Este reporte no sustituye la valoración de un especialista agrícola.',
  }
}
