import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import AdminGroups from "@/components/pages/admin-groups/AdminGroups";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";
import Layout from "@/layouts/Layout";

const AdminGroupsPage = () => {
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
        <title>geostud · Группы студентов</title>
      </Head>
      <div className="app-section pt-10">
        <AdminGroups />
      </div>
    </Layout>
  );
};

export default AdminGroupsPage;
