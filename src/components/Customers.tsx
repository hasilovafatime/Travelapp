"use client";
import { IoAirplaneSharp } from "react-icons/io5";
import "../assets/sass/testimonals.scss";
import planeImg from "./../assets/images/bg-11.png";
import { Autoplay, Pagination } from "swiper/modules";
import testi1Img from "./../assets/images/testimonial-1.jpg";
import testi2Img from "./../assets/images/testimonial-2.jpg";
import testi3Img from "./../assets/images/testimonial-3.jpg";
import testi4Img from "./../assets/images/testimonial4.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import Image, { StaticImageData } from "next/image";
import { useParams } from "next/navigation";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const testimonialImages: Record<number, StaticImageData> = {
  1: testi2Img,
  2: testi1Img,
  3: testi3Img,
  4: testi4Img,
};

const testimonialDates: Record<number, string> = {
  1: "05 Apr 25",
  2: "12 May 25",
  3: "18 Jun 25",
  4: "22 Aug 25",
};

interface TestimonialItem {
  id: number;
  customer: string;
  profession: string;
  description: string;
}

const Customers: React.FC = () => {
  const params = useParams();
  const lang = params?.locale || params?.lang || "en";
  const dict = lang === "az" ? azDict : enDict;
  const swiperRef = useRef<SwiperType | null>(null);
  const items: TestimonialItem[] = dict.testimonials?.items || [];

  return (
    <section className="custom">
      <div className="testimon" data-aos="fade-up">
        <button type="button">
          <IoAirplaneSharp />
          <span>{dict.testimonials?.badge}</span>
        </button>
        <h2>{dict.testimonials?.title}</h2>
      </div>

      <div className="testimonwrap" data-aos="fade-up" data-aos-delay="120">
        <button
          type="button"
          className="testimon-nav prev"
          aria-label="Previous Slide"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <FaChevronLeft size={14} />
        </button>

        <button
          type="button"
          className="testimon-nav next"
          aria-label="Next Slide"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <FaChevronRight size={14} />
        </button>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={30}
          slidesPerView={2}
          centeredSlides={false}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
          className="testimon-swiper"
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 15 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 2, spaceBetween: 30 },
          }}
        >
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="customsingle">
                <div className="blue-bg-shape"></div>
                <span className="card-date">
                  {testimonialDates[item.id] || "05 Nov 25"}
                </span>

                <div className="card-header">
                  <div className="customimg">
                    <Image
                      src={testimonialImages[item.id] || testi1Img}
                      alt={item.customer}
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className="user-info">
                    <div className="stars">★★★★★</div>
                    <h3>{item.customer}</h3>
                    <p>{item.profession}</p>
                  </div>
                </div>

                <p className="description">{item.description}</p>
                <div className="quote-icon">“</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <img src={planeImg.src} className="layer" alt="Background" />
    </section>
  );
};

export default Customers;