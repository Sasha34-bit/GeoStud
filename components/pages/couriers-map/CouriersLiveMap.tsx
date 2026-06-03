import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { loadLeaflet } from "@/helpers/loadLeaflet";

export type CourierPoint = {
  courierId: string;
  name?: string | null;
  lat: number;
  lon: number;
  at: string;
  isOnline: boolean;
  accuracy?: number | null;
  speed?: number | null;
  bearing?: number | null;
};

type LeafletComponents = {
  MapContainer: typeof import("react-leaflet").MapContainer;
  Marker: typeof import("react-leaflet").Marker;
  Popup: typeof import("react-leaflet").Popup;
  TileLayer: typeof import("react-leaflet").TileLayer;
  CircleMarker: typeof import("react-leaflet").CircleMarker;
  useMap: typeof import("react-leaflet").useMap;
  Leaflet: typeof import("leaflet");
};

const FALLBACK_CENTER: [number, number] = [43.238949, 76.889709];

const hashString = (value: string) => {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const courierColor = (courierId: string) => {
  const hue = hashString(courierId) % 360;
  return `hsl(${hue} 85% 55%)`;
};

const buildStudentIcon = (color: string) =>
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><g fill="none" fill-rule="evenodd"><circle cx="22" cy="22" r="22" fill="rgba(18,22,28,0.42)"/><g transform="translate(6 10)"><path d="M16 0 0 7l16 7 16-7L16 0Z" fill="${color}" stroke="white" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 11.2v5.1c0 2.5 3.6 4.7 8 4.7s8-2.2 8-4.7v-5.1" fill="${color}" stroke="white" stroke-width="1.6" stroke-linejoin="round"/><path d="M26 9.6v8.8" stroke="white" stroke-width="1.5" stroke-linecap="round"/><circle cx="26" cy="20" r="2.2" fill="#f0a84b" stroke="white" stroke-width="1.1"/></g></g></svg>`
  );

const CouriersLiveMapContent = ({
  couriers,
  focusedCourierId,
  followFocused = false,
  focusNonce = 0,
}: {
  couriers: CourierPoint[];
  focusedCourierId?: string | null;
  followFocused?: boolean;
  focusNonce?: number;
}) => {
  const [components, setComponents] = useState<LeafletComponents | null>(null);
  const lastFocusNonce = useRef(0);

  const focusedCourier = useMemo(() => {
    if (!focusedCourierId) return null;
    return couriers.find((c) => c.courierId === focusedCourierId) ?? null;
  }, [couriers, focusedCourierId]);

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

  const center = useMemo(() => {
    if (!couriers.length) return FALLBACK_CENTER;
    const aggregated = couriers.reduce(
      (acc, courier) => {
        acc.lat += courier.lat;
        acc.lon += courier.lon;
        return acc;
      },
      { lat: 0, lon: 0 }
    );
    return [aggregated.lat / couriers.length, aggregated.lon / couriers.length] as [number, number];
  }, [couriers]);

  if (!components) {
    return <div className="surface-card p-6 text-sm text-[#d1d5db]">Загружаем карту...</div>;
  }

  const { MapContainer, Marker, Popup, TileLayer, CircleMarker, useMap, Leaflet } = components;

  const MapFocusController = ({
    target,
    follow,
    nonce,
  }: {
    target: CourierPoint | null;
    follow: boolean;
    nonce: number;
  }) => {
    const map = useMap();

    useEffect(() => {
      if (!target) return;
      const shouldFocus = follow || nonce !== lastFocusNonce.current;
      if (!shouldFocus) return;
      lastFocusNonce.current = nonce;
      map.setView([target.lat, target.lon], Math.max(map.getZoom(), 14), { animate: true });
    }, [follow, map, nonce, target]);

    return null;
  };

  return (
    <div className="overflow-hidden border border-[#414751] bg-[#252a31]">
      <MapContainer center={center} zoom={12} style={{ height: 540, width: "100%" }} scrollWheelZoom>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> · &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <MapFocusController target={focusedCourier} follow={followFocused} nonce={focusNonce} />

        {couriers.map((courier) => {
          const color = courier.isOnline ? courierColor(courier.courierId) : "#ef4444";
          const pin = Leaflet.icon({
            iconUrl: `data:image/svg+xml,${buildStudentIcon(color)}`,
            iconRetinaUrl: `data:image/svg+xml,${buildStudentIcon(color)}`,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
            popupAnchor: [0, -14],
          });

          return (
            <Marker key={courier.courierId} position={[courier.lat, courier.lon]} icon={pin}>
              <Popup>
                <div className="min-w-[220px] text-sm text-slate-800">
                  <p className="font-semibold text-slate-900">{courier.name || `Студент ${courier.courierId.slice(0, 8)}`}</p>
                  <p className="mt-1 text-xs text-slate-500">{courier.isOnline ? "Онлайн" : "Нет сигнала"}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {courier.lat.toFixed(6)}, {courier.lon.toFixed(6)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Обновлено: {new Date(courier.at).toLocaleString("ru-RU")}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {focusedCourier && (
          <CircleMarker
            center={[focusedCourier.lat, focusedCourier.lon]}
            radius={28}
            pathOptions={{
              color: focusedCourier.isOnline ? "#f0a84b" : "#ef4444",
              fillColor: focusedCourier.isOnline ? "#f0a84b" : "#ef4444",
              fillOpacity: 0.08,
              weight: 2,
            }}
          />
        )}
      </MapContainer>
    </div>
  );
};

const CouriersLiveMap = dynamic(() => Promise.resolve(CouriersLiveMapContent), { ssr: false });

export default CouriersLiveMap;
