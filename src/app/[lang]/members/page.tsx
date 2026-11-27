"use client"
import Breadcrump from '@/src/components/Breadcrump';
import '../../../assets/sass/members.scss';
import Guide from '@/src/components/Guide';
import azDict from '../../dictionaries/az.json';
import enDict from '../../dictionaries/en.json';
import Memberslist from '@/src/components/Memberslist';
import { useParams } from 'next/navigation';

const page = () => {
  const params =useParams();
  const lang = params?.lang as string;

    const dict = lang === 'az' ? azDict : enDict;
  
  return (
    <div>
      <Breadcrump title={dict.members.guide}/>
    <Memberslist/>
    <Guide/>

    </div>
  )
}

export default page