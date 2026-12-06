import { useState } from "react";
import { LOCATION } from "../config";
import { Icon } from "./Icon";

export function LocationMap() {
  const [mapLoaded, setMapLoaded] = useState(false);

  if (LOCATION.lat === 0 && LOCATION.lng === 0) return null;

  const { lat, lng, approximate } = LOCATION;
  const d = approximate ? 0.012 : 0.002;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d},${lat - d},${lng + d},${lat + d}&layer=mapnik&marker=${lat},${lng}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const largerMapUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${approximate ? 15 : 18}/${lat}/${lng}`;

  return (
    <article className="location-card">
      <div className="location-content">
        <div>
          <h3>Find us</h3>
          <p className="location-address">{LOCATION.addressText}</p>
          {LOCATION.hours && <p className="location-hours">{LOCATION.hours}</p>}
          {approximate && <p className="location-note">Approximate location, message us for the exact address</p>}
        </div>
        <div className="location-actions">
          <a className="btn" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Get directions
          </a>
          <a className="location-larger-link" href={largerMapUrl} target="_blank" rel="noopener noreferrer">
            View larger map
          </a>
        </div>
      </div>
      {mapLoaded ? (
        <iframe
          className="location-map-frame"
          src={src}
          title="HTechify office location map"
          loading="lazy"
          referrerPolicy="no-referrer"
          style={{ width: "100%", height: "var(--location-map-height)", border: 0, borderRadius: "var(--radius)" }}
        />
      ) : (
        <div className="location-map-placeholder">
          <Icon name="mapPin" size={32} />
          <p>{LOCATION.addressText}</p>
          <button className="btn" type="button" onClick={() => setMapLoaded(true)}>Load map</button>
        </div>
      )}
    </article>
  );
}
