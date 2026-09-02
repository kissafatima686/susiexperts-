import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './FloatingWhatsapp.css';

export default function FloatingWhatsapp() {
  const phoneNumber = '17712222095'; // Primary contact phone
  const message = 'Hello SUSI Experts, I would like to inquire about your services.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      className="floating-whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="whatsapp-tooltip">Need help? Chat on WhatsApp</span>
      <div className="whatsapp-icon-wrap">
        <FaWhatsapp className="whatsapp-icon" />
      </div>
    </a>
  );
}
