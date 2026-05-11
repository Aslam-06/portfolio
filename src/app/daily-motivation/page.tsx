export default function DailyMotivation() {
  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h1>Daily Motivation (Flutter App)</h1>

      <p>
        Mobile application that displays motivational quotes with swipe
        navigation and favorites system.
      </p>

      {/* ===== VIDEO ===== */}
      <h2>🎥 Demo Video</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <video
          controls
          style={{
            width: "100%",
            maxWidth: "600px",
            borderRadius: "12px",
            marginBottom: "30px",
          }}
        >
          <source src="/daily-motivation-demo.mp4" type="video/mp4" />
          Your browser does not support video tag.
        </video>
      </div>

      {/* ===== SCREENSHOTS ===== */}
      <h2>📸 Screenshots</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          marginTop: "15px",
        }}
      >
        <img
          src="/flutter1.jpeg"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />

        <img
          src="/flutter2.jpeg"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />

        <img
          src="/flutter3.jpeg"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />

        <img
          src="/flutter4.jpeg"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />
      </div>

      {/* ===== GITHUB ===== */}
      <h2 style={{ marginTop: "30px" }}>🔗 Links</h2>

      <a
        href="https://github.com/Aslam-06/daily-motivation"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          marginTop: "10px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        View GitHub
      </a>
    </div>
  );
}