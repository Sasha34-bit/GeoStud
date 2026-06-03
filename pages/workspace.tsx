import { useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Layout from "@/layouts/Layout";
import Button from "@/components/ui/Button";
import StudentRouteMap from "@/components/pages/workspace/StudentRouteMap";
import { useAuth } from "@/context/AuthContext";
import { useCourierLocationSync } from "@/hooks/useCourierLocationSync";
import { useStudentRouteMonitor } from "@/hooks/useStudentRouteMonitor";
import { UserRole } from "@/graphql/generated/graphql";

const formatDuration = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0) {
    return `${hours} ч ${minutes} мин`;
  }
  return `${minutes} мин`;
};

const formatCountdown = (milliseconds: number | null) => {
  if (milliseconds == null) return "—";
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const WorkspacePage = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const isStudent = user?.role === UserRole.Student;
  const isStaff = user?.role === UserRole.Admin || user?.role === UserRole.Manager;
  const roleLabel = user?.role === UserRole.Admin ? "Администратор" : user?.role === UserRole.Manager ? "Заведующая" : "Студент";
  const isCourier = Boolean(user && isStudent);
  const { status: locationStatus, error: locationError, location } = useCourierLocationSync(!loading && isCourier);
  const { route, routeLoading, routeError, countdownMs, classStartAt, collegeLocation } = useStudentRouteMonitor({
    enabled: !loading && isCourier,
    location: locationStatus === "error" ? null : location,
  });

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    }
  }, [loading, router, user]);

  if (loading || !user) {
    return (
      <Layout>
        <div className="app-section pt-10">
          <div className="surface-card p-6 text-sm text-[#d1d5db]">Проверяем доступ...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>geostud · Рабочая область</title>
      </Head>
      <div className="app-section pt-10 text-white">
        <section className="surface-card p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="page-kicker">Рабочая область</p>
              <h1 className="page-title mt-4">Статус геолокации</h1>
              <p className="page-lead mt-4">
                Рабочая область показывает профиль и состояние live-геолокации.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="metric-chip">
                <div className="panel-label">Профиль</div>
                <div className="mt-2 text-white">{user.name}</div>
              </div>
              <div className="metric-chip">
                <div className="panel-label">Роль</div>
                <div className="mt-2 text-white">{roleLabel}</div>
              </div>
              <div className="metric-chip">
                <div className="panel-label">GPS</div>
                <div className="mt-2 text-white">
                  {locationStatus === "active"
                    ? "Активен"
                    : locationStatus === "requesting"
                      ? "Запрос"
                      : locationStatus === "error"
                        ? "Ошибка"
                        : "Ожидание"}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="surface-card p-6 md:p-8">
            <p className="panel-label">Профиль</p>
            <h2 className="mt-2 text-2xl font-semibold">{user.name}</h2>
            <p className="mt-4 text-sm text-[#d1d5db]">Роль: {roleLabel}</p>
            {user.lastLocationAt && (
              <p className="mt-2 text-sm text-[#d1d5db]">
                Последний сигнал: {new Date(user.lastLocationAt).toLocaleString("ru-RU")}
              </p>
            )}
          </section>

          <section className="surface-card p-6 md:p-8">
            <p className="panel-label">Live GPS</p>
            <h2 className="mt-2 text-2xl font-semibold">
              {locationStatus === "active"
                ? "Координаты отправляются"
                : locationStatus === "requesting"
                  ? "Запрашиваем геолокацию"
                  : locationStatus === "error"
                    ? "Ошибка геолокации"
                    : "Ожидание"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#d1d5db]">
              {isCourier
                ? "Разрешите доступ к геолокации, чтобы админ видел вас на live-карте."
                : "Для администратора здесь отображается только состояние сервиса."}
            </p>
            {locationError && <p className="mt-3 border border-[#6b5532] bg-[#3a3021] px-4 py-3 text-sm text-amber-200">{locationError}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              {isStaff ? (
                <>
                  <Button onClick={() => router.push("/admin")}>Админка</Button>
                  <Button variant="secondary" onClick={() => router.push("/admin/couriers-map")}>
                    Карта студентов
                  </Button>
                </>
              ) : (
                <Button variant="secondary" onClick={() => router.push("/")}>
                  На главную
                </Button>
              )}
            </div>
          </section>
        </div>

        {isStudent && (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <section className="surface-card p-6 md:p-8">
              <p className="panel-label">Маршрут до колледжа</p>
              <h2 className="mt-2 text-2xl font-semibold">Время в пути</h2>
              <p className="mt-4 text-4xl font-semibold text-white">
                {route ? formatDuration(route.durationSeconds) : routeLoading ? "..." : "—"}
              </p>
              <p className="mt-3 text-sm text-[#d1d5db]">
                {route
                  ? `Расстояние: ${(route.distanceMeters / 1000).toFixed(1)} км`
                  : collegeLocation
                    ? "Маршрут будет рассчитан по текущей геопозиции."
                    : "Подождём координаты колледжа, чтобы начать расчёт."}
              </p>
              {routeError && <p className="mt-3 border border-[#71343a] bg-[#3a1f24] px-4 py-3 text-sm text-rose-200">{routeError}</p>}
            </section>

            <section className="surface-card p-6 md:p-8">
              <p className="panel-label">Начало занятий</p>
              <h2 className="mt-2 text-2xl font-semibold">Обратный отсчёт</h2>
              <p className="mt-4 text-4xl font-semibold text-white">{formatCountdown(countdownMs)}</p>
              <p className="mt-3 text-sm text-[#d1d5db]">
                Ближайшее начало занятий: {classStartAt.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })}
              </p>
            </section>

            <section className="surface-card p-6 md:p-8">
              <p className="panel-label">Статус поездки</p>
              <h2 className="mt-2 text-2xl font-semibold">Рекомендация выхода</h2>
              <p className="mt-4 text-sm leading-7 text-[#d1d5db]">
                {route && countdownMs != null
                  ? route.durationSeconds * 1000 >= countdownMs
                    ? "Выходить нужно уже сейчас, чтобы успеть к началу занятий."
                    : `До рекомендуемого выхода остаётся ${formatCountdown(countdownMs - route.durationSeconds * 1000)}.`
                  : "Ожидаем маршрут и время в пути, чтобы посчитать момент выхода."}
              </p>
            </section>
          </div>
        )}

        {isStudent && (
          <section className="surface-card mt-6 p-6 md:p-8">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="panel-label">Карта маршрута</p>
                <h2 className="mt-2 text-2xl font-semibold">До колледжа</h2>
              </div>
              <p className="text-sm text-[#d1d5db]">
                {location
                  ? `${location.lat.toFixed(5)}, ${location.lon.toFixed(5)}`
                  : locationStatus === "requesting"
                    ? "Запрашиваем геолокацию..."
                    : "Ожидаем координаты"}
              </p>
            </div>
            <StudentRouteMap location={location} collegeLocation={collegeLocation} routePolyline={route?.polyline ?? null} />
          </section>
        )}
      </div>
    </Layout>
  );
};

export default WorkspacePage;
