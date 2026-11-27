import Breadcrump from "@/src/components/Breadcrump";
import "../../../../assets/sass/membersdetail.scss";
import { contactLabels, guiderList, ratingLabels } from "@/src/types/guide";
import { getDictionary } from "../../dictionaries";
import { FaFacebookF, FaInstagram, FaLinkedin, FaPhone } from "react-icons/fa6";
import { IoLanguageSharp, IoMail } from "react-icons/io5";
import Link from "next/link";

export default async function MembersDetailPage({
  params,
}: {
  params: Promise<{ lang: "en" | "az"; id: string }>;
}) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);

  const currentGuide =
    guiderList.find((item) => item.id === Number(id)) || guiderList[0];

  if (!currentGuide) {
    return <div>Guide not found</div>;
  }

  const isAz = lang === "az";
  const currentContactLabels = isAz ? contactLabels.az : contactLabels.en;
  const about = isAz ? currentGuide.about_az : currentGuide.about_en;
  const title = currentGuide.fullname;
  const experience = isAz
    ? currentGuide.experience_az
    : currentGuide.experience_en;

  const statsData = [
    {
      id: "tours",
      value: currentGuide.stats.toursCount,
      label: ratingLabels.counttext,
    },
    {
      id: "services",
      value: currentGuide.stats.servicesCount,
      label: ratingLabels.servicestext,
    },
    {
      id: "awards",
      value: currentGuide.stats.awardsCount,
      label: ratingLabels.awardstext,
    },
    {
      id: "events",
      value: currentGuide.stats.eventsCount,
      label: ratingLabels.eventstext,
    },
  ];

  return (
    <div>
      <Breadcrump title={title} />
      <section className="guidemembersall">
        <div className="mdetailcon">
          <div className="contactimgmemb" data-aos="fade-right">
            <div className="memberimg">
              <img src={currentGuide.image} alt={currentGuide.fullname} />
            </div>

            <div className="memberscontact">
              <div className="contactlabelsall">
                <div className="contactlabels">
                  <button
                    type="button"
                    title={currentContactLabels.email}
                    aria-label={currentContactLabels.email}
                  >
                    <IoMail />
                  </button>
                  <span>{currentGuide.contact.email}</span>
                </div>

                <div className="contactlabels">
                  <button
                    type="button"
                    title={currentContactLabels.phone}
                    aria-label={currentContactLabels.phone}
                  >
                    <FaPhone />
                  </button>
                  <span>{currentGuide.contact.phone}</span>
                </div>

                <div className="contactlabels">
                  <button
                    type="button"
                    title={currentContactLabels.languages}
                    aria-label={currentContactLabels.languages}
                  >
                    <IoLanguageSharp />
                  </button>
                  <span>{currentGuide.contact.languages.join(", ")}</span>
                </div>
              </div>

              <div className="membiconsendbutton">
                <div className="membericon2">
                  <FaFacebookF className="iconmemb" />
                  <FaInstagram className="iconmemb" />
                  <FaLinkedin className="iconmemb" />
                </div>
                <Link href={`/${lang}/contact`}>
                  <button type="button" className="sendBtn">
                    {isAz ? "Mesaj göndər" : "Send message"}
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="membersingle" data-aos="fade-left">
            <h2>{dict.members.aboutguide}</h2>
            <p>{about}</p>

            <h3>{dict.members.exp}</h3>
            <p>{experience}</p>

            <div className="stats-container">
              {statsData.map((stat) => (
                <div className="stat-card" key={stat.id} data-aos="zoom-in">
                  <h4 className="stat-value">{stat.value}</h4>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}