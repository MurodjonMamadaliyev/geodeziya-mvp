import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Projects.css";

const projects = [
  {
    number: "01",
    categoryKey: "projectsPage.p1Category",
    titleKey: "projectsPage.p1Title",
    descriptionKey: "projectsPage.p1Description",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
    yearKey: "projectsPage.practical",
    tagKeys: ["GNSS", "RTK", "projectsPage.coordinate"],
    toolsKey: "projectsPage.p1Tools",
    processKey: "projectsPage.p1Process",
    resultKey: "projectsPage.p1Result",
  },
  {
    number: "02",
    categoryKey: "projectsPage.p2Category",
    titleKey: "projectsPage.p2Title",
    descriptionKey: "projectsPage.p2Description",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85",
    yearKey: "projectsPage.practical",
    tagKeys: ["projectsPage.totalStation", "projectsPage.fieldSurvey", "projectsPage.topographicPlan"],
    toolsKey: "projectsPage.p2Tools",
    processKey: "projectsPage.p2Process",
    resultKey: "projectsPage.p2Result",
  },
  {
    number: "03",
    categoryKey: "projectsPage.p3Category",
    titleKey: "projectsPage.p3Title",
    descriptionKey: "projectsPage.p3Description",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85",
    yearKey: "projectsPage.practical",
    tagKeys: ["projectsPage.level", "projectsPage.staff", "projectsPage.elevation"],
    toolsKey: "projectsPage.p3Tools",
    processKey: "projectsPage.p3Process",
    resultKey: "projectsPage.p3Result",
  },
  {
    number: "04",
    categoryKey: "projectsPage.p4Category",
    titleKey: "projectsPage.p4Title",
    descriptionKey: "projectsPage.p4Description",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1400&q=85",
    yearKey: "projectsPage.practical",
    tagKeys: ["UAV", "projectsPage.orthophoto", "projectsPage.monitoring"],
    toolsKey: "projectsPage.p4Tools",
    processKey: "projectsPage.p4Process",
    resultKey: "projectsPage.p4Result",
  },
  {
    number: "05",
    categoryKey: "projectsPage.p5Category",
    titleKey: "projectsPage.p5Title",
    descriptionKey: "projectsPage.p5Description",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85",
    yearKey: "projectsPage.practical",
    tagKeys: ["GIS", "QGIS", "projectsPage.digitalMap"],
    toolsKey: "projectsPage.p5Tools",
    processKey: "projectsPage.p5Process",
    resultKey: "projectsPage.p5Result",
  },
];

function ProjectsPage() {
  const { t } = useTranslation();
  const [expandedProject, setExpandedProject] = useState(null);

  const toggleProject = (number) => {
    setExpandedProject((current) => (current === number ? null : number));
  };

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="projects-shell">
          <div className="projects-eyebrow">
            <span className="projects-status-dot" />
            <span>{t("projectsPage.eyebrow1")}</span>
            <span className="projects-eyebrow-line" />
            <span>{t("projectsPage.eyebrow2")}</span>
          </div>

          <div className="projects-hero-content">
            <p className="projects-kicker">{t("projectsPage.kicker")}</p>
            <h1>
              {t("projectsPage.title1")}
              <br />
              <span>{t("projectsPage.title2")}</span>
              <br />
              {t("projectsPage.title3")}
            </h1>

            <div className="projects-hero-bottom">
              <p>{t("projectsPage.intro")}</p>

              <div className="projects-counter">
                <strong>{String(projects.length).padStart(2, "0")}</strong>
                <span>{t("projectsPage.direction")}</span>
              </div>
            </div>
          </div>

          <div className="projects-hero-note">
            <span className="projects-note-icon">✳</span>
            <span>{t("projectsPage.note")}</span>
          </div>
        </div>
      </section>

      <section className="projects-grid-section projects-shell">
        <div className="projects-section-heading">
          <div>
            <span className="projects-section-index">01 / PORTFOLIO</span>
            <h2>{t("projectsPage.portfolio")}</h2>
          </div>
          <p>{t("projectsPage.categories")}</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const isExpanded = expandedProject === project.number;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={t(project.titleKey)}
                    className="project-image"
                    loading="lazy"
                  />
                  <span className="project-number">{project.number}</span>
                  <span className="project-image-category">
                    {t(project.categoryKey)}
                  </span>
                  <div className="project-image-caption">
                    <span>{t("projectsPage.practiceArea")}</span>
                    <span>↗</span>
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span>{t(project.categoryKey)}</span>
                    <span>{t(project.yearKey)}</span>
                  </div>

                  <h3>{t(project.titleKey)}</h3>
                  <p className="project-description">{t(project.descriptionKey)}</p>

                  <div className="project-tags">
                    {project.tagKeys.map((tagKey) => (
                      <span key={tagKey}>{tagKey.startsWith("projectsPage.") ? t(tagKey) : tagKey}</span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div className="project-details">
                      <div>
                        <span className="project-detail-label">
                          {t("projectsPage.tools")}
                        </span>
                        <p>{t(project.toolsKey)}</p>
                      </div>
                      <div>
                        <span className="project-detail-label">
                          {t("projectsPage.process")}
                        </span>
                        <p>{t(project.processKey)}</p>
                      </div>
                      <div>
                        <span className="project-detail-label">
                          {t("projectsPage.result")}
                        </span>
                        <p>{t(project.resultKey)}</p>
                      </div>
                    </div>
                  )}

                  <button
                    className="project-view-button"
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleProject(project.number)}
                  >
                    <span>{isExpanded ? t("projectsPage.close") : t("projectsPage.details")}</span>
                    <span className={isExpanded ? "project-button-arrow is-open" : "project-button-arrow"}>
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-more">
          <span>{t("projectsPage.more")}</span>
          <Link to="/contact" className="projects-contact-button">
            {t("contact")} <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="projects-cta">
        <div className="projects-shell projects-cta-inner">
          <div className="projects-cta-label">{t("projectsPage.ctaLabel")}</div>
          <h2>
            {t("projectsPage.ctaTitle1")}
            <br />
            <span>{t("projectsPage.ctaTitle2")}</span>
          </h2>
          <p>{t("projectsPage.ctaText")}</p>
          <Link to="/contact" className="projects-cta-link">
            {t("projectsPage.ctaButton")} <span>↗</span>
          </Link>
        </div>
      </section>

      <footer className="projects-footer">
        <div className="projects-shell projects-footer-grid">
          <div className="projects-footer-brand">
            <strong>{t("projectsPage.footerBrand")}</strong>
            <p>{t("projectsPage.footerDescription")}</p>
          </div>

          <div className="projects-footer-column">
            <span>{t("projectsPage.pages")}</span>
            <Link to="/">{t("home")}</Link>
            <Link to="/geodesy">{t("geodesy")}</Link>
            <Link to="/gis">GIS</Link>
            <Link to="/projects">{t("projects")}</Link>
          </div>

          <div className="projects-footer-column">
            <span>{t("projectsPage.directions")}</span>
            <p>{t("projectsPage.dir1")}</p>
            <p>{t("projectsPage.dir2")}</p>
            <p>{t("projectsPage.dir3")}</p>
            <p>{t("projectsPage.dir4")}</p>
          </div>

          <div className="projects-footer-column">
            <span>{t("projectsPage.contactLabel")}</span>
            <Link to="/contact">{t("projectsPage.sendInquiry")} ↗</Link>
            <p>{t("projectsPage.footerText")}</p>
          </div>

          <div className="projects-footer-bottom">
            <span>{t("projectsPage.footerCopyright")}</span>
            <span>{t("projectsPage.footerMotto")}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default ProjectsPage;