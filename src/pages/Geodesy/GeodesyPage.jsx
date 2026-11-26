import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Geodesy.css';

const instruments = [
  {
    number: '01',
    titleKey: 'geodesyPage.i1Title', categoryKey: 'geodesyPage.i1Category', descriptionKey: 'geodesyPage.i1Description',
    useKeys: ['geodesyPage.i1Use1','geodesyPage.i1Use2','geodesyPage.i1Use3'], detailKey: 'geodesyPage.i1Detail',
  },
  {
    number: '02',
    titleKey: 'geodesyPage.i2Title', categoryKey: 'geodesyPage.i2Category', descriptionKey: 'geodesyPage.i2Description',
    useKeys: ['geodesyPage.i2Use1','geodesyPage.i2Use2','geodesyPage.i2Use3'], detailKey: 'geodesyPage.i2Detail',
  },
  {
    number: '03',
    titleKey: 'geodesyPage.i3Title', categoryKey: 'geodesyPage.i3Category', descriptionKey: 'geodesyPage.i3Description',
    useKeys: ['geodesyPage.i3Use1','geodesyPage.i3Use2','geodesyPage.i3Use3'], detailKey: 'geodesyPage.i3Detail',
  },
  {
    number: '04',
    titleKey: 'geodesyPage.i4Title', categoryKey: 'geodesyPage.i4Category', descriptionKey: 'geodesyPage.i4Description',
    useKeys: ['geodesyPage.i4Use1','geodesyPage.i4Use2','geodesyPage.i4Use3'], detailKey: 'geodesyPage.i4Detail',
  },
  {
    number: '05',
    titleKey: 'geodesyPage.i5Title', categoryKey: 'geodesyPage.i5Category', descriptionKey: 'geodesyPage.i5Description',
    useKeys: ['geodesyPage.i5Use1','geodesyPage.i5Use2','geodesyPage.i5Use3'], detailKey: 'geodesyPage.i5Detail',
  },
  {
    number: '06',
    titleKey: 'geodesyPage.i6Title', categoryKey: 'geodesyPage.i6Category', descriptionKey: 'geodesyPage.i6Description',
    useKeys: ['geodesyPage.i6Use1','geodesyPage.i6Use2','geodesyPage.i6Use3'], detailKey: 'geodesyPage.i6Detail',
  },
  {
    number: '07',
    titleKey: 'geodesyPage.i7Title', categoryKey: 'geodesyPage.i7Category', descriptionKey: 'geodesyPage.i7Description',
    useKeys: ['geodesyPage.i7Use1','geodesyPage.i7Use2','geodesyPage.i7Use3'], detailKey: 'geodesyPage.i7Detail',
  },
  {
    number: '08',
    titleKey: 'geodesyPage.i8Title', categoryKey: 'geodesyPage.i8Category', descriptionKey: 'geodesyPage.i8Description',
    useKeys: ['geodesyPage.i8Use1','geodesyPage.i8Use2','geodesyPage.i8Use3'], detailKey: 'geodesyPage.i8Detail',
  },
];

const technologies = [
  {
    number: '01.1',
    titleKey: 'geodesyPage.t1Title', descriptionKey: 'geodesyPage.t1Description',
    tagKeys: ['geodesyPage.t1Tag1','geodesyPage.t1Tag2','geodesyPage.t1Tag3'],
  },
  {
    number: '01.2',
    titleKey: 'geodesyPage.t2Title', descriptionKey: 'geodesyPage.t2Description',
    tagKeys: ['geodesyPage.t2Tag1','geodesyPage.t2Tag2','geodesyPage.t2Tag3'],
  },
  {
    number: '01.3',
    titleKey: 'geodesyPage.t3Title', descriptionKey: 'geodesyPage.t3Description',
    tagKeys: ['geodesyPage.t3Tag1','geodesyPage.t3Tag2','geodesyPage.t3Tag3'],
  },
  {
    number: '01.4',
    titleKey: 'geodesyPage.t4Title', descriptionKey: 'geodesyPage.t4Description',
    tagKeys: ['geodesyPage.t4Tag1','geodesyPage.t4Tag2','geodesyPage.t4Tag3'],
  },
  {
    number: '01.5',
    titleKey: 'geodesyPage.t5Title', descriptionKey: 'geodesyPage.t5Description',
    tagKeys: ['geodesyPage.t5Tag1','geodesyPage.t5Tag2','geodesyPage.t5Tag3'],
  },
];

