import { Outlet } from "react-router-dom";
import AuthNavbar from "../components/AuthNavbar";
import AuthBg from "../assets/auth-bg.png";
import AuthFooter from "../components/AuthFooter";
import EagleLogo from "../assets/eagle-logo.svg";

export default function AuthenticationLayout() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4 lg:px-10"
      style={{ backgroundImage: `url(${AuthBg})` }}
    >
      <AuthNavbar />
      <div className="grid w-full max-w-[1400px] min-h-[88dvh] lg:grid-cols-2 rounded-[32px] border-[5px] border-white dark:border-zinc-800 overflow-hidden">

        {/* Branding Side */}
        <section className="relative hidden overflow-hidden rounded-[26px] text-white lg:flex flex-col justify-between p-10 xl:p-12">

          
          <div className="relative z-10 flex items-center gap-3">
            <img
              src={EagleLogo}
              alt="Eagle Logo"
              className="h-12 w-12 object-contain"
            />

            <span className="text-4xl font-bold tracking-tight text-white">
              Eagle<span className="text-eagle-purple">.</span>
            </span>
          </div>

          
          <div className="relative z-10">
            <h1 className="font-heading text-6xl xl:text-7xl leading-tight">
              Connect.
              <br />
              Share.
              <br />
              Soar.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              A new space to express yourself, discover
              meaningful connections, and rise above the ordinary.
            </p>
          </div>

        </section>

        {/* Authentication Side */}
        <section className="relative flex min-w-0 flex-col items-center justify-center bg-background px-4 py-20 sm:px-10">
          <div className="w-full max-w-[440px]">
            <Outlet />
          </div>
        </section>

      </div>
      <AuthFooter />
    </main>
  );
}