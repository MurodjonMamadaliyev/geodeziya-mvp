import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Gis.css";

const technologies = [
  {
    number: "01",
    categoryKey: "gisPage.tech1Category",
    titleKey: "gisPage.tech1Title",
    descriptionKey: "gisPage.tech1Description",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageAltKey: "gisPage.tech1Alt",
    featureKeys: ["gisPage.tech1Feature1", "gisPage.tech1Feature2", "gisPage.tech1Feature3"],
    tag: "GIS",
  },
  {
    number: "02",
    categoryKey: "gisPage.tech2Category",
    titleKey: "gisPage.tech2Title",
    descriptionKey: "gisPage.tech2Description",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
    imageAltKey: "gisPage.tech2Alt",
    featureKeys: ["gisPage.tech2Feature1", "gisPage.tech2Feature2", "gisPage.tech2Feature3"],
    tag: "REMOTE SENSING",
  },
  {
    number: "03",
    categoryKey: "gisPage.tech3Category",
    titleKey: "gisPage.tech3Title",
    descriptionKey: "gisPage.tech3Description",
    image:
      "https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=1200&q=85",
    imageAltKey: "gisPage.tech3Alt",
    featureKeys: ["gisPage.tech3Feature1", "gisPage.tech3Feature2", "gisPage.tech3Feature3"],
    tag: "UAV / DRONE",
  },
  {
    number: "04",
    categoryKey: "gisPage.tech4Category",
    titleKey: "gisPage.tech4Title",
    descriptionKey: "gisPage.tech4Description",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageAltKey: "gisPage.tech4Alt",
    featureKeys: ["gisPage.tech4Feature1", "gisPage.tech4Feature2", "gisPage.tech4Feature3"],
    tag: "CARTOGRAPHY",
  },
];

const applications = [
  {
    number: "A",
    titleKey: "gisPage.app1Title",
    textKey: "gisPage.app1Text",
    image:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=85",
    altKey: "gisPage.app1Alt",
  },
  {
    number: "B",
    titleKey: "gisPage.app2Title",
    textKey: "gisPage.app2Text",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    altKey: "gisPage.app2Alt",
  },
  {
    number: "C",
    titleKey: "gisPage.app3Title",
    textKey: "gisPage.app3Text",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    altKey: "gisPage.app3Alt",
  },
];

const workflow = [
  {
    number: "01",
    titleKey: "gisPage.step1Title",
    textKey: "gisPage.step1Text",
  },
  {
    number: "02",
    titleKey: "gisPage.step2Title",
    textKey: "gisPage.step2Text",
  },
  {
    number: "03",
    titleKey: "gisPage.step3Title",
    textKey: "gisPage.step3Text",
  },
  {
    number: "04",
    titleKey: "gisPage.step4Title",
    textKey: "gisPage.step4Text",
  },
];

function ImageWithFallback({ src, alt, className = "" }) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.opacity = "0";
        event.currentTarget.parentElement.classList.add("gis-image-failed");
      }}
    />
  );
}

