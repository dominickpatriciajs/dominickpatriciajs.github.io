import AnimatedSection from "./AnimatedSection";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <AnimatedSection id="experience">
      <div className="section-label">Experience</div>
      <h2 className="section-title">
        Professional
        <br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>journey</span>
      </h2>

      <div style={{ position: "relative", paddingLeft: "60px" }}>
        <div className="timeline-line" />
        {experience.map((exp, i) => (
          <div key={i} style={{ marginBottom: "48px", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "-48px",
                top: "4px",
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                border: "2px solid var(--gold)",
                background: "var(--bg)",
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "2px",
                color: "var(--text-dim)",
                textTransform: "uppercase",
              }}
            >
              {exp.period}
            </span>
            <h3
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: "28px",
                color: "#fff",
                margin: "8px 0 4px",
              }}
            >
              {exp.role}
            </h3>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "13px",
                color: "var(--gold)",
                marginBottom: "12px",
                display: "block",
              }}
            >
              {exp.company}
            </span>
            <p className="subtle-text" style={{ fontSize: "14px" }}>
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
