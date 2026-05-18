import { SearchIcon } from "./icons/SearchIcon.jsx";
import Button from "./ui/Button.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface">
      <div className="mx-auto flex max-w-checkout items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-ink-placeholder">
            <SearchIcon />
          </span>
          <input
            type="search"
            placeholder="Find influencers to collaborate with"
            className="h-11 w-full rounded-input border border-border bg-page py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-placeholder focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button variant="upgrade" size="md" className="hidden sm:inline-flex">
            Upgrade
          </Button>
          <Button variant="primary" size="md">
            + Create Campaign
          </Button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-page text-ink-secondary transition hover:bg-input focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            aria-label="Account"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-input border border-border text-ink-secondary transition hover:bg-page focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
