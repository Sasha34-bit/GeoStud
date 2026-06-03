import Button from "@/components/ui/Button";
import Link from "next/link";

const NotFoundPage = () => (
  <div className="mx-auto max-w-3xl text-center space-y-4">
    <h1 className="text-5xl font-semibold text-white">404</h1>
    <p className="text-slate-300">Страница не найдена. Вернитесь на главную, чтобы продолжить работу с geostud.</p>
    <Link href="/">
      <Button>На главную</Button>
    </Link>
  </div>
);

export default NotFoundPage;
