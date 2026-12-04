import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Header from "./components/Header";

import Home from "./pages/Home/Home";
import GeodesyPage from "./pages/Geodesy/GeodesyPage";
import GisPage from "./pages/GIS/GisPage";
import Map from "./pages/Map/MapPage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import ContactPage from "./pages/Contact/ContactPage";
import MapNomenclaturePage from "./pages/MapNomenclaturePage/MapNomenclaturePage";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/geodesy" element={<GeodesyPage />} />
        <Route path="/gis" element={<GisPage />} />
        <Route path="/map" element={<Map />} />
        <Route path="/map-nomenclature" element={<MapNomenclaturePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <SpeedInsights />
    </Router>
  );
}

export default App;