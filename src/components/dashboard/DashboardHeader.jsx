export default function DashboardHeader() {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)",
        padding: "20px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #2d2d44",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background:
              "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          ⚡
        </div>

        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          FocusForge
        </span>
      </div>

      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
        }}
      >
        <span>Good morning 👋</span>

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          JD
        </div>
      </div>
    </div>
  );
}