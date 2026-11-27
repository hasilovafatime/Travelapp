import guide1Img from "./../assets/images/team-3.jpg";
import guide2Img from "./../assets/images/John.jpg";
import guide3Img from "./../assets/images/sarahrose.jpg";
import guide4Img from "./../assets/images/fred.jpg";
import guide5Img from "./../assets/images/david.jpg";
import guide6Img from "./../assets/images/yonialbert.jpg";

export interface GuideContact {
  email: string;
  phone: string;
  whatsapp: string; 
  instagram: string; 
  linkedin?: string; 
  languages: string[];
}

export interface GuideItem {
  id: number;
  fullname: string;
  profession_az: string;
  profession_en: string;
  about_az: string;
  about_en: string;
  experience_az: string;
  experience_en: string;
  image: string;
  stats: {
    toursCount: string;
    servicesCount: string;
    awardsCount: string;
    eventsCount: string;
  };
  contact: GuideContact;
}

export const ratingLabels = {
  counttext: "Total Guide",
  servicestext: "Total Services",
  awardstext: "Award Won",
  eventstext: "Total Event",
};

export const contactLabels = {
  az: {
    title: "Əlaqə",
    email: "E-poçt",
    phone: "Telefon",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    languages: "Dillər",
    sendMessage: "Mesaj göndər",
  },
  en: {
    title: "Contact",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    languages: "Languages",
    sendMessage: "Send message",
  },
};

