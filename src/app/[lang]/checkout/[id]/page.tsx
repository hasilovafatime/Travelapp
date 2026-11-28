'use client';
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/src/supabaseClient";
import "../../../../assets/sass/ordersuccess.scss";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Breadcrump from "@/src/components/Breadcrump";
import { FaCheckCircle } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import Checkskeleton from "@/src/components/Checkskeloton";

interface ParsedOrderItem {
  id?: string;
  tourId?: string | number;
  title?: string;
  title_az?: string;
  title_en?: string;
  price?: number;
  childPrice?: number;
  childQuantity?: number;
  selectedDate?: string;
  selectedTime?: string;
  guideAddon?: boolean;
  totalCalculatedPrice?: number;
  itemTotal?: number;
  quantity?: number;
  image?: string;
}

const parseOrderItems = (rawItems: unknown): ParsedOrderItem[] => {
  if (!rawItems) return [];

  let list: any[] = [];
  if (Array.isArray(rawItems)) {
    list = rawItems;
  } else if (typeof rawItems === "string") {
    try {
      const parsed = JSON.parse(rawItems);
      list = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  }

  return list
    .map((entry) => {
      if (typeof entry === "string") {
        try {
          return JSON.parse(entry);
        } catch {
          return null;
        }
      }
      return entry;
    })
    .filter(Boolean);
};

const OrderSuccessPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const lang = (params?.lang as string) || 'az';
  const id = params?.id as string;

  const [order, setOrder] = useState<any>(null);
  const [parsedItems, setParsedItems] = useState<ParsedOrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
const fetchOrder = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", id)
        .single();

      if (!error && data) {
        setOrder(data);
        setParsedItems(parseOrderItems(data.items));
      }
      setLoading(false);
    };

    fetchOrder();
  }, [id]);

const handleDownloadTicket = async () => {
  const card = document.querySelector(".order-success-card") as HTMLElement | null;
  if (!card || !order) return;

  const canvas = await html2canvas(card, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth() - 20;
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 10, 10, pdfWidth, pdfHeight);
  pdf.save(`check-${order.id}.pdf`);
};


  if (loading) {
    return (
      <>
        <Breadcrump
          title={lang === "az" ? "Ödəniş Təsdiqi" : "Order Confirmation"}
        />
        <section className="order-success-section">
          <div className="container">
            <div className="order-success-wrapper">
              <Checkskeleton />
            </div>
          </div>
        </section>
      </>
    );
  }

  if (!order) {
    return (
      <section className="order-success-section">
        <div className="container">
          <div className="order-success-wrapper">
            <div className="order-success-card">
              <h2>
                {lang === 'az' ? "Sifariş tapılmadı" : "Order not found"}
              </h2>
              <div className="order-actions-group">
                <button
                  type="button"
                  className="order-primary-btn"
                  onClick={() => router.push(`/${lang}/tour`)}
                >
                  {lang === 'az' ? "Turlara qayıt" : "Back to Tours"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Breadcrump
        title={lang === 'az' ? "Ödəniş Təsdiqi" : "Order Confirmation"}
      />

      <section className="order-success-section">
        <div className="container">
          <div className="order-success-wrapper">
            <div className="order-success-card">
              <div className="order-success-header">
                <div className="order-status-icon">
                  <FaCheckCircle className="ordersucessicon"/>
                </div>
                
                <h2>
                  {lang === 'az'
                    ? "Ödənişiniz uğurla tamamlandı!"
                    : "Your payment is completed!"}
                </h2>
                <p>
                  {lang === 'az'
                    ? "Bronlaşdırma məlumatlarınız təsdiqləndi."
                    : "Your booking details have been confirmed."}
                </p>
              </div>

              <div className="order-meta-grid">
                <div className="order-meta-box">
                  <span>
                    {lang === 'az' ? "Sifariş ID" : "Order ID"}
                  </span>
                  <strong>#{order.id}</strong>
                </div>

                <div className="order-meta-box">
                  <span>
                    {lang === 'az' ? "Müştəri" : "Customer"}
                  </span>
                  <strong>
                    {order.fname} {order.lname}
                  </strong>
                </div>

                <div className="order-meta-box">
                  <span>
                    {lang === 'az' ? "E-poçt" : "Email"}
                  </span>
                  <strong>{order.email}</strong>
                </div>

                <div className="order-meta-box">
                  <span>
                    {lang === 'az' ? "Ünvan" : "Location"}
                  </span>
                  <strong>
                    {order.city}, {order.country}
                  </strong>
                </div>
              </div>

              <div className="ordered-items-box">
                <h4>
                  {lang === 'az' ? "Bron edilmiş turlar" : "Booked Tours"}
                </h4>

                {parsedItems.map((item, idx) => {
                  const tourName =
                    (lang === 'az' ? item.title_az : item.title_en) ||
                    item.title ||
                    (lang === 'az' ? "Tur" : "Tour");

                  const formattedDate = item.selectedDate
                    ? item.selectedDate.split("-").reverse().join("/")
                    : "";

                  const adultCount = item.quantity ?? 1;
                  const childCount = item.childQuantity ?? 0;
                  const itemAmount =
                    typeof item.totalCalculatedPrice === "number"
                      ? item.totalCalculatedPrice
                      : typeof item.itemTotal === "number"
                      ? item.itemTotal
                      : Number(item.price || 0) * adultCount;

                  return (
                    <div
                      className="ordered-item-row"
                      key={item.id || `order-item-${idx}`}
                    >
                      <div className="ordered-item-info">
                        <h5>{tourName}</h5>
                        <p>
                          {formattedDate &&
                            `${lang === 'az' ? "Tarix" : "Date"}: ${formattedDate}`}
                          {item.selectedTime && ` (${item.selectedTime})`}
                          {` | ${lang === 'az' ? "Böyük" : "Adult"}: ${adultCount}`}
                          {childCount > 0 &&
                            ` | ${lang === 'az' ? "Uşaq" : "Child"}: ${childCount}`}
                          {item.guideAddon &&
                            ` | ${lang === 'az' ? "Bələdçi/Foto" : "Guide/Photo"}`}
                        </p>
                      </div>

                      <div className="ordered-item-price">
                        ${Number(itemAmount).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="order-total-bar">
                <span>
                  {lang === 'az' ? "Ödənilən yekun məbləğ" : "Total Paid"}
                </span>
                <strong>${Number(order.total_price || 0).toFixed(2)}</strong>
              </div>

              <div className="order-actions-group">
                <button
                  type="button"
                  className="order-primary-btn"
                  onClick={() => router.push(`/${lang}/tour`)}
                >
                  {lang === 'az' ? "Turlara qayıt" : "Back to Tours"}
                </button>

                <button
                  type="button"
                  className="order-secondary-btn"
                  onClick={handleDownloadTicket}
                >
                  {lang === 'az' ? "Yüklə" : "Download"} <FiDownload  style={{marginBottom:"5px"}}/>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OrderSuccessPage;