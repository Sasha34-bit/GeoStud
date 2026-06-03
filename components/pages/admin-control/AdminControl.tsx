import { useRouter } from "next/router";
import Button from "@/components/ui/Button";
import { MapPin, Shield, Users } from "@/components/ui/Icons";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

const AdminControl = () => {
  const router = useRouter();
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.Admin;

  const modules = [
    {
      title: "Пользователи и роли",
      text: "Поиск пользователей и назначение роли заведующей, администратора или студента.",
      button: "Открыть пользователей",
      variant: "primary" as const,
      icon: <Users />,
      action: () => router.push("/admin/users"),
      adminOnly: true,
    },
    {
      title: "Карта студентов",
      text: "Live-мониторинг координат, online/offline статус и обзор всех студентов на общей карте.",
      button: "Открыть карту",
      variant: "secondary" as const,
      icon: <MapPin />,
      action: () => router.push("/admin/couriers-map"),
    },
    {
      title: "Контроль",
      text: "Поиск конкретного студента по имени и логину с быстрым переходом к его последней позиции на карте.",
      button: "Открыть контроль",
      variant: "ghost" as const,
      icon: <Shield />,
      action: () => router.push("/admin/control"),
    },
  ].filter((module) => isAdmin || !module.adminOnly);

  return (
    <div className="space-y-8 text-white">
      <section className="surface-card p-8 md:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="page-kicker">Административный контур</p>
            <h1 className="page-title mt-4">Панель управления GeoStud</h1>
            <p className="page-lead mt-4">
              Основные инструменты собраны в одном рабочем блоке: управление ролями, контроль студентов и просмотр
              live-координат.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="metric-chip">
              <div className="panel-label">Раздел</div>
              <div className="mt-2 text-lg text-white">Админка</div>
            </div>
            <div className="metric-chip">
              <div className="panel-label">Режим</div>
              <div className="mt-2 text-lg text-white">Активен</div>
            </div>
            <div className="metric-chip">
              <div className="panel-label">Доступ</div>
              <div className="mt-2 text-lg text-white">Полный</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {modules.map((module) => (
          <article key={module.title} className="surface-card flex flex-col p-6">
            <div className="flex h-11 w-11 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
              {module.icon}
            </div>
            <p className="panel-label mt-6">Модуль</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{module.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#d1d5db]">{module.text}</p>
            <div className="mt-6">
              <Button icon={module.icon} variant={module.variant} onClick={module.action}>
                {module.button}
              </Button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default AdminControl;
