import { Link } from 'react-router-dom';

/** Shared footer brand mark. */
export function AppFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Owambe Marketplace home" className="inline-flex items-center gap-2">
          <img src="/assets/owambe-logo-white-on-green.jpeg" alt="Owambe Marketplace" className="h-8 w-8 object-contain" />
          <span className="text-base font-semibold text-white">Owambe</span>
        </Link>
        <Link to="/terms" className="text-sm text-slate-300 underline hover:text-white">Terms &amp; Conditions</Link>
        <span className="text-xs text-slate-400">© {new Date().getFullYear()} Owambe Marketplace</span>
      </div>
    </footer>
  );
}
