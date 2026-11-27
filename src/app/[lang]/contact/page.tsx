'use client';
import '../../../assets/sass/contact.scss';
import planeconImage from '../../../assets/images/planecon.jpg';
import { FaPhone, FaAngleDown } from 'react-icons/fa6';
import { IoAirplaneSharp, IoLocationSharp, IoMail } from 'react-icons/io5';
import Breadcrump from '@/src/components/Breadcrump';
import { useRef, useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { useParams } from 'next/navigation';
import azDict from '../../dictionaries/az.json';
import enDict from '../../dictionaries/en.json';
import Swal from 'sweetalert2';

const Page = () => {
  const params = useParams();
  const lang = params?.lang as string;
  const dict = lang === 'az' ? azDict : enDict;

  const [isOpen, setIsOpen] = useState(false);
  const form = useRef<HTMLFormElement | null>(null);

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    const formData = new FormData(form.current);
    const userName = String(formData.get('user_name') ?? '').trim();
    const userPhone = String(formData.get('user_phone') ?? '').trim();
    const userEmail = String(formData.get('user_email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!userName || !userPhone || !userEmail || !subject || !message) {
      await Swal.fire({
        icon: 'warning',
        title: lang === 'az' ? 'Diqqət!' : 'Warning!',
        text:
          lang === 'az'
            ? 'Zəhmət olmasa bütün xanaları doldurun.'
            : 'Please fill in all required fields.',
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });
      return;
    }

    try {
      await emailjs.sendForm(
        'service_enp4rrd',
        'template_am5a8gg',
        form.current,
        'KZqk7JSYvSKorAJMS'
      );

      await Swal.fire({
        icon: 'success',
        title: lang === 'az' ? 'Göndərildi!' : 'Sent!',
        text: dict.contact.successMsg,
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });

      form.current.reset();
      setIsOpen(false);
    } catch (error: any) {
      console.log(error?.text || error);
      await Swal.fire({
        icon: 'error',
        title: lang === 'az' ? 'Xəta!' : 'Error!',
        text:
          lang === 'az'
            ? 'Mesaj göndərilərkən xəta baş verdi.'
            : 'Failed to send message. Please try again.',
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });
    }
  };

  return (
    <div>
      <Breadcrump title={dict.contact.title} />

      <div className="contact-page">
        <div className="contactall">
          <div className="sharp" data-aos="fade-up">
            <button type="button">
              <IoAirplaneSharp className="iconplane" />
              <span>{dict.contact.btnText}</span>
            </button>
            <h1>{dict.contact.heading}</h1>
          </div>

          <div className="tracont">
            <div className="planecard" data-aos="fade-right">
              <div className="card">
                <div className="image-wrapper">
                  <img
                    src={planeconImage.src}
                    className="planecon"
                    alt="Plane wing"
                  />
                  <div className="contact-badge">{dict.contact.badge}</div>
                </div>

                <div className="contact-list">
                  <div className="contact-item">
                    <div className="icon-circle">
                      <FaPhone />
                    </div>
                    <div className="contact-text">
                      <label>{dict.contact.hotline}</label>
                      <span>Free +31 (55) 66 256</span>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="icon-circle">
                      <IoMail />
                    </div>
                    <div className="contact-text">
                      <label>{dict.contact.sendEmail}</label>
                      <span>contact@example.com</span>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="icon-circle">
                      <IoLocationSharp />
                    </div>
                    <div className="contact-text">
                      <label>{dict.contact.address}</label>
                      <span>80 Broklyn Road, New York</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="planeinput" data-aos="fade-left" data-aos-delay="100">
              <form
                className="row g-4 planeinput-form"
                ref={form}
                onSubmit={sendEmail}
              >
                <div className="col-12">
                  <input
                    type="text"
                    name="user_name"
                    className="form-control custom-input"
                    placeholder={dict.contact.namePlaceholder}
                  />
                </div>

                <div className="col-12">
                  <input
                    type="tel"
                    name="user_phone"
                    className="form-control custom-input"
                    placeholder={dict.contact.phonePlaceholder}
                  />
                </div>

                <div className="col-12">
                  <input
                    type="email"
                    name="user_email"
                    className="form-control custom-input"
                    placeholder={dict.contact.emailPlaceholder}
                  />
                </div>

                <div className="col-12">
                  <div className="select-wrapper">
                    <select
                      name="subject"
                      className="form-control custom-input"
                      defaultValue=""
                      onFocus={() => setIsOpen(true)}
                      onBlur={() => setIsOpen(false)}
                      onChange={() => setIsOpen(false)}
                    >
                      <option value="" disabled hidden>
                        {dict.contact.selectCountry}
                      </option>
                      {Object.entries(dict.contact.countries).map(
                        ([key, value]) => (
                          <option key={key} value={key}>
                            {value as string}
                          </option>
                        )
                      )}
                    </select>
                    <FaAngleDown
                      className={`select-icon ${isOpen ? 'open' : ''}`}
                    />
                  </div>
                </div>

                <div className="col-12">
                  <textarea
                    name="message"
                    className="form-control custom-textarea"
                    rows={6}
                    placeholder={dict.contact.messagePlaceholder}
                    defaultValue=""
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn submit-btn">
                    {dict.contact.sendBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="map" data-aos="fade-up">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d158908.22543655746!2d-0.11951900000000001!3d51.514298!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sLondon%20Eye!5e0!3m2!1sen!2sus!4v1778688983540!5m2!1sen!2sus"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Page;