"use client";
import "../assets/sass/tourreviews.scss";

import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { TourReviews } from "../types/reviews";
import { TbEdit } from "react-icons/tb";
import { FaStar, FaRegStar } from "react-icons/fa";

interface TourreviewsProps {
  tour_id: string;
  lang: string;
}

export default function TourReviewsPage({ tour_id, lang }: TourreviewsProps) {
  const [reviews, setReviews] = useState<TourReviews[]>([]);
  const [loading, setLoading] = useState(true);

  const [availableRatings, setAvailableRatings] = useState<number[]>([]);

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const [replyingId, setReplyingId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");

  const isAz = lang === "az";

  const fetchReviews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("tourreviews")
      .select("*")
      .eq("tour_id", tour_id)
      .order("id", { ascending: false });

    if (!error && data) {
      setReviews(data);
    }
    setLoading(false);
  };

  const fetchRatings = async () => {
    const { data, error } = await supabase
      .from("tourreviews")
      .select("rating");

    if (!error && data) {
      const uniqueRatings = Array.from(
        new Set(data.map((item) => Number(item.rating)).filter(Boolean))
      ).sort((a, b) => b - a);

      setAvailableRatings(uniqueRatings);
    }
  };

  useEffect(() => {
    fetchReviews();
    fetchRatings();
  }, [tour_id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const currentDate = new Date().toLocaleDateString(isAz ? "az-AZ" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const newReview = {
      tour_id: Number(tour_id),
      name: name,
      review_date: currentDate,
      rating: Number(rating),
      comment_az: isAz ? comment : "",
      comment_en: !isAz ? comment : "",
    };

    const { error } = await supabase.from("tourreviews").insert([newReview]);

    if (error) {
      alert("Xəta baş verdi: " + error.message);
    } else {
      setName("");
      setComment("");
      setRating(5);
      fetchReviews();
      fetchRatings();
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm(
      isAz
        ? "Bu rəyi silmək istədiyinizə əminsiniz?"
        : "Are you sure you want to delete this review?"
    );
    if (!confirmDelete) return;

    const { error } = await supabase.from("tourreviews").delete().eq("id", id);

    if (error) {
      alert("Silinərkən xəta: " + error.message);
    } else {
      fetchReviews();
    }
  };

  const handleUpdate = async (id: number) => {
    if (!editText.trim()) return;

    const updateData = isAz ? { comment_az: editText } : { comment_en: editText };

    const { error } = await supabase
      .from("tourreviews")
      .update(updateData)
      .eq("id", id);

    if (error) {
      alert("Redaktə xətası: " + error.message);
    } else {
      setEditingId(null);
      setEditText("");
      fetchReviews();
    }
  };

  const handleReplySubmit = async (id: number) => {
    if (!replyText.trim()) return;

    const replyData = isAz ? { reply_az: replyText } : { reply_en: replyText };

    const { error } = await supabase
      .from("tourreviews")
      .update(replyData)
      .eq("id", id);

    if (error) {
      alert("Cavab göndərilərkən xəta: " + error.message);
    } else {
      setReplyingId(null);
      setReplyText("");
      fetchReviews();
    }
  };

  return (
    <section className="tourreviewscon" >
      <div className="comments">
        <h3 className="comments-title">
          {isAz ? "Müştəri Rəyləri" : "Customer Reviews"} ({reviews.length})
        </h3>

        {loading ? (
          <p className="reviews-loading">{isAz ? "Yüklənir..." : "Loading..."}</p>
        ) : reviews.length === 0 ? (
          <p className="no-reviews">
            {isAz
              ? "Hələ ki bu tur üçün rəy yazılmayıb."
              : "No reviews for this tour yet."}
          </p>
        ) : (
          <div className="reviews-list">
            {reviews.map((item) => {
              const commentText = isAz ? item.comment_az : item.comment_en;
              const replyTextValue = isAz ? item.reply_az : item.reply_en;

              return (
                <div key={item.id} className="review-card" data-aos="fade-up">
                  <div className="ratingtour">
                    <strong className="reviewer-name">{item.name}</strong>
                    <span className="review-meta">
                      ⭐ {item.rating} | {item.review_date}
                    </span>
                  </div>

                  {editingId === item.id ? (
                    <div className="edit-box">
                      <textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        rows={2}
                        className="review-textarea"
                      />
                      <div className="edit-actions">
                        <button
                          type="button"
                          onClick={() => handleUpdate(item.id!)}
                          className="btn-save"
                        >
                          {isAz ? "Yadda saxla" : "Save"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setEditText("");
                          }}
                          className="btn-cancel"
                        >
                          {isAz ? "Ləğv et" : "Cancel"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="review-text">{commentText}</p>
                  )}

                  {replyTextValue && (
                    <div className="review-reply-box">
                      <strong className="reply-title">
                        {isAz ? "Travivu komandası:" : "Travivu team:"}
                      </strong>
                      <p className="reply-text">{replyTextValue}</p>
                    </div>
                  )}

                  {replyingId === item.id && (
                    <div className="reply-input-box">
                      <input
                        type="text"
                        placeholder={
                          isAz ? "Cavabınızı yazın..." : "Write a reply..."
                        }
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="review-input"
                      />
                      <div className="reply-actions">
                        <button
                          type="button"
                          onClick={() => handleReplySubmit(item.id!)}
                          className="btn-send-reply"
                        >
                          {isAz ? "Cavabı Göndər" : "Send Reply"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReplyingId(null);
                            setReplyText("");
                          }}
                          className="btn-close-reply"
                        >
                          {isAz ? "Bağla" : "Close"}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="review-actions">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item.id!);
                        setEditText(commentText || "");
                      }}
                      className="btn-edit"
                    >
                      <TbEdit /> {isAz ? "Redaktə" : "Edit"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id!)}
                      className="btn-delete"
                    >
                      🗑️ {isAz ? "Sil" : "Delete"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReplyingId(item.id!);
                        setReplyText(replyTextValue || "");
                      }}
                      className="btn-reply"
                    >
                      💬 {isAz ? "Cavab yaz" : "Reply"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <form onSubmit={handleSubmit} className="add-review-form" data-aos="fade-up">
          <h4 className="form-title">
            {isAz ? "Yeni Rəy Əlavə Et" : "Add New Review"}
          </h4>

          <div className="form-group">
            <input
              type="text"
              placeholder={isAz ? "Adınız" : "Your Name"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div className="form-group star-rating-group">
            <label className="rating-label">
              {isAz ? "Reytinq seçin:" : "Select rating:"}
            </label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className="star-btn"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                >
                  {star <= (hoverRating ?? rating) ? (
                    <FaStar className="star filled" />
                  ) : (
                    <FaRegStar className="star empty" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <textarea
              placeholder={isAz ? "Rəyiniz..." : "Your review..."}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              rows={3}
              className="form-textarea"
            />
          </div>

          <button type="submit" className="btn-submit">
            {isAz ? "Rəyi Göndər" : "Submit Review"}
          </button>
        </form>
      </div>
    </section>
  );
}