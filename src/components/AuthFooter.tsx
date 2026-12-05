import { Link } from "react-router-dom";
import EagleLogo from "../assets/eagle-logo.svg";

export default function AuthFooter() {
  return (
    <footer
      className="
        w-full max-w-[1400px] mt-4
        rounded-2xl
        bg-white/10 dark:bg-black/20
        backdrop-blur-xl
        border border-white/15
        shadow-lg
        px-6 py-5 sm:px-10
        text-white
      "
    >
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

        {/* Brand Identity */}
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={EagleLogo}
              alt="Eagle Logo"
              className="h-8 w-8"
            />

            <span className="text-xl font-bold tracking-tight">
              Eagle<span className="text-eagle-purple">.</span>
            </span>
          </Link>

          <p className="mt-1 text-xs tracking-widest text-white/60">
            Connect. Share. Soar.
          </p>
        </div>

        {/* Footer Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-white/70">

          <Link
            to="/privacy"
            className="transition-colors hover:text-eagle-purple"
          >
            Privacy
          </Link>

          <Link
            to="/terms"
            className="transition-colors hover:text-eagle-purple"
          >
            Terms
          </Link>

          <Link
            to="/help"
            className="transition-colors hover:text-eagle-purple"
          >
            Help Center
          </Link>

        </nav>

        {/* Copyright */}
        <div className="text-center text-xs text-white/50 md:text-right">
          <p>© {new Date().getFullYear()} Eagle.</p>
          <p className="mt-1">All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}