import RateLimiterTimeline from "./RateLimiterTimeline";

export default function FlashSalePage({
  limiter,
  now,
  windowMs,
  onAttempt,
}) {
  const remaining = limiter.getRemaining(now);
  const cooldown = limiter.getCooldownMs(now);
  const requests = limiter.getRequests(now);
  const isBlocked = remaining <= 0;

  return (
    <div
      style={{
        minHeight: "90vh",
        background: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0F172A",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#FFFFFF",
          borderRadius: 20,
          boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <span style={{ fontWeight: 700, color: "#EA580C" }}>
            🔥 Flash Sale
          </span>
          <span style={{ fontSize: 12, color: "#64748B" }}>
            Bot protection active
          </span>
        </div>

        {/* Product */}
        <div style={{ padding: 20 }}>
          <img
            src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa"
            alt="Sneakers Pro X"
            style={{
              width: "100%",
              height: 220,
              objectFit: "cover",
              borderRadius: 14,
              marginBottom: 16,
            }}
          />

          <h2 style={{ fontSize: 20, fontWeight: 700 }}>
            Sneakers Pro X
          </h2>
          <p style={{ color: "#64748B", fontSize: 14, marginTop: 2 }}>
            Urban Limited Edition
          </p>

          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 10,
              marginTop: 12,
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 800 }}>
              ₹1,999
            </span>
            <span
              style={{
                textDecoration: "line-through",
                color: "#94A3B8",
              }}
            >
              ₹4,999
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#166534",
                background: "#DCFCE7",
                padding: "4px 8px",
                borderRadius: 6,
              }}
            >
              67% OFF
            </span>
          </div>

          {/* CTA */}
          <button
            onClick={onAttempt}
            disabled={isBlocked}
            style={{
              marginTop: 20,
              width: "100%",
              padding: "14px 16px",
              borderRadius: 12,
              border: "none",
              fontWeight: 700,
              fontSize: 15,
              cursor: isBlocked ? "not-allowed" : "pointer",
              background: isBlocked ? "#CBD5E1" : "#0F172A",
              color: isBlocked ? "#475569" : "#FFFFFF",
            }}
          >
            {isBlocked ? "Please wait…" : "Checkout"}
          </button>

          {/* Status */}
          <div style={{ marginTop: 10, fontSize: 14 }}>
            Attempts left:{" "}
            <strong>{remaining}</strong>
            {isBlocked && (
              <span style={{ color: "#DC2626" }}>
                {" "}
                · retry in {(cooldown / 1000).toFixed(1)}s
              </span>
            )}
          </div>

          {/* Visual explanation (only when blocked) */}
          {isBlocked && (
            <div style={{ marginTop: 16 }}>
              <RateLimiterTimeline
                requests={requests}
                now={now}
                cooldown={cooldown}
                isBlocked={isBlocked}
                windowMs={windowMs}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
