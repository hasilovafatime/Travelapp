import Breadcrump from "@/src/components/Breadcrump";
import BlogCommentForm from "@/src/components/BlogCommentForm";
import '../../../../assets/sass/blogdetail.scss';
import planeImg from '../../../../assets/images/aboutplane.webp';
import { supabase } from "@/src/supabaseClient";
import { BlogItem } from "@/src/types/blog";
import { MdOutlineDateRange } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import Link from "next/link";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;

  const { data: blogitem, error } = await supabase
    .from('blog')
    .select('*')
    .eq("id", id)
    .single<BlogItem>();

  if (error || !blogitem) {
    return (
      <div className="blog-detail-wrapper">
        <div className="blog-not-found">
          {lang === 'en' ? 'Blog not found.' : 'Blog tapılmadı.'}
        </div>
      </div>
    );
  }

  const { data: comments } = await supabase
    .from('comments')
    .select('*')
    .eq('blog_id', id)
    .order('created_at', { ascending: false });

  const { data: recentBlogs } = await supabase
    .from('blog')
    .select('*')
    .neq('id', id)
    .limit(5);

  const title = lang === 'en' ? blogitem.title_en : blogitem.title_az;
  const content = lang === 'en' ? blogitem.content_en : blogitem.content_az;
  const category =
    lang === 'en' ? blogitem.category_en : blogitem.category_az;

  return (
    <div className="blog-detail-wrapper">
      <Breadcrump title={lang === 'en' ? 'Blog Details' : 'Blog Detalları'} />

      <section className="detailcontainer">
        <article className="leftdetail" data-aos="fade-up">
          {blogitem.image && (
            <div className="blog-main-img">
              <img src={blogitem.image} alt={title} />
            </div>
          )}

            <div className="blog-detail-meta">
            <span>By havezich</span>
            {category && <span>{category}</span>}
            {blogitem.published_date && (
              <span>
                <MdOutlineDateRange /> {blogitem.published_date}
              </span>
            )}
          </div>

          <h1>{title}</h1>

          <div className="content-box">
            <p>{content}</p>
          </div>
          <div className="blog-comments-list">
            <h3>
              {lang === 'en'
                ? `Comments (${comments?.length || 0})`
                : `Şərhlər (${comments?.length || 0})`}
            </h3>

            {comments && comments.length > 0 ? (
              <div className="comments-items">
                {comments.map((item: any) => (
                  <div className="comment-item" key={item.id}>
                    <div className="comment-header">
                      <div className="comment-author">
                        <FaUserCircle />
                        <strong>{item.name}</strong>
                      </div>
                      <span>
                        {new Date(item.created_at).toLocaleDateString(
                          lang === 'en' ? 'en-US' : 'az-AZ',
                          {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          }
                        )}
                      </span>
                    </div>
                    <p>{item.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-comments-text">
                {lang === 'en'
                  ? 'No comments yet. Be the first to comment!'
                  : 'Hələ şərh yoxdur. İlk şərhi siz yazın!'}
              </p>
            )}
          </div>

        
        </article>

        <aside className="rightdetail" data-aos="fade-left" data-aos-delay="100">
          <div className="blog-filter-tabs">
            <div className="searchtab">
              <h4>{lang === 'en' ? 'Havezich Search' : 'Axtarış'}</h4>
              <div className="searchblog">
                <input
                  type="text"
                  placeholder={lang === 'en' ? 'Search...' : 'Axtar...'}
                />
                <button type="button">
                  {lang === 'en' ? 'Search' : 'Axtar'}
                </button>
              </div>
              <img src={planeImg.src} className="blogplane" alt="Plane" />
            </div>

            <div className="blogpost">
              <h3>{lang === 'en' ? 'Recent Post' : 'Son Postlar'}</h3>
              {recentBlogs &&
                recentBlogs.map((item) => {
                  const currentTitle =
                    lang === 'en' ? item.title_en : item.title_az;

                  return (
                    <Link
                      href={`/${lang}/blog/${item.id}`}
                      className="blog1"
                      key={item.id}
                    >
                      <div className="imgpostall">
                        <img src={item.image} alt={currentTitle} />
                      </div>
                      <div className="blogcontent1">
                        <h5>{currentTitle}</h5>
                        <span>
                          <MdOutlineDateRange />{' '}
                          {item.published_date || '2026'}
                        </span>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        </aside>
      </section>

      <section className="postcomment" data-aos="fade-up" data-aos-delay="120">
        <h2>{lang === 'en' ? 'Leave a Reply' : 'Şərh yazın'}</h2>
        <BlogCommentForm blogId={id} lang={lang} />
      </section>
    </div>
  );
}