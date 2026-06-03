import { useEffect, useRef, useState } from "react";
import { UpdateMyLocationDocument } from "@/graphql/generated/graphql";
import { graphqlClient } from "@/helpers/graphqlClient";

export type CourierLocationStatus = "idle" | "requesting" | "active" | "error";

export type CourierLocation = {
  lat: number;
  lon: number;
  accuracy: number | null;
  speed: number | null;
  heading: number | null;
  timestamp: number;
};

export const LOCATION_UPDATE_INTERVAL = 1_000;

export const useCourierLocationSync = (enabled: boolean) => {
  const [status, setStatus] = useState<CourierLocationStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<CourierLocation | null>(null);
  const sendingRef = useRef(false);
  const lastSentRef = useRef(0);
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const geo = typeof window !== "undefined" ? navigator.geolocation : null;

    if (!enabled) {
      setStatus("idle");
      setError(null);
      setLocation(null);
      if (geo && watchIdRef.current !== null) {
        geo.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      return () => {
        cancelled = true;
      };
    }

    if (!geo) {
      setStatus("error");
      setError("Браузер не поддерживает геолокацию");
      return () => {
        cancelled = true;
      };
    }

    setStatus("requesting");
    setError(null);

    const sendLocation = async (coords: GeolocationCoordinates) => {
      const now = Date.now();
      if (sendingRef.current || now - lastSentRef.current < LOCATION_UPDATE_INTERVAL) {
        return;
      }
      sendingRef.current = true;
      try {
        await graphqlClient.request(UpdateMyLocationDocument, {
          location: { lat: coords.latitude, lon: coords.longitude },
        });
        lastSentRef.current = now;
        if (!cancelled) {
          setStatus("active");
          setError(null);
        }
      } catch (err) {
        console.error("Failed to push courier location", err);
        if (!cancelled) {
          setStatus("error");
          setError("Не удалось отправить геопозицию. Проверьте подключение или GPS.");
        }
      } finally {
        sendingRef.current = false;
      }
    };

    const handleSuccess = (position: GeolocationPosition) => {
      if (cancelled) return;
      const coords = position.coords;
      setLocation({
        lat: coords.latitude,
        lon: coords.longitude,
        accuracy: Number.isFinite(coords.accuracy) ? coords.accuracy : null,
        speed: Number.isFinite(coords.speed ?? NaN) ? coords.speed ?? null : null,
        heading: Number.isFinite(coords.heading ?? NaN) ? coords.heading ?? null : null,
        timestamp: position.timestamp,
      });
      setStatus((prev) => (prev === "active" ? prev : "requesting"));
      void sendLocation(coords);
    };

    const handleError = (geoError: GeolocationPositionError) => {
      if (cancelled) return;
      let message = "Не удалось получить геопозицию.";
      if (geoError.code === geoError.PERMISSION_DENIED) {
        message = "Разрешите доступ к геолокации, чтобы вас было видно на карте.";
      } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
        message = "Геопозиция недоступна. Включите GPS или интернет.";
      } else if (geoError.code === geoError.TIMEOUT) {
        message = "Истек таймаут запроса геолокации. Попробуйте снова.";
      }
      setStatus("error");
      setError(message);
    };

    geo.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      maximumAge: 5_000,
      timeout: 5_000,
    });

    const watchId = geo.watchPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      maximumAge: 5_000,
      timeout: 2_000,
    });
    watchIdRef.current = watchId;

    return () => {
      cancelled = true;
      if (watchId !== null) {
        geo.clearWatch(watchId);
        if (watchIdRef.current === watchId) {
          watchIdRef.current = null;
        }
      }
    };
  }, [enabled]);

  return { status, error, location } as const;
};
