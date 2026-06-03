import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import GeoStudLogo from "@/components/brand/GeoStudLogo";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

type Mode = "login" | "register";

function IconClock({ size = 20, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconShield({ size = 18, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M12 3l7 3v5c0 4.2-2.5 7.7-7 10-4.5-2.3-7-5.8-7-10V6l7-3Z" />
    </svg>
  );
}

function IconPin({ size = 20, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M12 3.5c2.6 0 4.5 2 4.5 4.5 0 3.1-4.5 7.9-4.5 7.9S7.5 11.1 7.5 8c0-2.5 1.9-4.5 4.5-4.5Z" strokeLinejoin="round" />
      <circle cx="12" cy="8" r="1.4" />
    </svg>
  );
}

function RouteIllustration() {
  return (
    <svg viewBox="0 0 520 320" className="absolute inset-0 h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="520" height="320" fill="#171B20" />

      <g opacity="0.18" stroke="#5B616B" strokeWidth="1">
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={`h-${i}`} d={`M0 ${36 + i * 36}H520`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`v-${i}`} d={`M${36 + i * 40} 0V320`} />
        ))}
      </g>

      <g fill="#222831" stroke="#454B55" strokeWidth="1.2">
        <path d="M22 18h92v56H22z" />
        <path d="M142 24h96v44h-96z" />
        <path d="M280 18h82v58h-82z" />
        <path d="M388 22h102v52H388z" />
        <path d="M32 112h86v48H32z" />
        <path d="M152 108h92v56h-92z" />
        <path d="M276 104h78v68h-78z" />
        <path d="M388 112h98v42h-98z" />
        <path d="M24 204h126v58H24z" />
        <path d="M188 198h112v62H188z" />
        <path d="M330 206h76v44h-76z" />
        <path d="M424 198h70v66h-70z" />
      </g>

      <g stroke="#F0A84B" strokeWidth="2.4" opacity="0.95">
        <path d="M0 92H520" />
        <path d="M0 184H520" />
        <path d="M118 0V320" />
        <path d="M258 0V320" />
        <path d="M392 0V320" />
      </g>

      <g stroke="#F0A84B" strokeWidth="2" opacity="0.95">
        <path d="M118 220C160 220 198 210 236 190C280 168 322 126 392 126" strokeDasharray="7 7" />
      </g>
    </svg>
  );
}

