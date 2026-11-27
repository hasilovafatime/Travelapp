"use client";
import Breadcrump from "@/src/components/Breadcrump";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import "../../../assets/sass/basket.scss";
import { MdDelete } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useCart } from "react-use-cart";
import Swal from "sweetalert2";
import azDict from "../../dictionaries/az.json";
import enDict from "../../dictionaries/en.json";
import { useEffect, useState } from "react";
import { FaPlus,  } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";

const CartPage = () => {
  const router = useRouter();
  const params = useParams();
  const lang = params?.lang as string;
  const dict = lang === "az" ? azDict : enDict;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const {
    isEmpty,
    emptyCart,
    items,
    updateItem,
    removeItem,
    updateItemQuantity,
  } = useCart();

  

  const isDarkMode = () =>
    document.body.classList.contains("darkmode") ||
    document.documentElement.classList.contains("darkmode");

  const handleDelete = (id: string | number) => {
    const dark = isDarkMode();

    Swal.fire({
      title: dict.cart.deleteConfirmTitle,
      text: dict.cart.deleteConfirmText,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: "#64748b",
      confirmButtonText: dict.cart.deleteConfirmBtn,
      cancelButtonText: dict.cart.deleteCancelBtn,
      background: dark ? "#0f172a" : "#ffffff",
      color: dark ? "#f1f5f9" : "#18181b",
      scrollbarPadding: false,
      heightAuto: false,
    }).then((result) => {
      if (result.isConfirmed) {
        const targetItem = items.find((item) => String(item.id) === String(id));
        if (targetItem) {
          removeItem(targetItem.id);
        } else {
          removeItem(String(id));
        }

        Swal.fire({
          title: dict.cart.deletedTitle,
          text: dict.cart.deletedText,
          icon: "success",
          confirmButtonColor: "rgb(251, 91, 50)",
          background: dark ? "#0f172a" : "#ffffff",
          color: dark ? "#f1f5f9" : "#18181b",
          scrollbarPadding: false,
          heightAuto: false,
        });
      }
    });
  };

  const handleClearCart = () => {
    const dark = isDarkMode();

    Swal.fire({
      title: lang === "az" ? "Səbət təmizlənsin?" : "Clear basket?",
      text:
        lang === "az"
          ? "Səbətdəki bütün turlar silinəcək."
          : "All tours in your basket will be removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: "#64748b",
      confirmButtonText: lang === "az" ? "Bəli, təmizlə" : "Yes, clear it",
      cancelButtonText: lang === "az" ? "Ləğv et" : "Cancel",
      background: dark ? "#0f172a" : "#ffffff",
      color: dark ? "#f1f5f9" : "#18181b",
      scrollbarPadding: false,
      heightAuto: false,
    }).then((result) => {
      if (result.isConfirmed) {
        emptyCart();
        toast.info(
          lang === "az" ? "Səbət təmizləndi 🛒" : "Basket cleared 🛒",
          {
            position: "top-right",
            autoClose: 2000,
            theme: "colored",
          }
        );
      }
    });
  };

  const getItemPricing = (item: any) => {
    const originalPrice = Number(item.originalPrice ?? item.price) || 0;
    const rawDiscount = item.discountPrice ?? item.discount_price;
    const hasDiscount =
      rawDiscount !== null &&
      rawDiscount !== undefined &&
      Number(rawDiscount) > 0 &&
      Number(rawDiscount) < originalPrice;

    const discountPrice = hasDiscount ? Number(rawDiscount) : null;
    const baseAdultPrice =
      hasDiscount && discountPrice !== null ? discountPrice : originalPrice;
    const childUnitPrice = baseAdultPrice * 0.6;

    return {
      originalPrice,
      discountPrice,
      hasDiscount,
      baseAdultPrice,
      childUnitPrice,
    };
  };

  const calculatedCartTotal = items.reduce((total, item) => {
    const { baseAdultPrice, childUnitPrice } = getItemPricing(item);
    const adultQty = item.quantity ?? 1;
    const childQty = item.childQuantity ?? 0;

    return total + baseAdultPrice * adultQty + childUnitPrice * childQty;
  }, 0);

  if (isEmpty) {
    return (
      <div className="basket-page">
        <Breadcrump title={dict.cart.title} />
         <div className="basketcontainer1">
          <div className="emptyicon" data-aos="zoom-in">
            <IoCartOutline  size={44} />
            <span className="plusbadge">
              <FaPlus size={14} />
            </span>
          </div>
          <h3 data-aos="fade-up" data-aos-delay="100">
            {dict.cart.empty}
          </h3>
          <p data-aos="fade-up" data-aos-delay="150">
            {dict.wishlist.emptySub}
          </p>
          <Link href={`/${lang}/tour`} data-aos="fade-up" data-aos-delay="200">
            <button className="exploreBtn">{dict.wishlist.explore}</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="basket-page">
      <Breadcrump title={dict.cart.title} />

      <div className="basketcontainer">
        <div className="basket-header" data-aos="fade-down">
          <h3>{dict.cart.head}</h3>
          <span className="basket-count">
            {items.length} {lang === "az" ? "tur" : "tours"}
          </span>
        </div>

        <div className="basket-content">
          <div className="table-wrapper" data-aos="fade-up">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">{dict.cart.img}</th>
                  <th scope="col">{dict.cart.tourName}</th>
                  <th scope="col">{dict.cart.price}</th>
                  <th scope="col">{dict.cart.quantity}</th>
                  <th scope="col">{dict.cart.date}</th>
                  <th scope="col">{dict.cart.delete}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const tourTitle =
                    (lang === "az" ? item.title_az : item.title_en) || item.title;

                  const {
                    originalPrice,
                    discountPrice,
                    hasDiscount,
                    baseAdultPrice,
                    childUnitPrice,
                  } = getItemPricing(item);

                  const adultQty = item.quantity ?? 1;
                  const childQty = item.childQuantity ?? 0;
                  const itemTotal =
                    baseAdultPrice * adultQty + childUnitPrice * childQty;
                  const uniqueKey = `${item.id}-${item.date ?? "no-date"}-${index}`;

                  return (
                    <tr key={uniqueKey} className="basket-row">
                      <th scope="row" data-label="#">
                        {index + 1}
                      </th>
                      <td data-label={dict.cart.img}>
                        <div className="tour-img-wrap">
                          <img
                            src={item.image || "/images/placeholder.jpg"}
                            width={200}
                            height={200}
                            alt={tourTitle}
                          />
                        </div>
                      </td>
                      <td className="tour-name" data-label={dict.cart.tourName}>
                        {tourTitle}
                      </td>

                      <td className="tour-price" data-label={dict.cart.price}>
                        {hasDiscount && discountPrice !== null ? (
                          <div>
                            <span className="old-price-tag">${originalPrice}</span>
                            <span className="discount-price-tag">
                              ${discountPrice}
                            </span>
                            <div className="guest-breakdown">
                              {lang === "az" ? "Böyük:" : "Adult:"} {adultQty} |{" "}
                              {lang === "az" ? "Uşaq:" : "Child:"} {childQty} ($
                              {childUnitPrice.toFixed(2)})
                            </div>
                          </div>
                        ) : (
                          <div>
                            <span className="regular-price-tag">
                              ${originalPrice}
                            </span>
                            <div className="guest-breakdown">
                              {lang === "az" ? "Böyük:" : "Adult:"} {adultQty} |{" "}
                              {lang === "az" ? "Uşaq:" : "Child:"} {childQty} ($
                              {childUnitPrice.toFixed(2)})
                            </div>
                          </div>
                        )}
                        <div className="item-total-tag">
                          Total: ${itemTotal.toFixed(2)}
                        </div>
                      </td>

                      <td data-label={dict.cart.quantity}>
                        <div className="quantity-box">
                          <div className="qty-row">
                            <span className="qty-label">
                              {lang === "az" ? "Böyük:" : "Adult:"}
                            </span>
                            <button
                              type="button"
                              className="btn-qty"
                              onClick={() => {
                                if (adultQty > 1) {
                                  updateItemQuantity(item.id, adultQty - 1);
                                  toast.error("📉 Adult quantity decreased", {
                                    position: "top-right",
                                    autoClose: 1500,
                                    theme: "colored",
                                  });
                                }
                              }}
                            >
                              -
                            </button>
                            <span className="qty-value">{adultQty}</span>
                            <button
                              type="button"
                              className="btn-qty"
                              onClick={() => {
                                updateItemQuantity(item.id, adultQty + 1);
                                toast.success("🚀 Adult quantity updated", {
                                  position: "top-right",
                                  autoClose: 1500,
                                  theme: "colored",
                                });
                              }}
                            >
                              +
                            </button>
                          </div>

                          <div className="qty-row">
                            <span className="qty-label">
                              {lang === "az" ? "Uşaq:" : "Child:"}
                            </span>
                            <button
                              type="button"
                              className="btn-qty"
                              onClick={() => {
                                if (childQty > 0) {
                                  updateItem(item.id, {
                                    ...item,
                                    childQuantity: childQty - 1,
                                  });
                                  toast.error("📉 Child quantity decreased", {
                                    position: "top-right",
                                    autoClose: 1500,
                                    theme: "colored",
                                  });
                                }
                              }}
                            >
                              -
                            </button>
                            <span className="qty-value">{childQty}</span>
                            <button
                              type="button"
                              className="btn-qty"
                              onClick={() => {
                                updateItem(item.id, {
                                  ...item,
                                  childQuantity: childQty + 1,
                                });
                                toast.success("🚀 Child quantity updated", {
                                  position: "top-right",
                                  autoClose: 1500,
                                  theme: "colored",
                                });
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </td>

                      <td data-label={dict.cart.date}>
                        <div className="dateBtn">
                          <input
                            type="date"
                            value={item.date || "2026-10-23"}
                            onChange={(e) => {
                              updateItem(item.id, { ...item, date: e.target.value });
                            }}
                          />
                        </div>
                      </td>

                      <td data-label={dict.cart.delete}>
                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() => handleDelete(item.id)}
                          aria-label={dict.cart.delete}
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <button type="button" className="btn-clear" onClick={handleClearCart}>
              {dict.cart.clearAll}
            </button>
          </div>

          <div className="order-summary-box" data-aos="fade-left">
            <h4>{dict.cart.orderSummary}</h4>

            {items.map((item, index) => {
              const summaryTitle =
                (lang === "az" ? item.title_az : item.title_en) || item.title;
              const summaryKey = `${item.id}-${item.date ?? "no-date"}-${index}`;

              return (
                <div className="summary-title" key={summaryKey}>
                  <span className="summary-date">
                    {dict.cart.date}:{" "}
                    {item.date
                      ? item.date.split("-").reverse().join("/")
                      : dict.cart.noDateSelected}
                  </span>
                  <h5>{summaryTitle}</h5>
                </div>
              );
            })}

            <div className="summary-row">
              <span>{dict.cart.totalPrice}:</span>
              <strong className="price-amount">
                ${calculatedCartTotal.toFixed(2)}
              </strong>
            </div>

            <button
              type="button"
              className="btn-checkout"
              onClick={() => router.push(`/${lang}/checkout`)}
            >
              {dict.cart.proceedToCheckout}
            </button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CartPage;