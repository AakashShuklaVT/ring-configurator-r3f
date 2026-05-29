import { Canvas } from "@react-three/fiber";
import { useEffect, useContext } from "react";
import ChangeViewButton from "./components/ChangeViewButton";
import FaqDropdown from "./components/FaqDropdown";
import NavigationBar from "./components/NavigationBar";
import PriceSummaryPanel from "./components/PriceSummaryPanel";
import { RingConfiguratorProvider, RingConfiguratorContext } from "./context/RingConfiguratorContext";
import Experience from "./experience/Experience";

/**
 * 🌉 THE CONTEXT BRIDGE
 * In React Three Fiber, the <Canvas> is a separate React "Root".
 * By default, it cannot see the Context from the main app.
 * This component "tunnels" the context into the 3D world.
 */
function SceneWithBridge() {
  const contextValue = useContext(RingConfiguratorContext);
  return (
    <RingConfiguratorContext.Provider value={contextValue}>
      <Experience />
    </RingConfiguratorContext.Provider>
  );
}

export default function App() {
  useEffect(() => {
    const blockMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", blockMenu);
    return () => document.removeEventListener("contextmenu", blockMenu);
  }, []);

  return (
    <RingConfiguratorProvider>
      <div className="app-shell">
        <div className="app-shell__canvas-column">
          <div className="canvas-overlay-top">
            <div className="canvas-overlay-top__toolbar">
              <ChangeViewButton />
              <FaqDropdown />
              <PriceSummaryPanel />
            </div>
          </div>
          <Canvas
            className="canvas-container"
            camera={{ position: [0, 0, 30], fov: 30 }}
            shadows
            scene={{ background: "#f8f8f8", backgroundIntensity: 1 }}
          >
            {/* We use the Bridge to ensure Experience has access to the ring state */}
            <SceneWithBridge />
          </Canvas>
        </div>
        <NavigationBar />
      </div>
    </RingConfiguratorProvider>
  );
}
