import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Button from "@/components/ui/Button";
import { MapPin, Shield, Users } from "@/components/ui/Icons";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

const HomeButtons = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [hint, setHint] = useState<string | null>(null);
  const isAdmin = user?.role === UserRole.Admin;
  const isStaff = user?.role === UserRole.Admin || user?.role === UserRole.Manager;

  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(null), 4000);
    return () => clearTimeout(id);
  }, [hint]);

  const handleStaffClick = (path: string, message: string) => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!isStaff) {
      setHint(message);
      return;
    }
    router.push(path);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-3">
        {isAdmin && (
          <Button
            type="button"
            icon={<Users />}
            onClick={() => handleStaffClick("/admin/users", "Доступ только у администраторов")}
            title="Открыть пользователей"
          >
            Пользователи
          </Button>
        )}
        {isStaff && (
          <Button
            type="button"
            icon={<MapPin />}
            onClick={() => handleStaffClick("/admin/couriers-map", "Карта доступна только администрации")}
            title="Открыть карту студентов"
          >
            Карта студентов
          </Button>
        )}
        {isAdmin && (
          <Button type="button" variant="ghost" icon={<Shield />} onClick={() => handleStaffClick("/admin", "Доступ только у администраторов")}>
            Админка
          </Button>
        )}
      </div>
      {hint && <p className="text-xs text-amber-200">{hint}</p>}
    </div>
  );
};

export default HomeButtons;