const Login = () => {
  const { login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [loginName, setLogin] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  const generateId = () => {
    if (typeof globalThis !== "undefined") {
      const cryptoObj = globalThis.crypto as Crypto | undefined;
      if (cryptoObj?.randomUUID) return cryptoObj.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const heading = useMemo(
    () => (isLogin ? "Вход в рабочую среду" : "Регистрация рабочего профиля"),
    [isLogin]
  );

  const getPostAuthRoute = (role: UserRole) => (role === UserRole.Admin || role === UserRole.Manager ? "/admin" : "/");

  const subtitle = useMemo(
    () =>
      isLogin
        ? "Авторизуйтесь, чтобы перейти в рабочую область и продолжить работу в системе."
        : "Создайте профиль сотрудника. После регистрации система сразу откроет рабочую область.",
    [isLogin]
  );

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isLogin) {
        const result = await login({ login: loginName, password });
        if (result.error) setError(result.error);
        else if (result.user) router.push(getPostAuthRoute(result.user.role));
      } else {
        const result = await register({
          id: generateId(),
          login: loginName,
          name,
          password,
        });
        if (result.error) setError(result.error);
        else if (result.user) router.push(getPostAuthRoute(result.user.role));
      }
    } catch (err) {
      console.error("Auth request failed", err);
      const message = err instanceof Error ? err.message : "Неизвестная ошибка";
      setError(`Не удалось выполнить запрос: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1f2328] text-[#f3f4f6]">
      <header className="border-b border-[#3a3f46] bg-[#252a31]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
              <GeoStudLogo className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg text-white">GEOSTUD</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#9ca3af]">Оперативная платформа</div>
            </div>
          </Link>

          <div className="hidden gap-3 md:flex">
            <div className="border border-[#414751] bg-[#252a31] px-4 py-2 text-sm">
              <span className="text-[#9ca3af]">Режим системы: </span>
              <span className="text-white">Активен</span>
            </div>
            <div className="border border-[#414751] bg-[#252a31] px-4 py-2 text-sm">
              <span className="text-[#9ca3af]">Контрольное время: </span>
              <span className="text-white">08:00</span>
            </div>
          </div>

          <Link
            href="/"
            className="border border-[#4b515a] bg-[#252a31] px-4 py-2 text-sm text-[#d1d5db] transition hover:bg-[#2f353d]"
          >
            На главную
          </Link>
        </div>
      </header>

      <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl gap-8 px-6 py-8 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-between">
          <div>
            <div className="inline-flex border border-[#4b515a] bg-[#252a31] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#f0a84b]">
              Контур доступа платформы
            </div>

            <h1 className="mt-5 text-4xl leading-[1.05] text-white md:text-5xl">
              {isLogin ? "Вход в систему" : "Регистрация"}
              <span className="block">GeoStud</span>
            </h1>

            <p className="mt-4 max-w-xl text-lg leading-8 text-[#d1d5db]">{subtitle}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Защищённый доступ",
                  text: "Авторизация по рабочему логину и паролю сотрудника.",
                  icon: IconShield,
                },
                {
                  title: "Быстрый переход",
                  text: "После входа система сразу переводит в рабочую область.",
                  icon: IconClock,
                },
                {
                  title: "Геоконтур",
                  text: "Интерфейс доступа встроен в общий мониторинговый контур платформы.",
                  icon: IconPin,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border border-[#3a3f46] bg-[#252a31] p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center border border-[#4b515a] bg-[#2f353d] text-[#f0a84b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg leading-7 text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#d1d5db]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border border-[#3a3f46] bg-[#252a31] p-3">
            <div className="relative h-[320px] overflow-hidden border border-[#414751] bg-[#1b2026]">
              <RouteIllustration />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />

              {[
                { left: "24%", top: "68%", label: "Точка входа" },
                { left: "76%", top: "39%", label: "Рабочая область" },
              ].map((p) => (
                <div key={p.label} className="absolute" style={{ left: p.left, top: p.top }}>
                  <div className="-translate-x-1/2 -translate-y-1/2">
                    <IconPin size={24} className="text-[#F0A84B]" />
                  </div>
                  <div className="mt-1 -translate-x-1/2 border border-[#4b515a] bg-[#252a31] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[#d1d5db]">
                    {p.label}
                  </div>
                </div>
              ))}

              <div className="absolute bottom-3 left-3 right-3 grid gap-3 md:grid-cols-[1fr_auto]">
                <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">
                  Переход от авторизации к рабочему интерфейсу системы
                </div>
                <div className="flex gap-2">
                  <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">Сеанс: готов</div>
                  <div className="border border-[#4b515a] bg-[#252a31] px-3 py-2 text-xs text-[#d1d5db]">Доступ: активен</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-start xl:items-center">
          <div className="w-full border border-[#3a3f46] bg-[#252a31] p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-[#9ca3af]">{isLogin ? "Авторизация" : "Регистрация"}</div>
                <h2 className="mt-3 text-3xl leading-tight text-white">{heading}</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-[#d1d5db]">{subtitle}</p>
              </div>

              <div className="flex border border-[#4b515a] bg-[#2b3037] p-1">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`px-4 py-2 text-sm transition ${isLogin ? "bg-[#f0a84b] text-black" : "text-[#d1d5db]"}`}
                >
                  Вход
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`px-4 py-2 text-sm transition ${!isLogin ? "bg-[#f0a84b] text-black" : "text-[#d1d5db]"}`}
                >
                  Регистрация
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {!isLogin && (
                <label className="block space-y-2 text-sm">
                  <span className="text-[#d1d5db]">Имя</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="w-full border border-[#4b515a] bg-[#2b3037] px-4 py-3 text-white outline-none placeholder:text-[#8e959e] focus:border-[#f0a84b]"
                    placeholder="Введите имя"
                    required
                  />
                </label>
              )}

              <label className="block space-y-2 text-sm">
                <span className="text-[#d1d5db]">Логин</span>
                <input
                  value={loginName}
                  onChange={(e) => setLogin(e.target.value)}
                  type="text"
                  className="w-full border border-[#4b515a] bg-[#2b3037] px-4 py-3 text-white outline-none placeholder:text-[#8e959e] focus:border-[#f0a84b]"
                  placeholder="Введите логин"
                  required
                />
              </label>

              <label className="block space-y-2 text-sm">
                <span className="text-[#d1d5db]">Пароль</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  className="w-full border border-[#4b515a] bg-[#2b3037] px-4 py-3 text-white outline-none placeholder:text-[#8e959e] focus:border-[#f0a84b]"
                  placeholder="Введите пароль"
                  required
                />
              </label>

              {error && <p className="border border-[#7a3b3b] bg-[#3a2323] px-4 py-3 text-sm text-[#f1c7c7]">{error}</p>}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#f0a84b] px-6 py-3 text-sm text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Секунду..." : isLogin ? "Войти" : "Зарегистрироваться"}
                </button>

                <button
                  type="button"
                  onClick={() => setMode(isLogin ? "register" : "login")}
                  className="border border-[#4b515a] bg-[#252a31] px-6 py-3 text-sm text-[#d1d5db] transition hover:bg-[#2f353d]"
                >
                  {isLogin ? "Создать аккаунт" : "У меня уже есть аккаунт"}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
