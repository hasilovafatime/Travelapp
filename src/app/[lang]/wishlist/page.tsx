"use client";
import Breadcrump from "@/src/components/Breadcrump";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import "../../../assets/sass/wishlist.scss";
import { useWishlist } from "react-use-wishlist";
import azDict from "../../dictionaries/az.json";
import enDict from "../../dictionaries/en.json";
import { FaHeart, FaRegHeart, FaTrashAlt, FaTimes, FaPlus } from "react-icons/fa";
import Swal from "sweetalert2";

const Page = () => {
  const params = useParams();
  const lang = (params?.lang as string) || "en";
  const dict = lang === "az" ? azDict : enDict;
  const [removingId, setRemovingId] = useState<string | number | null>(null);
  const [clearing, setClearing] = useState(false);

  const {
    isWishlistEmpty,
    totalWishlistItems,
    items,
    removeWishlistItem,
    emptyWishlist,
  } = useWishlist();

  const isDarkMode = () =>
    typeof document !== "undefined" &&
    (document.body.classList.contains("darkmode") ||
      document.documentElement.classList.contains("darkmode"));

  const handleRemove = async (id: string | number) => {
    const dark = isDarkMode();

    const result = await Swal.fire({
      title: lang === "az" ? "Silmək istəyirsiniz?" : "Are you sure?",
      icon: "warning",
      scrollbarPadding: false,
     showCancelButton: true,
      confirmButtonText: lang === "az" ? "Bəli, sil" : "Yes, delete",
      cancelButtonText: lang === "az" ? "Ləğv et" : "Cancel",
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: dark ? "#475569" : "#6c757d",
      background: dark ? "rgb(24, 34, 58)" : "#ffffff",
      color: dark ? "#ffffff" : "#1e2b42",
    });

    if (!result.isConfirmed) return;

    setRemovingId(id);
    setTimeout(() => {
      removeWishlistItem(id as any);
      setRemovingId(null);
    }, 400);
  };

  const handleClear = async () => {
    const dark = isDarkMode();

    const result = await Swal.fire({
      title: lang === "az" ? "Hamısı silinsin?" : "Clear all?",
      icon: "warning",
      showCancelButton: true,
      scrollbarPadding: false,
    confirmButtonText: lang === "az" ? "Bəli, sil" : "Yes, clear",
      cancelButtonText: lang === "az" ? "Ləğv et" : "Cancel",
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: dark ? "#475569" : "#6c757d",
      background: dark ? "rgb(24, 34, 58)" : "#ffffff",
      color: dark ? "#ffffff" : "#1e2b42",
    });

    if (!result.isConfirmed) return;

    setClearing(true);
    setTimeout(() => {
      emptyWishlist();
      setClearing(false);
    }, 450);
  };

  if (isWishlistEmpty) {
    return (
      <div>
        <Breadcrump title={dict.wishlist.title} />
        <div className="wishlistcon">
          <div className="emptyicon" data-aos="zoom-in">
            <FaRegHeart size={44} />
            <span className="plusbadge">
              <FaPlus size={14} />
            </span>
          </div>
          <h3 data-aos="fade-up">{dict.wishlist.empty}</h3>
          <p data-aos="fade-up">{dict.wishlist.emptySub}</p>
          <Link href={`/${lang}/tour`} data-aos="fade-up">
            <button className="exploreBtn">{dict.wishlist.explore}</button>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = items.reduce(
    (sum: number, item: any) => sum + (Number(item.price) || 0),
    0
  );

  return (
    <div>
      <Breadcrump title={dict.wishlist.title} />
      <section className="wishlistconfull">
        <div className="wishlist-page">
          <div className="wishlist-head" data-aos="fade-down">
            <div className="headtitle">
              <span className="headheart">
                <FaHeart size={18} />
              </span>
              <h2>
                {dict.wishlist.title}{" "}
                <span className="count">({totalWishlistItems})</span>
              </h2>
            </div>

            <button className="clearBtn" onClick={handleClear}>
              <FaTrashAlt size={13} />
              {dict.wishlist.clear}
            </button>
          </div>

          <div className="wishlist-layout">
            <div className={`wishlist-list ${clearing ? "clearing" : ""}`}>
              {items.map((item: any) => {
                const itemTitle =
                  (lang === "az" ? item.title_az : item.title_en) || item.title;

                return (
                  <div
                    className={`wishitem ${
                      removingId === item.id ? "removing" : ""
                    }`}
                    key={item.id}
                  >
                    <div className="wishimg">
                      <img src={item.image} alt={itemTitle} />
                      <span className="wishheart">
                        <FaHeart size={14} />
                      </span>
                    </div>

                    <div className="wishinfo">
                      <h5>{itemTitle}</h5>
                      <p className="wishprice">
                        {dict.wishlist.price}: <strong>${item.price}</strong>
                      </p>
                    </div>

                    <div className="wishbtns">
                      <button
                        className="removeBtn"
                        onClick={() => handleRemove(item.id)}
                      >
                        <FaTimes size={12} />
                        {dict.wishlist.remove}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="wishsummary" data-aos="fade-left">
              <h4>{dict.wishlist.summary}</h4>

              <div className="sumrow">
                <span>{dict.wishlist.saved}</span>
                <strong>{totalWishlistItems}</strong>
              </div>

              <div className="sumrow total">
                <span>{dict.wishlist.total}</span>
                <strong className="sumprice">
                  ${totalPrice.toLocaleString()}
                </strong>
              </div>

              <Link href={`/${lang}/checkout`} className="bookAll">
                {dict.wishlist.bookAll}
              </Link>

              <Link href={`/${lang}/tour`} className="moreLink">
                {dict.wishlist.more}
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;