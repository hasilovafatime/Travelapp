"use client";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../assets/sass/dashboard.scss";
import Breadcrump from "@/src/components/Breadcrump";

interface DashboardSkeletonProps {
  lang?: string;
  view?: string;

}

export default function DashboardSkeleton({
  lang = "en",
  view = "grid"

}: DashboardSkeletonProps) {
  const isAz = lang === "az";

  return (
    <SkeletonTheme
           baseColor="#E6E8EC77" highlightColor="#F5F6F841"

    >
      <div aria-busy="true" aria-label={isAz ? "İdarə paneli yüklənir" : "Loading dashboard"}>
        <Breadcrump title={isAz ? "İdarə paneli" : "Dashboard"} />

        <div className="dashcontainer">
          {/* Başlıq */}
          <h2 className="dashtitle">
            <Skeleton width={isAz ? 240 : 220} height={32} />
          </h2>

          <div className="dashform">
            <h3 style={{ marginBottom: "16px" }}>
              <Skeleton width={isAz ? 200 : 180} height={24} />
            </h3>

            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="formrow"
                style={{ display: "flex", gap: "12px", marginBottom: "14px" }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Skeleton
                    width="100%"
                    height={42}
                    borderRadius={8}
                    style={{ display: "block" }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Skeleton
                    width="100%"
                    height={42}
                    borderRadius={8}
                    style={{ display: "block" }}
                  />
                </div>
              </div>
            ))}

            <div style={{ width: "100%", marginBottom: "14px" }}>
              <Skeleton
                width="100%"
                height={42}
                borderRadius={8}
                style={{ display: "block" }}
              />
            </div>

            <div style={{ width: "100%", marginBottom: "14px" }}>
              <Skeleton
                width="100%"
                height={115}
                borderRadius={8}
                style={{ display: "block" }}
              />
            </div>
            <div style={{ width: "100%", marginBottom: "16px" }}>
              <Skeleton
                width="100%"
                height={115}
                borderRadius={8}
                style={{ display: "block" }}
              />
            </div>

            <div className="dashbtns">
              <Skeleton
                width={isAz ? 140 : 130}
                height={42}
                borderRadius={8}
                style={{ display: "block" }}
              />
            </div>
          </div>

          <div className="dashsearch" style={{ width: "100%" }}>
            <Skeleton
              width="100%"
              height={42}
              borderRadius={8}
              style={{ display: "block" }}
            />
          </div>

          <div className="dashtablewrap">
            <table className="dashtable">
              <thead>
                <tr>
                  <th><Skeleton width={30} height={18} /></th>
                  <th><Skeleton width={60} height={18} /></th>
                  <th><Skeleton width={90} height={18} /></th>
                  <th><Skeleton width={90} height={18} /></th>
                  <th><Skeleton width={90} height={18} /></th>
                  <th><Skeleton width={40} height={18} /></th>
                  <th><Skeleton width={65} height={18} /></th>
                  <th><Skeleton width={110} height={18} /></th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    <td><Skeleton width={24} height={16} /></td>
                    <td><Skeleton width={64} height={44} borderRadius={6} /></td>
                    <td><Skeleton width={130} height={16} /></td>
                    <td><Skeleton width={110} height={16} /></td>
                    <td><Skeleton width={90} height={16} /></td>
                    <td><Skeleton width={28} height={16} /></td>
                    <td><Skeleton width={55} height={16} /></td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <Skeleton width={56} height={34} borderRadius={6} />
                        <Skeleton width={38} height={34} borderRadius={6} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}