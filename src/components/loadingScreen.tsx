import EagleLogo from "../assets/images/eagle-logo.svg";


export default function LoadingScreen() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-eagle-pink opacity-20 blur-[120px]" />

        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-eagle-blue opacity-20 blur-[120px]" />
      </div>

      {/* Loading Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Animated Logo */}
        <div className="relative flex h-32 w-32 items-center justify-center">

          <div className="absolute inset-0 animate-spin rounded-full bg-gradient-to-tr from-eagle-pink via-eagle-purple to-eagle-blue motion-reduce:animate-none" />

          <div className="absolute inset-1 rounded-full bg-background" />

          <span className="relative font-heading text-6xl font-bold text-foreground">
            <img
              src={EagleLogo}
              alt="Eagle Logo"
              className="relative h-20 w-20 object-contain"
            />
          </span>

        </div>

        {/* Brand Name */}
        <h1 className="mt-8 font-heading text-5xl font-semibold tracking-tight">
          Eagle.
        </h1>

        {/* Tagline */}
        <p className="mt-3 text-sm text-[var(--eagle-muted)]">
          Your world. Your wings.
        </p>

        {/* Loading Indicator */}
        <div className="mt-10 flex gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-eagle-pink" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-eagle-purple [animation-delay:200ms]" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-eagle-blue [animation-delay:400ms]" />
        </div>

      </div>

    </main>
  );
}
