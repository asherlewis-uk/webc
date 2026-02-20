import { useEffect, useRef, useState } from "react";
import { Rive, Layout, Fit, Alignment, RuntimeLoader } from "@rive-app/canvas";
import "@/App.css";

function App() {
  const canvasRef = useRef(null);
  const revealRef = useRef(null);
  const triggerRef = useRef(null);
  const [debugInfo, setDebugInfo] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const revealLayer = revealRef.current;
    const triggerBtn = triggerRef.current;
    if (!canvas || !revealLayer || !triggerBtn) return;

    console.log("[RIVE] State machine:", canvas.dataset.riveStateMachine);
    console.log("[RIVE] Canvas rect:", canvas.getBoundingClientRect().width, "x", canvas.getBoundingClientRect().height);

    let r;
    try {
      r = new Rive({
        src: "/reef.riv",
        canvas: canvas,
        layout: new Layout({
          fit: Fit.Contain,
          alignment: Alignment.Center,
        }),
        autoplay: true,
        stateMachines: canvas.dataset.riveStateMachine,
        useDevicePixelRatio: true,
        onLoad: () => {
          console.log("[RIVE] Loaded — resizing surface");
          r.resizeDrawingSurfaceToCanvas();
          console.log("[RIVE] Canvas actual size:", canvas.width, "x", canvas.height);

          // Log available artboards/animations
          const names = r.animationNames;
          const smNames = r.stateMachineNames;
          console.log("[RIVE] Animation names:", names);
          console.log("[RIVE] State machine names:", smNames);
          setDebugInfo("Rive loaded OK");
        },
        onLoadError: (e) => {
          console.error("[RIVE] Load error:", e);
          setDebugInfo("Rive load error: " + String(e));
        },
        onStateChange: (event) => {
          console.log("[RIVE] State change:", event);
        },
      });
    } catch (e) {
      console.error("[RIVE] Init error:", e);
      setDebugInfo("Init error: " + e.message);
      return;
    }

    // Swipe constants from Lando source
    const SWIPE_THRESHOLD = Math.min(Math.round(0.04 * window.innerWidth), 40);
    let startX = 0;
    let isLocked = false;
    let isDragging = false;

    function handleStart(clientX) {
      startX = clientX;
    }

    function handleMove(clientX) {
      if (isLocked) return;
      const deltaX = clientX - startX;
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        if (deltaX > 0) {
          revealLayer.classList.add("is-revealed");
        } else {
          revealLayer.classList.remove("is-revealed");
        }
      }
    }

    // Touch events
    const onTouchStart = (e) => handleStart(e.touches[0].clientX);
    const onTouchMove = (e) => handleMove(e.touches[0].clientX);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // Mouse events
    const onMouseDown = (e) => { isDragging = true; handleStart(e.clientX); };
    const onMouseMove = (e) => { if (isDragging) handleMove(e.clientX); };
    const onMouseUp = () => { isDragging = false; };
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Lock/Unlock toggle
    const onBtnClick = () => {
      isLocked = !isLocked;
      triggerBtn.querySelector("span").innerText = isLocked ? "LOCKED" : "TAP TO LOCK";
    };
    triggerBtn.addEventListener("click", onBtnClick);

    // Keep canvas sharp on resize
    const onResize = () => {
      if (r) r.resizeDrawingSurfaceToCanvas();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", onResize);
      triggerBtn.removeEventListener("click", onBtnClick);
      if (r) r.cleanup();
    };
  }, []);

  return (
    <>
      {/* Hero Canvas Container */}
      <div className="home-hero-next-race-row is-2" id="hero-canvas-container" data-testid="hero-container">
        <div className="base-helmet-rive-w">
          <div className="base-helmet-rive">
            <canvas
              ref={canvasRef}
              id="lando-helmet-canvas"
              data-rive-file="reef.riv"
              data-rive-artboard="helmet-reef"
              data-rive-state-machine="3d-helmet-reef_play"
              data-rive-fit="contain"
              data-testid="helmet-canvas"
            />
          </div>
        </div>

        <div className="eyebrow-w hero-next-race">
          <div className="text-eyebrow" data-anim-high="right, lime" data-testid="hero-eyebrow">
            MCLAREN F1<br />SINCE 2019
          </div>
        </div>
      </div>

      {/* Swipe Controls */}
      <div data-home-swipe-wrap="" className="home-hero-touch-controls-w">
        <button
          ref={triggerRef}
          title="Toggle Swipe"
          data-home-swipe-toggle=""
          className="btn-w is-touch-swipe"
          id="swipe-trigger"
          data-testid="swipe-trigger-btn"
        >
          <div className="btn-inner is-touch-swipe">
            <div className="btn-icon-w is-touch-swipe">
              <div className="btn-rive-w is-touch-swipe is-unlocked">
                <span>TAP TO LOCK</span>
              </div>
            </div>
          </div>
        </button>

        <div className="home-hero-touch-desc-w">
          <div data-home-swipe-desc="unlocked" className="touch-desc-inner">
            <div className="text-eyebrow touch-desc" data-testid="swipe-desc">SWIPE TO REVEAL</div>
          </div>
        </div>
      </div>

      {/* Reveal Mask Layer */}
      <div
        className="reveal-layer"
        id="reveal-target"
        ref={revealRef}
        data-testid="reveal-layer"
      />
    </>
  );
}

export default App;
