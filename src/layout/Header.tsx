"use client";
import "../assets/sass/header.scss";
import {FaFacebookF,FaInstagram,FaPhoneFlip,FaUser,FaXTwitter,FaYoutube,FaCartShopping,FaBars,FaUserPlus,FaMoon, FaHeart,} from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { TfiWorld } from "react-icons/tfi";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/src/supabaseClient";
import logoImage from "./../assets/images/logo-w (1).svg";
import darkImage from "./../assets/images/logonewest.svg";
import hikingImage from "./../assets/images/winhiking.webp";
import campImage from "./../assets/images/wintcamp.webp";
import lakeImage from "./../assets/images/winlake.webp";
import mountImage from "./../assets/images/wintmount.webp";
import northImage from "./../assets/images/Northern.webp";
import alpImage from "./../assets/images/alps.webp";
import { FaSun, FaTimes } from "react-icons/fa";
import { useCart } from "react-use-cart";

export default function Header({
  dict,
  lang,
  mode,
  changeMode,
}: {
  dict: any;
  lang: string;
  mode: any;
  changeMode: any;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { totalItems } = useCart();
  const [user, setUser] = useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState<boolean>(false);

  const toggleSidebar = (): void => {
    setIsSidebarOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!pathname) return;
    const otherLang = lang === "az" ? "en" : "az";
    const segments = pathname.split("/");

    if (segments[1] === "az" || segments[1] === "en") {
      segments[1] = otherLang;
      router.prefetch(segments.join("/") || `/${otherLang}`);
    }
  }, [pathname, lang, router]);

  const toggleLang = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!pathname) return;

    const newlang = lang === "az" ? "en" : "az";
    const segments = pathname.split("/");

    if (segments[1] === "az" || segments[1] === "en") {
      segments[1] = newlang;
    } else {
      segments.splice(1, 0, newlang);
    }

    const newPath = segments.join("/") || `/${newlang}`;
    setIsOpen(false);
    setIsSidebarOpen(false);
    setIsDropdownOpen(false);
    router.replace(newPath, { scroll: false });
  };

  const toggleSubmenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen((prev) => !prev);
  };

  const galleryImages = [
    alpImage,
    northImage,
    campImage,
    lakeImage,
    mountImage,
    hikingImage,
  ];

  useEffect(() => {
    setMounted(true);

    const getUserData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };

    getUserData();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsDropdownOpen(false);
    router.push(`/${lang}/login`);
  };

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSidebarOpen]);

  const isAdmin =
    user?.email === "admin@gmail.com" ||
    user?.email === "hasilovafatime@gmail.com" ||
    user?.user_metadata?.role === "admin";

  return (
    <div className="headerall">
      <header className="firstheader">
        <div className="header-left">
          <div className="langmodecontrols">
            <button type="button" onClick={toggleLang} className="lang-btn">
              {lang === "az" ? "EN" : "AZ"}
            </button>
            <input
              type="checkbox"
              id="toggle"
              onChange={changeMode}
              checked={mode === "dark"}
            />
            <label htmlFor="toggle" className="switch">
              <span className="icons">
                {mode === "dark" ? <FaSun /> : <FaMoon />}
              </span>
            </label>
          </div>

          <ul className="nav-list">
            <li>
              <Link href={`/${lang}`}>{dict.nav.home}</Link>
            </li>
            <li>
              <Link href={`/${lang}/about`}>{dict.nav.about}</Link>
            </li>
            <li>
              <Link href={`/${lang}/tour`}>{dict.nav.tour}</Link>
            </li>
          </ul>
        </div>

        <div className="header-center">
          <Link href={`/${lang}`}>
            <img
              src={mode === "dark" ? logoImage.src : darkImage.src}
              alt="Logo"
            />
          </Link>
        </div>

        <div className="header-right">
          <ul className="nav-list">
            <li>
              <Link href={`/${lang}/destination`}>{dict.nav.desti}</Link>
            </li>
            <li className="has-submenu">
              <Link href="#" onClick={toggleSubmenu}>
                {dict.nav.pages} ▾
              </Link>
              <div className={`submenu ${isOpen ? "open" : ""}`}>
                <ul>
                  <li>
                    <Link href={`/${lang}/blog`} onClick={() => setIsOpen(false)}>
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/${lang}/members`}
                      onClick={() => setIsOpen(false)}
                    >
                      {dict.nav.members}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}/faq`} onClick={() => setIsOpen(false)}>
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/${lang}/checkout`}
                      onClick={() => setIsOpen(false)}
                    >
                      {dict.nav.check}
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <Link href={`/${lang}/contact`}>{dict.nav.con}</Link>
            </li>
          </ul>

          <div className="header-actions">
            <Link href={`/${lang}/wishlist`}>
            <FaHeart className="wishicon" fontSize={22} style={{marginBottom:"5px"}}/>
            </Link>
            <div className="cart-icon-container">
              <Link href={`/${lang}/basket`} className="icon-btn" title="Basket">
                <FaCartShopping />
              </Link>
              <span className="cart-badge">{mounted ? totalItems : 0}</span>
            </div>

            {user ? (
              <div className="user-profile-wrapper">
                <button
                  type="button"
                  className="user-name-btn"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                >
                  <FaUser />
                  <span className="user-label">
                    {user.user_metadata?.full_name?.split(" ")[0] ||
                      user.email?.split("@")[0]}
                  </span>

                  {isAdmin && <span className="admin-tag">Admin</span>}
                  <span className="arrow-tag">▼</span>
                </button>

                {isDropdownOpen && (
                  <div className="user-dropdown">
                    {isAdmin && (
                      <Link
                        href={`/${lang}/dashboard`}
                        onClick={() => setIsDropdownOpen(false)}
                        className="admin-dropdown-link"
                      >
                        <div className="admin-link-item">⚙️ {dict.nav.dash}</div>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="logout-btn"
                    >
                      {dict.login.logout}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={`/${lang}/login`}
                className="signup-link-btn"
                title="Login / Register"
              >
                <FaUserPlus />
              </Link>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={toggleSidebar}
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      <aside className={`sidebar-drawer ${isSidebarOpen ? "active" : ""}`}>
        <div className="sidebar-inner">
          <div className="close-wrapper">
            <FaTimes className="close-icon" onClick={toggleSidebar} />
          </div>

          <div className="sidebar-content">
            <div className="sidebar-logo text-center" data-aos="fade-down">
              <img
                src={darkImage.src}
                className="logo-light-mode"
                alt="Travivu"
              />
              <img
                src={logoImage.src}
                className="logo-dark-mode"
                alt="Travivu"
              />
            </div>

            <div className="mobile-navigation">
              <ul>
                <li>
                  <Link href={`/${lang}`} onClick={toggleSidebar}>
                    {dict.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/about`} onClick={toggleSidebar}>
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/tour`} onClick={toggleSidebar}>
                    {dict.nav.tour}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/destination`} onClick={toggleSidebar}>
                    {dict.nav.desti}
                  </Link>
                </li>
                <li className="mobile-has-submenu">
                  <div
                    className="mobile-submenu-trigger"
                    onClick={toggleSubmenu}
                  >
                    <span>{dict.nav.pages}</span>
                    <span>{isOpen ? "▲" : "▼"}</span>
                  </div>
                  {isOpen && (
                    <ul className="mobile-submenu">
                      <li>
                        <Link href={`/${lang}/blog`} onClick={toggleSidebar}>
                          Blog
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={`/${lang}/members`}
                          onClick={toggleSidebar}
                        >
                          {dict.nav.members}
                        </Link>
                      </li>
                      <li>
                        <Link href={`/${lang}/faq`} onClick={toggleSidebar}>
                          FAQ
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={`/${lang}/checkout`}
                          onClick={toggleSidebar}
                        >
                          {dict.nav.check}
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
                <li>
                  <Link href={`/${lang}/contact`} onClick={toggleSidebar}>
                    {dict.nav.con}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mobile-extras">
              <button
                type="button"
                onClick={toggleLang}
                className="mobile-lang-btn"
              >
                {lang === "az" ? "Switch to English (EN)" : "Azərbaycan dilinə keç (AZ)"}
              </button>

              <Link
                href={`/${lang}/wishlist`}
                onClick={toggleSidebar}
                className="mobile-extra-link"
              >
                {dict.nav.wishlist || "Wishlist"} <FaHeart color="red" fontSize={20}/>
              </Link>
            </div>

            <p className="sidebar-tagline">{dict.sidebar.title}</p>

            <div className="sidebar-gallery">
              <div className="gallery-grid">
                {galleryImages.map((imgSrc, index) => (
                  <div key={index} className="gallery-img">
                    <img src={imgSrc.src} alt={`trip-${index}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-contact">
              <h2 className="mb-2">{dict.sidebar.cont}</h2>
              <div className="contact-item">
                <span>
                  <FaPhoneFlip />
                </span>
                <a href="tel:+(303) 555-0105">(303) 555-0105</a>
              </div>
              <div className="contact-item">
                <span>
                  <MdEmail />
                </span>
                <a href="mailto:example@gmail.com">havezich@gmail.com</a>
              </div>
              <div className="contact-item">
                <span>
                  <TfiWorld />
                </span>
                <span>www.webhavezich.com</span>
              </div>
              <div className="contact-item">
                <span>
                  <IoLocationSharp />
                </span>
                <span>13/A, New Pro State, NYC</span>
              </div>
            </div>

            <div className="sidebar-follow">
              <h2>{dict.sidebar.Follow}</h2>
              <div className="buttonfollow">
                <button type="button">
                  <FaFacebookF />
                </button>
                <button type="button">
                  <FaXTwitter />
                </button>
                <button type="button">
                  <FaInstagram />
                </button>
                <button type="button">
                  <FaYoutube />
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
    </div>
  );
}