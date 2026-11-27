"use client";

import { ReactNode, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/src/supabaseClient";

const locales = ["az", "en"];
const defaultLocale = "en";

let sessionKnown = false;

export default function RouteGuard({ children }: { children: ReactNode }) {
  const reduxUser = useSelector((state: any) => state.auth?.user);
  const pathname = usePathname();
  const router = useRouter();

  const [isAuthorized, setIsAuthorized] = useState<boolean>(sessionKnown || !!reduxUser);
  const [isChecking, setIsChecking] = useState<boolean>(!(sessionKnown || reduxUser));

  useEffect(() => {
    if (!pathname) return;

    const segments = pathname.split("/").filter(Boolean);
    const hasLang = locales.includes(segments[0]);
    const lang = hasLang ? segments[0] : defaultLocale;
    const rest = hasLang ? segments.slice(1) : segments;
    const subPath = rest.length === 0 ? "/" : `/${rest.join("/")}`;

    const isPublicPage = ["/", "/contact", "/login", "/register"].includes(subPath);

    if (isPublicPage) {
      setIsAuthorized(true);
      setIsChecking(false);
      return;
    }

    if (reduxUser || sessionKnown) {
      sessionKnown = true;
      setIsAuthorized(true);
      setIsChecking(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data?.session?.user) {
        sessionKnown = true;
        setIsAuthorized(true);
        setIsChecking(false);
      } else {
        setIsAuthorized(false);
        setIsChecking(false);
        router.replace(`/${lang}/login`);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!active) return;
      if (session?.user) {
        sessionKnown = true;
        setIsAuthorized(true);
      } else {
        sessionKnown = false;
        setIsAuthorized(false);
        router.replace(`/${lang}/login`);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [pathname, reduxUser, router]);

  if (isChecking) return <div style={{ minHeight: "60vh" }} />; 
  if (!isAuthorized) return null;

  return <>{children}</>;
}