"use client";
import Link from "next/link";
import errorImg from "../../assets/images/404-imagenew.png";
import "../../assets/sass/notfound.scss";
import { useParams } from "next/navigation";
import azDict from "./../dictionaries/az.json";
import enDict from "./../dictionaries/en.json";

const NotFoundPage = () => {
  const params = useParams();
  const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";
  const dict = lang === "az" ? azDict : enDict;
  const isAz = lang === "az";

  return (
    <div>
      <section className="notfoundcon">
        <div className="notfound-img-wrap" data-aos="zoom-in" data-aos-duration="700">
          <img
            src={errorImg.src}
            alt={isAz ? "Səhifə tapılmadı" : "Page not found"}
          />
        </div>

        <Link href={`/${lang}`} data-aos="fade-up" data-aos-delay="120">
          <button type="button">
            <span>{isAz ? "Səhifə tapılmadı!" : "Page not found!"}</span>
            <p>{isAz ? "Ana səhifəyə qayıt" : "Back to home"}</p>
          </button>
        </Link>
      </section>
    </div>
  );
};

export default NotFoundPage;