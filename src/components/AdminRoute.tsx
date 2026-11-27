"use client";
import { ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";

interface AdminRouteProps {
  children: ReactNode;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { user, role, loading } = useSelector((state: any) => state.auth);
  const router = useRouter();
  const pathname = usePathname();

  const lang = pathname?.startsWith("/az") ? "az" : "en";

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace(`/${lang}/login`);
    } else if (role !== "admin") {
      router.replace(`/${lang}/tour`);
    }
  }, [user, role, loading, router, lang]);

  if (loading) {
    return <div className="admin-route-guard" style={{ minHeight: "60vh" }} />;
  }

  if (!user || role !== "admin") {
    return null;
  }

  return <>{children}</>;
}