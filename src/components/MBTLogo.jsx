// MBT Sales Operations brand mark -- "MBT" over a small tracked-out "OPS"
// label, used as the app's icon everywhere: the home screen icon
// (public/apple-touch-icon.png, public/favicon.svg -- see index.html), and
// in-app wherever the app previously used a generic FileText icon as a
// placeholder (Sidebar header, Login page).
//
// Set in Inter (the app's own webfont, already loaded in index.html) so it
// renders identically to the rest of the UI's type -- the exported icon
// PNGs/favicon.svg use Poppins Bold instead (Inter wasn't available in the
// sandbox that generated them), which is close enough at these sizes that
// no one will notice the two aren't pixel-identical.
//
// Coordinates match public/favicon.svg's 512-unit master 1:1 (just scaled
// to a 100-unit viewBox) so the in-app mark and the exported icon files
// are the same composition, not two independently-tuned layouts.
//
// `variant="mark"` renders just the wordmark (white, transparent
// background) for placing on a surface that's already colored.
// `variant="badge"` (default) includes the navy-to-blue gradient rounded
// square background, matching the icon everywhere else -- use this for
// standalone placements like the Sidebar header or Login page.
export const MBTLogo = ({ size = 32, variant = 'badge', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {variant === 'badge' && (
      <>
        <defs>
          <linearGradient id="mbtLogoBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100" height="100" rx="22" fill="url(#mbtLogoBg)" />
      </>
    )}
    <text
      x="50" y="56.3"
      fontFamily="Inter, sans-serif"
      fontWeight="700"
      fontSize="31"
      fill="#FFFFFF"
      textAnchor="middle"
    >
      MBT
    </text>
    <rect x="34.4" y="61.7" width="31.2" height="0.9" rx="0.45" fill="#FFFFFF" fillOpacity="0.55" />
    <text
      x="50" y="74.2"
      fontFamily="Inter, sans-serif"
      fontWeight="700"
      fontSize="10.6"
      letterSpacing="3"
      fill="#FFFFFF"
      fillOpacity="0.92"
      textAnchor="middle"
    >
      OPS
    </text>
  </svg>
)
