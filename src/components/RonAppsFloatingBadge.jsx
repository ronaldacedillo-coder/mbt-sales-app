import { RonAppsLogo } from './RonAppsLogo'

// Floating RonApps badge pinned to the lower-right corner of every signed-in
// screen. Opens the public RonApps site in a new tab so the user's session
// here is kept. Replaces the "Built by RonApps" link in the Sidebar footer.
// z-40 keeps it under modals/dialogs (z-50); hidden when printing.
export const RonAppsFloatingBadge = () => (
  <a
    href="https://ronaldacedillo-coder.github.io/ronapps/"
    target="_blank"
    rel="noopener noreferrer"
    title="Visit RonApps"
    aria-label="Visit RonApps (opens in a new tab)"
    className="group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 print:hidden flex items-center rounded-xl shadow-md ring-1 ring-black/5 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
  >
    <RonAppsLogo size={40} className="rounded-xl" />
  </a>
)
