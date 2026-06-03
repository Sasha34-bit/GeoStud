import clsx from "classnames";
import { useRouter } from "next/router";
import { useMemo } from "react";
import GeoStudLogo from "@/components/brand/GeoStudLogo";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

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

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

type SidebarItem = {
  label: string;
  href: string;
  adminOnly?: boolean;
  staffOnly?: boolean;
};

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const router = useRouter();
  const { pathname } = router;
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.Admin;
  const isStaff = user?.role === UserRole.Admin || user?.role === UserRole.Manager;

  const items = useMemo<SidebarItem[]>(() => {
    const sidebarItems: SidebarItem[] = [
      { label: "Домашняя страница", href: "/" },
      { label: "Главная панель", href: isStaff ? "/admin" : "/" },
      { label: "Пользователи", href: "/admin/users", adminOnly: true },
      { label: "Группы", href: "/admin/groups", staffOnly: true },
      { label: "Карта студентов", href: "/admin/couriers-map", staffOnly: true },
      { label: "Контроль", href: "/admin/control", staffOnly: true },
      { label: "Сводка", href: "/workspace" },
    ];

    return sidebarItems.filter((item) => (!item.adminOnly || isAdmin) && (!item.staffOnly || isStaff));
  }, [isAdmin, isStaff]);

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Закрыть меню"
          className="fixed inset-0 z-40 bg-black/45"
          onClick={onClose}
        />
      )}

      <aside
        className={clsx(
          "fixed left-0 top-0 z-50 h-screen w-[280px] overflow-hidden border-r border-[#3a3f46] bg-[#252a31] transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        )}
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
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => {
                  onClose();
                  router.push(item.href);
                }}
                className={clsx(
                  "mb-2 flex w-full cursor-pointer justify-between px-3 py-2 text-left text-[#e5e7eb]",
                  active
                    ? "border border-[#4b515a] bg-[#2f353d]"
                    : "hover:bg-[#2f353d]",
                )}
              >
                <span>{item.label}</span>
                <IconChevronRight size={14} />
              </button>
            );
          })}

          <div className="mt-6 text-[11px] uppercase tracking-[0.22em] text-[#8e959e]">
            Контрольные параметры
          </div>
          <div className="mt-3 grid gap-2">
            <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
              Учебное время: 08:00-18:00
            </div>
            <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
              Геоуведомления: активны
            </div>
            <div className="border border-[#414751] bg-[#2b3037] px-3 py-3 text-sm text-[#d1d5db]">
              Мониторинг отсутствующих: включен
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
    </>
  );
};

export default Sidebar;
