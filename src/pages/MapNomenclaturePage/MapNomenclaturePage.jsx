import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Rectangle,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "./MapNomenclaturePage.css";

// Leaflet marker ikonkasini Vite/Webpack loyihalarida to'g'ri ko'rsatish
const markerIcon = new L.DivIcon({
  className: "nomenclature-marker",
  html: '<span class="nomenclature-marker__dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUV";

function getSheet(latitude, longitude) {
  const lat = Number(latitude);
  const lon = Number(longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < 0 || lat > 88 || lon < 0 || lon > 180) return null;

  const rowIndex = Math.floor(lat / 4);
  const column = Math.floor(lon / 6) + 31;
  const letter = LETTERS[rowIndex];

  if (!letter) return null;

  const south = rowIndex * 4;
  const north = south + 4;
  const west = Math.floor(lon / 6) * 6;
  const east = west + 6;

  return {
    name: `${letter}-${column}`,
    bounds: [
      [south, west],
      [north, east],
    ],
    center: [(south + north) / 2, (west + east) / 2],
  };
}

function FitSheet({ bounds, point }) {
  const map = useMap();

  React.useEffect(() => {
    if (bounds && point) {
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 7 });
    }
  }, [map, bounds, point]);

  return null;
}

export default function NomenclatureFinder() {
  const { t } = useTranslation();
  const [latitude, setLatitude] = useState("41.3111");
  const [longitude, setLongitude] = useState("69.2797");

  const lat = Number(latitude);
  const lon = Number(longitude);
  const valid = latitude.trim() !== "" && longitude.trim() !== ""
    && Number.isFinite(lat) && Number.isFinite(lon)
    && lat >= 0 && lat <= 88 && lon >= 0 && lon <= 180;

  const sheet = useMemo(
    () => (valid ? getSheet(lat, lon) : null),
    [valid, lat, lon]
  );

  const point = valid ? [lat, lon] : [41.3111, 69.2797];
  const mapBounds = sheet?.bounds ?? [[40, 66], [44, 72]];

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const nextLat = Math.min(88, Math.max(0, coords.latitude));
        const nextLon = Math.min(180, Math.max(0, coords.longitude));
        setLatitude(nextLat.toFixed(5));
        setLongitude(nextLon.toFixed(5));
      },
      () => {
        // Brauzer geolokatsiyaga ruxsat bermasa, foydalanuvchi koordinatani qo'lda kiritadi.
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <section className="nomenclature-finder">
      <div className="nomenclature-finder__heading">
        <div className="nomenclature-finder__heading-content">
          <h2>{t("nomenclaturePage.title")}</h2>
          <p>{t("nomenclaturePage.desc")}</p>
        </div>
      </div>

      <div className="nomenclature-finder__layout">
        <div className="nomenclature-finder__controls">
          <div className="nomenclature-finder__fields">
            <label>
              <span>{t("nomenclaturePage.latitude")}</span>
              <input
                type="number"
                min="0"
                max="88"
                step="0.00001"
                value={latitude}
                onChange={(event) => setLatitude(event.target.value)}
                placeholder="Masalan: 41.3111"
              />
            </label>
            <label>
              <span>{t("nomenclaturePage.longitude")}</span>
              <input
                type="number"
                min="0"
                max="180"
                step="0.00001"
                value={longitude}
                onChange={(event) => setLongitude(event.target.value)}
                placeholder="Masalan: 69.2797"
              />
            </label>
          </div>

          <button
            className="nomenclature-finder__location"
            type="button"
            onClick={useMyLocation}
          >
            <span aria-hidden="true">◎</span> {t("nomenclaturePage.location")}
          </button>

          {!valid ? (
            <div className="nomenclature-finder__error" role="alert">
              {t("nomenclaturePage.error")}
            </div>
          ) : (
            <div className="nomenclature-finder__result" aria-live="polite">
              <span className="nomenclature-finder__result-label">{t("nomenclaturePage.result")}</span>
              <strong>{sheet.name}</strong>
              <span className="nomenclature-finder__result-note">
                1:1 000 000 · 4° × 6°
              </span>
            </div>
          )}

          <div className="nomenclature-finder__map-caption">
            <span className="nomenclature-finder__legend-point" />
            {t("nomenclaturePage.point")}
            <span className="nomenclature-finder__legend-area" />
            {t("nomenclaturePage.area")}
          </div>
        </div>

        <div className="nomenclature-finder__map-wrap">
          <div className="nomenclature-finder__map-topline">
            <span>VARAQ JOYLASHUVI</span>
            {valid && <strong>{sheet.name}</strong>}
          </div>
          <MapContainer
            center={point}
            zoom={5}
            scrollWheelZoom
            className="nomenclature-finder__map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {valid && (
              <>
                <FitSheet bounds={mapBounds} point={point} />
                <Rectangle
                  bounds={sheet.bounds}
                  pathOptions={{
                    color: "#718875",
                    weight: 2,
                    fillColor: "#9caf9d",
                    fillOpacity: 0.18,
                    dashArray: "6 5",
                  }}
                />
                <Marker position={point} icon={markerIcon}>
                  <Popup>
                    <div className="nomenclature-finder__popup">
                      <strong>{sheet.name}</strong>
                      <span>{lat.toFixed(5)}°, {lon.toFixed(5)}°</span>
                      <small>1:1 000 000 nomenklatura varag‘i</small>
                    </div>
                  </Popup>
                </Marker>
              </>
            )}
          </MapContainer>
          <div className="nomenclature-finder__map-footer">
            <span>OpenStreetMap</span>
            <span>{valid ? `${lat.toFixed(4)}°, ${lon.toFixed(4)}°` : t("nomenclaturePage.waiting")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
