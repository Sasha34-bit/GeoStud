import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { print } from "graphql";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { graphqlClient, GRAPHQL_WS_ENDPOINT } from "@/helpers/graphqlClient";
import {
  AdminListUsersDocument,
  GetCouriersMapDocument,
  GetCouriersMapQuery,
  OnCouriersLocationDocument,
  OnCouriersLocationSubscription,
  User,
  UserRole,
} from "@/graphql/generated/graphql";
import CouriersLiveMap, { CourierPoint } from "./CouriersLiveMap";

type CourierSnapshot = NonNullable<GetCouriersMapQuery["getCouriersMap"]>[number];
type CourierStream = NonNullable<OnCouriersLocationSubscription["onCouriersLocation"]>;
type CourierLike = CourierSnapshot | CourierStream;

const COURIER_ONLINE_TTL_MS = 2 * 60 * 1000;
const OFFLINE_REFRESH_INTERVAL_MS = 10 * 1000;

const toCourierPoint = (location: CourierLike, name?: string | null): CourierPoint => ({
  courierId: location.courierId,
  name: name ?? null,
  lat: location.lat,
  lon: location.lon,
  at: location.at,
  isOnline: location.isOnline,
  accuracy: location.accuracy ?? null,
  speed: location.speed ?? null,
  bearing: location.bearing ?? null,
});

const toUserLastLocationPoint = (user: User): CourierPoint | null => {
  if (user.lastLocationLat == null || user.lastLocationLon == null || !user.lastLocationAt) {
    return null;
  }

  return {
    courierId: user.id,
    name: user.name,
    lat: user.lastLocationLat,
    lon: user.lastLocationLon,
    at: user.lastLocationAt,
    isOnline: false,
    accuracy: null,
    speed: null,
    bearing: null,
  };
};

const markStaleCouriersOffline = (items: Record<string, CourierPoint>, now = Date.now()) => {
  let changed = false;
  const next: Record<string, CourierPoint> = {};

  Object.entries(items).forEach(([id, point]) => {
    const isOnline = now - new Date(point.at).getTime() <= COURIER_ONLINE_TTL_MS;
    next[id] = point.isOnline === isOnline ? point : { ...point, isOnline };
    if (next[id] !== point) changed = true;
  });

  return changed ? next : items;
};

