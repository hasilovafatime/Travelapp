"use client"
import "../assets/sass/footer.scss";
import logoImage from './../assets/images/logo-w (1).svg';
import payImage from './../assets/images/paypal.webp';
import visaImage from './../assets/images/visa.webp';
import skrillImage from './../assets/images/skrill.webp';
import masterImage from './../assets/images/master.webp';
import footerBg from './../assets/images/bg-footer.png';
import azDict from '../app/dictionaries/az.json';
import enDict from '../app/dictionaries/en.json';

import { FiPhone } from "react-icons/fi";
import {  FaYoutube } from "react-icons/fa";
import { FaSquareFacebook, FaSquareInstagram, FaXTwitter } from "react-icons/fa6";
import { useParams } from "next/navigation";
import Link from "next/link";

const Footer = () => {

 const params = useParams();
  const lang = params?.lang as string;

  const dict = lang === 'az' ? azDict : enDict;


  return (
    <footer className="footer-wrapper">


<div className="footwrap" style={{backgroundImage: `linear-gradient(rgba(18, 26, 45, 0.7), rgba(18, 26, 45, 0.7)), url(${footerBg.src})`,backgroundPosition:'center',backgroundSize:'cover',backgroundRepeat:'no-repeat'}}>
 <div className="foot-container" >
        <div className="box1">
          <div className="logodark">
            <img src={logoImage.src} alt="Havezich Logo" />
          </div>
          <p className="desc">{dict.footer.description}</p>
          
          <div className="phone">
            <button><FiPhone /></button>
            <div className="textbox1">
              <p>{dict.footer.callUs}</p>
              <span>(303) 555-0105</span>
            </div>
          </div>

          <div className="social-section">
            <p>{dict.footer.followUs}</p>
            <div className="social-icons">
              <a href="#"><FaSquareFacebook /></a>
              <a href="#"><FaSquareInstagram /></a>
              <a href="#"><FaXTwitter /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
        </div>

        <div className="box2">
          <h5>{dict.footer.quickLinks.title}</h5>
          <ul>
            <li><Link href={`/${lang}`}>{dict.footer.quickLinks.featuredTours}</Link></li>
            <li><Link href={`/${lang}/about`}>{dict.footer.quickLinks.destinations}</Link></li>
            <li><Link href={`/${lang}/destination`}>{dict.footer.quickLinks.travelGuides}</Link></li>
            <li><Link href={`/${lang}/faq`}>{dict.footer.quickLinks.travelInsurance}</Link></li>
            <li><Link href={`/${lang}/contact`}>{dict.footer.quickLinks.tourType}</Link></li>
          </ul>
        </div>

        <div className="box3">
          <h5>{dict.footer.popularLocation.title}</h5>
          <ul>
            <li><Link href='#'>{dict.footer.popularLocation.featuredTours}</Link></li>
            <li><a href="#">{dict.footer.popularLocation.destinations}</a></li>
            <li><a href="#">{dict.footer.popularLocation.travelGuides}</a></li>
            <li><a href="#">{dict.footer.popularLocation.travelInsurance}</a></li>
            <li><a href="#">{dict.footer.popularLocation.tourType}</a></li>
          </ul>
        </div>

        <div className="box4">
          <h5>{dict.footer.newsletter.title}</h5>
          <div className="textbox4">
            <p>{dict.footer.newsletter.subtitle}</p>
            <div className="input-group">
              <input type="email" placeholder={dict.footer.newsletter.placeholder} />
              <button className="sub-btn">{dict.footer.newsletter.button}</button>
            </div>
          </div>
        </div>
      </div>

 <div className="bottomwrap">
<div className="footer-bottom">
       <p>{dict.footer.copyright}</p>
        <div className="payment-methods">
    <img src={visaImage.src}  />
    <img src={masterImage.src} />
    <img src={payImage.src} />
    <img src={skrillImage.src} />

        </div>
      </div>
      
     </div>

</div>

     
    
    </footer>
  );
};

export default Footer;