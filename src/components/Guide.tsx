"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import {FaArrowRight,FaChevronLeft,FaChevronRight,FaFacebookF,FaInstagram,FaLinkedinIn} from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import "../assets/sass/guide.scss";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import { GuideItem, guiderList } from "../types/guide";
import { useParams } from "next/navigation";

type Socials = {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
};

export default function GuideSection(): React.JSX.Element {
  const params = useParams();
  const lang = params?.locale || params?.lang || "en";
    const dict = lang === "az" ? azDict : enDict;
  
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="guide-section">
      <div className="container">
        <h2 className="title" data-aos="fade-up">
          {dict.login.team}
        </h2>
        <span className="titleline" data-aos="fade-up" />
        <div className="guide-wrap" data-aos="fade-up">
          <button
            type="button"
            className="guide-nav prev"
            aria-label="Previous"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <FaChevronLeft size={13} />
          </button>

          <button
            type="button"
            className="guide-nav next"
            aria-label="Next"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <FaChevronRight size={13} />
          </button>

          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides={false}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1500: { slidesPerView: 4 },
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            modules={[Autoplay, Pagination]}
            className="guide-swiper"
          >
            {guiderList.map((item: GuideItem, index: number) => {
              const profession =
                lang === "en" ? item.profession_en : item.profession_az;
              const social = item as GuideItem & Socials;
              const href = `/${lang}/members/${item.id}`;

              return (
                <SwiperSlide key={item.id}>
                  <div
                    className="guidecard"
                    style={{ animationDelay: `${index * 0.12}s` }}
                  >
                    <div className="image-wrapper">
                      <Link href={href} className="image-link">
                        <img
                          className="card-img"
                          src={item.image}
                          alt={item.fullname}
                        />

                        <div className="img-overlay">
                          <span className="view-btn">
                            {lang === "en" ? "View profile" : "Profilə bax"}
                            <FaArrowRight size={12} />
                          </span>
                        </div>
                      </Link>

                      <div className="socials">
                        <a
                          href={social.facebook || "https://www.facebook.com/"}
                          className="soc facebook"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Facebook"
                        >
                          <FaFacebookF size={15} />
                        </a>
                        <a
                          href={social.instagram || "https://www.instagram.com/"}
                          className="soc instagram"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                        >
                          <FaInstagram size={16} />
                        </a>
                        <a
                          href={
                            social.linkedin || "https://www.linkedin.com/feed/"
                          }
                          className="soc linkedin"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedinIn size={15} />
                        </a>
                      </div>
                    </div>

                    <Link href={href} className="card-body">
                      <h5 className="card-title">{item.fullname}</h5>
                      <p className="card-text">{profession}</p>
                    </Link>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}