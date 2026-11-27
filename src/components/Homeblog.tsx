"use client";
import { useParams } from "next/navigation";
import "../assets/sass/homeblog.scss";
import { BlogItem } from "../types/blog";
import azDict from "../app/dictionaries/az.json";
import enDict from "../app/dictionaries/en.json";
import Link from "next/link";

export default function Homeblog({ blog }: { blog: BlogItem[] }) {
  const params = useParams();
  const rawLang = params?.locale || params?.lang || "en";
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang;
    const dict = lang === "az" ? azDict : enDict;
  

  if (!blog || blog.length === 0) {
    return (
      <div className="container my-5 text-center">
        <p className="text-muted">Heç bir blog tapılmadı.</p>
      </div>
    );
  }

  const featuredBlog = blog[0];
  const sideBlogs = blog.slice(1, 3);

  return (
    <div className="homeblogall">
      <section className="homeblog-section">
        <div className="homeblog-header" data-aos="fade-up">
          <div>
            <span className="sub-title">{dict.blog.ourBlog}</span>
            <h3>{dict.blog.latestTravelStories}</h3>
          </div>
          <Link href={`/${lang}/blog`}>
            <button type="button" className="view-all-btn">
              {dict.blog.viewAllPosts} &rarr;
            </button>
          </Link>
        </div>

        <div className="homeblogcon">
          {featuredBlog &&
            (() => {
              const title =
                lang === "en" ? featuredBlog.title_en : featuredBlog.title_az;
              const category =
                lang === "en"
                  ? featuredBlog.category_en
                  : featuredBlog.category_az;
              const content =
                lang === "en"
                  ? featuredBlog.content_en
                  : featuredBlog.content_az;

              return (
                <div
                  className="bloghpage featured-card"
                  key={featuredBlog.id}
                  data-aos="fade-right"
                  data-aos-delay="80"
                >
                  <div className="featured-img-box">
                    <img
                      src={featuredBlog.image}
                      alt={title || "Blog Image"}
                    />
                    <span className="date-badge">
                      {featuredBlog.published_date}
                    </span>
                  </div>

                  <div className="featured-body">
                    <div className="meta-info">
                      <span>{category}</span> &bull;{" "}
                      <span>{featuredBlog.count} views</span> &bull;{" "}
                      <span>{featuredBlog.author}</span>
                    </div>
                    <h4>{title}</h4>
                    <p className="description-text">
                      {content?.substring(0, 125)}...
                    </p>
                    <Link
                      href={`/${lang}/blog/${featuredBlog.id}`}
                      className="read-more"
                    >
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              );
            })()}

          <div className="side-blogs-wrapper">
            {sideBlogs.map((item, idx) => {
              const title = lang === "en" ? item.title_en : item.title_az;
              const category =
                lang === "en" ? item.category_en : item.category_az;
              const content =
                lang === "en" ? item.content_en : item.content_az;

              return (
                <div
                  className="bloghpage side-card"
                  key={item.id}
                  data-aos="fade-left"
                  data-aos-delay={100 + idx * 90}
                >
                  <div className="side-card-img">
                    <img src={item.image} alt={title || "Blog Image"} />
                    <span className="date-badge">{item.published_date}</span>
                  </div>
                  <div className="side-card-info">
                    <span className="category">{category}</span>
                    <h4>{title}</h4>
                    <p className="description">
                      {content?.substring(0, 75)}...
                    </p>
                    <div className="card-footer">
                      <span className="author">{item.author}</span>
                      <Link
                        href={`/${lang}/blog/${item.id}`}
                        className="arrow-btn"
                        aria-label={title || "Read post"}
                      >
                        &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}