"use client";
import Breadcrump from "@/src/components/Breadcrump";
import { useGetProductsQuery } from "@/src/features/products/productsApi";
import { useCart } from "react-use-cart";
import "../../../assets/sass/tour.scss";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { IoLocationOutline, IoTimeOutline, IoCompassOutline } from "react-icons/io5";
import { FaAngleUp, FaCartPlus, FaHeart, FaRegHeart } from "react-icons/fa6";
import { useWishlist } from "react-use-wishlist";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { IoIosSearch } from "react-icons/io";
import { BsGrid3X3GapFill, BsListUl } from "react-icons/bs";
import TourSkeleton from "@/src/components/Skeloton";

export default function ToursPage({}) {
  const { data: products, isLoading, isError } = useGetProductsQuery("All");
  const { addItem } = useCart();

  const [activeActivity, setActiveActivity] = useState<string | null>(null);
  const [activeDifficulty, setActiveDifficulty] = useState<string | null>(null);
  const [openGroups, setOpenGroups] = useState<{ [key: string]: boolean }>({
    destinations: true,
    price: true,
    duration: true,
    activities: true,
    difficulty: true,
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("all");
  const [view, setView] = useState("grid");
  const [destinations, setDestinations] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [maxDays, setMaxDays] = useState<number | null>(null);

  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";

  const { addWishlistItem, removeWishlistItem, inWishlist } = useWishlist();

  const activityParam = searchParams.get("activity");

  useEffect(() => {
    if (!activityParam || !products) return;

    const target = activityParam.toLowerCase();
    const matchedProduct = (products as ProductItem[]).find((p) => {
      const actEn = (p.activity_en || "").toLowerCase();
      const actAz = (p.activity_az || "").toLowerCase();
      return actEn === target || actAz === target || actEn.includes(target) || actAz.includes(target);
    });

    if (matchedProduct) {
      const matchedLabel =
        lang === "az"
          ? matchedProduct.activity_az || matchedProduct.activity_en
          : matchedProduct.activity_en || matchedProduct.activity_az;
      setActiveActivity(matchedLabel || null);
    } else {
      setActiveActivity(activityParam);
    }
  }, [activityParam, products, lang]);

  const isDarkMode = () =>
    typeof document !== "undefined" &&
    (document.body.classList.contains("darkmode") ||
      document.documentElement.classList.contains("darkmode"));

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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

  if (isLoading)
    return (
      <div>
        <TourSkeleton lang={lang} view={view} cardCount={6} />
      </div>
    );

  if (isError)
    return (
      <p className="tourmsg">
        {lang === "az" ? "Xəta baş verdi!" : "An error occurred!"}
      </p>
    );

  const all: ProductItem[] = products || [];
  const priceMax = Math.max(...all.map((p) => Number(p.price)), 0);
  const daysMax = Math.max(...all.map((p) => Number(p.duration_days)), 0);
  const price = maxPrice ?? priceMax;
  const days = maxDays ?? daysMax;
  const destList = Array.from(new Set(all.map((p) => p.destination_en).filter(Boolean)));
  const activityList = Array.from(
    new Set(all.map((p) => (lang === "az" ? p.activity_az : p.activity_en)).filter(Boolean))
  );
  const difficultyList = Array.from(
    new Set(all.map((p) => (lang === "az" ? p.difficulty_az : p.difficulty_en)).filter(Boolean))
  );

  const toggleDest = (d: string) =>
    setDestinations((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );

  const filteredProducts = all
    .filter((p) => {
      if (!activeActivity) return true;
      const act = ((lang === "az" ? p.activity_az : p.activity_en) || p.activity_en || "").toLowerCase();
      return act === activeActivity.toLowerCase() || act.includes(activeActivity.toLowerCase());
    })
    .filter(
      (p) =>
        !activeDifficulty ||
        (lang === "az" ? p.difficulty_az : p.difficulty_en) === activeDifficulty
    )
    .filter(
      (p) => destinations.length === 0 || destinations.includes(p.destination_en)
    )
    .filter((p) => Number(p.price) <= price)
    .filter((p) => Number(p.duration_days) <= days)
    .filter((p) => getTitle(p).toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sort === "high" ? b.price - a.price : Number(a.id) - Number(b.id)
    );

  return (
    <div>
      <Breadcrump title={lang === "az" ? "Turlar" : "Tours"} />
      <div className="tourcontainer">
        <div className="tourinput">
          <h4>{lang === "az" ? "Meyarlar" : "Criteria"}</h4>

          <div
            className={`fgroup ${openGroups.destinations ? "is-open" : "is-closed"}`}
          >
            <div
              className="anglefgroup"
              role="button"
              tabIndex={0}
              aria-expanded={openGroups.destinations}
              onClick={() => toggleGroup("destinations")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleGroup("destinations");
                }
              }}
            >
              <h5>{lang === "az" ? "Məkanlar" : "Destinations"}</h5>
              <FaAngleUp className="angle-icon" />
            </div>

            {openGroups.destinations && (
              <div className="fgroup-body">
                <label>
                  <input
                    type="checkbox"
                    checked={destinations.length === 0}
                    onChange={() => setDestinations([])}
                  />
                  {lang === "az" ? "Hamısı" : "All"}
                </label>
                {destList.map((d) => (
                  <label key={d}>
                    <input
                      type="checkbox"
                      checked={destinations.includes(d)}
                      onChange={() => toggleDest(d)}
                    />
                    {d}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className={`fgroup ${openGroups.price ? "is-open" : "is-closed"}`}>
            <div
              className="anglefgroup"
              role="button"
              tabIndex={0}
              aria-expanded={openGroups.price}
              onClick={() => toggleGroup("price")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleGroup("price");
                }
              }}
            >
              <h5>{lang === "az" ? "Qiymət" : "Price"}</h5>
              <FaAngleUp className="angle-icon" />
            </div>

            {openGroups.price && (
              <div className="fgroup-body">
                <input
                  type="range"
                  min={0}
                  max={priceMax}
                  value={price}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
                <div className="allprice">
                  <span>0$</span>
                  <small>${price}</small>
                </div>
              </div>
            )}
          </div>

          <div className={`fgroup ${openGroups.duration ? "is-open" : "is-closed"}`}>
            <div
              className="anglefgroup"
              role="button"
              tabIndex={0}
              aria-expanded={openGroups.duration}
              onClick={() => toggleGroup("duration")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleGroup("duration");
                }
              }}
            >
              <h5>{lang === "az" ? "Müddət" : "Duration"}</h5>
              <FaAngleUp className="angle-icon" />
            </div>

            {openGroups.duration && (
              <div className="fgroup-body">
                <input
                  type="range"
                  min={0}
                  max={daysMax}
                  value={days}
                  onChange={(e) => setMaxDays(Number(e.target.value))}
                />
                <small>
                  {days} {lang === "az" ? "gün" : "days"}
                </small>
              </div>
            )}
          </div>

          <div
            className={`fgroup ${openGroups.activities ? "is-open" : "is-closed"}`}
          >
            <div
              className="anglefgroup"
              role="button"
              tabIndex={0}
              aria-expanded={openGroups.activities}
              onClick={() => toggleGroup("activities")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleGroup("activities");
                }
              }}
            >
              <h5>{lang === "az" ? "Fəaliyyətlər" : "Activities"}</h5>
              <FaAngleUp className="angle-icon" />
            </div>

            {openGroups.activities && (
              <div className="fgroup-body">
                <label>
                  <input
                    type="checkbox"
                    checked={activeActivity === null}
                    onChange={() => setActiveActivity(null)}
                  />
                  {lang === "az" ? "Hamısı" : "All"}
                </label>
                {activityList.map((act) => (
                  <label key={act}>
                    <input
                      type="checkbox"
                      checked={activeActivity === act}
                      onChange={() =>
                        setActiveActivity((prev) => (prev === act ? null : act))
                      }
                    />
                    {act}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div
            className={`fgroup ${openGroups.difficulty ? "is-open" : "is-closed"}`}
          >
            <div
              className="anglefgroup"
              role="button"
              tabIndex={0}
              aria-expanded={openGroups.difficulty}
              onClick={() => toggleGroup("difficulty")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleGroup("difficulty");
                }
              }}
            >
              <h5>{lang === "az" ? "Çətinlik" : "Difficulty"}</h5>
              <FaAngleUp className="angle-icon" />
            </div>

            {openGroups.difficulty && (
              <div className="fgroup-body">
                <label>
                  <input
                    type="checkbox"
                    checked={activeDifficulty === null}
                    onChange={() => setActiveDifficulty(null)}
                  />
                  {lang === "az" ? "Hamısı" : "All"}
                </label>
                {difficultyList.map((diff) => (
                  <label key={diff}>
                    <input
                      type="checkbox"
                      checked={activeDifficulty === diff}
                      onChange={() =>
                        setActiveDifficulty((prev) => (prev === diff ? null : diff))
                      }
                    />
                    {diff}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="tourcardsearch">
          <div className="tourtop">
            <div className="searchinput">
              <input
                type="text"
                placeholder={lang === "az" ? "Axtar" : "Search"}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && search.trim() === "") {
                    toast.warning(
                      lang === "az"
                        ? "Zəhmət olmasa xananı doldurun"
                        : "Please fill the input",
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
                }}
              />
              <IoIosSearch className="searchicon" />
            </div>

            <select
              className="sortselect"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="all">{lang === "az" ? "Hamısı" : "All"}</option>
              <option value="recent">
                {lang === "az" ? "Ən yenilər" : "Recently added"}
              </option>
              <option value="high">
                {lang === "az" ? "Qiymət: çoxdan aza" : "Price: high to low"}
              </option>
            </select>

            <div className="viewbtns">
              <button
                type="button"
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
              >
                <BsListUl />
              </button>
              <button
                type="button"
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
              >
                <BsGrid3X3GapFill />
              </button>
            </div>
          </div>

          {filteredProducts.length === 0 && (
            <p className="tourmsg">
              {lang === "az" ? "Tur tapılmadı." : "No tour found."}
            </p>
          )}

          <div className={`tourcard ${view}`}>
            {filteredProducts.map((product: ProductItem) => {
              const isFav = inWishlist(String(product.id));

              const title =
                (lang === "az" ? product.title_az : product.title_en) ||
                product.title_en;
              const activity =
                (lang === "az" ? product.activity_az : product.activity_en) ||
                product.activity_en;
              const description =
                (lang === "az" ? product.description_az : product.description_en) ||
                product.description_en;
              const destination =
                (lang === "az" ? product.destination_az : product.destination_en) ||
                product.destination_en;

              return (
                <div key={product.id} className="singletour">
                  <div className="tourimgcon">
                    <Link href={`/${lang}/tour/${product.id}`}>
                      <img
                        src={product.image}
                        className="singletourimg"
                        alt={title}
                      />
                    </Link>

                    {product.discount_percentage ? (
                      <span className="tourbadge">
                        {product.discount_percentage}%
                      </span>
                    ) : null}

                    <button
                      type="button"
                      className={`heartBtn ${isFav ? "active" : ""}`}
                      onClick={() => handleAddToWishlist(product)}
                      aria-label={
                        lang === "az"
                          ? "Favorilərə əlavə et"
                          : "Add to wishlist"
                      }
                    >
                      {isFav ? <FaHeart /> : <FaRegHeart />}
                    </button>

                    <a
                      className="tourloc"
                      href={`https://www.google.com/maps?q=${encodeURIComponent(
                        product.destination_en
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <IoLocationOutline /> {destination}
                    </a>
                  </div>

                  <div className="tourinfo">
                    <div className="tourdetails">
                      <span>
                        <IoTimeOutline /> {product.duration_days}{" "}
                        {lang === "az" ? "gün" : "days"}
                      </span>
                      <span>
                        <IoCompassOutline /> {activity || "Adventure"}
                      </span>
                    </div>

                    <h3>{title}</h3>

                    <p className="description">
                      {description
                        ? description
                        : lang === "az"
                        ? "Zəngin biomüxtəliflik, sıx meşələr və mənzərəli görüntüləri kəşf edin."
                        : "Experience the rich biodiversity, lush forests and scenic views."}
                    </p>

                    <div className="tourcardbottom">
                      <div className="price">
                        {product.discount_price ? (
                          <>
                            <small>
                              {lang === "az" ? "başlayan qiymət" : "from"}{" "}
                              <span
                                style={{
                                  textDecoration: "line-through",
                                  fontSize: "13px",
                                }}
                              >
                                {product.price}$
                              </span>
                            </small>
                            <b>{product.discount_price}$</b>
                          </>
                        ) : (
                          <b>{product.price}$</b>
                        )}
                      </div>

                      <div className="tourBtns">
                        <Link href={`/${lang}/tour/${product.id}`}>
                          <button className="readBtn">
                            {lang === "az" ? "Ətraflı bax" : "View details"}
                          </button>
                        </Link>

                        <button
                          type="button"
                          className="cartBtn"
                          onClick={() => handleAddToCart(product)}
                          aria-label={
                            lang === "az" ? "Səbətə əlavə et" : "Add to cart"
                          }
                        >
                          <FaCartPlus />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}