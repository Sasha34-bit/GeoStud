import { useEffect } from "react";
import { useRouter } from "next/router";
import AdminUsers from "@/components/pages/admin-users/AdminUsers";
import Layout from "@/layouts/Layout";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

const AdminUsersPage = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role !== UserRole.Admin) {
      router.replace("/");
    }
  }, [loading, router, user]);

  return (
    <Layout>
      <div className="app-section pt-10">
        <AdminUsers />
      </div>
    </Layout>
  );
};

export default AdminUsersPage;
