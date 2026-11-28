"use client";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function Checkskeleton() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const checkDark = () => {
      setDark(
        document.body.classList.contains("darkmode") ||
          document.documentElement.classList.contains("darkmode")
      );
    };

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const baseColor = dark ? "rgb(30, 42, 70)" : "#e2e8f0";
  const highlightColor = dark ? "rgb(44, 62, 102)" : "#f1f5f9";

  return (
    <div className="order-success-card order-skeleton-card" aria-busy="true">
      <div className="order-skeleton-header">
        <Skeleton
          circle
          width={72}
          height={72}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
        <Skeleton
          width="60%"
          height={26}
          borderRadius={8}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
        <Skeleton
          width="42%"
          height={15}
          borderRadius={8}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
      </div>

      <div className="order-meta-grid">
        {[1, 2, 3, 4].map((item) => (
          <div className="order-meta-box" key={item}>
            <Skeleton
              width="45%"
              height={12}
              borderRadius={6}
              baseColor={baseColor}
              highlightColor={highlightColor}
            />
            <Skeleton
              width="75%"
              height={18}
              borderRadius={6}
              baseColor={baseColor}
              highlightColor={highlightColor}
            />
          </div>
        ))}
      </div>

      <div className="ordered-items-box">
        <Skeleton
          width={150}
          height={18}
          borderRadius={6}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
        <div style={{ marginTop: 12 }}>
          <Skeleton
            height={54}
            borderRadius={8}
            style={{ marginBottom: 10 }}
            baseColor={baseColor}
            highlightColor={highlightColor}
          />
          <Skeleton
            height={54}
            borderRadius={8}
            baseColor={baseColor}
            highlightColor={highlightColor}
          />
        </div>
      </div>

      <div className="order-total-bar">
        <Skeleton
          width={140}
          height={18}
          borderRadius={6}
          baseColor={dark ? "rgb(28, 38, 64)" : "#334155"}
          highlightColor={dark ? "rgb(42, 56, 92)" : "#475569"}
        />
        <Skeleton
          width={95}
          height={24}
          borderRadius={6}
          baseColor={dark ? "rgb(28, 38, 64)" : "#334155"}
          highlightColor={dark ? "rgb(42, 56, 92)" : "#475569"}
        />
      </div>

      <div className="order-actions-group">
        <Skeleton
          width={175}
          height={46}
          borderRadius={10}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
        <Skeleton
          width={175}
          height={46}
          borderRadius={10}
          baseColor={baseColor}
          highlightColor={highlightColor}
        />
      </div>
    </div>
  );
}