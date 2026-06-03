import { useEffect } from "react";
import { useRouter } from "next/router";

const AdminCouriersPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin/users");
  }, [router]);

  return null;
};

export default AdminCouriersPage;
