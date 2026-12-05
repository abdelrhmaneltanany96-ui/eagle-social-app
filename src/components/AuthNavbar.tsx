import { Link } from "react-router-dom";
import EagleLogo from "../assets/eagle-logo.svg";
import ThemeToggle from "./ThemeToggle";

export default function AuthNavbar() {
    return (
        <header className="
            flex w-full max-w-[1400px]
            items-center justify-between
            px-6 py-4 sm:px-10
            mb-4
            rounded-2xl
            bg-white/10
            dark:bg-black/20
            backdrop-blur-xl
            border border-white/15
            shadow-lg
            transition-all duration-300
        ">

            {/* Eagle Brand */}
            <Link to="/" className="flex items-center gap-2">
                <img
                    src={EagleLogo}
                    alt="Eagle Logo"
                    className="h-10 w-10"
                />

                <span className="text-2xl font-bold tracking-tight text-white">
                    Eagle<span className="text-eagle-purple">.</span>
                </span>
            </Link>

            {/* Theme Switch */}
            <ThemeToggle />

        </header>
    );
}