const CouriersMap = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const canMonitorStudents = user?.role === UserRole.Admin || user?.role === UserRole.Manager;
  const [couriers, setCouriers] = useState<Record<string, CourierPoint>>({});
  const [courierNames, setCourierNames] = useState<Record<string, string>>({});
  const [lastKnownLocations, setLastKnownLocations] = useState<Record<string, CourierPoint>>({});
  const [focusedCourierId, setFocusedCourierId] = useState<string | null>(null);
  const [followFocused, setFollowFocused] = useState(false);
  const [focusNonce, setFocusNonce] = useState(0);
  const [snapshotLoading, setSnapshotLoading] = useState(true);
  const [snapshotError, setSnapshotError] = useState<string | null>(null);
  const [subscriptionError, setSubscriptionError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!canMonitorStudents) {
      router.replace("/");
    }
  }, [loading, router, user]);

  const loadCourierDirectory = useCallback(async () => {
    if (!canMonitorStudents) return;
    try {
      const { getUsers } = await graphqlClient.request(AdminListUsersDocument, { limit: 1000, offset: 0 });
      const users = (getUsers ?? []) as User[];
      const next: Record<string, string> = {};
      const fallbackLocations: Record<string, CourierPoint> = {};
      users
        .filter((u) => u.role === UserRole.Student)
        .forEach((u) => {
          if (u.id && u.name) next[u.id] = u.name;
          const point = toUserLastLocationPoint(u);
          if (point) fallbackLocations[u.id] = point;
        });
      setCourierNames(next);
      setLastKnownLocations(fallbackLocations);
      setCouriers((prev) => {
        const updated: Record<string, CourierPoint> = { ...fallbackLocations };
        Object.entries(prev).forEach(([id, point]) => {
          updated[id] = { ...point, name: next[id] ?? point.name ?? null };
        });
        return updated;
      });
    } catch (error) {
      console.error("Failed to fetch students directory", error);
    }
  }, [canMonitorStudents]);

  useEffect(() => {
    if (!canMonitorStudents) return;
    loadCourierDirectory();
  }, [loadCourierDirectory, canMonitorStudents]);

  useEffect(() => {
    if (!canMonitorStudents) return;
    const interval = window.setInterval(() => {
      setCouriers((prev) => markStaleCouriersOffline(prev));
      setLastKnownLocations((prev) => markStaleCouriersOffline(prev));
    }, OFFLINE_REFRESH_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [canMonitorStudents]);

  const loadSnapshot = useCallback(async () => {
    if (!canMonitorStudents) return;
    setSnapshotLoading(true);
    setSnapshotError(null);
    try {
      const { getCouriersMap } = await graphqlClient.request(GetCouriersMapDocument);
      const nextState: Record<string, CourierPoint> = { ...lastKnownLocations };
      const snapshot = (getCouriersMap ?? []) as CourierSnapshot[];
      snapshot.forEach((location) => {
        nextState[location.courierId] = toCourierPoint(location, courierNames[location.courierId] ?? null);
      });
      setCouriers(nextState);
      setLastUpdate(new Date().toISOString());
    } catch (error) {
      console.error("Failed to fetch students map", error);
      setSnapshotError("Не удалось загрузить координаты студентов");
    } finally {
      setSnapshotLoading(false);
    }
  }, [courierNames, lastKnownLocations, canMonitorStudents]);

  useEffect(() => {
    if (!canMonitorStudents) return;
    setCouriers({});
    setFocusedCourierId(null);
    setFollowFocused(false);
    loadSnapshot();
  }, [loadSnapshot, canMonitorStudents]);

  useEffect(() => {
    if (!canMonitorStudents || typeof window === "undefined") return;
    setSubscriptionError(null);
    let disposed = false;
    let unsubscribe: (() => void) | null = null;
    let wsClient: import("graphql-ws").Client | null = null;

    const start = async () => {
      try {
        const { createClient } = await import("graphql-ws");
        if (disposed) return;
        wsClient = createClient({
          url: GRAPHQL_WS_ENDPOINT,
          lazy: true,
          retryAttempts: 10,
          shouldRetry: () => true,
        });
        unsubscribe = wsClient.subscribe(
          {
            query: print(OnCouriersLocationDocument),
          },
          {
            next: ({ data }) => {
              const payload = (data?.onCouriersLocation ?? null) as CourierStream | null;
              if (!payload) return;
              setCouriers((prev) => ({
                ...prev,
                [payload.courierId]: toCourierPoint(payload, courierNames[payload.courierId] ?? null),
              }));
              setLastUpdate(new Date().toISOString());
            },
            error: (err) => {
              console.error("Courier live stream error", err);
              setSubscriptionError("Потеряли соединение с live-стримом. Пробуем переподключиться...");
            },
            complete: () => {
              if (!disposed) {
                setSubscriptionError("Подключение к live-стриму закрыто");
              }
            },
          }
        );
      } catch (error) {
        if (!disposed) {
          console.error("Failed to init courier subscription", error);
          setSubscriptionError("Не удалось подключиться к live-стриму");
        }
      }
    };

    start();

    return () => {
      disposed = true;
      unsubscribe?.();
      wsClient?.dispose?.();
    };
  }, [courierNames, canMonitorStudents]);

  const courierList = useMemo(() => {
    return Object.values(couriers).sort((a, b) => {
      if (a.isOnline !== b.isOnline) return a.isOnline ? -1 : 1;
      return new Date(b.at).getTime() - new Date(a.at).getTime();
    });
  }, [couriers]);

  const onlineCount = courierList.filter((courier) => courier.isOnline).length;
  const offlineCount = courierList.length - onlineCount;

  const formattedLastUpdate = lastUpdate
    ? new Date(lastUpdate).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "нет данных";

  if (loading || !user) {
    return (
      <div className="app-section pt-10">
        <div className="surface-card p-6 text-sm text-[#d1d5db]">Проверяем права доступа...</div>
      </div>
    );
  }

  if (!canMonitorStudents) {
    return null;
  }

  return (
    <div className="app-section pt-10 text-white">
      <section className="surface-card p-8 md:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="page-kicker">Мониторинговый контур</p>
            <h1 className="page-title mt-4">Карта студентов</h1>
            <p className="page-lead mt-4">Снимок координат и live-стрим позиций для всех студентов.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="metric-chip">
              <div className="panel-label">Online</div>
              <div className="mt-2 text-white">{onlineCount}</div>
            </div>
            <div className="metric-chip">
              <div className="panel-label">Offline</div>
              <div className="mt-2 text-white">{offlineCount}</div>
            </div>
            <div className="metric-chip">
              <div className="panel-label">Обновление</div>
              <div className="mt-2 text-white">{formattedLastUpdate}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-card mt-6 p-6 md:p-8">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3">
            <span className="status-pill">Live GPS</span>
            <span className="status-pill">Снимок координат</span>
            <span className="status-pill">Фокус по студенту</span>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button type="button" variant="secondary" onClick={loadSnapshot} disabled={snapshotLoading} className="whitespace-nowrap">
              {snapshotLoading ? "Обновляем..." : "Обновить данные"}
            </Button>
          </div>
        </div>

        {snapshotError && (
          <p className="mb-4 border border-[#71343a] bg-[#3a1f24] px-4 py-3 text-sm text-rose-100">{snapshotError}</p>
        )}
        {subscriptionError && (
          <p className="mb-4 border border-[#6b5532] bg-[#3a3021] px-4 py-3 text-sm text-amber-100">{subscriptionError}</p>
        )}

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <CouriersLiveMap
            couriers={courierList}
            focusedCourierId={focusedCourierId}
            followFocused={followFocused}
            focusNonce={focusNonce}
          />
          <aside className="surface-card flex max-h-[540px] flex-col gap-4 p-6">
            <div className="space-y-2">
              <p className="panel-label">Сводка</p>
              <p className="text-xl font-semibold text-white">Активные студенты</p>
              <p className="text-sm text-[#d1d5db]">Всего {courierList.length || "0"} устройств.</p>
            </div>
            <div className="border border-[#414751] bg-[#252a31] px-4 py-3 text-xs text-slate-300">
              <p className="panel-label">Привязка</p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span>{focusedCourierId ? "Есть выбранный студент" : "Студент не выбран"}</span>
                <Button
                  variant="secondary"
                  disabled={!focusedCourierId}
                  className="px-3 py-1 text-[11px]"
                  onClick={() => setFollowFocused((prev) => !prev)}
                >
                  {followFocused ? "Отключить" : "Включить"}
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                По умолчанию выключено. Нажмите «Фокус» на карточке, чтобы разово центрировать карту на студенте.
              </p>
            </div>
            <div className="space-y-3 overflow-y-auto pr-1">
              {courierList.length ? (
                courierList.map((courier) => {
                  const shortId = courier.courierId.slice(0, 8).toUpperCase();
                  const updatedAt = new Date(courier.at);
                  const isFocused = focusedCourierId === courier.courierId;
                  return (
                    <div key={courier.courierId} className="border border-[#414751] bg-[#252a31] p-4 text-sm text-slate-200">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              setFocusedCourierId(courier.courierId);
                              setFollowFocused(false);
                            }}
                            className={`text-left text-base font-semibold text-white underline-offset-4 hover:underline ${
                              isFocused ? "underline" : ""
                            }`}
                            title="Сфокусировать карту на студенте"
                          >
                            {courier.name?.trim() ? courier.name : `#${shortId}`}
                          </button>
                          <p className="text-xs text-slate-500">ID: {shortId}</p>
                        </div>
                        <span
                          className={`px-3 py-1 text-xs ${
                            courier.isOnline
                              ? "border border-[#365246] bg-[#24342c] text-emerald-200"
                              : "border border-[#71343a] bg-[#3a1f24] text-rose-200"
                          }`}
                        >
                          {courier.isOnline ? "Online" : "Offline"}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          variant="secondary"
                          className="px-3 py-1 text-[11px]"
                          onClick={() => {
                            setFocusedCourierId(courier.courierId);
                            setFollowFocused(false);
                            setFocusNonce((prev) => prev + 1);
                          }}
                        >
                          Фокус
                        </Button>
                        <Button
                          variant="secondary"
                          className="px-3 py-1 text-[11px]"
                          onClick={() => {
                            setFocusedCourierId(courier.courierId);
                            setFollowFocused((prev) => !prev);
                            setFocusNonce((prev) => prev + 1);
                          }}
                        >
                          {isFocused && followFocused ? "Отвязать" : "Привязать"}
                        </Button>
                      </div>
                      <p className="text-xs text-slate-400">
                        {courier.lat.toFixed(6)}, {courier.lon.toFixed(6)}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">Обновлено в {updatedAt.toLocaleTimeString("ru-RU")}</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-400">
                        {courier.speed != null && <span>Скорость: {courier.speed.toFixed(1)} км/ч</span>}
                        {courier.accuracy != null && <span>Точность: ±{courier.accuracy.toFixed(0)} м</span>}
                        {courier.bearing != null && <span>Азимут: {courier.bearing.toFixed(0)}°</span>}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="border border-dashed border-[#4b515a] bg-transparent px-4 py-6 text-center text-sm text-slate-400">
                  Нет активных координат. Попробуйте выбрать другой регион или обновить данные.
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default CouriersMap;
