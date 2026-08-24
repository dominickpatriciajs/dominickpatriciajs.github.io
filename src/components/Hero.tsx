import { siteConfig } from "@/data/portfolio";

const DownloadIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 48px 80px",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <div style={{ marginBottom: "24px" }}>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "13px",
            letterSpacing: "3px",
            color: "var(--gold)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span className="status-dot" />
          M.SC. RESEARCHER & SOFTWARE DEVELOPER
        </span>
      </div>

      <h1 className="hero-title" style={{ marginBottom: "24px" }}>
        Dominick
        <br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>Alvarez</span>
      </h1>

      <p
        style={{
          fontSize: "18px",
          lineHeight: 1.7,
          color: "var(--text-muted)",
          maxWidth: "560px",
          marginBottom: "48px",
        }}
      >
        {siteConfig.description}
      </p>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <a className="cta-btn" href="#projects">
          View Projects →
        </a>
        <a className="cta-btn" href="#contact">
          Get in Touch
        </a>
        <a
          className="cta-btn"
          href={siteConfig.resumePath}
          target="_blank"
          rel="noopener noreferrer"
        >
          <DownloadIcon />
          Resume
        </a>
      </div>

      <div className="scroll-indicator">
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "3px",
            color: "var(--text-faint)",
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, #444, transparent)",
          }}
        />
      </div>
    </section>
  );
}
