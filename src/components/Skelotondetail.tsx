"use client";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../assets/sass/tourdetail.scss";
import Breadcrump from "@/src/components/Breadcrump";

interface TourDetailSkeletonProps {
  lang?: string;
  view?: string;

}

export default function TourDetailSkeleton({
  lang = "en",
  view = "grid"

}: TourDetailSkeletonProps) {
  const isAz = lang === "az";

  return (
    <SkeletonTheme
     baseColor="#E6E8EC77" highlightColor="#F5F6F841"
    >
      <div>
        <Breadcrump title={isAz ? "Tur detalları" : "Tour Details"} />

        <div className="tourdetailcontainer">
          <div className="lefttour">
            <div className="leftcon" style={{ width: "100%" }}>
              <div className="videotour" style={{ width: "100%", overflow: "hidden" }}>
                <Skeleton
                  width="100%"
                  height={420}
                  borderRadius={12}
                  style={{ display: "block" }}
                />
              </div>
            </div>

            <section className="info-trips">
              <div className="title">
                <Skeleton width={300} height={34} />
                <div className="card">
                  <div className="top" style={{ padding: "6px 12px" }}>
                    <Skeleton width={24} height={22} />
                  </div>
                  <div className="bottom" style={{ padding: "4px 12px" }}>
                    <Skeleton width={36} height={14} />
                  </div>
                </div>
              </div>

              <div className="all-info">
                <ul>
                  {Array.from({ length: 13 }).map((_, index) => (
                    <li
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Skeleton circle width={20} height={20} />
                        <Skeleton width={95} height={16} />
                      </span>
                      <Skeleton width={80} height={16} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tripite" style={{ padding: "20px", marginTop: "24px" }}>
                <div
                  className="tabs"
                  style={{ display: "flex", gap: "12px", paddingBottom: "12px", marginBottom: "16px" }}
                >
                  <Skeleton width={110} height={36} borderRadius={8} />
                  <Skeleton width={110} height={36} borderRadius={8} />
                  <Skeleton width={110} height={36} borderRadius={8} />
                </div>
                <div className="tab-content">
                  <Skeleton count={5} height={15} style={{ marginBottom: "10px" }} />
                  <Skeleton width="75%" height={15} />
                </div>
              </div>
            </section>
          </div>

          <div className="righttour">
            <div className="tour-extra-images">
              <div className="extra-tour-img" style={{ overflow: "hidden" }}>
                <Skeleton
                  width="100%"
                  height={200}
                  borderRadius={12}
                  style={{ display: "block" }}
                />
              </div>
              <div className="extra-tour-img" style={{ overflow: "hidden" }}>
                <Skeleton
                  width="100%"
                  height={200}
                  borderRadius={12}
                  style={{ display: "block" }}
                />
              </div>
            </div>

            <div className="tour-booking-card">
              <div className="price-header">
                <Skeleton width={170} height={26} />
              </div>

              <div className="booking-field">
                <Skeleton width={90} height={15} style={{ marginBottom: "8px" }} />
                <Skeleton width="100%" height={42} borderRadius={8} />
              </div>

              <div className="booking-field">
                <Skeleton width={60} height={15} style={{ marginBottom: "8px" }} />
                <div className="time-options">
                  <Skeleton width={72} height={36} borderRadius={8} />
                  <Skeleton width={72} height={36} borderRadius={8} />
                  <Skeleton width={72} height={36} borderRadius={8} />
                </div>
              </div>

              <div className="booking-field">
                <Skeleton width={75} height={15} style={{ marginBottom: "8px" }} />

                <div className="ticket-row">
                  <div>
                    <Skeleton width={120} height={16} />
                    <Skeleton width={150} height={13} style={{ marginTop: "4px" }} />
                  </div>
                  <Skeleton width={64} height={38} borderRadius={8} />
                </div>

                <div className="ticket-row">
                  <div>
                    <Skeleton width={135} height={16} />
                    <Skeleton width={140} height={13} style={{ marginTop: "4px" }} />
                  </div>
                  <Skeleton width={64} height={38} borderRadius={8} />
                </div>
              </div>

              <div className="booking-field">
                <Skeleton width={80} height={15} style={{ marginBottom: "8px" }} />
                <Skeleton width="100%" height={44} borderRadius={8} />
              </div>

              <div className="booking-total">
                <Skeleton width={65} height={20} />
                <Skeleton width={90} height={24} />
              </div>

              <div className="booking-actions">
                <Skeleton
                  width="100%"
                  height={46}
                  borderRadius={8}
                  containerClassName="flex-1"
                />
                <Skeleton
                  width="100%"
                  height={46}
                  borderRadius={8}
                  containerClassName="flex-1"
                />
              </div>

              <div style={{ marginTop: "12px" }}>
                <Skeleton width="85%" height={14} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}