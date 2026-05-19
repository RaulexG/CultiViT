// ============================================================
// pdfGenerator.js – Generación de reporte PDF con jsPDF
// CultiViT – Prototipo demostrativo
// ============================================================

import { jsPDF } from 'jspdf'
import { getCropLabel, getCropTechnicalProfile } from './fakeDiagnosis'

const COLORS = {
  verdeProfundo: [4, 52, 44],
  verdeBase: [8, 80, 65],
  verdePrincipal: [29, 158, 117],
  verdeAcento: [93, 202, 165],
  verdeClaro: [159, 225, 203],
  fondoSuave: [225, 245, 238],
  blanco: [255, 255, 255],
  gris: [100, 100, 100],
  grisClaro: [220, 220, 220],
  negro: [30, 30, 30],
  rojo: [220, 50, 50],
  amarillo: [200, 150, 30],
  verde: [34, 139, 34],
  marfil: [249, 255, 254],
}

function setColor(doc, colorArray) {
  doc.setTextColor(...colorArray)
}

function setFill(doc, colorArray) {
  doc.setFillColor(...colorArray)
}

function setDraw(doc, colorArray) {
  doc.setDrawColor(...colorArray)
}

function formatFecha(isoString) {
  if (!isoString) return 'Sin fecha'
  const d = new Date(isoString)
  return d.toLocaleString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getImageFormat(imageData) {
  if (typeof imageData !== 'string') return 'JPEG'
  if (imageData.startsWith('data:image/png')) return 'PNG'
  if (imageData.startsWith('data:image/webp')) return 'WEBP'
  return 'JPEG'
}

function riesgoColor(riesgo) {
  if (riesgo === 'Alto') return COLORS.rojo
  if (riesgo === 'Medio') return COLORS.amarillo
  return COLORS.verde
}

function drawCultivitLogo(doc, x, y, size = 24) {
  setFill(doc, [19, 95, 77])
  doc.roundedRect(x, y, size, size, 6, 6, 'F')

  setFill(doc, [41, 161, 123])
  doc.ellipse(x + size * 0.53, y + size * 0.52, size * 0.28, size * 0.36, 'F')

  setDraw(doc, COLORS.blanco)
  doc.setLineWidth(1.5)
  doc.line(x + size * 0.53, y + size * 0.24, x + size * 0.53, y + size * 0.82)
  doc.line(x + size * 0.53, y + size * 0.53, x + size * 0.33, y + size * 0.42)
  doc.line(x + size * 0.53, y + size * 0.52, x + size * 0.73, y + size * 0.36)

  setDraw(doc, COLORS.verdeClaro)
  setFill(doc, [7, 46, 39])
  doc.setLineWidth(1.4)
  doc.roundedRect(x + size * 0.62, y + size * 0.57, size * 0.28, size * 0.15, 3, 3, 'FD')
  doc.setFont('helvetica', 'bolditalic')
  doc.setFontSize(size * 0.18)
  setColor(doc, COLORS.verdeClaro)
  doc.text('ViT', x + size * 0.76, y + size * 0.68, { align: 'center' })
}

function drawHeader(doc, pageW, margin, analysis) {
  setFill(doc, COLORS.verdeProfundo)
  doc.rect(0, 0, pageW, 38, 'F')

  drawCultivitLogo(doc, margin, 7, 22)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  setColor(doc, COLORS.blanco)
  doc.text('CultiViT', margin + 28, 17)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  setColor(doc, COLORS.verdeClaro)
  doc.text('Diagnóstico inteligente de cultivos', margin + 28, 23)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  setColor(doc, COLORS.blanco)
  doc.text('REPORTE TÉCNICO PRELIMINAR', pageW - margin, 16, { align: 'right' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  setColor(doc, COLORS.verdeClaro)
  doc.text(formatFecha(analysis.fecha), pageW - margin, 23, { align: 'right' })
}

function drawFooter(doc, pageW, pageH, margin) {
  setFill(doc, COLORS.verdeProfundo)
  doc.rect(0, pageH - 14, pageW, 14, 'F')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.5)
  setColor(doc, COLORS.verdeClaro)
  doc.text(
    'Prototipo demostrativo: este reporte representa un flujo simulado y no sustituye la valoración de un especialista agrícola.',
    margin,
    pageH - 6.5,
    { maxWidth: pageW - margin * 2 }
  )
}

function drawSectionTitle(doc, margin, contentW, y, title) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10.5)
  setColor(doc, COLORS.verdeProfundo)
  doc.text(title, margin, y)
  setDraw(doc, COLORS.verdePrincipal)
  doc.setLineWidth(0.8)
  doc.line(margin, y + 2, margin + contentW, y + 2)
  return y + 8
}

