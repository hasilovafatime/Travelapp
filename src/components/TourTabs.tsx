"use client";

import { useState } from "react";

type TourTabsProps = {
  lang: string;
  overview: string;
  itinerary?: string;
  cost?: string;
};

type TabKey = "overview" | "itinerary" | "cost";

export default function TourTabs({
  lang,
  overview,
  itinerary = "",
  cost = "",
}: TourTabsProps) {
  const isAz = lang === "az";
  const [active, setActive] = useState<TabKey>("overview");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: isAz ? "Ümumi baxış" : "Overview" },
    { key: "itinerary", label: isAz ? "Marşrut" : "Itinerary" },
    { key: "cost", label: isAz ? "Qiymət" : "Cost" },
  ];

  const lines = itinerary.split("\n").filter((line) => line.trim() !== "");

  return (
    <div className="tripite">
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab ${active === tab.key ? "active" : ""}`}
            onClick={() => setActive(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {active === "overview" && (
          <>
            <h4>{isAz ? "Turu kəşf edin" : "Discover the tour"}</h4>
            <p>{overview}</p>
          </>
        )}

        {active === "itinerary" && (
          <>
            <h4>{isAz ? "Tur marşrutu" : "Tour itinerary"}</h4>
            <ul className="itinerary-list">
              {lines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </>
        )}

        {active === "cost" && (
          <>
            <h4>{isAz ? "Qiymət bölməsi" : "Cost breakdown"}</h4>
            <p>{cost}</p>
          </>
        )}
      </div>
    </div>
  );
}