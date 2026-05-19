// Logo.jsx – Logo SVG oficial de CultiViT
// Versiones: 'full' (icono + texto), 'icon' (solo icono), 'compact' (icono + texto pequeño)

export default function Logo({ variant = 'full', darkMode = false, size = 'md' }) {
  const iconSizes = { sm: 32, md: 44, lg: 60 }
  const iconSize = iconSizes[size] || 44

  const textColor1 = darkMode ? '#9FE1CB' : '#085041'
  const textColor2 = darkMode ? '#5DCAA5' : '#1D9E75'
  const taglineColor = darkMode ? '#5DCAA5' : '#6B7280'

  const fontSizes = { sm: 18, md: 26, lg: 34 }
  const taglineSizes = { sm: 9, md: 10, lg: 12 }
  const fontSize = fontSizes[size] || 26
  const taglineSize = taglineSizes[size] || 10

  const Icon = () => (
    <svg width={iconSize} height={iconSize} viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="74" height="74" rx="20" fill="#085041"/>
      <path d="M45 70 C30 58 16 44 25 24 C34 5 64 10 67 32 C70 54 60 63 45 70Z" fill="#1D9E75"/>
      <path d="M45 70 L45 24" stroke="#E1F5EE" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M45 54 L29 42" stroke="#E1F5EE" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M45 46 L60 34" stroke="#E1F5EE" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <rect x="53" y="50" width="22" height="15" rx="5" fill="#04342C" stroke="#9FE1CB" strokeWidth="1.5"/>
      <text x="64" y="61" textAnchor="middle" fontSize="8.5" fontWeight="700"
            fill="#9FE1CB" fontFamily="sans-serif" fontStyle="italic">ViT</text>
    </svg>
  )

  if (variant === 'icon') return <Icon />

  return (
    <div className="flex items-center gap-3">
      <Icon />
      {variant !== 'icon' && (
        <div className="flex flex-col leading-tight">
          <span style={{ fontSize, letterSpacing: '-0.5px', lineHeight: 1 }}>
            <span style={{ color: textColor1, fontWeight: 300 }}>Culti</span>
            <span style={{ color: textColor2, fontWeight: 700, fontStyle: 'italic' }}>ViT</span>
          </span>
          {variant === 'full' && (
            <span style={{ fontSize: taglineSize, color: taglineColor, letterSpacing: '0.05em', marginTop: 3 }}>
              Diagnóstico inteligente de cultivos
            </span>
          )}
        </div>
      )}
    </div>
  )
}
