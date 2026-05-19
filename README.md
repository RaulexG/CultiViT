# CultiViT

**Diagnóstico inteligente de cultivos**

Prototipo funcional desarrollado con **React + Vite** para simular el flujo de una plataforma de análisis visual agrícola. La aplicación permite cargar una imagen de un cultivo, ejecutar un procesamiento visual **simulado**, generar un diagnóstico preliminar y descargar un **reporte técnico en PDF** con recomendaciones agronómicas orientativas.

Este proyecto fue creado con fines **académicos y demostrativos**, pensado para exposiciones universitarias, validación de idea y presentación de experiencia de usuario antes de integrar un modelo real de inteligencia artificial.

## Vista general

CultiViT representa la experiencia esperada de un sistema de apoyo al diagnóstico agrícola basado en imágenes. Aunque en esta etapa no existe integración con un modelo Vision Transformer real, el prototipo reproduce el flujo completo de uso:

1. Carga de imagen del cultivo.
2. Procesamiento visual simulado.
3. Detección automática simulada del cultivo.
4. Generación de diagnóstico preliminar.
5. Visualización de reporte técnico.
6. Descarga de reporte en PDF.
7. Guardado de historial local en `localStorage`.

## Características principales

- Landing page con identidad visual de CultiViT.
- Carga de imágenes mediante selección manual o drag & drop.
- Vista previa inmediata de la imagen cargada.
- Flujo de análisis automático sin captura manual de datos.
- Modal de procesamiento con progreso y pasos simulados.
- Diagnóstico preliminar simulado con nivel de riesgo y confianza.
- Reporte técnico en pantalla con lectura de salud del cultivo.
- Descarga de PDF profesional con identidad de marca.
- Recomendaciones agronómicas orientativas por cultivo:
  - suelo recomendado
  - pH sugerido
  - clima y temperatura
  - altitud de referencia
  - humedad y riego
  - manejo general
  - nutrición orientativa
- Historial de análisis recientes usando `localStorage`.
- Interfaz responsive, lista para laptop y móvil.

## Tecnologías utilizadas

- **React 18**
- **Vite 5**
- **Tailwind CSS**
- **lucide-react**
- **jsPDF**
- **html2canvas**

## Estructura del proyecto

```text
src/
  components/
    HistoryPanel.jsx
    Landing.jsx
    Logo.jsx
    Navbar.jsx
    ProcessingModal.jsx
    ReportResult.jsx
    UploadAnalysis.jsx
  utils/
    fakeDiagnosis.js
    pdfGenerator.js
    storage.js
  App.jsx
  index.css
  main.jsx
```

## Instalación

Clona el repositorio y ejecuta:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

La aplicación quedará disponible normalmente en:

```text
http://localhost:5173
```

## Compilación para producción

```bash
npm run build
```

Para previsualizar la versión compilada:

```bash
npm run preview
```

## Cómo usar el prototipo

1. Abre la landing principal.
2. Haz clic en **Nuevo análisis**.
3. Carga una imagen del cultivo.
4. Presiona **Analizar imagen**.
5. Espera la simulación de procesamiento.
6. Revisa el diagnóstico preliminar y el reporte técnico.
7. Descarga el PDF si deseas conservar el análisis.
8. Consulta el historial para volver a abrir análisis previos.

## Alcance del prototipo

Este proyecto **no utiliza inteligencia artificial real** en la versión actual. El análisis, la detección de cultivo, la confianza del modelo y las conclusiones del reporte son generados de forma **simulada** para representar el comportamiento esperado de una futura versión del sistema.

La leyenda de validación incluida en la aplicación y en el PDF es parte intencional del diseño:

> Prototipo demostrativo: los resultados mostrados son simulados para representar el funcionamiento esperado del sistema. Este reporte no sustituye la valoración de un especialista agrícola.

## Objetivo académico

El prototipo busca comunicar:

- la propuesta de valor de CultiViT
- la experiencia de usuario esperada
- el flujo funcional de análisis por imagen
- la utilidad de un reporte técnico automatizado
- el potencial de integración futura con modelos de visión computacional

## Próximas mejoras sugeridas

- Integración real con un modelo Vision Transformer.
- Clasificación real de plagas y enfermedades.
- Detección automática basada en inferencia visual.
- Módulo de georreferencia o contexto regional.
- Exportación de reportes con mayor nivel de detalle agronómico.
- Panel comparativo de evolución por análisis históricos.

## Estado del proyecto

Proyecto funcional para demostración local en navegador:

- sin backend
- sin base de datos
- sin autenticación
- sin APIs externas obligatorias




