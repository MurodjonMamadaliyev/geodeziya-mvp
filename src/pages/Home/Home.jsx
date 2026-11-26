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
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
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

  // Barcha Home tarjimalari homePage ichida
  const tr = (key) => t(`homePage.${key}`);

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="home-hero">
        <div className="home-container">

          <div className="home-eyebrow">
            <i /> {tr("homeEyebrow")}
          </div>

          <div className="home-hero-grid">
            <div className="home-hero-copy">

              <span className="home-kicker">
                {tr("homeKicker")}
              </span>

              <h1>
                {tr("heroTitle1")}
                <br />
                {tr("heroTitle2")} <em>{tr("heroTitle3")}</em>
              </h1>

              <p>{tr("heroDescription")}</p>

              <div className="home-actions">
                <Link to="/projects" className="home-btn home-btn-dark">
                  {tr("exploreProjects")} <b>↗</b>
                </Link>

                <Link to="/contact" className="home-simple-link">
                  {tr("getInTouch")} <b>↗</b>
                </Link>
              </div>
            </div>

            <div className="home-hero-visual">
              <img
                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=90"
                alt={tr("heroImageAlt")}
                fetchPriority="high"
              />

              <div className="home-hero-shade" />

              <div className="home-coordinate">
                <span>{tr("fieldReference")}</span>
                <strong>41°18'40.0&quot;N</strong>
                <strong>69°16'47.0&quot;E</strong>
              </div>

              <div className="home-hero-caption">
                <span>01 / {tr("spatialPerspective")}</span>
                <span>WGS 84</span>
              </div>

              <span className="home-hero-code">GEO—01</span>
            </div>
          </div>

          <div className="home-hero-foot">
            <span>GEODESY &amp; GEOINFORMATICS</span>
            <span>{tr("scienceTechnologyAccuracy")}</span>
            <span>{tr("scrollToExplore")} ↓</span>
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="home-intro">
        <div className="home-container home-intro-grid">

          <div className="home-section-label">
            01 — {tr("ourApproach")} <i />
          </div>

          <div>
            <h2>
              {tr("introTitle")}{" "}
              <em>{tr("introTitleEmphasis")}</em>
            </h2>

            <div className="home-intro-bottom">
              <p>{tr("introDescription")}</p>

              <Link to="/geodesy" className="home-underlined-link">
                {tr("discoverOurField")} ↗
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <span>02 — {tr("coreExpertise")}</span>
              <h2>{tr("ourFields")}</h2>
            </div>

            <p>{tr("fieldsDescription")}</p>
          </div>

          <div className="home-service-grid">

            {services.map((service) => (
              <article className="home-service-card" key={service.no}>

                <Link to={service.to} className="home-service-image">
                  <img
                    src={service.image}
                    alt={tr(service.alt)}
                    loading="lazy"
                  />

                  <span className="home-service-no">
                    {service.no}
                  </span>

                  <span className="home-service-arrow">↗</span>
                </Link>

                <div className="home-service-meta">
                  <span>{tr(service.tag)}</span>
                  <span>FIELD {service.no}</span>
                </div>

                <h3>{tr(service.title)}</h3>
                <p>{tr(service.text)}</p>

                <Link to={service.to} className="home-service-link">
                  {tr("exploreField")} ↗
                </Link>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURE */}
      <section className="home-feature">

        <img
          src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1900&q=85"
          alt={tr("featureImageAlt")}
          loading="lazy"
        />

        <div className="home-feature-overlay" />

        <div className="home-container home-feature-content">

          <span>03 — {tr("technologyMethod")}</span>

          <h2>
            {tr("featureTitle1")}
            <br />
            {tr("featureTitle2")}
          </h2>

          <p>{tr("featureDescription")}</p>

          <Link to="/geodesy" className="home-btn home-btn-light">
            {tr("learnAboutGeodesy")} <b>↗</b>
          </Link>

          <small>DATA / 03</small>

        </div>
      </section>

      {/* PROCESS */}
      <section className="home-process">
        <div className="home-container home-process-grid">

          <div className="home-process-intro">

            <span>04 — {tr("howWeWork")}</span>

            <h2>{tr("processTitle")}</h2>

            <p>{tr("processDescription")}</p>

            <Link to="/projects" className="home-underlined-link">
              {tr("viewOurProjects")} ↗
            </Link>

          </div>

          <div className="home-steps">

            {steps.map(([no, title, text]) => (
              <div className="home-step" key={no}>

                <span>{no}</span>

                <div>
                  <h3>{tr(title)}</h3>
                  <p>{tr(text)}</p>
                </div>

                <b>↗</b>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="home-container home-cta-inner">

          <div>
            <span>05 — {tr("startConversation")}</span>
            <h2>{tr("ctaTitle")}</h2>
            <p>{tr("ctaDescription")}</p>
          </div>

          <Link to="/contact" className="home-btn home-btn-dark">
            {tr("contactOurTeam")} <b>↗</b>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="home-container">

          <div className="home-footer-grid">

            <div className="home-footer-brand">
              <strong>
                GEODESY <i>&amp;</i>
                <br />
                GEOINFORMATICS
              </strong>

              <p>{tr("footerBrandDescription")}</p>
            </div>

            <div className="home-footer-col">
              <span>{tr("footerExplore")}</span>

              <Link to="/">{t("home")}</Link>
              <Link to="/geodesy">{t("geodesy")}</Link>
              <Link to="/gis">{tr("gisUav")}</Link>
              <Link to="/projects">{t("projects")}</Link>
              <Link to="/contact">{t("contact")}</Link>
            </div>

            <div className="home-footer-col">
              <span>{tr("footerInstitute")}</span>

              <a href="#about">{tr("about")}</a>
              <a href="#research">{tr("research")}</a>
              <a href="#publications">{tr("publications")}</a>
              <a href="#standards">{tr("standards")}</a>
            </div>

            <div className="home-footer-col">
              <span>{tr("footerGetInTouch")}</span>

              <p>{tr("location")}</p>

              <a href="mailto:info@example.com">
                info@example.com
              </a>

              <a href="tel:+998710000000">
                +998 71 000 00 00
              </a>

              <Link to="/contact">
                {tr("sendInquiry")} ↗
              </Link>
            </div>

          </div>

          <div className="home-footer-bottom">

            <span>
              © 2026 {tr("copyrightText")}
            </span>

            <div>
              <a href="#privacy">{tr("privacyPolicy")}</a>
              <a href="#terms">{tr("termsOfService")}</a>
              <span>{tr("designedForPrecision")}</span>
            </div>

          </div>

        </div>
      </footer>

    </main>
  );
}
