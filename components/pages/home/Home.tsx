import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import GeoStudLogo from "@/components/brand/GeoStudLogo";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

function IconMenu({ size = 20, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function IconChevronRight({ size = 16, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function IconClock({ size = 20, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconBell({ size = 20, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <path
        d="M7.5 9.5a4.5 4.5 0 1 1 9 0v2.3c0 1 .3 2 .9 2.8l.8 1.1H5.8l.8-1.1c.6-.8.9-1.8.9-2.8V9.5Z"
        strokeLinejoin="round"
      />
      <path d="M10.2 18a1.8 1.8 0 0 0 3.6 0" strokeLinecap="round" />
    </svg>
  );
}

function IconPin({ size = 20, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <path
        d="M12 3.5c2.6 0 4.5 2 4.5 4.5 0 3.1-4.5 7.9-4.5 7.9S7.5 11.1 7.5 8c0-2.5 1.9-4.5 4.5-4.5Z"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="8" r="1.4" />
    </svg>
  );
}

function IconShield({ size = 18, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <path d="M12 3l7 3v5c0 4.2-2.5 7.7-7 10-4.5-2.3-7-5.8-7-10V6l7-3Z" />
    </svg>
  );
}

function IconRoute({ size = 18, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <circle cx="6" cy="17" r="2" />
      <circle cx="18" cy="7" r="2" />
      <path d="M8 17h3a3 3 0 0 0 3-3V7" strokeLinecap="round" />
    </svg>
  );
}

function IconUsers({ size = 18, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <path d="M16 19a4 4 0 0 0-8 0" strokeLinecap="round" />
      <circle cx="12" cy="11" r="3" />
      <path d="M20 18a3 3 0 0 0-2.2-2.9" strokeLinecap="round" />
      <path d="M4 18a3 3 0 0 1 2.2-2.9" strokeLinecap="round" />
    </svg>
  );
}

function CityMapIllustration() {
  return (
    <svg
      viewBox="0 0 520 300"
      className="absolute inset-0 h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="520" height="300" fill="#171B20" />

      <g opacity="0.18" stroke="#5B616B" strokeWidth="1">
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={`h-${i}`} d={`M0 ${40 + i * 40}H520`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`v-${i}`} d={`M${40 + i * 40} 0V300`} />
        ))}
      </g>

      <g fill="#222831" stroke="#454B55" strokeWidth="1.2">
        <path d="M18 22h86v48H18z" />
        <path d="M128 18h100v54H128z" />
        <path d="M260 26h84v44h-84z" />
        <path d="M372 20h118v56H372z" />
        <path d="M34 104h74v40H34z" />
        <path d="M146 98h86v56h-86z" />
        <path d="M266 92h66v74h-66z" />
        <path d="M360 104h126v40H360z" />
        <path d="M24 186h126v52H24z" />
        <path d="M184 182h96v58h-96z" />
        <path d="M308 178h74v52h-74z" />
        <path d="M404 172h88v64h-88z" />
        <path d="M70 250h96v28H70z" />
        <path d="M212 250h132v28H212z" />
      </g>

      <g stroke="#F0A84B" strokeWidth="2.4" opacity="0.95">
        <path d="M0 88H520" />
        <path d="M0 172H520" />
        <path d="M124 0V300" />
        <path d="M254 0V300" />
        <path d="M392 0V300" />
        <path d="M40 232L92 172" />
        <path d="M328 28L392 88" />
        <path d="M392 172L474 96" />
      </g>

      <g stroke="#F0A84B" strokeWidth="1.2" opacity="0.52">
        <path d="M72 88V172" />
        <path d="M200 88V172" />
        <path d="M328 88V172" />
        <path d="M454 88V172" />
        <path d="M124 48H254" />
        <path d="M254 214H392" />
      </g>

      <g
        fill="#8D939C"
        fontSize="10"
        fontFamily="Arial, sans-serif"
        opacity="0.85"
      >
        <text x="28" y="18">
          Сектор A
        </text>
        <text x="146" y="18">
          Сектор B
        </text>
        <text x="382" y="18">
          Сектор C
        </text>
        <text x="30" y="100">
          Западный узел
        </text>
        <text x="370" y="100">
          Центральная магистраль
        </text>
        <text x="30" y="176">
          Южный контур
        </text>
        <text x="86" y="246">
          Маршрутный сектор
        </text>
      </g>
    </svg>
  );
}

const topStats = [
  { label: "Режим системы", value: "Активен" },
  { label: "Контрольное время", value: "08:00" },
  { label: "Профиль мониторинга", value: "Учебный день" },
];

const quickMetrics = [
  { label: "Под наблюдением", value: "1 284", icon: IconUsers },
  { label: "Активных уведомлений", value: "47", icon: IconBell },
  { label: "Маршрутов в расчёте", value: "126", icon: IconRoute },
  { label: "Статус безопасности", value: "Норма", icon: IconShield },
];

type SidebarItem = {
  label: string;
  href: string;
  adminOnly?: boolean;
  staffOnly?: boolean;
};

const sidebarItems: SidebarItem[] = [
  { label: "Домашняя страница", href: "/" },
  { label: "Главная панель", href: "/admin" },
  { label: "Пользователи", href: "/admin/users", adminOnly: true },
  { label: "Группы", href: "/admin/groups", staffOnly: true },
  { label: "Карта студентов", href: "/admin/couriers-map", staffOnly: true },
  { label: "Контроль", href: "/admin/control", staffOnly: true },
  { label: "Сводка", href: "/workspace" },
];

const Home = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [panelOpen, setPanelOpen] = useState(false);
  const isAdmin = user?.role === UserRole.Admin;
  const isStaff = user?.role === UserRole.Admin || user?.role === UserRole.Manager;
  const visibleSidebarItems = useMemo(
    () => sidebarItems.filter((item) => (!item.adminOnly || isAdmin) && (!item.staffOnly || isStaff)),
    [isAdmin, isStaff],
  );

  const handleSidebarNavigation = (href: string) => {
    setPanelOpen(false);

    if (!user) {
      router.push("/login");
      return;
    }
    if (!isStaff && href !== "/" && href !== "/workspace") {
      router.push("/");
      return;
    }
    router.push(href);
  };

  const features = useMemo(
    () => [
      {
        title: "Уведомление студентов о времени выхода",
        text: "Система рассчитывает расстояние до колледжа и отправляет уведомление ровно за то время, за которое студент успеет добраться.",
        icon: IconClock,
        meta: "Маршрут · Время в пути · Старт уведомления",
      },
      {
        title: "Контроль местоположения после 8:00",
        text: "Администрация видит местоположение студентов, если они отсутствуют и не выходят на связь.",
        icon: IconBell,
        meta: "События · Отсутствие ответа · Оперативный просмотр",
      },
      {
        title: "Безопасность студентов",
        text: "Платформа позволяет колледжу контролировать ситуацию и своевременно реагировать.",
        icon: IconPin,
        meta: "Контроль · Ответственность учреждения · Реакция",
      },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-[#1f2328] text-[#f3f4f6]">
      <div className="flex min-h-screen">
        {panelOpen && (
          <button
            type="button"
            aria-label="Закрыть меню"
            className="fixed inset-0 z-40 bg-black/45"
            onClick={() => setPanelOpen(false)}
          />
        )}

        <aside
          className={`fixed left-0 top-0 z-50 h-screen w-[280px] overflow-hidden border-r border-[#3a3f46] bg-[#252a31] transition-transform duration-300 ${panelOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex h-full w-[280px] flex-col p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
                <GeoStudLogo className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg text-white">GEOSTUD</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#9ca3af]">
                  Оперативная платформа
                </div>
              </div>
            </div>

            <div className="mb-4 border border-[#414751] bg-[#2b3037] px-4 py-3 text-sm text-[#d1d5db]">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#9ca3af]">
                Статус
              </div>
              <div className="mt-2 flex items-center gap-2 text-white">
                <span className="h-2 w-2 bg-[#f0a84b]" />
                Контрольный режим активен
              </div>
            </div>

            <div className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8e959e]">
              Навигация
            </div>
            {visibleSidebarItems.map((item, idx) => (
              <div
                key={item.label}
                onClick={() => handleSidebarNavigation(item.href)}
                className={`mb-2 flex cursor-pointer justify-between px-3 py-2 text-[#e5e7eb] ${idx === 0 ? "border border-[#4b515a] bg-[#2f353d]" : "hover:bg-[#2f353d]"}`}
              >
                <span>{item.label}</span>
                <IconChevronRight size={14} />
              </div>
            ))}

            <div className="mt-6 text-[11px] uppercase tracking-[0.22em] text-[#8e959e]">
              Контрольные параметры
            </div>
            <div className="mt-3 grid gap-2">
              <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
                Учебное время: 08:00–18:00
              </div>
              <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
                Геоуведомления: активны
              </div>
              <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
                Мониторинг отсутствующих: включён
              </div>
            </div>

            <div className="mt-auto border border-[#414751] bg-[#2b3037] px-4 py-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#9ca3af]">
                Средний показатель
              </div>
              <div className="mt-2 text-3xl text-white">94.2%</div>
              <div className="mt-1 text-sm text-[#d1d5db]">
                прогноз своевременного прибытия
              </div>
              <div className="mt-4 h-2 bg-[#1f2328]">
                <div className="h-2 w-[94%] bg-[#f0a84b]" />
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between border-b border-[#3a3f46] p-4">
            <button
              onClick={() => setPanelOpen((prev) => !prev)}
              className="text-[#f3f4f6]"
            >
              <IconMenu />
            </button>

            <div className="hidden gap-3 md:flex">
              {topStats.map((item) => (
                <div
                  key={item.label}
                  className="border border-[#414751] bg-[#252a31] px-4 py-2 text-sm"
                >
                  <span className="text-[#9ca3af]">{item.label}: </span>
                  <span className="text-white">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => router.push("/workspace")}
                    className="border border-[#4b515a] bg-[#252a31] px-4 py-2 text-sm text-[#d1d5db] transition hover:bg-[#2f353d]"
                  >
                    Рабочее место
                  </button>
                  <button
                    onClick={logout}
                    className="bg-[#f0a84b] px-4 py-2 text-sm text-black transition hover:opacity-90"
                  >
                    Выход
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => router.push("/login")}
                    className="border border-[#4b515a] bg-[#252a31] px-4 py-2 text-sm text-[#d1d5db] transition hover:bg-[#2f353d]"
                  >
                    Вход
                  </button>
                  <button
                    onClick={() => router.push("/login")}
                    className="bg-[#f0a84b] px-4 py-2 text-sm text-black transition hover:opacity-90"
                  >
                    Регистрация
                  </button>
                </>
              )}
            </div>
          </div>

          <main className="p-8">
            <div className="grid items-start gap-8 xl:grid-cols-[1.05fr_0.95fr]">
              <div>
                <div className="inline-flex border border-[#4b515a] bg-[#252a31] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#f0a84b]">
                  Информационная система сопровождения
                </div>

                <h1 className="mt-5 text-4xl leading-[1.1] text-white md:text-5xl">
                  Система контроля
                  <span className="block">перемещения студентов</span>
                </h1>

                <p className="mt-4 max-w-xl text-lg leading-8 text-[#d1d5db]">
                  GeoStud уведомляет студентов о времени выхода с учётом
                  расстояния до колледжа и помогает администрации видеть
                  местоположение отсутствующих студентов в учебное время.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => router.push(user ? "/workspace" : "/login")}
                    className="bg-[#f0a84b] px-6 py-3 text-sm text-black transition hover:opacity-90"
                  >
                    Начать работу
                  </button>
                  <button
                    onClick={() => router.push("/login")}
                    className="border border-[#4b515a] bg-[#252a31] px-6 py-3 text-sm text-[#d1d5db] transition hover:bg-[#2f353d]"
                  >
                    Войти в систему
                  </button>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {quickMetrics.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="border border-[#3a3f46] bg-[#252a31] px-4 py-4"
                      >
                        <div className="mb-3 flex h-9 w-9 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
                          <Icon size={18} />
                        </div>
                        <div className="text-xs uppercase tracking-[0.14em] text-[#9ca3af]">
                          {item.label}
                        </div>
                        <div className="mt-2 text-2xl text-white">
                          {item.value}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border border-[#3a3f46] bg-[#252a31] p-3">
                <div className="relative h-[300px] overflow-hidden border border-[#414751] bg-[#1b2026]">
                  <CityMapIllustration />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />

                  {[
                    { left: "36%", top: "37%", label: "Текущая точка" },
                    { left: "72%", top: "58%", label: "Колледж" },
                  ].map((p) => (
                    <div
                      key={p.label}
                      className="absolute"
                      style={{ left: p.left, top: p.top }}
                    >
                      <div className="-translate-x-1/2 -translate-y-1/2">
                        <IconPin size={24} className="text-[#F0A84B]" />
                      </div>
                      <div className="mt-1 -translate-x-1/2 border border-[#4b515a] bg-[#252a31] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[#d1d5db]">
                        {p.label}
                      </div>
                    </div>
                  ))}

                  <svg
                    viewBox="0 0 520 300"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <path
                      d="M186 110C226 110 262 130 300 152C334 172 360 178 374 180"
                      stroke="#F0A84B"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      opacity="0.95"
                    />
                  </svg>

                  <div className="absolute bottom-3 left-3 right-3 grid gap-3 md:grid-cols-[1fr_auto]">
                    <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">
                      Маршрут и контроль времени прибытия
                    </div>
                    <div className="flex gap-2">
                      <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">
                        ETA: 18 мин
                      </div>
                      <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">
                        Риск опоздания: низкий
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="border border-[#3a3f46] bg-[#252a31] p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[#8e959e]">
                        Модуль
                      </div>
                    </div>

                    <h3 className="text-lg leading-7 text-white">{f.title}</h3>
                    <p className="mt-2 text-[#d1d5db]">{f.text}</p>
                    <div className="mt-4 border-t border-[#3a3f46] pt-3 text-xs uppercase tracking-[0.12em] text-[#9ca3af]">
                      {f.meta}
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="border border-[#3a3f46] bg-[#252a31] p-5">
                <div className="text-xs uppercase tracking-[0.18em] text-[#9ca3af]">
                  Оперативное назначение платформы
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  <div className="border border-[#414751] bg-[#2b3037] px-4 py-4 text-sm text-[#d1d5db]">
                    Своевременное уведомление студентов о начале пути до
                    колледжа
                  </div>
                  <div className="border border-[#414751] bg-[#2b3037] px-4 py-4 text-sm text-[#d1d5db]">
                    Отображение текущего местоположения при отсутствии ответа в
                    учебное время
                  </div>
                  <div className="border border-[#414751] bg-[#2b3037] px-4 py-4 text-sm text-[#d1d5db]">
                    Поддержка принятия решений для кураторов и администрации
                  </div>
                </div>
              </div>

              <div className="border border-[#3a3f46] bg-[#252a31] p-5">
                <div className="text-xs uppercase tracking-[0.18em] text-[#9ca3af]">
                  Легенда
                </div>
                <div className="mt-4 space-y-3 text-sm text-[#d1d5db]">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 bg-[#f0a84b]" /> Контрольная точка
                    маршрута
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-6 bg-[#f0a84b]" /> Расчётный путь до
                    колледжа
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 border border-[#4b515a] bg-[#2f353d]" />{" "}
                    Сектор городской карты
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
