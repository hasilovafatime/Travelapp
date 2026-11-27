"use client";
import { IoAirplaneSharp } from "react-icons/io5";
import {
  FaUserCheck,
  FaBriefcase,
  FaTrophy,
  FaCheckCircle,
} from "react-icons/fa";
import membersImage from "./../assets/images/members.jpg";
import members2Image from "./../assets/images/members2.jpg";
import "../assets/sass/members.scss";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import { useParams } from "next/navigation";
import Link from "next/link";

const Memberslist = () => {
  const params = useParams();
  const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";
  const dict = lang === "az" ? azDict : enDict;

  return (
    <section className="members-section">
      <div className="memberscontainer">
        <div className="membersleft" data-aos="fade-right">
          <div className="memberimgs">
            <div className="main-img-wrapper">
              <img
                src={membersImage.src}
                alt="Main Member"
                className="image1"
              />

              <div className="discount-badge">
                <span>50%</span>
                <small>{dict.members.discount}</small>
              </div>
            </div>

            <div
              className="sub-img-wrapper"
              data-aos="zoom-in"
              data-aos-delay="120"
            >
              <img src={members2Image.src} alt="Sub Member" className="image2" />
            </div>
          </div>
        </div>

        <div className="membersright" data-aos="fade-left" data-aos-delay="80">
          <div className="top-badge">
            <IoAirplaneSharp className="iconplane" />
            <span>{dict.about.get_to_know_us}</span>
          </div>

          <h2 className="title">{dict.about.title}</h2>

          <p className="description">{dict.members.desc}</p>

          <div className="features-grid">
            <div className="feature-item">
              <div className="icon-box blue">
                <FaUserCheck />
              </div>
              <div className="feature-text">
                <h4>{dict.members.mtitle}</h4>
                <p>{dict.members.desc2}</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="icon-box blue">
                <FaBriefcase />
              </div>
              <div className="feature-text">
                <h4>{dict.members.m1title}</h4>
                <p>{dict.members.desc3}</p>
              </div>
            </div>
          </div>

          <div className="bottom-info">
            <div className="award-card">
              <div className="award-icon">
                <FaTrophy />
              </div>
              <h4>{dict.members.award}</h4>
            </div>

            <ul className="check-list">
              <li>
                <FaCheckCircle className="check-icon" />
                <span>{dict.members.span1}</span>
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                <span>{dict.members.span2}</span>
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                <span>{dict.members.span3}</span>
              </li>
            </ul>
          </div>

          <Link href={`/${lang}/about`}>
            <button type="button" className="memberBtn">
              {dict.about.explore_more}
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Memberslist;