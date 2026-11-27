"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaArrowRight, FaPersonSkiingNordic, FaUmbrellaBeach } from "react-icons/fa6";
import "swiper/css";
import planeImg from "./../assets/images/bg-08.jpg";
import adventImg from "./../assets/images/adventure.webp";
import deerImg from "./../assets/images/deer.jpg";
import campImg from "./../assets/images/camp.webp";
import skiImg from "./../assets/images/skiing.webp";
import honeyImg from "./../assets/images/pexels-asadphoto-2548566.jpg";
import "../assets/sass/activity.scss";
import { StaticImageData } from "next/image";
import { GiCampingTent, GiDeerHead, GiMountainRoad } from "react-icons/gi";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import { useParams } from "next/navigation";
import Link from "next/link";

interface ActivityItem {
  id: number;
  slug: string;
  activityType_az: string;
  activityType_en: string;
  description_az: string;
  description_en: string;
  image: StaticImageData;
  icon: React.ReactNode;
}

const activitiesList: ActivityItem[] = [
  {
    id: 1,
    slug: "adventure",
    activityType_az: "MACƏRA",
    activityType_en: "ADVENTURE",
    description_az:
      "Həyəcan dolu marşrutlar və unudulmaz macəralarla dolu yeni məkanları kəşf edin.",
    description_en:
      "Discover thrilling trails and unforgettable outdoor experiences.",
    image: adventImg,
    icon: <GiMountainRoad />,
  },
  {
    id: 2,
    slug: "camping",
    activityType_az: "DÜŞƏRGƏ",
    activityType_en: "CAMPING",
    description_az:
      "Təbiətin qoynunda, ulduzlar altında dinclik və açıq havada düşərgə həyəcanı yaşayın.",
    description_en: "Reconnect with nature and sleep under the stars.",
    image: campImg,
    icon: <GiCampingTent />,
  },
  {
    id: 3,
    slug: "honeymoon",
    activityType_az: "BALAYI",
    activityType_en: "HONEYMOON",
    description_az:
      "Xüsusi günlərinizi unudulmaz edəcək romantik və lüks istirahət guşələri.",
    description_en: "Create unforgettable memories with romantic luxury getaways.",
    image: honeyImg,
    icon: <FaUmbrellaBeach />,
  },
  {
    id: 4,
    slug: "skiing",
    activityType_az: "XİZƏKÇİLİK",
    activityType_en: "SKIING",
    description_az:
      "Qarlı zirvələrdə sürət və həyəcan dolu mükəmməl xizək təcrübəsi.",
    description_en: "Experience the ultimate speed and adrenaline on snowy peaks.",
    image: skiImg,
    icon: <FaPersonSkiingNordic />,
  },
  {
    id: 5,
    slug: "wildlife",
    activityType_az: "VƏHŞİ TƏBİƏT",
    activityType_en: "WILDLIFE",
    description_az:
      "Vəhşi təbiətin və nadir heyvanlar aləminin gözəlliklərinə yaxından şahid olun.",
    description_en: "Explore raw nature and witness fascinating wildlife in action.",
    image: deerImg,
    icon: <GiDeerHead />,
  },
];

const Activity: React.FC = () => {
  const params = useParams();
  const rawLang = params?.locale || params?.lang || "en";
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang;
    const dict = lang === "az" ? azDict : enDict;
  

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div>
      <div
        className="activity"
        style={{ "--activity-bg": `url(${planeImg.src})` } as React.CSSProperties}
      >
        <div className="activity-container">
          <div className="activity-header">
            <span className="subtitle" data-aos="fade-up">
              {dict.blog.activities}
            </span>
            <h2 className="title" data-aos="fade-up" data-aos-delay="100">
              {dict.blog.exploreActivities}
            </h2>
            <Link
              href={`/${lang}/tour`}
              className="explore-more-btn"
              data-aos="fade-left"
            >
              {dict.blog.exploreMore}
            </Link>
          </div>

          <div className="slider-wrapper" data-aos="fade-up" data-aos-delay="150">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
              }}
              breakpoints={{
                576: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1200: { slidesPerView: 4 },
              }}
              className="activity-swiper"
            >
              {activitiesList.map((item) => {
                const title =
                  lang === "az" ? item.activityType_az : item.activityType_en;
                const desc =
                  lang === "az" ? item.description_az : item.description_en;
                const tourHref = `/${lang}/tour?activity=${item.slug}`;

                return (
                  <SwiperSlide key={item.id}>
                    <div className="activity-card">
                      <div className="image-holder">
                        <Link href={tourHref}>
                          <img src={item.image.src} alt={title} />
                        </Link>
                      </div>

                      <div className="card-content">
                        <button type="button" className="listings-badge">
                          {item.icon}
                        </button>

                        <h3 className="activity-title">{title}</h3>

                        <p className="desc">{desc}</p>

                        <Link
                          href={tourHref}
                          className="arrow-btn"
                          aria-label={title}
                        >
                          <FaArrowRight />
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activity;