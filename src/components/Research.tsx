import AnimatedSection from "./AnimatedSection";
import { researchProjects, publication } from "@/data/portfolio";

export default function Research() {
  return (
    <AnimatedSection id="research">
      <div className="section-label">Research</div>
      <h2 className="section-title">
        Pushing the
        <br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>boundaries</span>
      </h2>

      <div
        className="two-col-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}
      >
        {researchProjects.map((project, i) => (
          <div key={i} className="card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "20px",
              }}
            >
              <span style={{ fontSize: "32px" }}>{project.icon}</span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "2px",
                  color: "var(--green)",
                  padding: "4px 12px",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "100px",
                  background: "rgba(34,197,94,0.05)",
                }}
              >
                {project.status}
              </span>
            </div>
            <h3
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: "24px",
                color: "#fff",
                marginBottom: "12px",
              }}
            >
              {project.title}
            </h3>
            <p className="subtle-text" style={{ marginBottom: "20px", fontSize: "14px" }}>
              {project.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Publication */}
      <div
        className="card"
        style={{
          marginTop: "24px",
          display: "flex",
          alignItems: "center",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize: "24px" }}>📄</span>
        <div style={{ flex: 1, minWidth: "200px" }}>
          <h4
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "18px",
              color: "#fff",
              marginBottom: "4px",
            }}
          >
            {publication.title}
          </h4>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              color: "var(--text-subtle)",
            }}
          >
            {publication.venue}
          </span>
        </div>
        <a className="cta-btn" href={publication.link} style={{ padding: "10px 24px" }}>
          Read Paper →
        </a>
      </div>
    </AnimatedSection>
  );
}
