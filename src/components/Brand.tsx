"use client";
import { StaticImageData } from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "../assets/sass/brand.scss";
import brand1Image from "./../assets/images/brand-logo1.webp";
import brand2Image from "./../assets/images/brand-logo2.webp";
import brand3Image from "./../assets/images/brand-logo3.webp";
import brand4Image from "./../assets/images/brand-logo4.webp";
import brand5Image from "./../assets/images/brand-logo5.webp";

interface BrandItem {
  id: number;
  img: StaticImageData;
}

const brands: BrandItem[] = [
  { id: 1, img: brand1Image },
  { id: 2, img: brand2Image },
  { id: 3, img: brand3Image },
  { id: 4, img: brand4Image },
  { id: 5, img: brand5Image },
];

const slides: BrandItem[] = [...brands, ...brands];

const Brand: React.FC = () => {
  return (
    <section className="Brandcon">
 <div className="brand-wrapper">
      <Swiper
        className="brand-swiper"
        modules={[Autoplay, Pagination]}
        loop
        speed={700}
        spaceBetween={30}
        slidesPerView={2}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          480: { slidesPerView: 3, spaceBetween: 20 },
          768: { slidesPerView: 4, spaceBetween: 30 },
          1024: { slidesPerView: 5, spaceBetween: 40 },
          1400: { slidesPerView: 6, spaceBetween: 50 },
        }}
      >
        {slides.map((brand, index) => (
          <SwiperSlide key={index}>
            <div className="brand-item">
              <img src={brand.img.src} alt={`brand-${brand.id}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </section>
   
  );
};

export default Brand;