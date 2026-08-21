import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare, Heart, AlertCircle, Sparkles } from 'lucide-react';
import DressCodeCard from '../components/DressCodeCard';
import GiftSection from '../components/GiftSection';
import './Details.css';

const Details = () => {
  return (
    <div className="details-container">
      {/* Header */}
      <div className="details-header">
        <div className="details-header-bg" style={{ backgroundImage: `url('/images/an old classic of them both.jpg')` }}>
          <div className="details-overlay"></div>
        </div>
        <motion.div 
          className="details-header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="hero-title gold-gradient-text" style={{ fontSize: '3.8rem' }}>Wedding Details &amp; Registry</h1>
          <p className="hero-subtitle">Everything you need to celebrate with us</p>
        </motion.div>
      </div>

      <div className="details-content-wrapper">
        
        {/* Venue & Accommodation */}
        <section className="info-section">
          
          {/* Venue Card */}
          <motion.div 
            className="info-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="info-icon"><MapPin size={40} color="#d4af37" /></div>
            <h2 className="info-title">The Venue</h2>
            <h3 className="info-subtitle gold-gradient-text">The Chosen Venue</h3>
            <p className="info-text" style={{ fontWeight: '500' }}>
              23 Summit Dr, Rispark, Johannesburg South, 2053
            </p>
            <p className="info-subtext">Beautiful scenery and an unforgettable evening await as we celebrate together.</p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=The+Chosen+Venue+23+Summit+Dr+Rispark+Johannesburg+South+2053" 
              target="_blank" 
              rel="noopener noreferrer"
              className="details-action-btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '1.2rem', textDecoration: 'none' }}
            >
              <MapPin size={18} /> View Location on Google Maps
            </a>
          </motion.div>

          {/* Accommodation Card */}
          <motion.div 
            className="info-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="info-icon"><Heart size={40} color="#d4af37" /></div>
            <h2 className="info-title">Accommodation</h2>
            <h3 className="info-subtitle gold-gradient-text">Where to Stay</h3>
            <p className="info-text">
              For our out-of-town guests, several boutique guesthouses and hotels are located within 10–15 minutes of Rispark (Glenvista, Aspen Hills, and Mulbarton).
            </p>
            <p className="info-subtext">
              Uber and Bolt are readily accessible throughout the area for easy transit.
            </p>
          </motion.div>
        </section>

        {/* Dress Code Section */}
        <DressCodeCard />

        {/* Gift Section / Registry */}
        <GiftSection />

        {/* Contact Us Section */}
        <section className="contact-section">
          <motion.div 
            className="contact-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="info-title">Need Additional Information?</h2>
            <h3 className="info-subtitle gold-gradient-text">We're Here to Help</h3>
            <p className="info-text">
              If you have any questions about the event, directions, dietary needs, or need assistance with your RSVP, please feel free to reach out directly:
            </p>
            
            <div className="contact-methods">
              {/* Phone Call */}
              <a href="tel:0790353699" className="contact-btn-link">
                <div className="contact-icon-circle">
                  <Phone size={22} color="#0d0d0f" />
                </div>
                <div className="contact-link-details">
                  <span className="contact-method-label">Direct Phone Call</span>
                  <span className="contact-method-val">079 035 3699</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a href="https://wa.me/27790353699?text=Hi%20Nhlanhla%20%26%20Lerato%2C%20I%20have%20an%20inquiry%20regarding%20the%20wedding!" target="_blank" rel="noopener noreferrer" className="contact-btn-link whatsapp-btn">
                <div className="contact-icon-circle whatsapp-circle">
                  <MessageSquare size={22} color="#ffffff" />
                </div>
                <div className="contact-link-details">
                  <span className="contact-method-label">WhatsApp Chat</span>
                  <span className="contact-method-val">079 035 3699</span>
                </div>
              </a>

              {/* Email */}
              <a href="mailto:nhlanhlalerato96@gmail.com" className="contact-btn-link">
                <div className="contact-icon-circle">
                  <Mail size={22} color="#0d0d0f" />
                </div>
                <div className="contact-link-details">
                  <span className="contact-method-label">Email Inquiries</span>
                  <span className="contact-method-val">nhlanhlalerato96@gmail.com</span>
                </div>
              </a>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
};

export default Details;
