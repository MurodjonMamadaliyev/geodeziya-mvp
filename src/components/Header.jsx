
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  Home,
  Compass,
  Map,
  FolderKanban,
  PhoneCall,
  Menu,
  X,
  Globe,
} from "lucide-react";

import "./Header.css";

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const activeLang = (
    i18n.resolvedLanguage || i18n.language || "uz"
  ).substring(0, 2).toUpperCase();

  const navItems = [
    { key: "home", path: "/", icon: Home },
    { key: "geodesy", path: "/geodesy", icon: Compass },
    { key: "gis", path: "/gis", icon: Map },
    { key: "map", path: "/map", icon: Globe },
    {
      key: "mapNomenclature",
      path: "/map-nomenclature",
      icon: Globe,
    },
    { key: "projects", path: "/projects", icon: FolderKanban },
    { key: "contact", path: "/contact", icon: PhoneCall },
  ];

  const changeLanguage = (lang) => {
    const language = lang.toLowerCase();

    i18n.changeLanguage(language).then(() => {
      localStorage.setItem("site-language", language);
      document.documentElement.lang = language;
    });
  };

  const closeMenu = () => setIsMobileOpen(false);

  const renderLanguages = () => (
    <div className="lang-selector">
      {["UZ", "RU", "EN"].map((lang, index) => (
        <React.Fragment key={lang}>
          {index !== 0 && <span className="lang-divider" />}

          <button
            type="button"
            className={`lang-option ${
              activeLang === lang ? "active" : ""
            }`}
            onClick={() => changeLanguage(lang)}
            aria-pressed={activeLang === lang}
          >
            {lang}
          </button>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <header className="header">
      <div className="header-container">

        <NavLink to="/" className="logo" onClick={closeMenu}>
          <span>GEODESY & GEOINFORMATICS</span>
        </NavLink>

        <nav
          className={`nav-menu ${isMobileOpen ? "open" : ""}`}
          id="main-navigation"
        >
          <ul className="nav-links">
            {navItems.map(({ key, path, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon
                    className="nav-icon"
                    size={18}
                    strokeWidth={1.8}
                  />

                  <span>{t(key)}</span>
                  <span className="nav-indicator" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-lang-box">
            <Globe size={17} />
            {renderLanguages()}
          </div>
        </nav>

        <div className="desktop-lang">
          {renderLanguages()}
        </div>

        <button
          type="button"
          className="menu-toggle-btn"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
          aria-controls="main-navigation"
        >
          <span className="menu-icon-wrapper">
            {isMobileOpen ? (
              <X size={23} strokeWidth={1.8} />
            ) : (
              <Menu size={23} strokeWidth={1.8} />
            )}
          </span>
        </button>

      </div>
    </header>
  );
};

export default Header;
