const VIEWBOX_WIDTH = 600;
const HEIGHT = 80;
const BAR_HEIGHT = 8;

function clamp(v) {
  return Math.max(0, Math.min(1, v));
}

function timeToX(timestamp, now, windowMs) {
  return VIEWBOX_WIDTH * (1 - (now - timestamp) / windowMs);
}

export default function RateLimiterTimeline({
  requests,
  now,
  cooldown,
  isBlocked,
  windowMs,
}) {
  const progress = clamp(isBlocked ? 1 - cooldown / windowMs : 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {/* Timeline */}
      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${HEIGHT}`}
        width="100%"
        height={HEIGHT}
        preserveAspectRatio="none"
        style={{
          background: "#111",
          borderRadius: 8,
        }}
      >
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={HEIGHT}
          stroke="#555"
          strokeDasharray="4 4"
        />

        {requests.map((t, i) => {
          const x = timeToX(t, now, windowMs);
          if (x < 0) return null;

          return (
            <circle
              key={t}
              cx={x}
              cy={HEIGHT / 2}
              r={i === 0 ? 7 : 5}
              fill={i === 0 ? "#ff5555" : "#ddd"}
            />
          );
        })}
      </svg>

      {/* Cooldown bar */}
      {isBlocked && (
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${BAR_HEIGHT}`}
          width="100%"
          height={BAR_HEIGHT}
          preserveAspectRatio="none"
          style={{
            background: "#222",
            borderRadius: 4,
          }}
        >
          <rect width={VIEWBOX_WIDTH} height={BAR_HEIGHT} fill="#333" />
          <rect
            width={VIEWBOX_WIDTH * progress}
            height={BAR_HEIGHT}
            fill="#ff5555"
          />
        </svg>
      )}
    </div>
  );
}
