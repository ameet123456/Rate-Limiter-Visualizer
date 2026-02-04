import RateLimiterTimeline from "./RateLimiterTimeline";

export default function RawVisualizerPage({
  limiter,
  now,
  windowMs,
  onAttempt,
}) {
  const requests = limiter.getRequests(now);
  const remaining = limiter.getRemaining(now);
  const cooldown = limiter.getCooldownMs(now);
  const isBlocked = remaining <= 0;

  return (
    <div
      style={{
        padding: "24px 20px",
        fontFamily: "Inter, system-ui, sans-serif",
        background: "#FFFFFF",
        color: "#0F172A",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ marginBottom: 8 }}>
          Sliding Window Rate Limiter
        </h2>

        <p style={{ margin: 0, color: "#475569", maxWidth: 720 }}>
          Each dot represents a request. The window slides continuously.
          When the limit is reached, new requests are blocked until the
          oldest request expires.
        </p>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "14px 16px",
          background: "#F8FAFC",
          border: "1px solid #E5E7EB",
          borderRadius: 12,
          marginBottom: 18,
        }}
      >
        <button
          onClick={onAttempt}
          disabled={isBlocked}
          style={{
            padding: "10px 16px",
            borderRadius: 8,
            border: "none",
            fontWeight: 600,
            background: isBlocked ? "#E5E7EB" : "#0F172A",
            color: isBlocked ? "#64748B" : "#FFFFFF",
            cursor: isBlocked ? "not-allowed" : "pointer",
          }}
        >
          Send Request
        </button>

        <div style={{ display: "flex", gap: 16, fontSize: 14 }}>
          <span>
            Remaining: <strong>{remaining}</strong>
          </span>

          {isBlocked && (
            <span style={{ color: "#DC2626" }}>
              Cooldown {(cooldown / 1000).toFixed(1)}s
            </span>
          )}
        </div>
      </div>

      {/* Timeline Section */}
      <div>
        <RateLimiterTimeline
          requests={requests}
          now={now}
          cooldown={cooldown}
          isBlocked={isBlocked}
          windowMs={windowMs}
        />
      </div>
    </div>
  );
}
