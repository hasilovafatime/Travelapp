"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import "../assets/sass/bread.scss";
import caribImg from "./../assets/images/h2_slider1_hd.jpg";
import { useParams } from "next/navigation";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";

interface BreadcrumbProps {
  title: string;
}

const Breadcrump = ({ title }: BreadcrumbProps) => {
  const params = useParams();
  const lang = (params?.lang as string) || "az";

  const dict = lang === "az" ? azDict : enDict;

  
  return (
    <div>
      <div
        className="dupl-hero"
        style={
          {
            "--hero-light": `url(${caribImg.src})`
            
          } as React.CSSProperties
        }
      >
        <div className="hero-bg" />

        <div className="hero-content">
          <h1 data-aos="fade-up">{title}</h1>
          <div className="line" data-aos="zoom-in" />
          <div className="bread-links" data-aos="fade-up">
            <p>
              <Link href={`/${lang}`} className="crumplink">
                <span>
                  {dict.common?.home || (lang === "az" ? "Ana səhifə" : "Home")}
                </span>
              </Link>{" "}
              / <span>{title}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breadcrump;