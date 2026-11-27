"use client";
import { IoAirplaneSharp } from "react-icons/io5";
import { FaCheckCircle } from "react-icons/fa";
import userImg from './../assets/images/sunset.jpg';
import planeImg from './../assets/images/aboutplane.webp';
import maldivImg from './../assets/images/aboutmaldiv.webp';
import asiaImg from './../assets/images/image-12.jpg';
import "../assets/sass/companycard.scss";
import { useParams } from "next/navigation";
import azDict from '../app/dictionaries/az.json';
import enDict from '../app/dictionaries/en.json';
import Link from "next/link";

const CompanyCard: React.FC = () => {
  const params = useParams();
  const lang = params?.locale || params?.lang || 'en';
  const dict = lang === 'az' ? azDict : enDict;

  

  return (
    <div>
      <section className="rounded">
        <div className="discover">
          <div className="rightabout">
            <div className="aboutplane" data-aos="fade-right">
              <img src={planeImg.src} alt="Plane" />
            </div>

            <div className="button" data-aos="fade-up">
              <button>
                <IoAirplaneSharp className="iconplane" />
                <p>{dict.about?.get_to_know_us}</p>
              </button>
            </div>

            <h1 data-aos="fade-up">{dict.about?.title}</h1>
            <p className="desc" data-aos="fade-up">
              {dict.about?.description}
            </p>

            <div className="consultation-card" data-aos="fade-up">
              <div className="oval-clip">
                <img src={userImg.src} alt="User" />
              </div>
              <div className="card-text">
                <h3>{dict.about?.free_consultation?.title}</h3>
                <p>{dict.about?.free_consultation?.description}</p>
              </div>
            </div>

            <div className="about-list">
              {dict.about?.features?.map((feature: string, index: number) => (
                <div className="list-item" key={index} data-aos="fade-up">
                  <FaCheckCircle className="check-icon" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Link href={`/${lang}/about`}>
            <button className="explore-btn" data-aos="fade-up">
              {dict.about?.explore_more}
            </button>
            </Link>
          </div>

          <div className="leftabout">
            <div className="asia">
              <img
                src={asiaImg.src}
                alt="Travel Girls Exploring Map"
                className="main-adventure-img"
                data-aos="zoom-in"
              />

              <img
                src={maldivImg.src}
                alt="Beautiful Tropical Resort"
                className="sub-beach-img"
                data-aos="fade-up"
              />

              <div className="beautiful-places-badge" data-aos="fade-left">
                {dict.about?.beautiful_places}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyCard;