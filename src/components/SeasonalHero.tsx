"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import "../assets/sass/hero.scss";
import slide1Img from "./../assets/images/h2_slider1_hd.jpg";
import slide2Img from "./../assets/images/h2_slider2_hd.jpg";
import slide3Img from "./../assets/images/h2_slider3_hd.jpg";

const slides = [slide1Img, slide2Img, slide3Img];

export default function SeasonalHero({
  dict,
  lang,
}: {
  dict: any;
  lang: string;
  mode?: string;
  changeMode?: () => void;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div>
      <div className="hero">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide.src})` }}
            />
          ))}
        </div>

        <div className="overlay" />

        <button
          type="button"
          className="slider-arrow prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          &#10094;
        </button>
        <button
          type="button"
          className="slider-arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &#10095;
        </button>

        <div className="content">
          <p className="subtitle">{dict.hero.title}</p>
          <h1>{dict.hero.herotit}</h1>

          <div className="filtered">
            <button type="button">{dict.filter.destinations}</button>
            <button type="button">{dict.filter.tourtypes}</button>
            <button type="button">{dict.filter.activity}</button>
            <button type="button">{dict.filter.duration}</button>
            <button type="button">{dict.filter.price}</button>
          </div>

          <Link href={`/${lang}/tour`} className="hero-btn">
            {dict.hero.disco}
          </Link>
        </div>

        <div className="stats">
          <span>
            <b>120+</b>
            {dict.hero.desti}
          </span>
          <span>
            <b>4.9</b>
            {dict.hero.rating}
          </span>
        </div>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}