import Breadcrump from "@/src/components/Breadcrump";
import DestinationList from "@/src/components/DestinationList";
import { supabase } from "@/src/supabaseClient";
import { getDictionary } from "../dictionaries";

interface DestinationPageProps {
  params: Promise<{ lang: string }>;
}

export default async function Destinationpage({ params }: DestinationPageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  
  const { data: destination, error } = await supabase
    .from('destination')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Supabase error:', error.message);
    return <div className="text-white text-center py-12">Error loading destinations.</div>;
  }

  return (
    <div>
      <Breadcrump title={dict.filter?.destinations || "Destinations"} />
      <DestinationList destination={destination || []} />
    </div>
  );
}