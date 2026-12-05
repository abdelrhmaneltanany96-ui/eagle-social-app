import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
import NeonWaves from "../assets/neon-waves.svg";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-5">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-divider bg-content1 shadow-xl lg:grid-cols-2">

        {/* Branding Side */}
        <section className="relative hidden min-h-[580px] flex-col justify-between overflow-hidden bg-black p-12 text-white lg:flex">

          {/* Abstract Background */}
          <img
            src={NeonWaves}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Background Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Brand */}
          <span className="relative z-10 text-3xl font-bold">
            Eagle.
          </span>

          {/* Brand Message */}
          <div className="relative z-10">

            <h2 className="font-heading text-6xl leading-tight">
              Connect.
              <br />
              Share.
              <br />
              Soar.
            </h2>

            <p className="mt-6 text-white/70">
              Every journey deserves a new perspective.
            </p>

          </div>

          <p className="relative z-10 text-sm text-white/50">
            Your world. Your wings.
          </p>

        </section>

        {/* Error Content */}
        <section className="flex min-h-[500px] flex-col items-center justify-center px-8 py-16 text-center">

          {/* Error Label */}
          <span className="rounded-full border border-divider px-4 py-2 text-xs uppercase tracking-[3px] text-[var(--eagle-muted)]">
            Page not found
          </span>

          {/* Error Number */}
          <h1 className="mt-6 bg-gradient-to-r from-eagle-pink via-eagle-purple to-eagle-blue bg-clip-text font-heading text-[110px] font-bold leading-none text-transparent sm:text-[150px]">
            404
          </h1>

          {/* Heading */}
          <h2 className="mt-6 font-heading text-3xl font-semibold sm:text-4xl">
            Oops! You've flown off course.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--eagle-muted)]">
            The page you're looking for may have been moved,
            deleted, or never existed.
            Let's get you back on track.
          </p>

          {/* Back Button */}
          <Button
            as={Link}
            to="/"
            color="primary"
            size="lg"
            radius="lg"
            className="mt-8 h-13 px-10 font-semibold"
          >
            Back to Home →
          </Button>

        </section>

      </div>

    </main>
  );
}