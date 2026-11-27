"use client";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../assets/sass/activity.scss";
import Breadcrump from "@/src/components/Breadcrump";

interface TourSkeletonProps {
  lang?: string;
  view?: string;
  cardCount?: number;
}

export default function TourSkeleton({
  lang = "en",
  view = "grid",
  cardCount = 6,
}: TourSkeletonProps) {
  return (
    <SkeletonTheme   baseColor="#E6E8EC77" highlightColor="#F5F6F841">
      <div>
        <Breadcrump title={lang === "az" ? "Turlar" : "Tours"} />

        <div className="tourcontainer">
          <div className="tourinput">
            <h4>
              <Skeleton width={110} height={22} />
            </h4>

            {[1, 2, 3, 4, 5].map((group) => (
              <div key={group} className="fgroup is-open">
                <div className="anglefgroup">
                  <h5>
                    <Skeleton width={120} height={18} />
                  </h5>
                  <Skeleton circle width={18} height={18} />
                </div>

                <div className="fgroup-body">
                  {group === 2 || group === 3 ? (
                    <>
                      <Skeleton height={8} borderRadius={6} style={{ margin: "10px 0" }} />
                      <div className="allprice" style={{ display: "flex", justifyContent: "space-between" }}>
                        <Skeleton width={35} height={14} />
                        <Skeleton width={45} height={14} />
                      </div>
                    </>
                  ) : (
                    [1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}
                      >
                        <Skeleton width={16} height={16} borderRadius={4} />
                        <Skeleton width={110} height={14} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="tourcardsearch">
            <div className="tourtop">
              <div className="searchinput">
                <Skeleton height={42} borderRadius={8} />
              </div>

              <div className="sortselect" style={{ border: "none", padding: 0 }}>
                <Skeleton width={160} height={42} borderRadius={8} />
              </div>

              <div className="viewbtns" style={{ display: "flex", gap: "8px" }}>
                <Skeleton width={38} height={38} borderRadius={8} />
                <Skeleton width={38} height={38} borderRadius={8} />
              </div>
            </div>

            <div className={`tourcard ${view}`}>
              {Array.from({ length: cardCount }).map((_, index) => (
                <div key={index} className="singletour">
                  <div className="tourimgcon">
                    <Skeleton height={220} borderRadius={12} />
                  </div>

                  <div className="tourinfo">
                    <div className="tourdetails" style={{ display: "flex", gap: "14px", marginBottom: "10px" }}>
                      <Skeleton width={75} height={15} />
                      <Skeleton width={95} height={15} />
                    </div>

                    <h3>
                      <Skeleton width="80%" height={22} />
                    </h3>

                    <div className="description" style={{ margin: "10px 0" }}>
                      <Skeleton count={2} height={14} style={{ marginBottom: "6px" }} />
                    </div>

                    <div
                      className="tourcardbottom"
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}
                    >
                      <div className="price">
                        <Skeleton width={70} height={12} />
                        <Skeleton width={55} height={22} style={{ marginTop: "4px" }} />
                      </div>

                      <div className="tourBtns" style={{ display: "flex", gap: "8px" }}>
                        <Skeleton width={105} height={38} borderRadius={8} />
                        <Skeleton width={40} height={38} borderRadius={8} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}