function drawLabeledText(doc, margin, y, label, value, width) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  setColor(doc, COLORS.gris)
  doc.text(label, margin, y)
  doc.setFont('helvetica', 'normal')
  setColor(doc, COLORS.negro)
  const lines = doc.splitTextToSize(value, width - 52)
  doc.text(lines, margin + 50, y)
  return y + Math.max(6, lines.length * 4.8)
}

export async function generateReportPdf(analysis) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageW = 210
  const pageH = 297
  const margin = 16
  const contentW = pageW - margin * 2
  const bottomLimit = pageH - 24
  const profile = getCropTechnicalProfile(analysis.cultivo)
  const cropLabel = getCropLabel(analysis.cultivo)
  let y = 46

  const ensureSpace = (needed = 18) => {
    if (y + needed <= bottomLimit) return
    drawFooter(doc, pageW, pageH, margin)
    doc.addPage()
    drawHeader(doc, pageW, margin, analysis)
    y = 46
  }

  drawHeader(doc, pageW, margin, analysis)

  ensureSpace(16)
  setFill(doc, COLORS.fondoSuave)
  setDraw(doc, COLORS.verdeAcento)
  doc.setLineWidth(0.5)
  doc.roundedRect(margin, y, contentW, 12, 2, 2, 'FD')
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(7.5)
  setColor(doc, COLORS.verdeBase)
  doc.text(
    'Prototipo demostrativo: los resultados mostrados son simulados para representar el funcionamiento esperado del sistema. Este reporte no sustituye la valoración de un especialista agrícola.',
    margin + 3,
    y + 7,
    { maxWidth: contentW - 6 }
  )
  y += 18

  ensureSpace(30)
  y = drawSectionTitle(doc, margin, contentW, y, 'DATOS DEL ANÁLISIS')
  y = drawLabeledText(doc, margin, y, 'Cultivo detectado:', cropLabel, contentW)
  y = drawLabeledText(doc, margin, y, 'Origen del dato:', analysis.deteccionCultivo || 'Detección automática simulada', contentW)
  y = drawLabeledText(doc, margin, y, 'Fecha del análisis:', formatFecha(analysis.fecha), contentW)
  y += 4

  if (analysis.imagen) {
    ensureSpace(72)
    y = drawSectionTitle(doc, margin, contentW, y, 'IMAGEN ANALIZADA')
    try {
      const imgMaxW = 76
      const imgMaxH = 52
      const imageFormat = getImageFormat(analysis.imagen)
      const imageProps = doc.getImageProperties(analysis.imagen)
      const ratio = Math.min(imgMaxW / imageProps.width, imgMaxH / imageProps.height)
      const drawW = imageProps.width * ratio
      const drawH = imageProps.height * ratio

      setFill(doc, COLORS.marfil)
      setDraw(doc, COLORS.grisClaro)
      doc.roundedRect(margin, y, imgMaxW, imgMaxH, 3, 3, 'FD')
      doc.addImage(
        analysis.imagen,
        imageFormat,
        margin + (imgMaxW - drawW) / 2,
        y + (imgMaxH - drawH) / 2,
        drawW,
        drawH,
        undefined,
        'FAST'
      )

      setFill(doc, COLORS.fondoSuave)
      setDraw(doc, COLORS.verdeAcento)
      doc.roundedRect(margin + 84, y, contentW - 84, imgMaxH, 3, 3, 'FD')

      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9)
      setColor(doc, COLORS.verdeProfundo)
      doc.text('Lectura preliminar de salud', margin + 88, y + 8)

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8.5)
      setColor(doc, COLORS.negro)
      const summaryLines = doc.splitTextToSize(
        analysis.diagnostico?.resumenSalud || 'Sin resumen disponible.',
        contentW - 92
      )
      doc.text(summaryLines, margin + 88, y + 15)
      y += imgMaxH + 8
    } catch {
      doc.setFont('helvetica', 'italic')
      doc.setFontSize(8)
      setColor(doc, COLORS.gris)
      doc.text('[Imagen no disponible en este formato]', margin, y)
      y += 10
    }
  }

  ensureSpace(42)
  y = drawSectionTitle(doc, margin, contentW, y, 'DIAGNÓSTICO PRELIMINAR')
  const healthLines = doc.splitTextToSize(analysis.diagnostico?.resumenSalud || '—', contentW - 74)
  const cardHeight = Math.max(28, 18 + healthLines.length * 4.6)
  setFill(doc, COLORS.fondoSuave)
  setDraw(doc, COLORS.verdeAcento)
  doc.roundedRect(margin, y, contentW, cardHeight, 3, 3, 'FD')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  setColor(doc, COLORS.verdeProfundo)
  doc.text(analysis.diagnostico?.diagnostico || '—', margin + 4, y + 8, { maxWidth: contentW - 74 })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  setColor(doc, COLORS.negro)
  doc.text(healthLines, margin + 4, y + 15)

  const badgeColor = riesgoColor(analysis.diagnostico?.riesgo)
  setFill(doc, badgeColor)
  doc.roundedRect(pageW - margin - 46, y + 4, 42, 8, 2, 2, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  setColor(doc, COLORS.blanco)
  doc.text(`Riesgo ${analysis.diagnostico?.riesgo || '—'}`, pageW - margin - 25, y + 9.4, { align: 'center' })

  setFill(doc, COLORS.verdePrincipal)
  doc.roundedRect(pageW - margin - 46, y + 15, 42, 8, 2, 2, 'F')
  doc.text(`Confianza ${analysis.diagnostico?.confianza || '—'}`, pageW - margin - 25, y + 20.4, { align: 'center' })
  y += cardHeight + 8

  ensureSpace(36)
  y = drawSectionTitle(doc, margin, contentW, y, 'PATRONES OBSERVADOS')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  setColor(doc, COLORS.negro)
  for (const patron of analysis.diagnostico?.patrones || []) {
    ensureSpace(8)
    setFill(doc, COLORS.verdePrincipal)
    doc.circle(margin + 2.2, y - 1.2, 1.1, 'F')
    doc.text(doc.splitTextToSize(patron, contentW - 10), margin + 7, y)
    y += 6
  }
  y += 3

  ensureSpace(34)
  y = drawSectionTitle(doc, margin, contentW, y, 'ACCIONES INMEDIATAS SUGERIDAS')
  for (const accion of analysis.diagnostico?.accionesInmediatas || []) {
    const actionLines = doc.splitTextToSize(accion, contentW - 6)
    const actionHeight = Math.max(8, actionLines.length * 4.6 + 4)
    ensureSpace(actionHeight + 2)
    setFill(doc, COLORS.fondoSuave)
    setDraw(doc, COLORS.verdeAcento)
    doc.roundedRect(margin, y - 4, contentW, actionHeight, 2, 2, 'FD')
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.6)
    setColor(doc, COLORS.verdeProfundo)
    doc.text(actionLines, margin + 3, y + 1)
    y += actionHeight + 2
  }
  y += 2

  ensureSpace(24)
  y = drawSectionTitle(doc, margin, contentW, y, 'RECOMENDACIÓN TÉCNICA')
  const recLines = doc.splitTextToSize(analysis.diagnostico?.recomendacion || '—', contentW - 8)
  const recH = recLines.length * 5 + 8
  ensureSpace(recH + 4)
  setFill(doc, [240, 255, 250])
  setDraw(doc, COLORS.verdePrincipal)
  doc.roundedRect(margin, y, contentW, recH, 3, 3, 'FD')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  setColor(doc, COLORS.verdeProfundo)
  doc.text(recLines, margin + 4, y + 6)
  y += recH + 8

  ensureSpace(48)
  y = drawSectionTitle(doc, margin, contentW, y, 'CONDICIONES RECOMENDADAS DEL CULTIVO')
  y = drawLabeledText(doc, margin, y, 'Suelo recomendado:', profile.suelo, contentW)
  y = drawLabeledText(doc, margin, y, 'pH sugerido:', profile.ph, contentW)
  y = drawLabeledText(doc, margin, y, 'Clima recomendado:', `${profile.clima} (${profile.temperatura})`, contentW)
  y = drawLabeledText(doc, margin, y, 'Altitud de referencia:', profile.altitud, contentW)
  y = drawLabeledText(doc, margin, y, 'Humedad / riego:', profile.humedad, contentW)
  y = drawLabeledText(doc, margin, y, 'Manejo del cultivo:', profile.manejo, contentW)
  y = drawLabeledText(doc, margin, y, 'Nutrición orientativa:', profile.nutricion, contentW)
  y += 4

  ensureSpace(20)
  setFill(doc, [255, 252, 235])
  setDraw(doc, [200, 150, 30])
  const noteLines = doc.splitTextToSize(analysis.diagnostico?.nota || '—', contentW - 8)
  const noteH = noteLines.length * 5 + 10
  doc.roundedRect(margin, y, contentW, noteH, 3, 3, 'FD')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.5)
  setColor(doc, [140, 100, 0])
  doc.text('Nota de validación', margin + 4, y + 6)
  doc.setFont('helvetica', 'normal')
  setColor(doc, COLORS.negro)
  doc.text(noteLines, margin + 4, y + 11)

  drawFooter(doc, pageW, pageH, margin)

  const fechaArchivo = new Date().toISOString().slice(0, 10)
  doc.save(`reporte-cultivit-${fechaArchivo}.pdf`)
}
