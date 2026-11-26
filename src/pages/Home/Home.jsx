
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Home.css";

const services = [
  {
    no: "01",
    tag: "service1Tag",
    title: "service1Title",
    text: "service1Text",
    image:
      "https://www.pexels.com/photo/antique-exhibit-in-a-museum-12236827/",
    alt: "service1Alt",
    to: "/geodesy",
  },
  {
    no: "02",
    tag: "service2Tag",
    title: "service2Title",
    text: "service2Text",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    alt: "service2Alt",
    to: "/gis",
  },
  {
    no: "03",
    tag: "service3Tag",
    title: "service3Title",
    text: "service3Text",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=85",
    alt: "service3Alt",
    to: "/gis",
  },
];

const steps = [
  ["01", "step1Title", "step1Text"],
  ["02", "step2Title", "step2Text"],
  ["03", "step3Title", "step3Text"],
  ["04", "step4Title", "step4Text"],
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-container">
          <div className="home-eyebrow">
            <i /> {t("homeEyebrow")}
          </div>

          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <span className="home-kicker">{t("homeKicker")}</span>
              <h1>
                {t("heroTitle1")}
                <br />
                {t("heroTitle2")} <em>{t("heroTitle3")}</em>
              </h1>
              <p>{t("heroDescription")}</p>

              <div className="home-actions">
                <Link to="/projects" className="home-btn home-btn-dark">
                  {t("exploreProjects")} <b>↗</b>
                </Link>
                <Link to="/contact" className="home-simple-link">
                  {t("getInTouch")} <b>↗</b>
                </Link>
              </div>
            </div>

            <div className="home-hero-visual">
              <img
                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=90"
                alt={t("heroImageAlt")}
                fetchPriority="high"
              />
              <div className="home-hero-shade" />
              <div className="home-coordinate">
                <span>{t("fieldReference")}</span>
                <strong>41°18'40.0&quot;N</strong>
                <strong>69°16'47.0&quot;E</strong>
              </div>
              <div className="home-hero-caption">
                <span>01 / {t("spatialPerspective")}</span>
                <span>WGS 84</span>
              </div>
              <span className="home-hero-code">GEO—01</span>
            </div>
          </div>

          <div className="home-hero-foot">
            <span>GEODESY &amp; GEOINFORMATICS</span>
            <span>{t("scienceTechnologyAccuracy")}</span>
            <span>{t("scrollToExplore")} ↓</span>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="home-container home-intro-grid">
          <div className="home-section-label">
            01 — {t("ourApproach")} <i />
          </div>
          <div>
            <h2>
              {t("introTitle")} <em>{t("introTitleEmphasis")}</em>
            </h2>
            <div className="home-intro-bottom">
              <p>{t("introDescription")}</p>
              <Link to="/geodesy" className="home-underlined-link">
                {t("discoverOurField")} ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="home-container">
          <div className="home-section-heading">
            <div>
              <span>02 — {t("coreExpertise")}</span>
              <h2>{t("ourFields")}</h2>
            </div>
            <p>{t("fieldsDescription")}</p>
          </div>

          <div className="home-service-grid">
            {services.map((service) => (
              <article className="home-service-card" key={service.no}>
                <Link to={service.to} className="home-service-image">
                  <img
                    src={service.image}
                    alt={t(service.alt)}
                    loading="lazy"
                  />
                  <span className="home-service-no">{service.no}</span>
                  <span className="home-service-arrow">↗</span>
                </Link>

                <div className="home-service-meta">
                  <span>{t(service.tag)}</span>
                  <span>FIELD {service.no}</span>
                </div>

                <h3>{t(service.title)}</h3>
                <p>{t(service.text)}</p>
                <Link to={service.to} className="home-service-link">
                  {t("exploreField")} ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-feature">
        <img
          src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1900&q=85"
          alt={t("featureImageAlt")}
          loading="lazy"
        />
        <div className="home-feature-overlay" />
        <div className="home-container home-feature-content">
          <span>03 — {t("technologyMethod")}</span>
          <h2>
            {t("featureTitle1")}
            <br />
            {t("featureTitle2")}
          </h2>
          <p>{t("featureDescription")}</p>
          <Link to="/geodesy" className="home-btn home-btn-light">
            {t("learnAboutGeodesy")} <b>↗</b>
          </Link>
          <small>DATA / 03</small>
        </div>
      </section>

      <section className="home-process">
        <div className="home-container home-process-grid">
          <div className="home-process-intro">
            <span>04 — {t("howWeWork")}</span>
            <h2>{t("processTitle")}</h2>
            <p>{t("processDescription")}</p>
            <Link to="/projects" className="home-underlined-link">
              {t("viewOurProjects")} ↗
            </Link>
          </div>

          <div className="home-steps">
            {steps.map(([no, title, text]) => (
              <div className="home-step" key={no}>
                <span>{no}</span>
                <div>
                  <h3>{t(title)}</h3>
                  <p>{t(text)}</p>
                </div>
                <b>↗</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-container home-cta-inner">
          <div>
            <span>05 — {t("startConversation")}</span>
            <h2>{t("ctaTitle")}</h2>
            <p>{t("ctaDescription")}</p>
          </div>
          <Link to="/contact" className="home-btn home-btn-dark">
            {t("contactOurTeam")} <b>↗</b>
          </Link>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-container">
          <div className="home-footer-grid">
            <div className="home-footer-brand">
              <strong>
                GEODESY <i>&amp;</i>
                <br />
                GEOINFORMATICS
              </strong>
              <p>{t("footerBrandDescription")}</p>
            </div>

            <div className="home-footer-col">
              <span>{t("footerExplore")}</span>
              <Link to="/">{t("home")}</Link>
              <Link to="/geodesy">{t("geodesy")}</Link>
              <Link to="/gis">{t("gisUav")}</Link>
              <Link to="/projects">{t("projects")}</Link>
              <Link to="/contact">{t("contact")}</Link>
            </div>

            <div className="home-footer-col">
              <span>{t("footerInstitute")}</span>
              <a href="#about">{t("about")}</a>
              <a href="#research">{t("research")}</a>
              <a href="#publications">{t("publications")}</a>
              <a href="#standards">{t("standards")}</a>
            </div>

            <div className="home-footer-col">
              <span>{t("footerGetInTouch")}</span>
              <p>{t("location")}</p>
              <a href="mailto:info@example.com">info@example.com</a>
              <a href="tel:+998710000000">+998 71 000 00 00</a>
              <Link to="/contact">{t("sendInquiry")} ↗</Link>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>© 2026 {t("copyrightText")}</span>
            <div>
              <a href="#privacy">{t("privacyPolicy")}</a>
              <a href="#terms">{t("termsOfService")}</a>
              <span>{t("designedForPrecision")}</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
