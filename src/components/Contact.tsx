import AnimatedSection from "./AnimatedSection";
import { siteConfig, contactLinks } from "@/data/portfolio";

export default function Contact() {
  return (
    <AnimatedSection id="contact">
      <div className="section-label">Contact</div>
      <h2 className="section-title">
        Let&apos;s build
        <br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>something great</span>
      </h2>

      <div
        className="two-col-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}
      >
        <div>
          <p className="subtle-text" style={{ marginBottom: "32px" }}>
            I&apos;m always open to discussing research collaborations, software
            projects, or opportunities where AI and engineering intersect. Feel
            free to reach out!
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {contactLinks.map((item, i) => (
              <a key={i} href={item.href} className="contact-link">
                <span style={{ fontSize: "20px" }}>{item.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "10px",
                      color: "var(--text-dim)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: "14px" }}>{item.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div
          className="card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            minHeight: "300px",
          }}
        >
          <span style={{ fontSize: "48px", marginBottom: "20px" }}>🌎</span>
          <h3
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "24px",
              color: "#fff",
              marginBottom: "8px",
            }}
          >
            Based in {siteConfig.location}
          </h3>
          <p className="subtle-text" style={{ fontSize: "14px", marginBottom: "24px" }}>
            {siteConfig.availability}
          </p>
          <a className="cta-btn" href={siteConfig.resumePath} target="_blank" rel="noopener noreferrer">
            Download CV →
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
