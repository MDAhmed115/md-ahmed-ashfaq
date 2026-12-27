import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "./components/SplashScreen";
import DoorScene from "./components/DoorScene";
import RoomInterior from "./components/RoomInterior";
import RotateDeviceOverlay from "./components/RotateDeviceOverlay";
import { playClickSound } from "./utils/sound";

export default function App() {
  const [phase, setPhase] = useState("splash"); // "splash" | "door" | "room"

  // Play UI click sound ONLY when clicking interactive elements (buttons, links, controls)
  useEffect(() => {
    const onGlobalClick = (e) => {
      const interactive = e.target?.closest?.(
        'a, button, [role="button"], [data-interactive="true"]'
      );
      if (interactive) {
        playClickSound(false);
      }
    };
    window.addEventListener("click", onGlobalClick, true);
    return () => window.removeEventListener("click", onGlobalClick, true);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#06090d]">
      {/* Splash screen fades cleanly out into the door */}
      <AnimatePresence>
        {phase === "splash" && (
          <SplashScreen
            key="splash"
            onComplete={() => setPhase("door")}
          />
        )}
      </AnimatePresence>

      {/* Door scene remains mounted briefly under RoomInterior for seamless zoom-in reveal */}
      <AnimatePresence>
        {phase === "door" && (
          <DoorScene
            key="door"
            onEnterRoom={() => setPhase("room")}
          />
        )}
      </AnimatePresence>

      {/* Room 115 iris-reveals smoothly directly over the zooming doorway */}
      <AnimatePresence>
        {phase === "room" && (
          <RoomInterior
            key="room"
            onBackToDoor={() => setPhase("door")}
          />
        )}
      </AnimatePresence>

      {/* Portrait mobile rotate-to-landscape gate (hidden on desktop & landscape!) */}
      <RotateDeviceOverlay />
    </main>
  );
}
