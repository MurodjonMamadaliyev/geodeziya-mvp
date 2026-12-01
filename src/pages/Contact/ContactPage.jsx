import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Contact.css";

const response = await fetch("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
});

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "Technical Data Request",
  message: "",
};

export default function ContactPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [statusType, setStatusType] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status) {
      setStatus("");
      setStatusType("");
    }
  }
  
  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus("");
    setStatusType("");

    try {
    const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent. Please try again.");
      }

      setStatus(t("contactPage.success"));
      setStatusType("success");
      setForm(initialForm);
    } catch (error) {
      setStatus(
        error.message === "Failed to fetch"
          ? t("contactPage.failed")
          : error.message
      );
      setStatusType("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-eyebrow">
          <span className="contact-dot" />
          <span>{t("contactPage.eyebrow")}</span>
        </div>

        <div className="contact-hero-content">
          <div>
            <p className="contact-kicker">{t("contactPage.kicker")}</p>
            <h1>
              {t("contactPage.title1")}<br />
              {t("contactPage.title2")}<span>.</span>
            </h1>
          </div>
          <p className="contact-intro">{t("contactPage.intro")}</p>
        </div>
        <div className="contact-hero-index">
          <span>GEODESY &amp; GEOINFORMATICS</span>
          <span>01 / CONTACT</span>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-form-column">
          <div className="contact-section-heading">
            <span className="contact-number">01</span>
            <div>
              <span className="contact-info-label">{t("contactPage.send")}</span>
              <h2>{t("contactPage.help")}</h2>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-name-row">
              <label className="contact-field">
                <span>{t("contactPage.firstName")} <i>*</i></span>
                <input
                  type="text"
                  name="firstName"
                  placeholder={t("contactPage.firstPlaceholder")}
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="contact-field">
                <span>{t("contactPage.lastName")} <i>*</i></span>
                <input
                  type="text"
                  name="lastName"
                  placeholder={t("contactPage.lastPlaceholder")}
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="contact-field">
              <span>{t("contactPage.email")} <i>*</i></span>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact-field">
              <span>{t("contactPage.requestType")}</span>
              <select name="subject" value={form.subject} onChange={handleChange}>
                <option value="Technical Data Request">{t("contactPage.optionTechnical")}</option>
                <option value="Geodetic Surveying">{t("contactPage.optionGeodetic")}</option>
                <option value="GIS and Mapping">{t("contactPage.optionGIS")}</option>
                <option value="Research Collaboration">{t("contactPage.optionResearch")}</option>
                <option value="Other Inquiry">{t("contactPage.optionOther")}</option>
              </select>
            </label>

            <label className="contact-field">
              <span>{t("contactPage.message")} <i>*</i></span>
              <textarea
                name="message"
                placeholder={t("contactPage.messagePlaceholder")}
                value={form.message}
                onChange={handleChange}
                rows={6}
                required
              />
            </label>

            <div className="contact-form-bottom">
              <p><i>*</i> {t("contactPage.required")}</p>
              <button type="submit" className="contact-submit" disabled={sending}>
                <span>{sending ? t("contactPage.sending") : t("contactPage.submit")}</span>
                <span className="contact-submit-arrow">{sending ? "…" : "↗"}</span>
              </button>
            </div>

            {status && (
              <p
                className={`contact-form-status ${statusType === "error" ? "is-error" : "is-success"}`}
                role="status"
                aria-live="polite"
              >
                <span className="contact-status-mark">{statusType === "error" ? "!" : "✓"}</span>
                {status}
              </p>
            )}
          </form>
        </div>

        <aside className="contact-info-column">
          <div className="contact-section-heading">
            <span className="contact-number">02</span>
            <div>
              <span className="contact-info-label">{t("contactPage.direct")}</span>
              <h2>{t("contactPage.reach")}</h2>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-block">
              <span className="contact-info-label">GENERAL INFORMATION</span>
              <h3>Institute of Geodesy<br />&amp; Geoinformatics</h3>
              <p>100 Spatial Plaza, Suite 400<br />Tashkent, Uzbekistan</p>
              <a href="mailto:info@example.com">info@example.com <span>↗</span></a>
              <a href="tel:+998710000000">+998 71 000 00 00 <span>↗</span></a>
            </div>

            <div className="contact-info-divider" />

            <div className="contact-info-block">
              <span className="contact-info-label">FIELD LOCATION</span>
              <div className="contact-coordinates">
                <div><span>LATITUDE</span><strong>41.3111° N</strong></div>
                <div><span>LONGITUDE</span><strong>69.2797° E</strong></div>
                <div><span>ELEVATION</span><strong>489.2 m</strong></div>
              </div>
            </div>
          </div>

          <div className="contact-map-wrap">
            <div className="contact-map-topline">
              <span>{t("contactPage.locationLabel")}</span>
              <span>41°18′40″N</span>
            </div>
            <a
              className="contact-map"
              href="https://www.openstreetmap.org/?mlat=41.3111&mlon=69.2797#map=15/41.3111/69.2797"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Tashkent location on OpenStreetMap"
            >
              <iframe
                title="Map showing the Tashkent location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=69.245%2C41.295%2C69.315%2C41.33&layer=mapnik&marker=41.3111%2C69.2797"
                loading="lazy"
                tabIndex="-1"
              />
              <span className="contact-map-caption">{t("contactPage.exploreMap")} <b>↗</b></span>
            </a>
          </div>

          <p className="contact-response-note">
            <span className="contact-dot" />
            {t("contactPage.responseNote")}
          </p>
        </aside>
      </section>

      <footer className="contact-footer">
        <div className="contact-footer-brand">
          <strong>{t("contactPage.footerBrand")}</strong>
          <p>{t("contactPage.footerDescription")}</p>
        </div>

        <div className="contact-footer-column">
          <span>{t("footerExplore")}</span>
          <Link to="/">{t("home")}</Link>
          <Link to="/geodesy">{t("geodesy")}</Link>
          <Link to="/gis">{t("gisUav")}</Link>
          <Link to="/projects">{t("projects")}</Link>
          <Link to="/contact">{t("contact")}</Link>
        </div>

        <div className="contact-footer-column">
          <span>{t("footerInstitute")}</span>
          <a href="#about">{t("about")}</a>
          <a href="#research">{t("research")}</a>
          <a href="#publications">{t("publications")}</a>
          <a href="#standards">{t("standards")}</a>
        </div>

        <div className="contact-footer-column">
          <span>{t("footerGetInTouch")}</span>
          <p>{t("location")}</p>
          <a href="mailto:info@example.com">info@example.com</a>
          <a href="tel:+998710000000">+998 71 000 00 00</a>
        </div>

        <div className="contact-footer-bottom">
          <span>{t("contactPage.footerCopyright")}</span>
          <div>
            <a href="#privacy">{t("privacyPolicy")}</a>
            <a href="#terms">{t("termsOfService")}</a>
            <a href="#standards">{t("contactPage.spatialStandards")}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
