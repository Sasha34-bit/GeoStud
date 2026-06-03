import { useCallback, useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import {
  AddManagerToGroupDocument,
  AddStudentToGroupDocument,
  AdminListUsersDocument,
  CreateStudentGroupDocument,
  GetStudentGroupsDocument,
  RemoveManagerFromGroupDocument,
  RemoveStudentFromGroupDocument,
  StudentGroupFieldsFragment,
  User,
  UserRole,
} from "@/graphql/generated/graphql";
import { graphqlClient } from "@/helpers/graphqlClient";

type Group = StudentGroupFieldsFragment;

const roleLabel: Record<UserRole, string> = {
  [UserRole.Admin]: "Админ",
  [UserRole.Manager]: "Заведующая",
  [UserRole.Student]: "Студент",
};

const AdminGroups = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.Admin;
  const isStaff = user?.role === UserRole.Admin || user?.role === UserRole.Manager;
  const [groups, setGroups] = useState<Group[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [newGroupName, setNewGroupName] = useState("");
  const [query, setQuery] = useState("");
  const [studentsPoolQuery, setStudentsPoolQuery] = useState("");
  const [studentsAddedQuery, setStudentsAddedQuery] = useState("");
  const [managersPoolQuery, setManagersPoolQuery] = useState("");
  const [managersAddedQuery, setManagersAddedQuery] = useState("");
  const [draftStudentIds, setDraftStudentIds] = useState<string[]>([]);
  const [draftManagerIds, setDraftManagerIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedGroup = groups.find((group) => String(group.id) === selectedGroupId) ?? groups[0] ?? null;

  const replaceGroup = useCallback((nextGroup: Group) => {
    setGroups((prev) => prev.map((group) => (group.id === nextGroup.id ? nextGroup : group)));
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [{ getStudentGroups }, { getUsers }] = await Promise.all([
        graphqlClient.request(GetStudentGroupsDocument),
        graphqlClient.request(AdminListUsersDocument, { limit: 5000, offset: 0 }),
      ]);
      const nextGroups = (getStudentGroups ?? []) as Group[];
      setGroups(nextGroups);
      setUsers((getUsers ?? []) as User[]);
      setSelectedGroupId((current) => {
        if (current && nextGroups.some((group) => String(group.id) === current)) return current;
        return nextGroups[0] ? String(nextGroups[0].id) : null;
      });
    } catch (e) {
      console.error("Failed to load groups", e);
      setError("Не удалось загрузить группы");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!selectedGroup) {
      setDraftStudentIds([]);
      setDraftManagerIds([]);
      return;
    }
    setDraftStudentIds(selectedGroup.students.map((student) => String(student.id)));
    setDraftManagerIds(selectedGroup.managers.map((manager) => String(manager.id)));
    setStudentsPoolQuery("");
    setStudentsAddedQuery("");
    setManagersPoolQuery("");
    setManagersAddedQuery("");
  }, [selectedGroup]);

  const students = useMemo(() => users.filter((item) => item.role === UserRole.Student), [users]);
  const managers = useMemo(
    () => users.filter((item) => item.role === UserRole.Manager || item.role === UserRole.Admin),
    [users],
  );
  const usersById = useMemo(() => new Map(users.map((item) => [String(item.id), item])), [users]);

  const visibleGroups = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return groups;
    return groups.filter((group) =>
      [group.name, ...group.students.map((student) => student.name), ...group.managers.map((manager) => manager.name)]
        .join(" ")
        .toLowerCase()
        .includes(value),
    );
  }, [groups, query]);

  const availableStudents = useMemo(() => {
    const selectedSet = new Set(draftStudentIds);
    return students.filter((student) => !selectedSet.has(String(student.id)));
  }, [draftStudentIds, students]);

  const addedStudents = useMemo(
    () => draftStudentIds.map((id) => usersById.get(id)).filter((u): u is User => Boolean(u)),
    [draftStudentIds, usersById],
  );

  const availableManagers = useMemo(() => {
    const selectedSet = new Set(draftManagerIds);
    return managers.filter((manager) => !selectedSet.has(String(manager.id)));
  }, [draftManagerIds, managers]);

  const addedManagers = useMemo(
    () => draftManagerIds.map((id) => usersById.get(id)).filter((u): u is User => Boolean(u)),
    [draftManagerIds, usersById],
  );

  const filteredAvailableStudents = useMemo(() => {
    const value = studentsPoolQuery.trim().toLowerCase();
    if (!value) return availableStudents;
    return availableStudents.filter((student) => `${student.name} ${student.login}`.toLowerCase().includes(value));
  }, [availableStudents, studentsPoolQuery]);

  const filteredAddedStudents = useMemo(() => {
    const value = studentsAddedQuery.trim().toLowerCase();
    if (!value) return addedStudents;
    return addedStudents.filter((student) => `${student.name} ${student.login}`.toLowerCase().includes(value));
  }, [addedStudents, studentsAddedQuery]);

  const filteredAvailableManagers = useMemo(() => {
    const value = managersPoolQuery.trim().toLowerCase();
    if (!value) return availableManagers;
    return availableManagers.filter((manager) => `${manager.name} ${manager.login}`.toLowerCase().includes(value));
  }, [availableManagers, managersPoolQuery]);

  const filteredAddedManagers = useMemo(() => {
    const value = managersAddedQuery.trim().toLowerCase();
    if (!value) return addedManagers;
    return addedManagers.filter((manager) => `${manager.name} ${manager.login}`.toLowerCase().includes(value));
  }, [addedManagers, managersAddedQuery]);

  const hasDraftChanges = useMemo(() => {
    if (!selectedGroup) return false;
    const currentStudents = new Set(selectedGroup.students.map((student) => String(student.id)));
    const currentManagers = new Set(selectedGroup.managers.map((manager) => String(manager.id)));
    if (draftStudentIds.length !== currentStudents.size || draftManagerIds.length !== currentManagers.size) return true;
    if (draftStudentIds.some((id) => !currentStudents.has(id))) return true;
    if (draftManagerIds.some((id) => !currentManagers.has(id))) return true;
    return false;
  }, [draftManagerIds, draftStudentIds, selectedGroup]);

  const createGroup = useCallback(async () => {
    const name = newGroupName.trim();
    if (!name || !isAdmin) return;
    setSaving(true);
    setError(null);
    try {
      const { createStudentGroup } = await graphqlClient.request(CreateStudentGroupDocument, { name });
      const nextGroup = createStudentGroup as Group;
      setGroups((prev) => [...prev, nextGroup]);
      setSelectedGroupId(String(nextGroup.id));
      setNewGroupName("");
    } catch (e) {
      console.error("Failed to create group", e);
      setError("Не удалось создать группу");
    } finally {
      setSaving(false);
    }
  }, [isAdmin, newGroupName]);

  const saveGroupMembers = useCallback(async () => {
    if (!selectedGroup || !hasDraftChanges) return;
    setSaving(true);
    setError(null);
    try {
      let nextGroup = selectedGroup as Group;
      const currentStudents = new Set(selectedGroup.students.map((student) => String(student.id)));
      const currentManagers = new Set(selectedGroup.managers.map((manager) => String(manager.id)));
      const draftStudents = new Set(draftStudentIds);
      const draftManagers = new Set(draftManagerIds);

      const studentIdsToAdd = draftStudentIds.filter((id) => !currentStudents.has(id));
      const studentIdsToRemove = Array.from(currentStudents).filter((id) => !draftStudents.has(id));
      for (const userId of studentIdsToAdd) {
        const { addStudentToGroup } = await graphqlClient.request(AddStudentToGroupDocument, {
          groupId: selectedGroup.id,
          userId,
        });
        nextGroup = addStudentToGroup as Group;
      }
      for (const userId of studentIdsToRemove) {
        const { removeStudentFromGroup } = await graphqlClient.request(RemoveStudentFromGroupDocument, {
          groupId: selectedGroup.id,
          userId,
        });
        nextGroup = removeStudentFromGroup as Group;
      }

      if (isAdmin) {
        const managerIdsToAdd = draftManagerIds.filter((id) => !currentManagers.has(id));
        const managerIdsToRemove = Array.from(currentManagers).filter((id) => !draftManagers.has(id));
        for (const userId of managerIdsToAdd) {
          const { addManagerToGroup } = await graphqlClient.request(AddManagerToGroupDocument, {
            groupId: selectedGroup.id,
            userId,
          });
          nextGroup = addManagerToGroup as Group;
        }
        for (const userId of managerIdsToRemove) {
          const { removeManagerFromGroup } = await graphqlClient.request(RemoveManagerFromGroupDocument, {
            groupId: selectedGroup.id,
            userId,
          });
          nextGroup = removeManagerFromGroup as Group;
        }
      }

      replaceGroup(nextGroup);
      setDraftStudentIds(nextGroup.students.map((student) => String(student.id)));
      setDraftManagerIds(nextGroup.managers.map((manager) => String(manager.id)));
    } catch (e) {
      console.error("Failed to save group", e);
      setError("Не удалось сохранить изменения");
    } finally {
      setSaving(false);
    }
  }, [draftManagerIds, draftStudentIds, hasDraftChanges, isAdmin, replaceGroup, selectedGroup]);

  return (
    <div className="space-y-8 text-white">
      <section className="surface-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="page-kicker">Административный контур</p>
            <h1 className="page-title mt-4">Группы студентов</h1>
            <p className="page-lead mt-4">Изменения применяются только после нажатия кнопки сохранения.</p>
          </div>
          <Button variant="secondary" onClick={loadData} disabled={loading || saving}>
            Обновить
          </Button>
        </div>
      </section>

      {isAdmin && (
        <section className="surface-card p-6 md:p-8">
          <div className="flex flex-col gap-3 md:flex-row">
            <input
              value={newGroupName}
              onChange={(event) => setNewGroupName(event.target.value)}
              placeholder="Название группы"
              className="w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8e959e]"
            />
            <Button onClick={createGroup} disabled={saving || !newGroupName.trim()}>
              Создать группу
            </Button>
          </div>
        </section>
      )}

      <section className="surface-card p-6 md:p-8">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по группе, студенту или заведующей"
            className="w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8e959e] md:max-w-md"
          />
          <span className="status-pill">Групп: {groups.length}</span>
        </div>

        {loading && <p className="text-sm text-[#d1d5db]">Загружаем группы...</p>}
        {error && <p className="mb-5 border border-[#71343a] bg-[#3a1f24] px-4 py-3 text-sm text-rose-200">{error}</p>}

        {!loading && (
          <div className="grid gap-6 lg:grid-cols-[320px,1fr]">
            <aside className="space-y-3">
              {visibleGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(String(group.id))}
                  className={`w-full border p-4 text-left transition ${
                    selectedGroup?.id === group.id
                      ? "border-[#f0a84b] bg-[#2f353d]"
                      : "border-[#414751] bg-[#252a31] hover:bg-[#2f353d]"
                  }`}
                >
                  <p className="text-base font-semibold">{group.name}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    Студентов: {group.students.length} · Заведующих: {group.managers.length}
                  </p>
                </button>
              ))}
            </aside>

            {selectedGroup && (
              <div className="space-y-6">
                <div className="border border-[#414751] bg-[#252a31] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <h2 className="text-2xl font-semibold">{selectedGroup.name}</h2>
                    <Button onClick={saveGroupMembers} disabled={saving || !hasDraftChanges}>
                      Сохранить
                    </Button>
                  </div>
                  <p className="mt-2 text-sm text-[#9ca3af]">Клик по карточке переносит пользователя между колонками.</p>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="border border-[#414751] bg-[#252a31] p-4">
                    <p className="panel-label">Имеющиеся студенты</p>
                    <input
                      value={studentsPoolQuery}
                      onChange={(event) => setStudentsPoolQuery(event.target.value)}
                      placeholder="Поиск студента"
                      className="mt-3 w-full border border-[#4b515a] bg-[#1f2328] px-3 py-2 text-sm text-white outline-none placeholder:text-[#8e959e]"
                    />
                    <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
                      {filteredAvailableStudents.map((student) => (
                        <button
                          key={student.id}
                          type="button"
                          onClick={() => setDraftStudentIds((prev) => [...prev, String(student.id)])}
                          className="w-full border border-[#414751] bg-[#1f2328] px-3 py-2 text-left transition hover:bg-[#2f353d]"
                        >
                          <p className="truncate text-sm font-semibold">{student.name}</p>
                          <p className="truncate text-xs text-[#9ca3af]">{student.login}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border border-[#414751] bg-[#252a31] p-4">
                    <p className="panel-label">Добавленные студенты</p>
                    <input
                      value={studentsAddedQuery}
                      onChange={(event) => setStudentsAddedQuery(event.target.value)}
                      placeholder="Поиск студента"
                      className="mt-3 w-full border border-[#4b515a] bg-[#1f2328] px-3 py-2 text-sm text-white outline-none placeholder:text-[#8e959e]"
                    />
                    <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
                      {filteredAddedStudents.map((student) => (
                        <button
                          key={student.id}
                          type="button"
                          onClick={() => setDraftStudentIds((prev) => prev.filter((id) => id !== String(student.id)))}
                          className="w-full border border-[#414751] bg-[#1f2328] px-3 py-2 text-left transition hover:bg-[#2f353d]"
                        >
                          <p className="truncate text-sm font-semibold">{student.name}</p>
                          <p className="truncate text-xs text-[#9ca3af]">{student.login}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="border border-[#414751] bg-[#252a31] p-4">
                      <p className="panel-label">Имеющиеся заведующие</p>
                      <input
                        value={managersPoolQuery}
                        onChange={(event) => setManagersPoolQuery(event.target.value)}
                        placeholder="Поиск заведующей"
                        className="mt-3 w-full border border-[#4b515a] bg-[#1f2328] px-3 py-2 text-sm text-white outline-none placeholder:text-[#8e959e]"
                      />
                      <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
                        {filteredAvailableManagers.map((manager) => (
                          <button
                            key={manager.id}
                            type="button"
                            onClick={() => setDraftManagerIds((prev) => [...prev, String(manager.id)])}
                            className="w-full border border-[#414751] bg-[#1f2328] px-3 py-2 text-left transition hover:bg-[#2f353d]"
                          >
                            <p className="truncate text-sm font-semibold">{manager.name}</p>
                            <p className="truncate text-xs text-[#9ca3af]">{roleLabel[manager.role]}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isAdmin && (
                    <div className="border border-[#414751] bg-[#252a31] p-4">
                      <p className="panel-label">Добавленные заведующие</p>
                      <input
                        value={managersAddedQuery}
                        onChange={(event) => setManagersAddedQuery(event.target.value)}
                        placeholder="Поиск заведующей"
                        className="mt-3 w-full border border-[#4b515a] bg-[#1f2328] px-3 py-2 text-sm text-white outline-none placeholder:text-[#8e959e]"
                      />
                      <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
                        {filteredAddedManagers.map((manager) => (
                          <button
                            key={manager.id}
                            type="button"
                            onClick={() => setDraftManagerIds((prev) => prev.filter((id) => id !== String(manager.id)))}
                            className="w-full border border-[#414751] bg-[#1f2328] px-3 py-2 text-left transition hover:bg-[#2f353d]"
                          >
                            <p className="truncate text-sm font-semibold">{manager.name}</p>
                            <p className="truncate text-xs text-[#9ca3af]">{roleLabel[manager.role]}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminGroups;
