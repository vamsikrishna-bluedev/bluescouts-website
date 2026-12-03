import { Link } from "react-router-dom";

/* Site footer, shown under every page (was only on Home). */
function Footer() {
  return (
  <footer className="border-t border-black/10 bg-black text-white">
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <img
              src="/logo-mark-white.svg"
              alt=""
              className="h-8 w-8 object-contain"
            />

            <span className="text-sm font-medium">
              Blue Scouts Group
            </span>
          </div>

          <p className="mt-5 max-w-md text-sm leading-6 text-white/60">
            Building practical solutions from complex data through
            technology, analysis and structured decision support.
          </p>
        </div>

        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.18em] text-white/60">
            Company
          </span>

          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link
              to="/about"
              className="transition-colors hover:text-white"
            >
              About
            </Link>

            <Link
              to="/solutions"
              className="transition-colors hover:text-white"
            >
              Solutions
            </Link>

            <Link
              to="/insights"
              className="transition-colors hover:text-white"
            >
              Insights
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.18em] text-white/60">
            Product
          </span>

          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link
              to="/stock-analysis"
              className="transition-colors hover:text-white"
            >
              Stock Analysis
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.18em] text-white/60">
            Contact
          </span>

          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link
              to="/contact"
              className="transition-colors hover:text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6">
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} Blue Scouts Group. All rights
          reserved.
        </p>
      </div>
    </div>
  </footer>
  );
}

export default Footer;
