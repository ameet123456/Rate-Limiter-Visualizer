import { useEffect, useRef, useState } from "react";
import { createRateLimiter } from "./rateLimiter";
import FlashSalePage from "./FlashSalePage";
import RawVisualizerPage from "./RawVisualizerPage";

const LIMIT = 10;
const WINDOW_MS = 10_000;

export default function App() {
  const limiterRef = useRef(createRateLimiter(LIMIT, WINDOW_MS));
  const [now, setNow] = useState(Date.now());
  const [mode, setMode] = useState("flash");
  const [, force] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setNow(Date.now());
      limiterRef.current.tick(Date.now());
      force(v => v + 1);
    }, 100);
    return () => clearInterval(id);
  }, []);

  function attempt() {
    limiterRef.current.attempt(now);
    force(v => v + 1);
  }

  return (
    <>
      {/* App Header / Mode Switch */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "#ffffff",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontWeight: 700, color: "#0F172A" }}>
            Rate Limiter Demo
          </span>

          <div
            style={{
              display: "flex",
              background: "#F1F5F9",
              borderRadius: 10,
              padding: 4,
            }}
          >
            <ModeButton
              active={mode === "raw"}
              onClick={() => setMode("raw")}
            >
              Raw View
            </ModeButton>

            <ModeButton
              active={mode === "flash"}
              onClick={() => setMode("flash")}
            >
              Flash Sale
            </ModeButton>
          </div>
        </div>
      </div>

      {/* Pages */}
      {mode === "flash" ? (
        <FlashSalePage
          limiter={limiterRef.current}
          now={now}
          windowMs={WINDOW_MS}
          onAttempt={attempt}
        />
      ) : (
        <RawVisualizerPage
          limiter={limiterRef.current}
          now={now}
          windowMs={WINDOW_MS}
          onAttempt={attempt}
        />
      )}
    </>
  );
}

/* ------------------ UI COMPONENT ------------------ */

function ModeButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 14px",
        borderRadius: 8,
        border: "none",
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
        background: active ? "#0F172A" : "transparent",
        color: active ? "#FFFFFF" : "#475569",
        transition: "all 0.15s ease",
      }}
    >
      {children}
    </button>
  );
}
