import { useCallback, useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { graphqlClient } from "@/helpers/graphqlClient";
import { useFragment } from "@/graphql/generated";
import { AdminListUsersDocument, GetStudentGroupsDocument, StudentGroupFieldsFragmentDoc, User, UserRole } from "@/graphql/generated/graphql";
import CouriersLiveMap, { CourierPoint } from "@/components/pages/couriers-map/CouriersLiveMap";

const StudentControl = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nameQuery, setNameQuery] = useState("");
  const [loginQuery, setLoginQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (user?.role === UserRole.Manager) {
        const { getStudentGroups } = await graphqlClient.request(GetStudentGroupsDocument);
        const groups = useFragment(StudentGroupFieldsFragmentDoc, getStudentGroups);
        const byId = new Map<string, User>();
        for (const group of groups ?? []) {
          for (const student of group.students ?? []) {
            byId.set(student.id, student as User);
          }
        }
        setStudents(Array.from(byId.values()));
      } else {
        const { getUsers } = await graphqlClient.request(AdminListUsersDocument, { limit: 1000, offset: 0 });
        const rows = ((getUsers ?? []) as User[]).filter((item) => item.role === UserRole.Student);
        setStudents(rows);
      }
    } catch (loadError) {
      console.error("Failed to load students", loadError);
      setError("Не удалось загрузить студентов");
    } finally {
      setLoading(false);
    }
  }, [user?.role]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const filteredStudents = useMemo(() => {
    const normalizedName = nameQuery.trim().toLowerCase();
    const normalizedLogin = loginQuery.trim().toLowerCase();

    return students.filter((student) => {
      const matchesName = normalizedName ? student.name.toLowerCase().includes(normalizedName) : true;
      const matchesLogin = normalizedLogin ? student.login.toLowerCase().includes(normalizedLogin) : true;
      return matchesName && matchesLogin;
    });
  }, [loginQuery, nameQuery, students]);

  useEffect(() => {
    if (!filteredStudents.length) {
      setSelectedStudentId(null);
      return;
    }
    setSelectedStudentId((current) => {
      if (current && filteredStudents.some((student) => student.id === current)) {
        return current;
      }
      return filteredStudents[0].id;
    });
  }, [filteredStudents]);

  const selectedStudent = filteredStudents.find((student) => student.id === selectedStudentId) ?? null;

  const mapStudents = useMemo(() => {
    if (
      selectedStudent?.lastLocationLat == null ||
      selectedStudent.lastLocationLon == null ||
      !selectedStudent.lastLocationAt
    ) {
      return [] as CourierPoint[];
    }

    return [
      {
        courierId: selectedStudent.id,
        name: selectedStudent.name,
        lat: selectedStudent.lastLocationLat,
        lon: selectedStudent.lastLocationLon,
        at: selectedStudent.lastLocationAt,
        isOnline: true,
      },
    ] satisfies CourierPoint[];
  }, [selectedStudent]);

  return (
    <div className="space-y-8 text-white">
      <section className="surface-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="page-kicker">Административный контур</p>
            <h1 className="page-title mt-4">Контроль студента</h1>
            <p className="page-lead mt-4">
              Введите имя и логин студента, чтобы быстро открыть его карточку и посмотреть последнюю точку на карте города.
            </p>
          </div>
          <Button variant="secondary" onClick={loadStudents} disabled={loading}>
            Обновить список
          </Button>
        </div>
      </section>

      <section className="surface-card p-6 md:p-8">
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <label className="block space-y-2 text-sm">
            <span className="panel-label">Имя студента</span>
            <input
              value={nameQuery}
              onChange={(event) => setNameQuery(event.target.value)}
              type="text"
              className="w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-white outline-none transition placeholder:text-[#8e959e] focus:border-[#f0a84b]"
              placeholder="Введите имя"
            />
          </label>
          <label className="block space-y-2 text-sm">
            <span className="panel-label">Логин студента</span>
            <input
              value={loginQuery}
              onChange={(event) => setLoginQuery(event.target.value)}
              type="text"
              className="w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-white outline-none transition placeholder:text-[#8e959e] focus:border-[#f0a84b]"
              placeholder="Введите логин"
            />
          </label>
        </div>

        {loading && <p className="text-sm text-[#d1d5db]">Загружаем студентов...</p>}
        {error && <p className="border border-[#71343a] bg-[#3a1f24] px-4 py-3 text-sm text-rose-200">{error}</p>}

        {!loading && !error && (
          <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
            <div className="space-y-4">
              {mapStudents.length ? (
                <CouriersLiveMap couriers={mapStudents} focusedCourierId={selectedStudent?.id ?? null} followFocused focusNonce={1} />
              ) : (
                <div className="border border-dashed border-[#4b515a] bg-transparent px-4 py-12 text-center text-sm text-slate-400">
                  У выбранного студента пока нет координат.
                </div>
              )}

              {selectedStudent && (
                <div className="border border-[#414751] bg-[#252a31] p-5">
                  <p className="panel-label">Карточка студента</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{selectedStudent.name}</h2>
                  <p className="mt-2 text-sm text-[#d1d5db]">Логин: {selectedStudent.login}</p>
                  <p className="mt-2 text-sm text-[#d1d5db]">
                    Последний сигнал:{" "}
                    {selectedStudent.lastLocationAt
                      ? new Date(selectedStudent.lastLocationAt).toLocaleString("ru-RU")
                      : "нет данных"}
                  </p>
                </div>
              )}
            </div>

            <aside className="space-y-3">
              <div className="border border-[#414751] bg-[#252a31] px-4 py-3 text-sm text-[#d1d5db]">
                Найдено студентов: <span className="font-semibold text-white">{filteredStudents.length}</span>
              </div>

              {filteredStudents.length ? (
                filteredStudents.map((student) => {
                  const isSelected = student.id === selectedStudentId;
                  return (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => setSelectedStudentId(student.id)}
                      className={`w-full border p-4 text-left transition ${
                        isSelected
                          ? "border-[#f0a84b] bg-[#2f353d]"
                          : "border-[#414751] bg-[#252a31] hover:bg-[#2f353d]"
                      }`}
                    >
                      <p className="text-base font-semibold text-white">{student.name}</p>
                      <p className="mt-1 text-sm text-[#d1d5db]">Логин: {student.login}</p>
                      <p className="mt-2 text-xs text-slate-400">
                        {student.lastLocationAt
                          ? `Обновление: ${new Date(student.lastLocationAt).toLocaleTimeString("ru-RU")}`
                          : "Координаты отсутствуют"}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="border border-dashed border-[#4b515a] bg-transparent px-4 py-6 text-center text-sm text-slate-400">
                  По текущему фильтру студенты не найдены.
                </div>
              )}
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};

export default StudentControl;
