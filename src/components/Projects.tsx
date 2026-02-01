import AnimatedSection from "./AnimatedSection";
import { devProjects } from "@/data/portfolio";

export default function Projects() {
  return (
    <AnimatedSection id="projects">
      <div className="section-label">Projects</div>
      <h2 className="section-title">
        Building for
        <br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>impact</span>
      </h2>

      <div
        className="two-col-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}
      >
        {devProjects.map((project, i) => (
          <a
            key={i}
            href={project.link}
            className="card"
            style={{ cursor: "pointer", textDecoration: "none", color: "inherit" }}
          >
            <span style={{ fontSize: "32px", display: "block", marginBottom: "20px" }}>
              {project.icon}
            </span>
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
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginBottom: "20px" }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: "var(--gold)",
                letterSpacing: "1px",
              }}
            >
              VIEW PROJECT →
            </span>
          </a>
        ))}
      </div>
    </AnimatedSection>
  );
}
