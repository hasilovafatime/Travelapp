"use client";
import { DestinationItem } from "../types/desti";
import "../assets/sass/destination.scss";
import { MdArrowOutward } from "react-icons/md";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function DestinationList({
  destination,
}: {
  destination: DestinationItem[];
}) {
  const params = useParams();
  const lang = params?.locale || params?.lang || "en";

  if (!destination || destination.length === 0) {
    return (
      <div className="container my-5 text-center">
        <p className="text-muted">Heç bir təyinat məntəqəsi tapılmadı.</p>
      </div>
    );
  }

  return (
    <section className="desticontainer ">
      <div className="row row-cols-1 row-cols-md-3 g-5">
        {destination.map((item, index) => {
          return (
            <div
              key={item.id}
              className="col"
              data-aos="fade-up"
              data-aos-delay={Math.min((index % 3) * 100, 300)}
            >
              <div
                className="desticard"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <Link href={`/${lang}/tour`}>
                  <img
                    src={item.image}
                    className="card-img"
                    alt={item.zone || item.category || "Destination"}
                  />
                </Link>

                <span className="arrowbtn">
                  <MdArrowOutward />
                </span>

                <div className="card-img-overlay">
                  <span className="badgecategory">{item.category}</span>
                  <h5 className="title">{item.zone}</h5>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}