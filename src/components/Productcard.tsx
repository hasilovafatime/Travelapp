"use client";
import { IoAirplaneSharp } from "react-icons/io5";
import darkblueImg from "./../assets/images/bg-22.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { useGetProductsQuery } from "@/src/features/products/productsApi";
import "../assets/sass/productcard.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import { useCart } from "react-use-cart";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import {FaCartPlus,FaChevronLeft,FaChevronRight,FaHeart,FaRegHeart} from "react-icons/fa6";
import { useParams, useRouter } from "next/navigation";
import { useWishlist } from "react-use-wishlist";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import { useRef } from "react";
import Link from "next/link";

const Productcard = () => {
  const params = useParams();
  const router = useRouter();
 const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";
  const dict = lang === "az" ? azDict : enDict;

  const { data: products, isLoading, isError } = useGetProductsQuery("All");
  const { addItem } = useCart();
  const swiperRef = useRef<SwiperType | null>(null);

  const { addWishlistItem, removeWishlistItem, inWishlist } = useWishlist();

  const isDarkMode = () =>
    typeof document !== "undefined" &&
    (document.body.classList.contains("darkmode") ||
      document.documentElement.classList.contains("darkmode"));

  const getTitle = (p: ProductItem) =>
    (lang === "az" ? p.title_az : p.title_en) || p.title_en;

  const handleAddToCart = async (product: ProductItem) => {
    const title = getTitle(product);
    const dark = isDarkMode();

    const { value: formValues } = await Swal.fire({
      title: lang === "az" ? "Bilet sayını seçin" : "Select ticket quantity",
      html: `
        <div style="text-align: left; margin-bottom: 14px;">
          <label style="display: block; font-weight: 600; margin-bottom: 6px; font-size: 14px; color: ${
            dark ? "#e2e8f0" : "#1e2b42"
          };">
            ${lang === "az" ? "Böyük sayı (Adult):" : "Adult count:"}
          </label>
          <input
            id="swal-input-adult"
            type="number"
            min="1"
            value="1"
            style="width: 100%; height: 44px; padding: 0 12px; border-radius: 8px; border: 1px solid ${
              dark ? "rgba(255,255,255,0.16)" : "#d1d5db"
            }; background: ${
              dark ? "rgb(18, 26, 45)" : "#ffffff"
            }; color: ${
              dark ? "#ffffff" : "#1e2b42"
            }; font-size: 15px; outline: none; box-sizing: border-box;"
          />
        </div>
        <div style="text-align: left;">
          <label style="display: block; font-weight: 600; margin-bottom: 6px; font-size: 14px; color: ${
            dark ? "#e2e8f0" : "#1e2b42"
          };">
            ${lang === "az" ? "Uşaq sayı (Child 0-12 yrs):" : "Child count (0-12 yrs):"}
          </label>
          <input
            id="swal-input-child"
            type="number"
            min="0"
            value="0"
            style="width: 100%; height: 44px; padding: 0 12px; border-radius: 8px; border: 1px solid ${
              dark ? "rgba(255,255,255,0.16)" : "#d1d5db"
            }; background: ${
              dark ? "rgb(18, 26, 45)" : "#ffffff"
            }; color: ${
              dark ? "#ffffff" : "#1e2b42"
            }; font-size: 15px; outline: none; box-sizing: border-box;"
          />
        </div>
      `,
      background: dark ? "rgb(24, 34, 58)" : "#ffffff",
      color: dark ? "#ffffff" : "#1e2b42",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: lang === "az" ? "Səbətə at" : "Add to Cart",
      cancelButtonText: lang === "az" ? "Ləğv et" : "Cancel",
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: dark ? "#475569" : "#6c757d",
      scrollbarPadding: false,
      heightAuto: false,
      preConfirm: () => {
        const adultEl = document.getElementById("swal-input-adult") as HTMLInputElement;
        const childEl = document.getElementById("swal-input-child") as HTMLInputElement;
        return {
          adult: Math.max(1, Number(adultEl?.value) || 1),
          child: Math.max(0, Number(childEl?.value) || 0),
        };
      },
    });

    if (!formValues) return;

    const baseAdultPrice =
      product.discount_price && product.discount_price > 0
        ? product.discount_price
        : product.price;

    const childPrice = baseAdultPrice * 0.6;

    addItem(
      {
        id: String(product.id),
        title,
        title_az: product.title_az,
        title_en: product.title_en,
        price: baseAdultPrice,
        childPrice: childPrice,
        childQuantity: formValues.child,
        image: product.image,
        discount_price: product.discount_price,
      },
      formValues.adult
    );

    toast.success(
      lang === "az"
        ? `${title} səbətə əlavə olundu! 🚀`
        : `${title} added to cart! 🚀`,
      {
        position: "top-right",
        autoClose: 2000,
        style: {
          background: "rgb(251, 91, 50)",
          color: "#ffffff",
          fontWeight: 600,
          borderRadius: "8px",
        },
      }
    );

    router.push(`/${lang}/basket`);
  };

  const handleAddToWishlist = (product: ProductItem) => {
    const title = getTitle(product);
    const productId = String(product.id);
    const dark = isDarkMode();

    if (inWishlist(productId)) {
      removeWishlistItem(productId);
      toast.info(
        lang === "az"
          ? `${title} favorilərdən çıxarıldı! 💔`
          : `${title} removed from wishlist! 💔`,
        {
          position: "top-right",
          autoClose: 2000,
          style: {
            background: dark ? "rgb(30, 41, 68)" : "#1e2b42",
            color: "#ffffff",
            fontWeight: 600,
            borderRadius: "8px",
            border: "1px solid rgba(251, 91, 50, 0.45)",
          },
        }
      );
    } else {
      addWishlistItem({
        id: productId,
        title,
        title_az: product.title_az,
        title_en: product.title_en,
        price: product.price,
        image: product.image,
      });

      toast.success(
        lang === "az"
          ? `${title} favorilərə əlavə olundu! ❤️`
          : `${title} added to wishlist! ❤️`,
        {
          position: "top-right",
          autoClose: 2000,
          style: {
            background: "rgb(251, 91, 50)",
            color: "#ffffff",
            fontWeight: 600,
            borderRadius: "8px",
          },
        }
      );
    }
  };

  return (
    <section className="productcard">
      <div
        className="prohero"
        style={{ backgroundImage: `url(${darkblueImg.src || darkblueImg})` }}
      >
        <div className="producttext" data-aos="fade-up">
          <button className="heroBtn">
            <IoAirplaneSharp className="iconplane" />
            <span>{dict.blog.featuredTours}</span>
          </button>
          <h1 className="heroTitle">{dict.blog.mostFavoriteTourPlace}</h1>
        </div>

        <div className="tour-wrapper">
          {isLoading && <p className="swipertext">Yüklənir...</p>}
          {isError && <p className="swipertext">Xəta baş verdi!</p>}

          <button
            type="button"
            className="tour-nav prev"
            aria-label="Previous"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <FaChevronLeft size={13} />
          </button>

          <button
            type="button"
            className="tour-nav next"
            aria-label="Next"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <FaChevronRight size={13} />
          </button>

          {!isLoading && !isError && (
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
              pagination={{ clickable: false }}
              breakpoints={{
                576: { slidesPerView: 2, spaceBetween: 20 },
                992: { slidesPerView: 3, spaceBetween: 24 },
                1200: { slidesPerView: 4, spaceBetween: 26 },
              }}
              className="tour-swiper"
            >
              {products?.map((product: ProductItem) => {
                const title = getTitle(product);
                const description =
                  (lang === "az" ? product.description_az : product.description_en) || "";
                const isFav = inWishlist(String(product.id));

                return (
                  <SwiperSlide key={product.id}>
                    <div className="whiteCard" data-aos="fade-up">
                      <div className="whitecardwrapper">
                        <Link href={`/${lang}/tour/${product.id}`}>
                          <img src={product.image} alt={title} className="cardImg" />
                        </Link>
                        {product.discount_percentage ? (
                          <span className="badge">{product.discount_percentage}%</span>
                        ) : null}
                        <button
                          type="button"
                          className="heartBtn"
                          onClick={() => handleAddToWishlist(product)}
                          aria-label={
                            lang === "az"
                              ? "Favorilərə əlavə et"
                              : "Add to wishlist"
                          }
                        >
                          {isFav ? <FaHeart /> : <FaRegHeart />}
                        </button>
                      </div>

                      <div className="cardBody">
                        <h3 className="cardTitle">{title}</h3>
                        <p className="cardDesc">{description.slice(0, 94)}</p>
                        <div className="cardFooter">
                          <div className="footerprice">
                            {product.discount_price ? (
                              <>
                                <small>
                                  {lang === "az" ? "başlayan qiymət" : "from"}{" "}
                                  <span style={{ textDecoration: "line-through" }}>
                                    {product.price}$
                                  </span>
                                </small>
                                <b>{product.discount_price}$</b>
                              </>
                            ) : (
                              <b>{product.price}$</b>
                            )}
                          </div>
                          <button onClick={() => handleAddToCart(product)}>
                            <FaCartPlus />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}
        </div>
      </div>
    </section>
  );
};

export default Productcard;