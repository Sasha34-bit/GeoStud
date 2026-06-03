import { useEffect } from "react";
import { useRouter } from "next/router";
import AdminControl from "@/components/pages/admin-control/AdminControl";
import Layout from "@/layouts/Layout";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

const AdminPage = () => {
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
      <div className="app-section pt-10">
        <AdminControl />
      </div>
    </Layout>
  );
};

export default AdminPage;