const workflow = [
  {
    number: '01',
    icon: '⌖',
    titleKey: 'geodesyPage.w1Title', descriptionKey: 'geodesyPage.w1Description',
  },
  {
    number: '02',
    icon: '⌁',
    titleKey: 'geodesyPage.w2Title', descriptionKey: 'geodesyPage.w2Description',
  },
  {
    number: '03',
    icon: '⌘',
    titleKey: 'geodesyPage.w3Title', descriptionKey: 'geodesyPage.w3Description',
  },
  {
    number: '04',
    icon: '◈',
    titleKey: 'geodesyPage.w4Title', descriptionKey: 'geodesyPage.w4Description',
  },
];

const GeodesyPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    const elements = document.querySelectorAll('.geodesy-page .reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -35px 0px' }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="geodesy-page">
      <section className="geodesy-hero">
        <div className="container geodesy-hero-grid">
          <div className="geodesy-hero-content reveal">
            <span className="section-tag">{t("geodesyPage.tag")}</span>
            <h1 className="geodesy-title">
              {t("geodesyPage.heroTitle1")}
              <br />
              <span>{t("geodesyPage.heroTitle2")}</span>
            </h1>
            <p className="geodesy-desc">{t("geodesyPage.heroDesc")}</p>
            <div className="geodesy-hero-buttons">
              <a href="#instruments" className="geo-btn geo-btn-primary">
                {t("geodesyPage.explore")} <span aria-hidden="true">↘</span>
              </a>
              <Link to="/contact" className="geo-btn geo-btn-secondary">
                {t("geodesyPage.contact")} <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="geodesy-hero-meta">
              <span className="status-dot" />
              {t("geodesyPage.heroMeta")}
            </div>
          </div>

          <div className="geodesy-hero-visual reveal reveal-delay-2" aria-label="Geodetic globe illustration">
            <div className="geo-orbit geo-orbit-one" />
            <div className="geo-orbit geo-orbit-two" />
            <div className="geo-visual-center">
              <div className="geo-crosshair geo-crosshair-top" />
              <div className="geo-globe">
                <div className="geo-globe-grid" />
                <div className="geo-globe-highlight" />
              </div>
              <div className="geo-crosshair geo-crosshair-bottom" />
            </div>
            <div className="geo-data-card geo-data-top">
              <span>{t("geodesyPage.reference")}</span>
              <strong>WGS 84</strong>
            </div>
            <div className="geo-data-card geo-data-bottom">
              <span>{t("geodesyPage.surveyScience")}</span>
              <strong>{t("geodesyPage.earthMeasurement")}</strong>
            </div>
            <div className="geo-coordinate geo-coordinate-left">41°18′ N</div>
            <div className="geo-coordinate geo-coordinate-right">69°16′ E</div>
          </div>
        </div>
      </section>

      <section className="geodesy-intro-strip">
        <div className="container geodesy-intro-inner reveal">
          <div>
            <span className="geodesy-mini-label">{t("geodesyPage.discipline")}</span>
            <h2>{t("geodesyPage.disciplineTitle")}</h2>
          </div>
          <p>{t("geodesyPage.disciplineText")}</p>
        </div>
      </section>

      <section className="geodesy-content-section" id="instruments">
        <div className="container">
          <div className="geodesy-section-heading reveal">
            <div>
              <span className="section-tag">{t("geodesyPage.equipmentTag")}</span>
              <h2>
                {t("geodesyPage.equipmentTitle1")}
                <br />
                <span>{t("geodesyPage.equipmentTitle2")}</span>
              </h2>
            </div>
            <p>{t("geodesyPage.equipmentText")}</p>
          </div>

          <div className="instrument-grid">
            {instruments.map((instrument, index) => (
              <article
                className={`instrument-item reveal reveal-delay-${(index % 3) + 1}`}
                key={instrument.number}
              >
                <div className="instrument-item-top">
                  <span className="instrument-number">{instrument.number}</span>
                  <span className="instrument-category">{t(instrument.categoryKey)}</span>
                </div>
                <h3>{t(instrument.titleKey)}</h3>
                <p>{t(instrument.descriptionKey)}</p>
                <div className="instrument-detail">{t(instrument.detailKey)}</div>
                <ul>
                  {instrument.useKeys.map((useKey) => <li key={useKey}>{t(useKey)}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="instrument-note">{t("geodesyPage.instrumentNote")}</p>
        </div>
      </section>

      <section className="geodesy-content-section geodesy-tech-section" id="technologies">
        <div className="container">
          <div className="geodesy-section-heading reveal">
            <div>
              <span className="section-tag">{t("geodesyPage.methodsTag")}</span>
              <h2>
                {t("geodesyPage.methodsTitle1")}
                <br />
                <span>{t("geodesyPage.methodsTitle2")}</span>
              </h2>
            </div>
            <p>{t("geodesyPage.methodsText")}</p>
          </div>

          <div className="technology-list">
            {technologies.map((technology, index) => (
              <article
                className={`tech-item reveal reveal-delay-${Math.min(index + 1, 3)}`}
                key={technology.number}
              >
                <div className="tech-num">{technology.number}</div>
                <div className="tech-details">
                  <h3>{t(technology.titleKey)}</h3>
                  <p>{t(technology.descriptionKey)}</p>
                  <ul className="tech-sub-list">
                    {technology.tagKeys.map((tagKey) => <li key={tagKey}>{t(tagKey)}</li>)}
                  </ul>
                </div>
                <span className="tech-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="geodesy-workflow">
        <div className="container">
          <div className="geodesy-workflow-heading reveal">
            <span className="section-tag">{t("geodesyPage.workflowTag")}</span>
            <h2>
              {t("geodesyPage.workflowTitle1")}
              <br />
              <span>{t("geodesyPage.workflowTitle2")}</span>
            </h2>
            <p>{t("geodesyPage.workflowText")}</p>
          </div>
          <div className="workflow-grid">
            {workflow.map((step, index) => (
              <article className="workflow-card reveal" key={step.number}>
                <span className="workflow-number">{step.number}</span>
                <div className="workflow-icon" aria-hidden="true">{step.icon}</div>
                <h3>{t(step.titleKey)}</h3>
                <p>{t(step.descriptionKey)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specs-section">
        <div className="container">
          <div className="specs-card reveal">
            <div className="specs-content">
              <span className="section-tag">{t("geodesyPage.ctaTag")}</span>
              <h2>
                {t("geodesyPage.ctaTitle1")}
                <br />
                {t("geodesyPage.ctaTitle2")}
              </h2>
              <p>{t("geodesyPage.ctaText")}</p>
              <Link to="/contact" className="geo-btn geo-btn-light">
                {t("geodesyPage.ctaButton")} <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="specs-decoration" aria-hidden="true">
              <div className="specs-ring specs-ring-one" />
              <div className="specs-ring specs-ring-two" />
              <div className="specs-ring specs-ring-three" />
              <div className="specs-center-dot" />
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-section">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col brand-col">
              <h3>{t("geodesyPage.brand")}</h3>
              <p>
                Exploring Earth measurement and the instruments and
                technologies that transform spatial observations into useful
                information.
              </p>
            </div>
            <div className="footer-col">
              <h4>{t("footerExplore")}</h4>
              <ul>
                <li><Link to="/geodesy">{t("geodesy")}</Link></li>
                <li><Link to="/gis">{t("gisUav")}</Link></li>
                <li><Link to="/projects">{t("projects")}</Link></li>
                <li><Link to="/contact">{t("contact")}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("geodesyPage.learn")}</h4>
              <ul>
                <li><a href="#instruments">{t("geodesyPage.instruments")}</a></li>
                <li><a href="#technologies">{t("geodesyPage.technologies")}</a></li>
                <li><a href="#technologies">{t("geodesyPage.methods")}</a></li>
                <li><a href="#instruments">{t("geodesyPage.fieldEquipment")}</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("footerGetInTouch")}</h4>
              <p>{t("location")}</p>
              <p className="footer-contact-info">
                {t("geodesyPage.footerContactText")}
              </p>
              <Link to="/contact" className="footer-contact-link">{t("geodesyPage.footerContactUs")} ↗</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {t("geodesyPage.brand")}</p>
            <div className="footer-bottom-links">
              <a href="#instruments">{t("geodesyPage.instruments")}</a>
              <Link to="/projects">{t("projects")}</Link>
              <Link to="/contact">{t("contact")}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GeodesyPage;
