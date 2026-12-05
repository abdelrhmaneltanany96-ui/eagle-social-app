
import { Link } from "react-router-dom";
import EagleLogo from "../assets/eagle-logo.svg";

export default function Footer() {
  return (
    <footer className="w-full border-t border-divider bg-background text-foreground">

      <div className="mx-auto max-w-7xl px-6 pt-12 pb-6">

        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Identity */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center gap-2">
              <img
                src={EagleLogo}
                alt="Eagle Logo"
                className="h-10 w-10"
              />

              <span className="text-3xl font-bold tracking-tight">
                Eagle<span className="text-eagle-purple">.</span>
              </span>
            </Link>

            <p className="mt-4 font-semibold text-eagle-purple">
              Connect. Share. Soar.
            </p>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/60">
              A new perspective on social connection.
              Discover meaningful moments, share your story,
              and rise above the ordinary.
            </p>

          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-4 font-bold">
              Explore
            </h3>

            <nav className="flex flex-col gap-3 text-sm text-foreground/60">

              <Link
                to="/"
                className="transition-colors hover:text-eagle-purple"
              >
                Feed
              </Link>

              <Link
                to="/profile"
                className="transition-colors hover:text-eagle-purple"
              >
                Profile
              </Link>

            </nav>
          </div>

          {/* Company Information */}
          <div>
            <h3 className="mb-4 font-bold">
              Eagle
            </h3>

            <div className="flex flex-col gap-3 text-sm text-foreground/60">
              <span>About Us</span>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Help Center</span>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-divider pt-6 text-xs text-foreground/50 sm:flex-row">

          <p>
            © {new Date().getFullYear()} Eagle. All rights reserved.
          </p>

          <p>
            Made for{" "}
            <span className="font-semibold text-eagle-purple">
              connection.
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}