const GisPage = () => {
  const { t } = useTranslation();
  return (
    <main className="gis-page">
      <section className="gis-hero">
        <div className="gis-container">
          <div className="gis-hero-grid">
            <div className="gis-hero-content">
              <div className="gis-eyebrow">
                <span className="gis-status-dot" />
                {t("gisPage.eyebrow")}
              </div>
              <h1 className="gis-title">
                {t("gisPage.title1")}
                <br />
                <span>{t("gisPage.title2")}</span>
                <br />
                {t("gisPage.title3")}
              </h1>
              <p className="gis-desc">{t("gisPage.desc")}</p>
              <div className="gis-hero-actions">
                <Link to="/projects" className="gis-btn gis-btn-primary">
                  {t("gisPage.projects")} <span>↗</span>
                </Link>
                <Link to="/contact" className="gis-btn gis-btn-outline">
                  {t("gisPage.contact")}
                </Link>
              </div>
              <div className="gis-hero-note">
                <span>{t("gisPage.spatialData")}</span>
                <span className="gis-note-line" />
                GIS · REMOTE SENSING · UAV
              </div>
            </div>

            <div className="gis-visual">
              <div className="gis-hero-photo">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=90"
                  alt="Yer sayyorasi va raqamli geofazoviy texnologiyalar"
                />
                <div className="gis-photo-overlay" />
                <div className="gis-photo-caption">
                  <span>{t("gisPage.geoSpace")}</span>
                  <strong>{t("gisPage.digitalEarth")}</strong>
                </div>
                <div className="gis-photo-coordinate">41°18′ N / 69°16′ E</div>
              </div>
              <div className="gis-floating-card gis-floating-top">
                <span className="gis-floating-icon">⌖</span>
                <div>
                  <strong>{t("gisPage.spatialAnalysis")}</strong>
                  <small>{t("gisPage.regionalData")}</small>
                </div>
              </div>
              <div className="gis-floating-card gis-floating-bottom">
                <span className="gis-floating-icon">◉</span>
                <div>
                  <strong>{t("gisPage.digitalMaps")}</strong>
                  <small>{t("gisPage.viewCompare")}</small>
                </div>
              </div>
              <div className="gis-visual-index">GEO / 002</div>
            </div>
          </div>
          <div className="gis-hero-bottom">
            <span>GEOGRAPHIC INFORMATION SYSTEMS</span>
            <span>DATA → ANALYSIS → INSIGHT</span>
          </div>
        </div>
      </section>

      <section className="gis-overview">
        <div className="gis-container gis-overview-grid">
          <div className="gis-overview-heading">
            <span className="gis-section-label">{t("gisPage.whatTag")}</span>
            <h2>
              {t("gisPage.whatTitle1")}
              <br />
              <span>{t("gisPage.whatTitle2")}</span>
            </h2>
          </div>
          <div className="gis-overview-content">
            <p>{t("gisPage.whatText1")}</p>
            <p>{t("gisPage.whatText2")}</p>
            <div className="gis-overview-stats">
              <div className="gis-stat">
                <strong>01</strong>
                <span>{t("gisPage.stat1")}</span>
              </div>
              <div className="gis-stat">
                <strong>02</strong>
                <span>{t("gisPage.stat2")}</span>
              </div>
              <div className="gis-stat">
                <strong>03</strong>
                <span>{t("gisPage.stat3")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gis-technologies" id="technologies">
        <div className="gis-container">
          <div className="gis-section-heading">
            <div>
              <span className="gis-section-label">{t("gisPage.directionsTag")}</span>
              <h2>
                {t("gisPage.directionsTitle1")}
                <br />
                <span>{t("gisPage.directionsTitle2")}</span>
              </h2>
            </div>
            <p>{t("gisPage.directionsText")}</p>
          </div>

          <div className="gis-tech-grid">
            {technologies.map((tech) => (
              <article className="gis-tech-card" key={tech.number}>
                <div className="gis-tech-image">
                  <ImageWithFallback src={tech.image} alt={t(tech.imageAltKey)} />
                  <span className="gis-tech-image-number">{tech.number}</span>
                  <span className="gis-tech-image-tag">{tech.tag}</span>
                </div>
                <div className="gis-tech-card-body">
                  <div className="gis-tech-card-top">
                    <span className="gis-tech-number">{t(tech.categoryKey)}</span>
                    <span className="gis-tech-icon">↗</span>
                  </div>
                  <h3>{t(tech.titleKey)}</h3>
                  <p>{t(tech.descriptionKey)}</p>
                  <ul>
                    {tech.featureKeys.map((featureKey) => (
                      <li key={featureKey}>
                        <span>＋</span>
                        {t(featureKey)}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gis-applications">
        <div className="gis-container">
          <div className="gis-section-heading">
            <div>
              <span className="gis-section-label">{t("gisPage.applicationsTag")}</span>
              <h2>
                {t("gisPage.applicationsTitle1")}
                <br />
                <span>{t("gisPage.applicationsTitle2")}</span>
              </h2>
            </div>
            <p>{t("gisPage.applicationsText")}</p>
          </div>

          <div className="gis-application-list">
            {applications.map((item) => (
              <article className="gis-application" key={item.number}>
                <div className="gis-application-image">
                  <ImageWithFallback src={item.image} alt={t(item.altKey)} />
                </div>
                <div className="gis-application-content">
                  <span className="gis-application-number">{item.number}</span>
                  <h3>{t(item.titleKey)}</h3>
                  <p>{t(item.textKey)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gis-workflow" id="workflow">
        <div className="gis-container">
          <div className="gis-workflow-heading">
            <span className="gis-section-label">{t("gisPage.workflowTag")}</span>
            <h2>
              {t("gisPage.workflowTitle1")}
              <br />
              <span>{t("gisPage.workflowTitle2")}</span>
            </h2>
            <p>{t("gisPage.workflowText")}</p>
          </div>
          <div className="gis-workflow-grid">
            {workflow.map((item) => (
              <div className="gis-workflow-item" key={item.number}>
                <span className="gis-workflow-number">{item.number}</span>
                <div className="gis-workflow-line" />
                <h3>{t(item.titleKey)}</h3>
                <p>{t(item.textKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gis-cta">
        <div className="gis-container">
          <div className="gis-cta-card">
            <div className="gis-cta-content">
              <span className="gis-section-label">{t("gisPage.ctaTag")}</span>
              <h2>{t("gisPage.ctaTitle1")}<br /><span>{t("gisPage.ctaTitle2")}</span><br />{t("gisPage.ctaTitle3")}</h2>
              <p>{t("gisPage.ctaText")}</p>
              <Link to="/contact" className="gis-btn gis-btn-primary">
                {t("gisPage.contact")} <span>↗</span>
              </Link>
            </div>
            <div className="gis-cta-image">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1100&q=85"
                alt="Tog‘li hudud va tabiiy relyef"
              />
              <div className="gis-cta-image-caption">OBSERVE · ANALYSE · MAP</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="gis-footer">
        <div className="gis-container">
          <div className="gis-footer-grid">
            <div className="gis-footer-brand">
              <Link to="/" className="gis-brand">
                <span className="gis-brand-mark">G</span>
                <span>GEO<span>SPACE</span></span>
              </Link>
              <p>{t("gisPage.footerText")}</p>
              <span className="gis-footer-location">{t("gisPage.location")}</span>
            </div>
            <div className="gis-footer-column">
              <h4>{t("gisPage.footerSections")}</h4>
              <Link to="/geodesy">{t("geodesy")}</Link>
              <Link to="/gis">{t("gisPage.footerGIS")}</Link>
              <Link to="/projects">{t("projects")}</Link>
            </div>
            <div className="gis-footer-column">
              <h4>{t("gisPage.footerPage")}</h4>
              <a href="#technologies">{t("gisPage.technologies")}</a>
              <a href="#workflow">{t("gisPage.workflow")}</a>
              <Link to="/contact">{t("contact")}</Link>
            </div>
            <div className="gis-footer-column">
              <h4>{t("gisPage.footerContact")}</h4>
              <a href="mailto:info@geodesy.uz">info@geodesy.uz</a>
              <span>{t("gisPage.locationName")}</span>
              <Link to="/contact" className="gis-footer-contact-link">
                {t("contact")} ↗
              </Link>
            </div>
          </div>
          <div className="gis-footer-bottom">
            <span>{t("gisPage.footerCopyright")}</span>
            <span>{t("gisPage.footerMotto")}</span>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default GisPage;
