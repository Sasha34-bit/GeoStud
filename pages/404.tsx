import Layout from "@/layouts/Layout";
import NotFoundPage from "@/components/pages/errors/404";

const Custom404 = () => (
  <Layout>
    <div className="flex min-h-[60vh] items-center justify-center px-6 pt-24">
      <NotFoundPage />
    </div>
  </Layout>
);

export default Custom404;
