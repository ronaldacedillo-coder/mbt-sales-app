// Floating RonApps badge pinned to the lower-right corner of every signed-in
// screen -- same pill treatment as the badge in the MBT Project Pipeline app
// (translucent slate pill, three-step teal mark, "RonApps" wordmark) so the
// two sister apps read as one family. Opens the public RonApps site in a new
// tab so the user's session here is kept. Replaces the old "Built by
// RonApps" link in the Sidebar footer.
// z-40 keeps it under modals/dialogs (z-50); hidden when printing.
export const RonAppsFloatingBadge = () => (
  <a
    href="https://ronaldacedillo-coder.github.io/ronapps/"
    target="_blank"
    rel="noopener noreferrer"
    title="Visit RonApps"
    aria-label="Visit RonApps (opens in a new tab)"
    className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 print:hidden inline-flex items-center gap-2 h-8 pl-3 pr-3.5 rounded-full bg-slate-800/75 hover:bg-slate-800/90 backdrop-blur-sm text-white text-[13px] font-semibold tracking-tight shadow-lg shadow-slate-900/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2"
  >
    {/* Three ascending squares, brightest at the bottom-left, fading up. */}
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="0" y="9" width="4" height="4" rx="0.6" fill="#5EEAD4" />
      <rect x="4.5" y="5" width="4" height="4" rx="0.6" fill="#5EEAD4" opacity="0.75" />
      <rect x="9" y="1" width="4" height="4" rx="0.6" fill="#5EEAD4" opacity="0.5" />
    </svg>
    <span>RonApps</span>
  </a>
)
