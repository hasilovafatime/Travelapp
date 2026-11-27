"use client";

import { ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user } = useSelector((state: any) => state.auth);
  const router = useRouter();
  const pathname = usePathname();

  const lang = pathname?.startsWith("/az") ? "az" : "en";

  useEffect(() => {
    if (!user) {
      router.replace(`/${lang}/login`);
    }
  }, [user, router, lang]);

  if (!user) return null;

  return <>{children}</>;
}