export const guiderList: GuideItem[] = [
  {
    id: 1,
    fullname: "Alex Brown",
    profession_az: "Menecer",
    profession_en: "Manager",
    about_az:
      "Turizm sahəsində komanda idarəçiliyi, strateji planlaşdırma və beynəlxalq marşrutların hazırlanması mənim əsas fəaliyyət istiqamətimdir. Uçuş cədvəllərindən və hava limanı transferlərindən tutmuş butik otellərin seçiminə və yerli bələdçilərin koordinasiyasına qədər bütün səyahət detallarını xüsusi diqqətlə qururam. Xüsusilə Bali, Tayland və Kosta-Rika kimi ekzotik istiqamətlərə, tropik meşələrə və okean sahili kurortlara unikal səyahət proqramları hazırlayıram. Məqsədim turistlərin yol boyu heç bir təşkilati çətinlik yaşamadan yalnız yeni ölkələrin dadını çıxarması və unudulmaz xatirələrlə qayıtmasıdır.",
    about_en:
      "Team management, strategic planning, and building international travel routes in the tourism sector are my core areas of focus. From flight schedules and airport transfers to boutique hotel selection and local guide coordination, I carefully design every detail of a journey. I specialize in crafting unique itineraries to exotic destinations such as Bali, Thailand, and Costa Rica, covering lush rainforests and coastal resorts. My goal is to ensure travelers experience zero logistical stress along the way and return home with unforgettable memories.",
    experience_az:
      "8 ildən artıq beynəlxalq idarəçilik təcrübəmlə Asiya, Cənubi Amerika və Avropada 150-dən çox qlobal turizm layihəsini uğurla həyata keçirmişəm. Çoxşəhərli Avropa turlarının, adalararası kruiz marşrutlarının və korporativ qrup səfərlərinin mürəkkəb logistikasını sıfırdan idarə etmişəm. Komandamızla birlikdə hər mövsüm turistlərin maraqlarına uyğun yeni marşrutlar, qastronomik dayanacaqlar və xüsusi ekskursiya proqramları yaradırıq. Yerli aviaşirkətlər və otel şəbəkələri ilə birbaşa əməkdaşlıq edərək səyahətin hər mərhələsində yüksək keyfiyyətə zəmanət verirəm.",
    experience_en:
      "With over 8 years of international management experience, I have successfully delivered more than 150 global tourism projects across Asia, South America, and Europe. I have managed the complex logistics of multi-city European tours, island-hopping cruise routes, and corporate group travels from scratch. Together with our team, I create new seasonal itineraries, culinary stops, and tailored excursion programs. By working directly with local airlines and hotel networks, I guarantee top quality at every stage of the journey.",
    image: guide2Img.src,
    stats: {
      toursCount: "150+",
      servicesCount: "110+",
      awardsCount: "85+",
      eventsCount: "95+",
    },
    contact: {
      email: "alex.brown@example.com",
      phone: "+994 50 000 00 01",
      whatsapp: "994500000001",
      instagram: "alexbrown.travel",
      linkedin: "alex-brown",
      languages: ["AZ", "EN", "RU"],
    },
  },
  {
    id: 2,
    fullname: "Yoni Albert",
    profession_az: "Bələdçi / Dəstəkçi",
    profession_en: "Supporter",
    about_az:
      "Turizm və bələdçilik mənim üçün sadəcə bir peşə deyil, fərqli şəhərlərin küçələrini, yerli bazarlarını və mədəniyyətlərini turistlərlə birlikdə yaşamaq sənətidir. Səyahət zamanı qonaqları təkcə məşhur turistik meydanlara deyil, həm də yerli sakinlərin sevdiyi gizli kafelərə, sənətkar məhəllələrinə və tarixi dalanlara aparıram. Mənim işim xəritə üzərində sadəcə istiqamət göstərmək və quru tarixi faktları sadalamaq deyil. Əsas məqsədim hər bir turistə getdiyi ölkənin əsl atmosferini, milli mətbəxini və canlı hekayəsini hiss etdirməkdir.",
    about_en:
      "Tourism and guiding are not just a profession for me, but the art of experiencing city streets, local markets, and living cultures alongside travelers. During a trip, I take guests beyond famous tourist squares to hidden neighborhood cafés, artisan quarters, and historic alleyways loved by locals. My job goes far beyond pointing out directions on a map or reciting dry historical facts. My true goal is to help every traveler feel the authentic atmosphere, local cuisine, and living story of each destination.",
    experience_az:
      "6 ildən artıq peşəkar bələdçilik təcrübəmlə Aralıq dənizi sahillərində, qədim Avropa şəhərlərində və Şərq ölkələrində yüzlərlə piyada və avtobus turuna rəhbərlik etmişəm. Əsas ixtisaslaşma sahəm UNESCO irsinə daxil olan tarixi abidələr, antik teatrlar və qədim memarlıq kompleksləridir. Bununla yanaşı, şərab dequstasiyası turları, sahilboyu qayıq gəzintiləri və yerli mədəni festivalları da təşkil edirəm. Hər bir qonağın səyahət boyu dil baryeri və ya istiqamət çətinliyi yaşamadan rahat gəzməsi mənim əsas prioritetimdir.",
    experience_en:
      "With over 6 years of professional guiding experience, I have led hundreds of walking and coach tours along the Mediterranean coast, historic European cities, and Eastern destinations. My primary focus includes UNESCO World Heritage sites, ancient amphitheaters, and classical architectural landmarks. Alongside heritage tours, I also organize local wine tastings, coastal boat trips, and cultural festival visits. Ensuring every guest explores smoothly without language barriers or navigation stress is my top priority.",
    image: guide6Img.src,
    stats: {
      toursCount: "120+",
      servicesCount: "98+",
      awardsCount: "67+",
      eventsCount: "79+",
    },
    contact: {
      email: "yoni.albert@example.com",
      phone: "+994 50 000 00 02",
      whatsapp: "994500000002",
      instagram: "yoni.guide",
      linkedin: "yoni-albert",
      languages: ["AZ", "EN", "TR"],
    },
  },
  {
    id: 3,
    fullname: "Christine Eve",
    profession_az: "Konsultant",
    profession_en: "Consultant",
    about_az:
      "Səyahət həvəskarlarına düzgün marşrut seçimi, sərfəli aviabilet və otel rezervasiyası, Şengen və digər viza sənədlərinin hazırlanması üzrə peşəkar konsultasiya verirəm. İnanıram ki, Paris, Roma, Praqa və ya Barselona kimi şəhərləri gəzmək üçün böyük sərvətə ehtiyac yoxdur — sadəcə doğru mövsüm və ağıllı planlama lazımdır. Hər bir qonağın büdcəsinə uyğun şəhərdaxili nəqliyyat kartları, muzey biletləri və gündəlik gəzinti planı hazırlayıram. Məqsədim səyahəti həm cibə uyğun, həm də maksimum rahat etməkdir.",
    about_en:
      "I provide travelers with expert consultation on route planning, budget-friendly flight and hotel bookings, and Schengen or international visa documentation. I firmly believe that exploring cities like Paris, Rome, Prague, or Barcelona does not require a fortune—only the right season and smart planning. I prepare tailored daily itineraries, city transit passes, and museum reservation plans suited to each guest's budget. My goal is to make international travel both affordable and effortlessly smooth.",
    experience_az:
      "5 ildən çox turizm konsaltinqi təcrübəmlə Avropa və Asiya istiqamətləri üzrə fərdi və ailəvi səyahət paketləri tərtib edirəm. Xüsusilə büdcə dostu şəhər turları, qatarla ölkələrarası səyahət marşrutları və qastro-turların planlaşdırılmasında ixtisaslaşmışam. İndiyədək yüzlərlə səyahətçinin ilk xarici səfərini uçuşdan otelə, səyahət sığortasından restoran tövsiyələrinə qədər sıfırdan qurmuşam. Qonaqlara həm gizli yerli məkanları kəşf etməkdə, həm də gizli xərclərdən qaçmaqda yaxından kömək edirəm.",
    experience_en:
      "With over 5 years of travel consulting experience, I design custom solo and family travel packages across Europe and Asia. I specialize in budget-friendly city breaks, cross-border scenic train itineraries, and culinary routes. To date, I have built hundreds of travelers' first international trips from scratch—covering flights, hotels, travel insurance, and local dining recommendations. I help guests uncover authentic local spots while avoiding unnecessary travel costs.",
    image: guide1Img.src,
    stats: {
      toursCount: "95+",
      servicesCount: "82+",
      awardsCount: "50+",
      eventsCount: "64+",
    },
    contact: {
      email: "christine.eve@example.com",
      phone: "+994 50 000 00 03",
      whatsapp: "994500000003",
      instagram: "christine.travelplans",
      linkedin: "christine-eve",
      languages: ["AZ", "EN", "FR"],
    },
  },
  {
    id: 4,
    fullname: "David Hardson",
    profession_az: "Konsultant",
    profession_en: "Consultant",
    about_az:
      "Tarix, arxeologiya və qış turizmi həvəskarı olaraq turistlərə həm qədim sivilizasiyaların izlərini, həm də qarlı dağ kurortlarının gözəlliyini tanıdıram. Alp dağlarının təravətli havasından və xizək enişlərindən tutmuş orta əsr qalalarının sirli keçmişinə qədər hər səyahəti canlı hekayəyə çevirirəm. Qış turlarında xizək avadanlıqlarının seçimi, kanat yolları və dağ otelləri barədə detallı bələdçilik edirəm. Səyahəti sadəcə adi gəzinti deyil, ruhu dincəldən və yeni biliklər qazandıran macəra kimi təqdim edirəm.",
    about_en:
      "As a history, archaeology, and winter tourism enthusiast, I introduce travelers to both ancient civilizations and scenic snowy mountain resorts. From the crisp alpine air and ski slopes to the mysterious past of medieval fortresses, I turn every journey into a living story. On winter trips, I provide detailed guidance on ski gear rentals, cable car routes, and cozy mountain lodges. I present travel not merely as sight-seeing, but as a refreshing and enriching adventure.",
    experience_az:
      "7 illik peşəkar bələdçilik fəaliyyətim ərzində tarixi abidələr, qədim qalalar, açıq səma muzeyləri və qış xizək mərkəzlərində minlərlə turistə bələdçilik etmişəm. Qış mövsümündə qarlı dağ marşrutları və termal spa istirahət turlarında, yayda isə arxeoloji və mədəni irs ekspedisiyalarında zəngin təcrübəyə malikəm. Hər bir marşrutda hava şəraitinə uyğun geyim tövsiyələrindən tutmuş qrupun təhlükəsizliyinə qədər bütün detalları nəzarətdə saxlayıram. Bu illər ərzində bir çox beynəlxalq səyahət proqramında aparıcı bələdçi kimi çıxış etmişəm.",
    experience_en:
      "Throughout my 7 years of professional guiding, I have led thousands of tourists through historical landmarks, ancient castles, open-air museums, and winter ski resorts. I hold vast experience in snowy alpine routes and thermal spa retreats during winter, as well as archaeological and cultural expeditions in summer. On every route, I manage all details from weather-appropriate gear advice to group safety. Over the years, I have served as lead guide across numerous international travel programs.",
    image: guide5Img.src,
    stats: {
      toursCount: "135+",
      servicesCount: "105+",
      awardsCount: "72+",
      eventsCount: "88+",
    },
    contact: {
      email: "david.hardson@example.com",
      phone: "+994 50 000 00 04",
      whatsapp: "994500000004",
      instagram: "david.wintertrails",
      linkedin: "david-hardson",
      languages: ["AZ", "EN", "DE"],
    },
  },
  {
    id: 5,
    fullname: "Fred Andrew",
    profession_az: "Dəstəkçi",
    profession_en: "Supporter",
    about_az:
      "Ekstremal və macəra dolu turlar zamanı turistlərin rahatlığını, çadır və yürüş avadanlıqlarının hazırlığını və tam təhlükəsizliyini təmin etmək əsas vəzifəmdir. Cəngəllik cığırlarında düşərgə qurmaqdan, ocaq başında axşam söhbətlərindən tutmuş çətin dağ keçidlərinə qədər qonaqlara hər addımda dəstək oluram. Səyahət öncəsi çanta yığımı, düzgün ayaqqabı seçimi və marşrut hazırlığı barədə iştirakçılara praktiki məsləhətlər verirəm. Hər bir turistin özünü vəhşi təbiətin qoynunda tam güvəndə hiss etməsi mənim əsas iş prinsipimdir.",
    about_en:
      "Ensuring the comfort, tent and trekking gear readiness, and complete safety of tourists during adventure and extreme expeditions is my core responsibility. From setting up jungle camps and campfire evenings to navigating rugged mountain passes, I support guests at every step. Before departure, I provide practical advice on packing essentials, footwear selection, and trail preparation. Making sure every traveler feels completely secure in the heart of wild nature defines my daily work ethic.",
    experience_az:
      "4 ildən artıq müddətdə vəhşi təbiətdə düşərgə turları, çoxgünlük dağ yürüşləri (trekking), rafting və safari ekspedisiyalarında bələdçi köməkçisi kimi çalışıram. İlk tibbi yardım, GPS naviqasiya, çöl şəraitində sağqalma bacarıqları və marşrut təhlükəsizliyi üzrə xüsusi sertifikatlara malikəm. Dəyişkən hava və çətin relyef şəraitində belə qrupun hərəkət tempini düzgün tənzimləyərək səyahətin problemsiz keçməsini təmin edirəm. İndiyədək onlarla ekstremal səyahətdə turistlərə texniki və mənəvi dəstək göstərmişəm.",
    experience_en:
      "For over 4 years, I have worked as an assistant guide and supporter in wilderness camping, multi-day mountain trekking, rafting, and safari expeditions. I hold specialized certifications in wilderness first aid, GPS navigation, outdoor survival skills, and route safety. Even in unpredictable weather and rugged terrain, I pace the group smoothly to keep every expedition trouble-free. To date, I have provided technical and moral support to travelers across dozens of extreme journeys.",
    image: guide4Img.src,
    stats: {
      toursCount: "80+",
      servicesCount: "75+",
      awardsCount: "42+",
      eventsCount: "55+",
    },
    contact: {
      email: "fred.andrew@example.com",
      phone: "+994 50 000 00 05",
      whatsapp: "994500000005",
      instagram: "fred.wildtrek",
      languages: ["AZ", "EN"],
    },
  },
  {
    id: 6,
    fullname: "Sarah Rose",
    profession_az: "Konsultant",
    profession_en: "Consultant",
    about_az:
      "Təbiət turizmi, sağlamlıq (wellness) və ekoloji turların peşəkar təşkilatçısıyam. Şəhər səs-küyündən uzaqlaşmaq istəyən qonaqlarımıza meşə evlərində, göl kənarında və dağ ətəklərində təbiətlə harmoniyada dincəlmək imkanı yaradıram. Hər bir marşrutu günçıxımı mənzərələri, şəlalə cığırları və yerli kənd təsərrüfatı təcrübələri ilə zənginləşdirirəm. Məqsədim insanlara həm ruhən yenilənmək, həm də ətraf mühitə zərər vermədən məsuliyyətli səyahət etmək mədəniyyəti qazandırmaqdır.",
    about_en:
      "I am a professional organizer of nature tourism, wellness retreats, and eco-friendly travel experiences. For guests looking to escape city noise, I create serene getaways in forest cabins, lakeside retreats, and mountain foothills in harmony with nature. I enrich every route with sunrise viewpoints, waterfall trails, and authentic rural farm-to-table experiences. My goal is to help travelers recharge mentally while embracing sustainable, low-impact travel.",
    experience_az:
      "6 il ərzində milli parklar, kanyonlar, şəlalələr və göl ətrafı düşərgə turlarında yüzlərlə uğurlu proqram həyata keçirmişəm. Foto-turlar, quş müşahidəsi, botanika gəzintiləri və sakit təbiət yürüşləri üzrə ixtisaslaşmış mütəxəssisəm. Səyahətlərdə plastik istifadəsini minimuma endirən ekoloji marşrutlar qurur və yerli icmaların kiçik ailə təsərrüfatlarını dəstəkləyirəm. Bu müddət ərzində həm yerli, həm də xarici turistlər üçün bir çox ekoturizm və sağlamlıq turlarına rəhbərlik etmişəm.",
    experience_en:
      "Over the past 6 years, I have successfully conducted hundreds of tour programs across national parks, canyons, waterfalls, and lakeside campsites. I am a specialist in scenic photo tours, birdwatching, botanical walks, and peaceful nature hikes. I design low-waste ecological itineraries that minimize plastic use while supporting small family-run local businesses. Throughout this time, I have led numerous ecotourism and wellness journeys for both local and international travelers.",
    image: guide3Img.src,
    stats: {
      toursCount: "110+",
      servicesCount: "90+",
      awardsCount: "60+",
      eventsCount: "70+",
    },
    contact: {
      email: "sarah.rose@example.com",
      phone: "+994 50 000 00 06",
      whatsapp: "994500000006",
      instagram: "sarah.ecotravel",
      linkedin: "sarah-rose",
      languages: ["AZ", "EN", "ES"],
    },
  },
];