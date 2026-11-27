'use client';
import { useState, useMemo } from 'react';
import planeImg from './../assets/images/aboutplane.webp';
import { BlogItem } from '../types/blog';
import '../assets/sass/blog.scss';
import { useParams } from 'next/navigation';
import { MdOutlineDateRange } from 'react-icons/md';
import { FaArrowRight } from 'react-icons/fa6';
import Link from 'next/link';

interface ProductCategory {
  category_en: string;
  category_az: string;
}

export default function Bloglist({
  blog,
  products,
}: {
  blog: BlogItem[];
  products?: ProductCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  const params = useParams();
  const lang = params?.locale || params?.lang || 'en';

  const getCatName = (item: BlogItem) =>
    (lang === 'en' ? item.category_en : item.category_az) ||
    item.category_az ||
    item.category_en ||
    '';

  const getTitle = (item: BlogItem) =>
    (lang === 'en' ? item.title_en : item.title_az) ||
    item.title_az ||
    item.title_en ||
    '';

  const getDesc = (item: any) => {
    const raw =
      (lang === 'en'
        ? item.description_en || item.desc_en || item.excerpt_en || item.content_en
        : item.description_az || item.desc_az || item.excerpt_az || item.content_az) ||
      item.description ||
      item.desc ||
      item.excerpt ||
      item.content ||
      '';
    const plainText = String(raw).replace(/<[^>]*>/g, '').trim();
    return plainText.length > 170 ? `${plainText.slice(0, 170)}...` : plainText;
  };

  const categories = useMemo(() => {
    const allCats = blog.map((item) => getCatName(item)).filter(Boolean);
    return ['all', ...Array.from(new Set(allCats))];
  }, [blog, lang]);

  const filteredBlogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blog.filter((item) => {
      const currentCat = getCatName(item);
      const currentTitle = getTitle(item);
      const currentDesc = getDesc(item);

      const matchCategory =
        activeCategory === 'all' || currentCat === activeCategory;
      const matchSearch =
        !q ||
        currentTitle.toLowerCase().includes(q) ||
        currentCat.toLowerCase().includes(q) ||
        currentDesc.toLowerCase().includes(q);

      return matchCategory && matchSearch;
    });
  }, [blog, activeCategory, lang, search]);

  const recentPosts = useMemo(() => {
    return blog.slice(0, 4);
  }, [blog]);

  if (blog.length === 0) {
    return <p className="blog-no-data">No data found.</p>;
  }

  return (
    <section className="blog-container-block">
      <div className="blog-list-container">
        {filteredBlogs.length === 0 ? (
          <div className="blog-empty-result" data-aos="fade-up">
            <p>
              {lang === 'en'
                ? 'No matching blog posts found.'
                : 'Axtarışa uyğun bloq yazısı tapılmadı.'}
            </p>
          </div>
        ) : (
          filteredBlogs.map((item, index) => {
            const currentTitle = getTitle(item);
            const currentCat = getCatName(item);
            const currentDesc = getDesc(item);

            return (
              <div
                key={item.id}
                className="blog-item-group"
                data-aos="fade-up"
                data-aos-delay={Math.min(index * 80, 240)}
              >
                <div className="blog-card">
                  <div className="blog-image-wrapper">
                    <Link href={`/${lang}/blog/${item.id}`}>
                      <img src={item.image} alt={currentTitle} />
                    </Link>
                  </div>

                  <div className="blog-content-overlay">
                    <div className="blog-meta">
                      <span>By havezich</span>
                      {currentCat && <span>{currentCat}</span>}
                      {item.published_date && (
                        <span>
                          <MdOutlineDateRange /> {item.published_date}
                        </span>
                      )}
                    </div>

                    <h3>
                      <Link href={`/${lang}/blog/${item.id}`}>
                        {currentTitle}
                      </Link>
                    </h3>

                    {currentDesc && (
                      <p className="blog-desc">{currentDesc}</p>
                    )}

                    <Link
                      href={`/${lang}/blog/${item.id}`}
                      className="read-more-btn"
                    >
                      <span>
                        {lang === 'en' ? 'Read More' : 'Daha ətraflı'}
                      </span>
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <aside className="blog-filter-tabs" data-aos="fade-left">
        <div className="searchtab">
          <h4>{lang === 'en' ? 'Havezich Search' : 'Axtarış'}</h4>
          <div className="searchblog">
            <input
              type="text"
              placeholder={lang === 'en' ? 'Search...' : 'Axtar...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setSearch((prev) => prev.trim())}
            >
              {lang === 'en' ? 'Search' : 'Axtar'}
            </button>
          </div>
          <img src={planeImg.src} className="blogplane" alt="Plane" />
        </div>

        <div className="blogcat">
          {categories.map((cat) => {
            const catCount =
              cat === 'all'
                ? blog.length
                : blog.filter((item) => getCatName(item) === cat).length;

            return (
              <h3
                key={cat}
                className={`blog-tab-btn ${
                  activeCategory === cat ? 'is-active' : ''
                }`}
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveCategory(cat);
                  }}
                >
                  <span>
                    {cat === 'all'
                      ? lang === 'en'
                        ? 'All'
                        : 'Hamısı'
                      : cat}
                  </span>
                  <span>({catCount})</span>
                </a>
              </h3>
            );
          })}
        </div>

        <div className="blogpost">
          <h3>{lang === 'en' ? 'Recent Post' : 'Son Yazılar'}</h3>
          {recentPosts.map((item) => {
            const currentTitle = getTitle(item);

            return (
              <div className="blog1" key={item.id}>
                <div className="imgpostall">
                  <Link href={`/${lang}/blog/${item.id}`}>
                    <img src={item.image} alt={currentTitle} />
                  </Link>
                </div>

                <div className="blogcontent1">
                  <h5>
                    <Link href={`/${lang}/blog/${item.id}`}>{currentTitle}</Link>
                  </h5>
                  <span>
                    <MdOutlineDateRange /> {item.published_date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </section>
  );
}