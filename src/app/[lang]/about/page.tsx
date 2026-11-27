import Breadcrump from "@/src/components/Breadcrump";
import CompanyCard from "@/src/components/CompanyCard";
import { getDictionary } from '../dictionaries';
import Customers from '@/src/components/Customers';
import Brand from '@/src/components/Brand';
import Guide from '@/src/components/Guide';

export default async function page  ({
  params,
}:{
  params: Promise<{lang: string}>;
}) {
const {lang}=await params;
const dict=await getDictionary(lang);


  return (
    <div>
<Breadcrump title={dict.nav.about}/>
<CompanyCard/>
<Guide/>
<Customers/>
<Brand/>
     
    </div>
  )
}

