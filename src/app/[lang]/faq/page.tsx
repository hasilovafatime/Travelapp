import '../../../assets/sass/faq.scss';
import Breadcrump from "@/src/components/Breadcrump"
import { supabase } from '@/src/supabaseClient';
import FAQList from '@/src/components/FAQList';
import { getDictionary } from '../dictionaries';

interface FaqPageProps {
  params: Promise<{ lang: string }>;
} 

export const revalidate = 0;  

export default async function FAQPage({params}: FaqPageProps ) {
const { lang } = await params;
  const dict = await getDictionary(lang);
  
  const { data: faqs, error } = await supabase
    .from('faqs')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Supabase error:', error.message);
    return <div className="text-white text-center py-12">Error loading FAQs.</div>;
  }

  return (
    <div>
              <Breadcrump title='FAQ'/>
        <div className="faqhero" >

<h1>{dict.faq.title}</h1>
<p>{dict.faq.ques}</p>
<FAQList faqs={faqs || []} />
        </div>
    </div>
  )
}

