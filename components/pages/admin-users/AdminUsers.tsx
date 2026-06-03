import { useCallback, useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { graphqlClient } from "@/helpers/graphqlClient";
import {
  AdminDeleteCourierDocument,
  AdminListUsersDocument,
  AdminUpdateUserRoleDocument,
  User,
  UserRole,
} from "@/graphql/generated/graphql";

const FETCH_PAGE_SIZE = 100;
const MAX_USERS = 5000;

const roleLabels: Record<UserRole, string> = {
  [UserRole.Admin]: "Админ",
  [UserRole.Manager]: "Заведующая",
  [UserRole.Student]: "Студент",
};

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const all: User[] = [];
      for (let offset = 0; all.length < MAX_USERS; offset += FETCH_PAGE_SIZE) {
        const { getUsers } = await graphqlClient.request(AdminListUsersDocument, {
          limit: FETCH_PAGE_SIZE,
          offset,
        });
        const batch = (getUsers ?? []) as User[];
        all.push(...batch);
        if (batch.length < FETCH_PAGE_SIZE) break;
      }
      setUsers(all);
    } catch (e) {
      console.error("Failed to load users", e);
      setError("Не удалось загрузить пользователей");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return users;
    return users.filter((user) => [user.name, user.login, roleLabels[user.role]].join(" ").toLowerCase().includes(value));
  }, [query, users]);

  const handleRoleChange = useCallback(async (userId: string, role: UserRole) => {
    setSavingId(userId);
    setError(null);
    try {
      const { adminUpdateUserRole } = await graphqlClient.request(AdminUpdateUserRoleDocument, { userId, role });
      if (adminUpdateUserRole?.__typename === "ErrorUnauthorized") {
        setError("Недостаточно прав для изменения роли");
        return;
      }
      if (adminUpdateUserRole?.__typename === "ErrorNotFound") {
        setError("Пользователь не найден");
        return;
      }
      setUsers((prev) => prev.map((user) => (user.id === userId ? { ...user, role, isAdmin: role === UserRole.Admin } : user)));
    } catch (e) {
      console.error("Failed to update role", e);
      setError("Не удалось изменить роль");
    } finally {
      setSavingId(null);
    }
  }, []);

  const handleDelete = useCallback(
    async (userId: string) => {
      const ok = window.confirm("Удалить пользователя?");
      if (!ok) return;
      setDeletingId(userId);
      setError(null);
      try {
        await graphqlClient.request(AdminDeleteCourierDocument, { courierId: userId });
        await fetchUsers();
      } catch (e) {
        console.error("Failed to delete user", e);
        setError("Не удалось удалить пользователя");
      } finally {
        setDeletingId(null);
      }
    },
    [fetchUsers],
  );

  const content = useMemo(() => {
    if (loading) return <p className="text-sm text-[#d1d5db]">Загружаем пользователей...</p>;
    if (error) return <p className="border border-[#71343a] bg-[#3a1f24] px-4 py-3 text-sm text-rose-200">{error}</p>;
    if (filteredUsers.length === 0) return <p className="text-sm text-[#d1d5db]">Пользователи не найдены</p>;

    return (
      <Table>
        <THead>
          <TR>
            <TH>Имя</TH>
            <TH>Логин</TH>
            <TH>Роль</TH>
            <TH>
              <div className="text-right">Действия</div>
            </TH>
          </TR>
        </THead>
        <TBody>
          {filteredUsers.map((user) => (
            <TR key={user.id}>
              <TD className="font-semibold">{user.name}</TD>
              <TD className="text-sm text-[#d1d5db]">{user.login}</TD>
              <TD>
                <select
                  value={user.role}
                  disabled={savingId === user.id}
                  onChange={(event) => handleRoleChange(user.id, event.target.value as UserRole)}
                  className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-sm text-white outline-none"
                >
                  {Object.values(UserRole).map((role) => (
                    <option key={role} value={role}>
                      {roleLabels[role]}
                    </option>
                  ))}
                </select>
              </TD>
              <TD className="text-right">
                <Button
                  variant="secondary"
                  className="px-3 py-1 text-xs"
                  disabled={deletingId === user.id || user.role === UserRole.Admin}
                  onClick={() => handleDelete(user.id)}
                >
                  {deletingId === user.id ? "Удаляем..." : "Удалить"}
                </Button>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    );
  }, [deletingId, error, filteredUsers, handleDelete, handleRoleChange, loading, savingId]);

  return (
    <div className="space-y-8 text-white">
      <section className="surface-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="page-kicker">Административный контур</p>
            <h1 className="page-title mt-4">Пользователи и роли</h1>
            <p className="page-lead mt-4">Админ может назначить роль заведующей или вернуть пользователя в студенты.</p>
          </div>
          <Button variant="secondary" onClick={fetchUsers} disabled={loading}>
            Обновить
          </Button>
        </div>
      </section>

      <section className="surface-card p-6 md:p-8">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по имени, фамилии, логину или роли"
            className="w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8e959e] md:max-w-md"
          />
          <span className="status-pill">Всего: {users.length}</span>
        </div>
        {content}
      </section>
    </div>
  );
};

export default AdminUsers;
