// MBT Sales Operations brand mark -- a bold "M" monogram, used as the app's
// icon everywhere: the home screen icon (public/apple-touch-icon.png,
// public/favicon.svg -- see index.html), and in-app wherever the app
// previously used a generic FileText icon as a placeholder (Sidebar header,
// Login page).
//
// Kept as a single stroked zigzag path (not separate letterform strokes) so
// it stays crisp and legible even at very small sizes -- same path data as
// the exported favicon/icon PNGs, just re-pointed at a 100x100 viewBox so it
// drops in at any size via the `size` prop.
//
// `variant="mark"` renders just the glyph (white) for placing on a surface
// that's already colored, e.g. inside a custom-colored container.
// `variant="badge"` (default) wraps it in the navy-to-blue gradient rounded
// square, matching the icon everywhere else -- use this for standalone
// placements like the Sidebar header or Login page.
export const MBTLogo = ({ size = 32, variant = 'badge', className = '' }) => {
  const glyph = (glyphSize) => (
    <svg
      width={glyphSize}
      height={glyphSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 27.3 72.3 L 27.3 29.3 L 50 55.9 L 72.7 29.3 L 72.7 72.3"
        stroke="#FFFFFF"
        strokeWidth="11.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  if (variant === 'mark') {
    return <span className={className}>{glyph(size)}</span>
  }

  return (
    <div
      className={`rounded-lg flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
      }}
    >
      {glyph(size * 0.62)}
    </div>
  )
}
