"use client";
import Breadcrump from "@/src/components/Breadcrump";
import { supabase } from "@/src/supabaseClient";
import "../../../../assets/sass/tourdetail.scss";
import {MdMapsHomeWork,MdTranslate,MdRestaurant,MdEventAvailable,MdDirectionsBus} from "react-icons/md";
import { FaMoon,FaPerson,FaPersonWalking,FaPlane,FaUser,FaCartPlus} from "react-icons/fa6";
import VideoPlayer from "@/src/components/VideoPlayer";
import TourTabs from "@/src/components/TourTabs";
import { FaWalking } from "react-icons/fa";
import TourReviewsPage from "@/src/components/Tourreviews";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "react-use-cart";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import TourDetailSkeleton from "@/src/components/Skelotondetail";

const isDarkModeActive = (): boolean => {
  if (typeof document === "undefined") return false;
  return (
    document.documentElement.classList.contains("darkmode") ||
    document.body.classList.contains("darkmode") ||
    Boolean(document.querySelector(".darkmode"))
  );
};

export default function TourDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const [view] = useState("grid");

  const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId || "";

  const [touritem, setTouritem] = useState<any | null>(null);
  const [extraImages, setExtraImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
const [selectedDate, setSelectedDate] = useState("2026-12-05");
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [guideAddon, setGuideAddon] = useState(false);
const timeSlots = ["09:00", "12:00", "15:00"];
  const guideAddonPrice = 25;

  useEffect(() => {
    if (!id) return;

    const fetchTourData = async () => {
      setLoading(true);

      const { data: tourData } = await supabase
        .from("alltours")
        .select("*")
        .eq("id", id)
        .single();

      const { data: detailData } = await supabase
        .from("tourdetail")
        .select("image")
        .eq("id", id)
        .single();

      setTouritem(tourData || null);
      setExtraImages(detailData?.image ?? []);
      setLoading(false);
    };

    fetchTourData();
  }, [id]);

  const currentPrice = useMemo(() => {
    if (!touritem) return 0;
    return touritem.discount_price && Number(touritem.discount_price) > 0
      ? Number(touritem.discount_price)
      : Number(touritem.price) || 0;
  }, [touritem]);

  const childPrice = useMemo(
    () => Number((currentPrice * 0.6).toFixed(2)),
    [currentPrice]
  );

  const adultSubtotal = useMemo(
    () => Number((adultCount * currentPrice).toFixed(2)),
    [adultCount, currentPrice]
  );

  const childSubtotal = useMemo(
    () => Number((childCount * childPrice).toFixed(2)),
    [childCount, childPrice]
  );

  const totalPrice = useMemo(() => {
    const addonsSum = guideAddon
      ? guideAddonPrice * Math.max(1, adultCount + childCount)
      : 0;
    return Number((adultSubtotal + childSubtotal + addonsSum).toFixed(2));
  }, [adultSubtotal, childSubtotal, guideAddon, adultCount, childCount]);

  if (loading) {
    return (
      <div>
        <TourDetailSkeleton lang={lang} view={view}/>
      </div>
    );
  }

  if (!touritem) {
    return (
      <div className="text-center py-12">
        {lang === "az" ? "Tur tapılmadı." : "Tour not found."}
      </div>
    );
  }

  const isAz = lang === "az";

  const title =
    (isAz ? touritem.title_az : touritem.title_en) || touritem.title_en;
  const desc = isAz ? touritem.description_az : touritem.description_en;
  const itinerary =
    (isAz ? touritem.itinerary_az : touritem.itinerary_en) ?? [];
  const cost = (isAz ? touritem.cost_az : touritem.cost_en) ?? "";

  const pushTourToCart = (
    finalAdult: number,
    finalChild: number,
    targetPath: string
  ) => {
    const dark = isDarkModeActive();
    const safeAdult = Math.max(1, Number(finalAdult) || 1);
    const safeChild = Math.max(0, Number(finalChild) || 0);
    const finalAddonsSum = guideAddon
      ? guideAddonPrice * Math.max(1, safeAdult + safeChild)
      : 0;
    const finalTotal = Number(
      (
        safeAdult * currentPrice +
        safeChild * childPrice +
        finalAddonsSum
      ).toFixed(2)
    );
    const uniqueCartId = `${touritem.id}_${selectedDate}_${selectedTime}_${safeChild}_${
      guideAddon ? 1 : 0
    }`;

    addItem(
      {
        id: uniqueCartId,
        tourId: String(touritem.id),
        title,
        title_az: touritem.title_az,
        title_en: touritem.title_en,
        price: currentPrice,
        childPrice,
        childQuantity: safeChild,
        selectedDate,
        selectedTime,
        guideAddon,
        addonsSum: finalAddonsSum,
        totalCalculatedPrice: finalTotal,
        image: touritem.image,
        discount_price: touritem.discount_price,
      },
      safeAdult
    );

    toast.success(
      isAz ? `${title} səbətə əlavə olundu!` : `${title} added to cart!`,
      {
        position: "top-right",
        autoClose: 2000,
        theme: dark ? "dark" : "colored",
      }
    );

    router.push(targetPath);
  };

  const handleAddToCart = async (redirectPath = `/${lang}/basket`) => {
    const dark = isDarkModeActive();

    const result = await Swal.fire({
      title: isAz
        ? "Səbətə əlavə olunsun?"
        : "Add this tour to cart?",
      text: isAz
        ? `${adultCount} böyük, ${childCount} uşaq (${selectedDate} · ${selectedTime}) — Cəmi: $${totalPrice.toFixed(
            2
          )}`
        : `${adultCount} adult, ${childCount} child (${selectedDate} · ${selectedTime}) — Total: $${totalPrice.toFixed(
            2
          )}`,
      icon: "question",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: isAz ? "Bəli, əlavə et" : "Yes, add to cart",
      cancelButtonText: isAz ? "Xeyr, ləğv et" : "No, cancel",
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: dark ? "#334155" : "#6c757d",
      background: dark ? "rgb(24, 34, 58)" : "#ffffff",
      color: dark ? "#f8fafc" : "rgb(35, 37, 91)",
      scrollbarPadding: false,
      heightAuto: false,
    });

    if (!result.isConfirmed) return;

    pushTourToCart(adultCount, childCount, redirectPath);
  };

  const handleBookNowToCheckout = async () => {
    await handleAddToCart(`/${lang}/checkout`);
  };

  const tourDetails = [
    {
      icon: <MdMapsHomeWork className="icon" />,
      label: isAz ? "Yaşayış" : "Accommodation",
      value: isAz ? touritem.accommodation_az : touritem.accommodation,
    },
    {
      icon: <FaPlane className="icon" />,
      label: isAz ? "Yola düşmə" : "Departure",
      value: isAz ? touritem.departure_city_az : touritem.departure_city,
    },
    {
      icon: <FaUser className="icon" />,
      label: isAz ? "Çatma" : "Arrival",
      value: isAz ? touritem.arrival_city_az : touritem.arrival_city,
    },
    {
      icon: <FaWalking className="icon" />,
      label: isAz ? "Bələdçi" : "Guide",
      value: isAz ? touritem.guide_az : touritem.guide,
    },
    {
      icon: <FaMoon className="icon" />,
      label: isAz ? "Mövsüm" : "Season",
      value: isAz ? touritem.best_season_az : touritem.best_season,
    },
    {
      icon: <MdTranslate className="icon" />,
      label: isAz ? "Dil" : "Language",
      value: isAz ? touritem.language_az : touritem.language,
    },
    {
      icon: <MdRestaurant className="icon" />,
      label: isAz ? "Yeməklər" : "Meals",
      value: isAz ? touritem.meals_az : touritem.meals,
    },
    {
      icon: <MdEventAvailable className="icon" />,
      label: isAz ? "Mövcudluq" : "Availability",
      value: isAz ? touritem.tour_availability_az : touritem.tour_availability,
    },
    {
      icon: <MdDirectionsBus className="icon" />,
      label: isAz ? "Nəqliyyat" : "Transportation",
      value: isAz ? touritem.transportation_az : touritem.transportation,
    },
    {
      icon: <FaPersonWalking className="icon" />,
      label: isAz ? "Piyada gəzinti" : "Walking",
      value: isAz ? touritem.walking_hours_az : touritem.walking_hours,
    },
    {
      icon: <FaPerson className="icon" />,
      label: isAz ? "Minimum yaş" : "Minimum Age",
      value: touritem.min_age,
    },
    {
      icon: <FaPerson className="icon" />,
      label: isAz ? "Maksimum yaş" : "Maximum Age",
      value: touritem.max_age,
    },
    {
      icon: <FaPerson className="icon" />,
      label: isAz ? "Tur növü" : "Trip Type",
      value: isAz ? touritem.trip_type_az : touritem.trip_type,
    },
  ];

  return (
    <div>
      <Breadcrump title={title} />
      <div className="tourdetailcontainer">
        <div className="lefttour" data-aos="fade-up">
          <div className="leftcon">
            <VideoPlayer
              videoUrl={touritem.video_url}
              lang={lang}
              poster={touritem.image}
            />
          </div>

          <section className="info-trips">
            <div className="title">
              <h2>{title}</h2>
              <div className="card">
                <div className="top">{touritem.duration_days}</div>
                <div className="bottom">{isAz ? "Gün" : "Days"}</div>
              </div>
            </div>

            <div className="all-info">
              <ul>
                {tourDetails.map((item, index) => (
                  <li key={index}>
                    <span>
                      {item.icon}
                      {item.label}
                    </span>
                    {item.value}
                  </li>
                ))}
              </ul>
            </div>

            <TourTabs
              lang={lang}
              overview={desc}
              itinerary={itinerary}
              cost={cost}
            />
          </section>
        </div>

        <div className="righttour" data-aos="fade-left" data-aos-delay="100">
          {extraImages.length > 0 && (
            <div className="tour-extra-images">
              {extraImages.map((imgUrl, index) => (
                <img
                  key={index}
                  src={imgUrl}
                  alt={`${title} ${index + 1}`}
                  className="extra-tour-img"
                />
              ))}
            </div>
          )}

          <div className="tour-booking-card">
            <div className="price-header">
              <h3>{isAz ? "Bu Turu Rezerv Et" : "Book This Tour"}</h3>
            </div>

            <div className="booking-field">
              <label htmlFor="tour-date">
                {isAz ? "Tarix seçin" : "Select Date"}
              </label>
              <input
                id="tour-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="booking-date-input"
              />
            </div>

            <div className="booking-field">
              <span className="field-label">{isAz ? "Vaxt" : "Time"}</span>
              <div className="time-options">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-chip ${
                      selectedTime === slot ? "active" : ""
                    }`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-field">
              <span className="field-label">
                {isAz ? "Biletlər" : "Tickets"}
              </span>

              <div className="ticket-row">
                <div className="ticket-info">
                  <strong>
                    {isAz ? "Böyük (Adult)" : "Adult"} ({adultCount})
                  </strong>
                  <small>
                    {touritem.discount_price &&
                    Number(touritem.discount_price) > 0 ? (
                      <>
                        <span className="old-inline">${touritem.price}</span> $
                        {currentPrice}
                      </>
                    ) : (
                      `$${currentPrice}`
                    )}{" "}
                    &middot; {isAz ? "Cəm" : "Subtotal"}:{" "}
                    <b>${adultSubtotal.toFixed(2)}</b>
                  </small>
                </div>

                <select
                  aria-label={isAz ? "Böyük sayı" : "Adult count"}
                  value={adultCount}
                  onChange={(e) => setAdultCount(Number(e.target.value))}
                  className="ticket-select"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ticket-row">
                <div className="ticket-info">
                  <strong>
                    {isAz ? "Uşaq (0-12 yaş)" : "Child (0-12 yrs)"} (
                    {childCount})
                  </strong>
                  <small>
                    ${childPrice.toFixed(2)} &middot;{" "}
                    {isAz ? "Cəm" : "Subtotal"}:{" "}
                    <b>${childSubtotal.toFixed(2)}</b>
                  </small>
                </div>

                <select
                  aria-label={isAz ? "Uşaq sayı" : "Child count"}
                  value={childCount}
                  onChange={(e) => setChildCount(Number(e.target.value))}
                  className="ticket-select"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="booking-field">
              <span className="field-label">
                {isAz ? "Əlavələr" : "Add-Ons"}
              </span>
              <label className="addon-check">
                <input
                  type="checkbox"
                  checked={guideAddon}
                  onChange={(e) => setGuideAddon(e.target.checked)}
                />
                <span>
                  {isAz ? "Şəxsi fotoqraf / bələdçi" : "Private guide / photo"}
                </span>
                <strong>+${guideAddonPrice}</strong>
              </label>
            </div>

            <div className="booking-total">
              <span>{isAz ? "Yekun" : "Total"}</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <div className="booking-actions">
              <button
                type="button"
                onClick={() => handleAddToCart(`/${lang}/basket`)}
                className="add-cart-btn"
              >
                <FaCartPlus />
                <span>{isAz ? "Səbətə at" : "Add to Cart"}</span>
              </button>

              <button
                type="button"
                onClick={handleBookNowToCheckout}
                className="book-now-btn"
              >
                {isAz ? "İndi Rezerv Et" : "Book Now"}
              </button>
            </div>

            <p className="booking-note">
              {isAz
                ? "Unudulmaz səyahət üçün tarixləri seçin və rezervasiya edin."
                : "Select dates and book for an unforgettable journey."}
            </p>
          </div>
        </div>
      </div>

      <TourReviewsPage tour_id={id} lang={lang} />
    </div>
  );
}