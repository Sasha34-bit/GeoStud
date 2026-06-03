import { useEffect, useMemo, useRef, useState } from "react";
import { COLLEGE_LOCATION, CLASS_START_HOUR, CLASS_START_MINUTE } from "@/constants/college";
import { GetCollegeRouteDocument } from "@/graphql/generated/graphql";
import { graphqlClient } from "@/helpers/graphqlClient";
import type { CourierLocation } from "./useCourierLocationSync";

type RouteSummary = {
  distanceMeters: number;
  durationSeconds: number;
  polyline: string;
};

const ROUTE_REFRESH_INTERVAL = 15_000;
const LOCATION_DELTA_THRESHOLD_METERS = 50;

const toRadians = (value: number) => (value * Math.PI) / 180;

const distanceBetweenPointsMeters = (
  a: { lat: number; lon: number },
  b: { lat: number; lon: number }
) => {
  const earthRadius = 6_371_000;
  const deltaLat = toRadians(b.lat - a.lat);
  const deltaLon = toRadians(b.lon - a.lon);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const haversine =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;

  return 2 * earthRadius * Math.asin(Math.sqrt(haversine));
};

const getNextClassStart = (now: Date) => {
  const target = new Date(now);
  target.setHours(CLASS_START_HOUR, CLASS_START_MINUTE, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target;
};

export const useStudentRouteMonitor = ({
  enabled,
  location,
}: {
  enabled: boolean;
  location: CourierLocation | null;
}) => {
  const [route, setRoute] = useState<RouteSummary | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [countdownMs, setCountdownMs] = useState<number | null>(null);
  const lastFetchAtRef = useRef(0);
  const lastFetchLocationRef = useRef<{ lat: number; lon: number } | null>(null);

  const collegeLocation = COLLEGE_LOCATION;

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      setCountdownMs(getNextClassStart(now).getTime() - now.getTime());
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setRoute(null);
      setRouteError(null);
      setRouteLoading(false);
      return;
    }

    if (!collegeLocation) {
      setRoute(null);
      setRouteError("Координаты колледжа ещё не заданы.");
      return;
    }

    if (!location) {
      return;
    }

    const now = Date.now();
    const lastLocation = lastFetchLocationRef.current;
    const movedEnough =
      !lastLocation ||
      distanceBetweenPointsMeters(lastLocation, {
        lat: location.lat,
        lon: location.lon,
      }) >= LOCATION_DELTA_THRESHOLD_METERS;

    if (!movedEnough && now - lastFetchAtRef.current < ROUTE_REFRESH_INTERVAL) {
      return;
    }

    let cancelled = false;
    setRouteLoading(true);
    setRouteError(null);

    void graphqlClient
      .request(GetCollegeRouteDocument, {
        points: [
          { lat: location.lat, lon: location.lon },
          { lat: collegeLocation.lat, lon: collegeLocation.lon },
        ],
      })
      .then(({ geoRoute }) => {
        if (cancelled || !geoRoute) return;
        setRoute({
          distanceMeters: geoRoute.distanceMeters,
          durationSeconds: geoRoute.durationSeconds,
          polyline: geoRoute.polyline,
        });
        lastFetchAtRef.current = now;
        lastFetchLocationRef.current = { lat: location.lat, lon: location.lon };
      })
      .catch((error) => {
        console.error("Failed to build route to college", error);
        if (!cancelled) {
          setRouteError("Не удалось построить маршрут до колледжа.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setRouteLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [collegeLocation, enabled, location]);

  const classStartAt = useMemo(() => getNextClassStart(new Date()), [countdownMs]);

  return {
    route,
    routeLoading,
    routeError,
    countdownMs,
    classStartAt,
    collegeLocation,
  } as const;
};
