export default function Footer() {
  return (
    <footer
      style={{
        padding: "40px 48px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1200px",
        margin: "0 auto",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "12px",
          color: "#444",
        }}
      >
        © {new Date().getFullYear()} Dominick Alvarez. All rights reserved.
      </span>
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "12px",
          color: "#444",
        }}
      >
        Built with Next.js & deployed on GitHub Pages
      </span>
    </footer>
  );
}
