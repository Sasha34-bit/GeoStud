import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { loadLeaflet } from "@/helpers/loadLeaflet";
import type { CourierLocation } from "@/hooks/useCourierLocationSync";

type LeafletComponents = {
  MapContainer: typeof import("react-leaflet").MapContainer;
  Marker: typeof import("react-leaflet").Marker;
  Popup: typeof import("react-leaflet").Popup;
  TileLayer: typeof import("react-leaflet").TileLayer;
  Polyline: typeof import("react-leaflet").Polyline;
  CircleMarker: typeof import("react-leaflet").CircleMarker;
  useMap: typeof import("react-leaflet").useMap;
  Leaflet: typeof import("leaflet");
};

type StudentRouteMapProps = {
  location: CourierLocation | null;
  collegeLocation: { lat: number; lon: number } | null;
  routePolyline?: string | null;
};

const FALLBACK_CENTER: [number, number] = [43.249076, 76.862955];

const decodePolyline = (encoded: string): [number, number][] => {
  let index = 0;
  let lat = 0;
  let lon = 0;
  const coordinates: [number, number][] = [];

  while (index < encoded.length) {
    let result = 0;
    let shift = 0;
    let byte = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20 && index < encoded.length);

    lat += result & 1 ? ~(result >> 1) : result >> 1;
    result = 0;
    shift = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20 && index < encoded.length);

    lon += result & 1 ? ~(result >> 1) : result >> 1;
    coordinates.push([lat / 1e5, lon / 1e5]);
  }

  return coordinates;
};

const buildPinIcon = (label: string, color: string) =>
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="46" viewBox="0 0 38 46"><path fill="${color}" stroke="white" stroke-width="2" d="M19 1C9.6 1 2 8.6 2 18c0 12.6 17 26 17 26s17-13.4 17-26C36 8.6 28.4 1 19 1z"/><circle cx="19" cy="18" r="8" fill="#101216"/><text x="19" y="22" text-anchor="middle" font-size="11" font-family="Arial" font-weight="700" fill="white">${label}</text></svg>`
  );

const StudentRouteMapContent = ({ location, collegeLocation, routePolyline }: StudentRouteMapProps) => {
  const [components, setComponents] = useState<LeafletComponents | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const modules = await loadLeaflet();
      if (!modules || cancelled) return;
      const { L: leaflet, rl } = modules;
      setComponents({
        MapContainer: rl.MapContainer,
        Marker: rl.Marker,
        Popup: rl.Popup,
        TileLayer: rl.TileLayer,
        Polyline: rl.Polyline,
        CircleMarker: rl.CircleMarker,
        useMap: rl.useMap,
        Leaflet: leaflet,
      });
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const routePoints = useMemo(() => (routePolyline ? decodePolyline(routePolyline) : []), [routePolyline]);

  const center = useMemo(() => {
    if (location) return [location.lat, location.lon] as [number, number];
    if (collegeLocation) return [collegeLocation.lat, collegeLocation.lon] as [number, number];
    return FALLBACK_CENTER;
  }, [collegeLocation, location]);

  if (!components) {
    return <div className="border border-[#414751] bg-[#252a31] p-6 text-sm text-[#d1d5db]">Загружаем карту...</div>;
  }

  const { MapContainer, Marker, Popup, TileLayer, Polyline, CircleMarker, useMap, Leaflet } = components;

  const FitRoute = () => {
    const map = useMap();

    useEffect(() => {
      const points: [number, number][] = routePoints.length ? routePoints : [];
      if (!points.length && location) points.push([location.lat, location.lon]);
      if (!points.length && collegeLocation) points.push([collegeLocation.lat, collegeLocation.lon]);
      if (points.length >= 2) {
        map.fitBounds(points, { padding: [28, 28], maxZoom: 16 });
      } else if (points.length === 1) {
        map.setView(points[0], 15, { animate: true });
      }
    }, [map]);

    return null;
  };

  const studentIcon = Leaflet.icon({
    iconUrl: `data:image/svg+xml,${buildPinIcon("Я", "#2dd4bf")}`,
    iconRetinaUrl: `data:image/svg+xml,${buildPinIcon("Я", "#2dd4bf")}`,
    iconSize: [34, 41],
    iconAnchor: [17, 41],
    popupAnchor: [0, -36],
  });

  const collegeIcon = Leaflet.icon({
    iconUrl: `data:image/svg+xml,${buildPinIcon("К", "#f0a84b")}`,
    iconRetinaUrl: `data:image/svg+xml,${buildPinIcon("К", "#f0a84b")}`,
    iconSize: [34, 41],
    iconAnchor: [17, 41],
    popupAnchor: [0, -36],
  });

  return (
    <div className="overflow-hidden border border-[#414751] bg-[#252a31]">
      <MapContainer center={center} zoom={14} style={{ height: 420, width: "100%" }} scrollWheelZoom>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> · &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <FitRoute />

        {routePoints.length > 1 && (
          <Polyline positions={routePoints} pathOptions={{ color: "#f0a84b", weight: 5, opacity: 0.92 }} />
        )}

        {location && (
          <>
            <Marker position={[location.lat, location.lon]} icon={studentIcon}>
              <Popup>Текущая позиция</Popup>
            </Marker>
            <CircleMarker
              center={[location.lat, location.lon]}
              radius={18}
              pathOptions={{ color: "#2dd4bf", fillColor: "#2dd4bf", fillOpacity: 0.12, weight: 2 }}
            />
          </>
        )}

        {collegeLocation && (
          <Marker position={[collegeLocation.lat, collegeLocation.lon]} icon={collegeIcon}>
            <Popup>Колледж</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

const StudentRouteMap = dynamic(() => Promise.resolve(StudentRouteMapContent), { ssr: false });

export default StudentRouteMap;
