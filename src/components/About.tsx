import AnimatedSection from "./AnimatedSection";
import { aboutText, aboutDetails, techStack } from "@/data/portfolio";

export default function About() {
  return (
    <>
      <AnimatedSection id="about">
        <div className="section-label">About</div>
        <h2 className="section-title">
          Where research
          <br />
          meets <span style={{ fontStyle: "italic", color: "var(--gold)" }}>engineering</span>
        </h2>

        <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
          <div>
            <p className="subtle-text" style={{ marginBottom: "24px" }}>
              {aboutText.paragraph1}
            </p>
            <p className="subtle-text">{aboutText.paragraph2}</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {aboutDetails.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    color: "var(--text-dim)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  {item.label}
                </span>
                <span style={{ fontSize: "14px", color: "#bbb" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Tech Stack */}
      <section style={{ padding: "0 48px 120px", maxWidth: "1200px", margin: "0 auto" }}>
        <div className="section-label">Stack</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "32px",
            marginTop: "24px",
          }}
        >
          {Object.entries(techStack).map(([category, techs]) => (
            <div key={category}>
              <h4
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: "var(--text-dim)",
                  letterSpacing: "1px",
                  marginBottom: "12px",
                  textTransform: "uppercase",
                }}
              >
                {category}
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {techs.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
