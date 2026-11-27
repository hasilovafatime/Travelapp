"use client";

import { useEffect, useState } from "react";
import SeasonalHero from "@/src/components/SeasonalHero";
import Activity from "@/src/components/Activity";
import Customers from "@/src/components/Customers";
import Brand from "@/src/components/Brand";
import CompanyCard from "@/src/components/CompanyCard";
import Productcard from "@/src/components/Productcard";
import AirplanePopup from "./AirplanePopup";
import Homeblog from "./Homeblog";
import { supabase } from "../supabaseClient";

export default function Main({ dict, lang }: { dict: any; lang: string }) {
  const [blog, setBlog] = useState<any[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchBlogs() {
      try {
        const { data, error } = await supabase
          .from("blog")
          .select("*")
          .order("id", { ascending: true });

        if (!active) return;

        if (error) {
          console.error("Blogları çəkərkən xəta:", error);
        } else {
          setBlog(data || []);
        }
      } catch (err) {
        if (!active) return;
        console.error("Gözlənilməz xəta:", err);
      }
    }

    fetchBlogs();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="main-page-wrapper">
      <AirplanePopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        lang={lang}
      />
      <SeasonalHero dict={dict} lang={lang} />
      <CompanyCard />
      <Activity />
      <Productcard />
      <Customers />
      <Homeblog blog={blog || []} />
      <Brand />
    </div>
  );
}