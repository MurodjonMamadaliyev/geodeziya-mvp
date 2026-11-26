import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Marker,
  Popup,
  ZoomControl,
  ScaleControl,
  useMap,
  useMapEvents,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./Map.css";

const INITIAL_CENTER = [41.3111, 69.2797];

const BASEMAPS = {
  topographic: {
    nameKey: "mapPage.baseTopographic",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: 'Map data: &copy; OpenStreetMap contributors | Map style: &copy; OpenTopoMap',
    maxZoom: 17,
  },
  street: {
    nameKey: "mapPage.baseStreet",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  satellite: {
    nameKey: "mapPage.baseSatellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics",
    maxZoom: 19,
  },
  relief: {
    nameKey: "mapPage.baseRelief",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: "Map data: OpenStreetMap contributors, SRTM | OpenTopoMap",
    maxZoom: 17,
  },
};

const LAYERS = [
  { id: "water", labelKey: "mapPage.water", color: "#3987a4", symbol: "≈" },
  { id: "relief", labelKey: "mapPage.relief", color: "#98734e", symbol: "▲" },
  { id: "vegetation", labelKey: "mapPage.vegetation", color: "#64835c", symbol: "♣" },
  { id: "settlement", labelKey: "mapPage.settlement", color: "#bd7950", symbol: "▦" },
  { id: "transport", labelKey: "mapPage.transport", color: "#b58a42", symbol: "━" },
];

function classify(tags = {}) {
  if (tags.waterway || tags.natural === "water" || tags.landuse === "reservoir" || tags.water) return "water";
  if (["peak", "cliff", "volcano", "bare_rock"].includes(tags.natural)) return "relief";
  if (["wood", "scrub"].includes(tags.natural) || ["forest", "grass"].includes(tags.landuse)) return "vegetation";
  if (tags.place || tags.building || tags.amenity) return "settlement";
  if (tags.highway || tags.railway) return "transport";
  return null;
}

function dms(value, isLatitude = false) {
  const absolute = Math.abs(value);
  const degrees = Math.floor(absolute);
  const minutesFloat = (absolute - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = Math.round((minutesFloat - minutes) * 60);
  const direction = isLatitude
    ? value >= 0 ? "N" : "S"
    : value >= 0 ? "E" : "W";
  return `${degrees}° ${String(minutes).padStart(2, "0")}′ ${String(seconds).padStart(2, "0")}″ ${direction}`;
}

function symbolIcon(symbol, color) {
  return L.divIcon({
    className: "map-symbol-wrap",
    html: `<span class="map-symbol" style="--symbol-color:${color}">${symbol}</span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -12],
  });
}

function MapCoordinateFrame() {
  const map = useMap();
  const [bounds, setBounds] = useState(() => map.getBounds());

  useMapEvents({
    moveend: () => setBounds(map.getBounds()),
    zoomend: () => setBounds(map.getBounds()),
    resize: () => setBounds(map.getBounds()),
  });

  const west = bounds.getWest();
  const east = bounds.getEast();
  const south = bounds.getSouth();
  const north = bounds.getNorth();
  const longitudes = [west, (west + east) / 2, east];
  const latitudes = [north, (north + south) / 2, south];

  return (
    <div className="map-coordinate-frame" aria-hidden="true">
      <div className="map-coord-top">
        {longitudes.map((value, index) => <span key={`top-${index}`}>{dms(value)}</span>)}
      </div>
      <div className="map-coord-bottom">
        {longitudes.map((value, index) => <span key={`bottom-${index}`}>{dms(value)}</span>)}
      </div>
      <div className="map-coord-left">
        {latitudes.map((value, index) => <span key={`left-${index}`}>{dms(value, true)}</span>)}
      </div>
      <div className="map-coord-right">
        {latitudes.map((value, index) => <span key={`right-${index}`}>{dms(value, true)}</span>)}
      </div>
      <span className="map-frame-corner map-frame-tl" />
      <span className="map-frame-corner map-frame-tr" />
      <span className="map-frame-corner map-frame-bl" />
      <span className="map-frame-corner map-frame-br" />
    </div>
  );
}

function LocationControl({ requestId, onLocation, onError }) {
  const map = useMap();

  useEffect(() => {
    if (!requestId) return;
    if (!navigator.geolocation) {
      onError("Brauzer geolokatsiyani qo‘llab-quvvatlamaydi.");
      return;
    }

    onError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const point = [position.coords.latitude, position.coords.longitude];
        onLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        map.flyTo(point, 15, { duration: 1.1 });
      },
      (error) => {
        const messages = {
          1: "Joylashuvga ruxsat berilmadi. Brauzer sozlamalaridan ruxsat bering.",
          2: "Joylashuv aniqlanmadi. GPS yoki qurilma sozlamalarini tekshiring.",
          3: "So‘rov vaqti tugadi. Qayta urinib ko‘ring.",
        };
        onError(messages[error.code] || "Joylashuv aniqlanmadi.");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }, [requestId, map, onLocation, onError]);

  return null;
}

function MapCursor({ onChange }) {
  useMapEvents({
    mousemove(event) {
      onChange({ lat: event.latlng.lat, lon: event.latlng.lng });
    },
    click(event) {
      onChange({ lat: event.latlng.lat, lon: event.latlng.lng });
    },
  });
  return null;
}

function WorldFeatures({ activeLayers, search, onStatus }) {
  const map = useMap();
  const { t } = useTranslation();
  const [features, setFeatures] = useState([]);
  const [reload, setReload] = useState(0);

  useMapEvents({
    moveend: () => setReload((value) => value + 1),
    zoomend: () => setReload((value) => value + 1),
  });

  useEffect(() => {
    let cancelled = false;
    const zoom = map.getZoom();

    if (zoom < 8) {
      setFeatures([]);
      onStatus("Obyektlarni ko‘rish uchun xaritani 8× yoki undan yuqori darajaga yaqinlashtiring.");
      return () => { cancelled = true; };
    }

    const bounds = map.getBounds();
    const south = Math.max(-85, bounds.getSouth());
    const west = Math.max(-180, bounds.getWest());
    const north = Math.min(85, bounds.getNorth());
    const east = Math.min(180, bounds.getEast());

    if ((north - south) * (east - west) > 90) {
      setFeatures([]);
      onStatus("Ko‘proq obyektlarni yuklash uchun xaritani yaqinlashtiring.");
      return () => { cancelled = true; };
    }

    const bbox = `${south},${west},${north},${east}`;
    const query = `
      [out:json][timeout:18];
      (
        node["natural"~"water|peak|spring|volcano|cliff|wood|scrub"](${bbox});
        way["natural"~"water|wood|scrub|cliff"](${bbox});
        relation["natural"~"water|wood"](${bbox});
        node["waterway"](${bbox}); way["waterway"](${bbox});
        node["place"~"city|town|village|hamlet"](${bbox});
        node["highway"~"motorway|trunk|primary|secondary"](${bbox});
        way["highway"~"motorway|trunk|primary|secondary"](${bbox});
        node["railway"="station"](${bbox});
        way["landuse"~"forest|grass|reservoir"](${bbox});
      );
      out center tags;
    `;

    onStatus("Hududdagi geografik obyektlar yuklanmoqda…");
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({ data: query }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Overpass xizmati javob bermadi.");
        const data = await response.json();
        if (cancelled) return;

        const mapped = (data.elements || []).map((element) => {
          const tags = element.tags || {};
          const type = classify(tags);
          const lat = element.lat ?? element.center?.lat;
          const lon = element.lon ?? element.center?.lon;
          if (!type || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;
          const fallback = {
            water: "Suv obyekti",
            relief: "Relyef obyekti",
            vegetation: "O‘simlik qoplami",
            settlement: "Aholi punkti",
            transport: "Transport obyekti",
          };
          return {
            id: `${element.type}-${element.id}`,
            type,
            name: tags.name || tags["name:uz"] || tags["name:en"] || tags["name:ru"] || fallback[type],
            lat,
            lon,
          };
        }).filter(Boolean).slice(0, 350);

        setFeatures(mapped);
        onStatus(`${mapped.length} ta obyekt ko‘rsatildi · Manba: OpenStreetMap`);
      } catch (error) {
        if (error.name !== "AbortError" && !cancelled) {
          onStatus("Qatlam yuklanmadi. Internetni tekshiring yoki xaritani qayta siljiting.");
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [map, reload, onStatus]);

  const visible = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return features.filter((item) =>
      activeLayers[item.type] &&
      (!query || item.name.toLocaleLowerCase().includes(query) || item.type.includes(query))
    );
  }, [features, activeLayers, search]);

  return (
    <>
      {visible.map((item) => {
        const layer = LAYERS.find((entry) => entry.id === item.type);
        return (
          <Marker key={item.id} position={[item.lat, item.lon]} icon={symbolIcon(layer.symbol, layer.color)}>
            <Popup>
              <strong>{item.name}</strong><br />
              <span>{t(layer.labelKey)}</span><br />
              <small>{dms(item.lat, true)} · {dms(item.lon)}</small>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}

export default function GisPage() {
  const { t } = useTranslation();
  const [baseMap, setBaseMap] = useState("topographic");
  const [activeLayers, setActiveLayers] = useState({
    water: true, relief: true, vegetation: true, settlement: true, transport: true,
  });
  const [search, setSearch] = useState("");
  const [requestId, setRequestId] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: INITIAL_CENTER[0], lon: INITIAL_CENTER[1] });
  const [dataStatus, setDataStatus] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);

  const onLocation = useCallback((location) => setUserLocation(location), []);
  const onLocationError = useCallback((message) => setLocationError(message), []);
  const onStatus = useCallback((message) => setDataStatus(message), []);
  const currentMap = BASEMAPS[baseMap];

  const toggleLayer = (id) => {
    setActiveLayers((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  return (
    <main className="gis-map-page">
      <aside className={`gis-sidebar ${panelOpen ? "" : "gis-sidebar-collapsed"}`}>
        <div className="gis-sidebar-head">
          <div>
            <span className="gis-eyebrow">GEOSPACE / GIS LAB</span>
            <h1>{t("mapPage.title")}</h1>
            <p>{t("mapPage.desc")}</p>
          </div>
          <button className="gis-panel-toggle" onClick={() => setPanelOpen((value) => !value)} aria-label={t("mapPage.togglePanel")}>
            {panelOpen ? "−" : "+"}
          </button>
        </div>

        {panelOpen && (
          <div className="gis-sidebar-content">
            <section className="gis-control-section">
              <h2>{t("mapPage.mapType")}</h2>
              <div className="gis-basemap-grid">
                {Object.entries(BASEMAPS).map(([key, item]) => (
                  <button
                    key={key}
                    className={`gis-basemap-button ${baseMap === key ? "active" : ""}`}
                    onClick={() => setBaseMap(key)}
                    aria-pressed={baseMap === key}
                  >
                    <span className={`gis-basemap-swatch ${key}`} />
                    {t(item.nameKey)}
                  </button>
                ))}
              </div>
            </section>

            <section className="gis-control-section">
              <h2>{t("mapPage.location")}</h2>
              <button className="gis-location-button" onClick={() => {
                setLocationError("");
                setRequestId((value) => value + 1);
              }}>
                <span>⌖</span> {t("mapPage.useLocation")}
              </button>
              {userLocation && (
                <div className="gis-location-result">
                  <b>{t("mapPage.locationFound")}</b>
                  <span>{dms(userLocation.lat, true)}</span>
                  <span>{dms(userLocation.lon)}</span>
                  <small>{t("mapPage.accuracy")}: ±{Math.round(userLocation.accuracy)} m</small>
                </div>
              )}
              {locationError && <p className="gis-error" role="status">{locationError}</p>}
            </section>

            <section className="gis-control-section">
              <h2>{t("mapPage.layers")}</h2>
              <input
                className="gis-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("mapPage.search")}
                aria-label={t("mapPage.searchAria")}
              />
              <div className="gis-layer-list">
                {LAYERS.map((layer) => (
                  <label className="gis-layer-option" key={layer.id}>
                    <input type="checkbox" checked={activeLayers[layer.id]} onChange={() => toggleLayer(layer.id)} />
                    <span className="gis-layer-symbol" style={{ "--layer-color": layer.color }}>{layer.symbol}</span>
                    <span>{t(layer.labelKey)}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="gis-control-section gis-legend-section">
              <h2>{t("mapPage.legend")}</h2>
              <div className="gis-legend-grid">
                {LAYERS.map((layer) => (
                  <div className="gis-legend-item" key={layer.id}>
                    <span className="gis-layer-symbol" style={{ "--layer-color": layer.color }}>{layer.symbol}</span>
                    <span>{t(layer.labelKey)}</span>
                  </div>
                ))}
              </div>
              <p className="gis-legend-note">{t("mapPage.legendNote")}</p>
            </section>
          </div>
        )}

        <div className="gis-sidebar-footer">
          <span className="gis-live-dot" />
          <span>GIS MA’LUMOTLARI</span>
          <small>{dataStatus}</small>
        </div>
      </aside>

      <section className="gis-map-area">
        <MapContainer center={INITIAL_CENTER} zoom={5} zoomControl={false} scrollWheelZoom className="gis-leaflet-map">
          <TileLayer key={baseMap} attribution={currentMap.attribution} url={currentMap.url} maxZoom={currentMap.maxZoom} />
          <WorldFeatures activeLayers={activeLayers} search={search} onStatus={onStatus} />
          {userLocation && (
            <CircleMarker
              center={[userLocation.lat, userLocation.lon]}
              radius={8}
              pathOptions={{ color: "#fff", weight: 3, fillColor: "#155d73", fillOpacity: 1 }}
            >
              <Popup><b>{t("mapPage.yourLocation")}</b><br />{dms(userLocation.lat, true)}<br />{dms(userLocation.lon)}</Popup>
            </CircleMarker>
          )}
          <LocationControl requestId={requestId} onLocation={onLocation} onError={onLocationError} />
          <MapCursor onChange={setCoordinates} />
          <MapCoordinateFrame />
          <ZoomControl position="bottomright" />
          <ScaleControl position="bottomleft" metric imperial={false} />
        </MapContainer>

        <div className="gis-map-topline">
          <span className="gis-map-kicker">{t("mapPage.interactiveMap")}</span>
          <span className="gis-map-separator">/</span>
          <span>{t(currentMap.nameKey)}</span>
          <span className="gis-map-separator">/</span>
          <span>WGS 84</span>
        </div>

        <div className="gis-coordinate-card">
          <span className="gis-card-label">{t("mapPage.coordinates")}</span>
          <div><small>φ LAT</small><b>{dms(coordinates.lat, true)}</b></div>
          <div><small>λ LON</small><b>{dms(coordinates.lon)}</b></div>
        </div>

        <div className="gis-map-legend">
          <span className="gis-card-label">{t("mapPage.legend")}</span>
          {LAYERS.map((layer) => (
            <span key={layer.id} className={!activeLayers[layer.id] ? "muted" : ""}>
              <i style={{ "--layer-color": layer.color }}>{layer.symbol}</i>{t(layer.labelKey)}
            </span>
          ))}
        </div>

        <div className="gis-map-bottomline">
          <span>© OpenStreetMap · WGS 84</span>
          <span>{t("mapPage.distanceKm")}</span>
        </div>
      </section>
    </main>
  );
} 