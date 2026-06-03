import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "@/layouts/Layout";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";
import StudentControl from "@/components/pages/admin-control/StudentControl";

const AdminControlPage = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role !== UserRole.Admin && user.role !== UserRole.Manager) {
      router.replace("/");
    }
  }, [loading, router, user]);

  return (
    <Layout>
      <Head>
        <title>geostud · Контроль студента</title>
      </Head>
      <div className="app-section pt-10">
        <StudentControl />
      </div>
    </Layout>
  );
};

export default AdminControlPage;
