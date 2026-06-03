import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "@/layouts/Layout";
import CouriersMap from "@/components/pages/couriers-map/CouriersMap";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/graphql/generated/graphql";

const CouriersMapPage = () => {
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
        <title>geostud · Карта студентов</title>
      </Head>
      <CouriersMap />
    </Layout>
  );
};

export default CouriersMapPage;
