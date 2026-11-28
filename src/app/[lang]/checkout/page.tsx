'use client';
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import AOS from "aos";
import '../../../assets/sass/checkout.scss';
import Breadcrump from "@/src/components/Breadcrump";
import Payment from "@/src/components/Payment";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "react-use-cart";
import { supabase } from "@/src/supabaseClient";
import azDict from '../../dictionaries/az.json';
import enDict from '../../dictionaries/en.json';
import { FaChevronDown, FaChevronUp, FaLock, FaShieldAlt, FaTicketAlt } from "react-icons/fa";

interface CheckoutFormData {
  fname: string;
  lname: string;
  email: string;
  city: string;
  country: string;
  [key: string]: string;
}

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const lang = (params?.lang as string) || 'az';
  const dict = lang === 'az' ? azDict : enDict;

  const { items, emptyCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    AOS.refresh();
  }, []);

  useEffect(() => {
    if (isMounted) {
      AOS.refreshHard();
    }
  }, [isMounted, items.length]);

  const [isFormAccordionOpen, setIsFormAccordionOpen] = useState(true);
  const [isSummaryAccordionOpen, setIsSummaryAccordionOpen] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [formData, setFormData] = useState<CheckoutFormData>({
    fname: "",
    lname: "",
    email: "",
    city: "",
    country: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === "TRAVIVU10") {
      setDiscount(0.10);
      Swal.fire({
        icon: "success",
        title: lang === 'az' ? "Promokod Tətbiq Olundu!" : "Coupon Applied!",
        text: lang === 'az' ? "10% endirim qazandınız." : "You received 10% discount.",
        confirmButtonColor: "rgb(251, 91, 50)",
        scrollbarPadding: false,
      });
    } else {
      Swal.fire({
        icon: "error",
        title: lang === 'az' ? "Keçərsiz Promokod" : "Invalid Coupon",
        text: lang === 'az' ? "Daxil etdiyiniz promokod mövcud deyil." : "The coupon code entered is invalid.",
        confirmButtonColor: "rgb(251, 91, 50)",
        scrollbarPadding: false,
      });
    }
  };

  const getItemPricingAndCounts = (item: any) => {
    const adultQty = Number(item.adultCount ?? item.quantity ?? 1);
    const childQty = Number(item.childCount ?? item.childQuantity ?? 0);

    if (typeof item.totalPrice === "number") {
      const unitAdult =
        typeof item.unitAdultPrice === "number"
          ? item.unitAdultPrice
          : item.discount_price && item.discount_price > 0
          ? Number(item.discount_price)
          : Number(item.price) || 0;

      const originalAdultPrice =
        item.discount_price && item.discount_price > 0
          ? Number(item.price) || 0
          : null;

      return {
        adultQty,
        childQty,
        itemTotal: Number(item.totalPrice) || 0,
        originalAdultPrice,
        hasDiscount: Boolean(item.discount_price && item.discount_price > 0),
      };
    }

    const baseAdultPrice =
      item.discount_price && item.discount_price > 0
        ? Number(item.discount_price)
        : Number(item.price) || 0;

    const childUnitPrice = baseAdultPrice * 0.6;
    const itemTotal = baseAdultPrice * adultQty + childUnitPrice * childQty;

    return {
      adultQty,
      childQty,
      itemTotal,
      originalAdultPrice:
        item.discount_price && item.discount_price > 0
          ? Number(item.price) || 0
          : null,
      hasDiscount: Boolean(item.discount_price && item.discount_price > 0),
    };
  };

  const validItems = isMounted ? items.filter(Boolean) : [];

  const calculatedSubtotal = validItems.reduce((total, item) => {
    const { itemTotal } = getItemPricingAndCounts(item);
    return total + itemTotal;
  }, 0);

  const displayItemsCount = validItems.length;
  const discountAmount = calculatedSubtotal * discount;
  const serviceFee = displayItemsCount > 0 ? 5 : 0;
  const finalTotal = Math.max(0, calculatedSubtotal - discountAmount + serviceFee);

 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { fname, lname, email, city, country } = formData;
      if (!fname || !lname || !email || !city || !country) {
        Swal.fire({
          icon: "error",
          title: lang === 'az' ? "Xəta" : "Error",
          text: dict.checkout.fillRequired,
          confirmButtonColor: "rgb(251, 91, 50)",
          scrollbarPadding: false,
        });
        return;
      }

      const newWindow = window.open("", "_blank");

      const { data, error } = await supabase
        .from("orders")
        .insert([
          {
            fname,
            lname,
            email,
            city,
            country,
            total_price: finalTotal,
            items: validItems,
          },
        ])
        .select()
        .single();

      if (error || !data) {
        newWindow?.close();
        throw error;
      }

      emptyCart();

      if (newWindow) {
        newWindow.location.href = `/${lang}/checkout/${data.id}`;
      }

      router.push(`/${lang}/tour`);
    } catch (error: any) {
      console.error("Error during form submission:", error);
      Swal.fire({
        icon: "error",
        title: dict.checkout.errorTitle,
        text: error.message || dict.checkout.errorText,
        confirmButtonColor: "rgb(251, 91, 50)",
        scrollbarPadding: false,
      });
    }
  };

  return (
    <>
      <Breadcrump title={dict.checkout.title} />

      <section className="checkout-container">
        <div className="container g-4">
          <div className="row">
            <div className="checkout-title" data-aos="fade-up">
              <h2>{dict.checkout.title}</h2>
              <div className="linear"></div>
            </div>

            <div
              className="col-12 col-lg-7 col-sm-12 col-xs-12"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <div className="checkout-accordion-card">
                <div
                  className="checkout-accordion-header"
                  onClick={() => setIsFormAccordionOpen(!isFormAccordionOpen)}
                >
                  <h3>
                    {lang === 'az'
                      ? "Müştəri və Ödəniş Məlumatları"
                      : "Billing & Payment Details"}
                  </h3>
                  <button type="button" className="accordion-toggle-btn">
                    {isFormAccordionOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>

                {isFormAccordionOpen && (
                  <form
                    className="person-details accordion-content-box"
                    onSubmit={handleSubmit}
                  >
                    <div className="input-group">
                      <label htmlFor="fname">
                        {dict.checkout.fname} <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="fname"
                        placeholder={dict.checkout.fname}
                        value={formData.fname}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="lname">
                        {dict.checkout.lname} <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="lname"
                        placeholder={dict.checkout.lname}
                        value={formData.lname}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="email">
                        {dict.checkout.email} <span>*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        placeholder={dict.checkout.email}
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="city">
                        {dict.checkout.city} <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="city"
                        placeholder={dict.checkout.city}
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="country">
                        {dict.checkout.country} <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="country"
                        placeholder={dict.checkout.country}
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="payment-section">
                      <Payment />
                    </div>

                    <button type="submit">{dict.checkout.payNow}</button>
                  </form>
                )}
              </div>
            </div>

            <div
              className="col-12 col-lg-5 col-md-12 col-sm-12 col-xs-12"
              data-aos="fade-left"
              data-aos-delay="150"
            >
              <div className="summary accordion-summary">
                <div
                  className="checkout-accordion-header"
                  onClick={() =>
                    setIsSummaryAccordionOpen(!isSummaryAccordionOpen)
                  }
                >
                  <h3>
                    {dict.checkout.orderSummary} ({displayItemsCount})
                  </h3>
                  <button type="button" className="accordion-toggle-btn">
                    {isSummaryAccordionOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>

                {isSummaryAccordionOpen && (
                  <div className="summary-container accordion-content-box">
                    {validItems.map((item: any, index: number) => {
                      const tourTitle =
                        (lang === 'az' ? item.title_az : item.title_en) ||
                        item.title ||
                        (lang === 'az' ? "Tur" : "Tour");

                      const rawDate = item.selectedDate || item.date;
                      const formattedDate = rawDate
                        ? String(rawDate).split("-").reverse().join("/")
                        : dict.checkout.notSelected;

                      const {
                        adultQty,
                        childQty,
                        itemTotal,
                        originalAdultPrice,
                        hasDiscount,
                      } = getItemPricingAndCounts(item);

                      const uniqueKey = item.id
                        ? `${String(item.id)}-${index}`
                        : `checkout-item-${index}`;

                      return (
                        <div className="summary-item" key={uniqueKey}>
                          <div className="item-details">
                            <h4>{tourTitle}</h4>
                            <p>
                              {dict.checkout.date}: {formattedDate}
                              {item.selectedTime ? ` (${item.selectedTime})` : ""}
                            </p>
                            <p>
                              {lang === 'az' ? 'Böyük:' : 'Adult:'} {adultQty}
                              {childQty > 0 &&
                                ` | ${
                                  lang === 'az' ? 'Uşaq:' : 'Child:'
                                } ${childQty}`}
                              {item.guideAddon &&
                                ` | ${
                                  lang === 'az' ? 'Bələdçi/Foto' : 'Guide/Photo'
                                }`}
                            </p>
                          </div>
                          <div className="item-price">
                            {hasDiscount && originalAdultPrice ? (
                              <div>
                                <span
                                  style={{
                                    textDecoration: 'line-through',
                                    fontSize: '11px',
                                    color: '#999',
                                    marginRight: '5px',
                                  }}
                                >
                                  ${originalAdultPrice}
                                </span>
                                <span
                                  style={{
                                    color: 'rgb(251, 91, 50)',
                                    fontWeight: 'bold',
                                  }}
                                >
                                  ${itemTotal.toFixed(2)}
                                </span>
                              </div>
                            ) : (
                              <span>${itemTotal.toFixed(2)}</span>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    <div className="coupon-section">
                      <div className="coupon-input-group">
                        <input
                          type="text"
                          placeholder={
                            lang === 'az'
                              ? "Promokod daxil edin"
                              : "Enter promo code"
                          }
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                        />
                        <button type="button" onClick={handleApplyCoupon}>
                          <FaTicketAlt /> {lang === 'az' ? "Tətbiq et" : "Apply"}
                        </button>
                      </div>
                    </div>

                    <div className="price-breakdown">
                      <div className="breakdown-row">
                        <span>
                          {lang === 'az' ? "Turların məbləği:" : "Subtotal:"}
                        </span>
                        <span>${calculatedSubtotal.toFixed(2)}</span>
                      </div>

                      {discount > 0 && (
                        <div className="breakdown-row discount-row">
                          <span>
                            {lang === 'az'
                              ? "Endirim (10%):"
                              : "Discount (10%):"}
                          </span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="breakdown-row">
                        <span>
                          {lang === 'az' ? "Xidmət haqqı:" : "Service Fee:"}
                        </span>
                        <span>${serviceFee.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="total-amount">
                  <div className="linear"></div>
                  <h4>
                    {dict.checkout.totalAmount}:{" "}
                    <span>${finalTotal.toFixed(2)}</span>
                  </h4>
                </div>

                <div className="trust-badges-checkout">
                  <div className="badge-item">
                    <FaLock />{" "}
                    <span>
                      {lang === 'az'
                        ? "256-bit SSL Təhlükəsiz Ödəniş"
                        : "256-bit SSL Secure Checkout"}
                    </span>
                  </div>
                  <div className="badge-item">
                    <FaShieldAlt />{" "}
                    <span>
                      {lang === 'az'
                        ? "100% Zəmanətli Bron"
                        : "100% Guaranteed Booking"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CheckoutPage;