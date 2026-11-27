'use client';
import { FaPlane, FaTimes } from 'react-icons/fa';
import '../assets/sass/airplanepopup.scss';

interface AirplanePopupProps {
  isOpen: boolean;
  onClose: () => void;
  lang: string;
}

export default function AirplanePopup({ isOpen, onClose, lang }: AirplanePopupProps) {
  if (!isOpen) return null;

  const isAz = lang === 'az';

  return (
    <div className="airplane-popup-overlay">
      <div className="airplane-popup-card">
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="animation-container">
          <div className="clouds"></div>
          <div className="flying-plane">
            <FaPlane className="plane-icon" />
          </div>
        </div>

        <div className="popup-content">
          <h3>{isAz ? "Səyahətə Hazırsınız?" : "Ready for Travel?"}</h3>
          <p>
            {isAz
              ? "Ən gözəl turlar və unudulmaz xatirələr sizi gözləyir. İndi rezervasiya edin!"
              : "The best tours and unforgettable memories are waiting for you. Book now!"}
          </p>
          <button className="popup-action-btn" onClick={onClose}>
            {isAz ? "Kəşf Etməyə Başla" : "Start Exploring"}
          </button>
        </div>
      </div>
    </div>
  );
}