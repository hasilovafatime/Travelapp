import Bloglist from '@/src/components/Bloglist';
import '../../../assets/sass/blog.scss';
import Breadcrump from "@/src/components/Breadcrump"
import { supabase } from "@/src/supabaseClient";

export default async function Blogpage () {
const { data: blog, error } = await supabase
    .from('blog')
    .select('*')
    .order('id', { ascending: true });
const { data: products, error: productsError } = await supabase
    .from('products')
    .select('category_en, category_az');
  if (error) {
    console.error('Supabase error:', error.message);
    return <div className="text-white text-center py-12">Error loading Blogs.</div>;
  }


  return (
    <div>
      <Breadcrump title='Blog'/>
<Bloglist  blog={blog || []} products={products || []}/>
    </div>
  )
}

