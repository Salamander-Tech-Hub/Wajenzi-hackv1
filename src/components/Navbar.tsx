import { Link } from "react-router-dom";
import { SpotlightNavbar } from "@/components/ui/spotlight-navbar";
import salamanderLogo from "../assets/salamander_logo.png";

interface NavBarProps {
  motionEnabled: boolean;
  motionToggleDisabled: boolean;
  onToggleMotion: () => void;
}

const NavBar = ({ motionEnabled, motionToggleDisabled, onToggleMotion }: NavBarProps) => {
  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-center px-6">
        <Link
          to="/"
          className="absolute left-6 flex h-12 w-36 items-center overflow-hidden md:h-14 md:w-48"
          aria-label="Salamander Tech Hub home"
        >
          <img
            src={salamanderLogo}
            alt="Salamander Tech Hub logo"
            className="absolute left-0 top-1/2 w-full -translate-y-1/2 object-contain"
          />
        </Link>
        <div className="flex items-center gap-3">
          <SpotlightNavbar />
          <button
            type="button"
            onClick={onToggleMotion}
            disabled={motionToggleDisabled}
            aria-pressed={!motionEnabled}
            aria-label={motionEnabled ? "Turn animations off" : "Turn animations on"}
            title={motionToggleDisabled ? "Animations disabled by system preference" : undefined}
            className="rounded-full border border-white/15 bg-black/60 px-3 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-70"
          >
            Motion: {motionEnabled ? "On" : "Off"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
