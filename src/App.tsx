import HairlineLoader from "./components/originkit/ui/hairline-loader";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import MainPage from "./pages/home";
import Contact from "./pages/Contact";
import AboutPage from "./pages/About";
import RouteLoader from "./components/RouteLoader";
import { WaveGridBackground } from "./components/ui/wave-grid-background";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [motionDisabled, setMotionDisabled] = useState(() =>
    typeof window !== "undefined" && window.localStorage.getItem("motionDisabled") === "true",
  );
  const motionEnabled = !systemReducedMotion && !motionDisabled;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handlePreferenceChange = (event: MediaQueryListEvent) =>
      setSystemReducedMotion(event.matches);

    mediaQuery.addEventListener("change", handlePreferenceChange);
    return () => mediaQuery.removeEventListener("change", handlePreferenceChange);
  }, []);

  const toggleMotion = () => {
    setMotionDisabled((disabled) => {
      const nextValue = !disabled;
      window.localStorage.setItem("motionDisabled", String(nextValue));
      return nextValue;
    });
  };

  return (
    <div data-motion-disabled={!motionEnabled ? "true" : undefined}>
      {isLoading ? (
        <HairlineLoader
          onComplete={() => setIsLoading(false)}
          style={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            minWidth: 0,
            minHeight: 0,
            zIndex: 50,
          }}
        />
      ) : (
        <>
          <WaveGridBackground
            className="pointer-events-none fixed inset-0 z-0 h-svh w-full opacity-70"
            colorBase="#111111"
            colorHigh="#FFED00"
            waveAmplitude={0.32}
            motionEnabled={motionEnabled}
            autoAnimate={motionEnabled}
            vignette
          />
          <Router>
            <RouteLoader />
            <Routes>
              <Route
                path="/"
                element={
                  <MainPage
                    motionEnabled={motionEnabled}
                    motionToggleDisabled={systemReducedMotion}
                    onToggleMotion={toggleMotion}
                  />
                }
              />
              <Route
                path="/contact"
                element={
                  <Contact
                    motionEnabled={motionEnabled}
                    motionToggleDisabled={systemReducedMotion}
                    onToggleMotion={toggleMotion}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutPage
                    motionEnabled={motionEnabled}
                    motionToggleDisabled={systemReducedMotion}
                    onToggleMotion={toggleMotion}
                  />
                }
              />
            </Routes>
          </Router>
        </>
      )}
    </div>
  );
}

export default App;
