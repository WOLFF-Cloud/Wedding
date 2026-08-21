import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, AlertCircle, Sparkles } from 'lucide-react';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { submitToMailchimp } from '../utils/mailchimp';
import { getWhatsAppShareUrl } from '../utils/whatsapp';
import './RSVPForm.css';

const RSVPForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guestOf: 'Both Groom & Bride',
    attending: 'yes',
    guests: '0',
    guestNames: '',
    dietary: '',
    song: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Sync directly to Mailchimp Audience
      await submitToMailchimp(formData);
    } catch (err) {
      console.log('Submission note:', err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      guestOf: 'Both Groom & Bride',
      attending: 'yes',
      guests: '0',
      guestNames: '',
      dietary: '',
      song: ''
    });
  };

  const guestCount = parseInt(formData.guests || '0', 10);
  const totalSeats = guestCount + 1;

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-container">
        <motion.div 
          className="rsvp-box-wrapper"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Side: Content */}
          <div className="rsvp-info-side">
            <h2 className="rsvp-title gold-gradient-text">BE OUR GUEST!</h2>
            
            <div className="rsvp-intro-text">
              <p>Your presence would mean the world to us as we celebrate one of the most important days of our lives.</p>
              <p>We look forward to sharing unforgettable memories, laughter, joy, and love with our closest family and friends.</p>
              <p className="highlight-text gold-text">Please confirm your attendance and join us as we begin our forever together.</p>
            </div>

            <div className="rsvp-venue-details">
              <h4 className="venue-title">📍 VENUE LOCATION</h4>
              <p className="venue-name">The Chosen Venue</p>
              <p className="venue-address">23 Summit Dr, Rispark, Johannesburg South, 2053</p>
              <p className="venue-date">🗓️ Saturday, October 10, 2026</p>
            </div>

            {/* Dress Code Highlight */}
            <div className="rsvp-dress-code-box">
              <div className="dress-box-header">
                <span className="dress-box-title">👑 DRESS CODE &amp; THEME</span>
              </div>
              <p className="dress-box-theme"><strong>Traditional Attire</strong></p>
              <p className="dress-box-rule">
                ⚠️ <strong>STRICTLY NO WHITE:</strong> Please reserve all shades of white exclusively for the bride.
              </p>
            </div>

            {/* Assistance Contact Callout */}
            <div className="rsvp-side-contact">
              <span className="side-contact-label">📞 NEED ASSISTANCE / INFO?</span>
              <p className="side-contact-text">
                Call or WhatsApp: <a href="tel:0790353699" className="gold-text"><strong>079 035 3699</strong></a>
              </p>
            </div>

            <div className="floral-divider-small"></div>
          </div>

          {/* Right Side: Form / VIP Pass */}
          <div className="rsvp-form-side">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  className="vip-pass-card"
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="vip-badge-header">
                    <span className="vip-badge">✨ VIP RSVP CONFIRMED ✨</span>
                  </div>

                  <h3 className="gold-gradient-text vip-name">
                    {formData.name || 'Honored Guest'}
                  </h3>

                  <div className="vip-side-tag">
                    <span>{formData.guestOf}</span>
                  </div>

                  <p className="vip-status-message">
                    {formData.attending === 'yes' ? (
                      <>
                        We are thrilled to celebrate with you! 🥂<br />
                        <span className="vip-guest-count">
                          Total Reserved Seats: <strong>{totalSeats}</strong> (You + {guestCount} Additional Guest{guestCount !== 1 ? 's' : ''})
                        </span>
                        {formData.guestNames && formData.guestNames.trim() && (
                          <span className="vip-sub-names">
                            Guest(s): <em>{formData.guestNames}</em>
                          </span>
                        )}
                        <span className="vip-dress-reminder">
                          👗 <strong>Dress Code:</strong> Traditional Wear (Strictly No White)
                        </span>
                      </>
                    ) : (
                      <>Thank you for letting us know. You will be missed dearly on our special day! ❤️</>
                    )}
                  </p>

                  {formData.attending === 'yes' && (
                    <div className="calendar-actions">
                      <p className="calendar-prompt">Save your pass &amp; date:</p>
                      
                      <div className="calendar-btn-group">
                        {/* WhatsApp Instant VIP Pass */}
                        <a 
                          href={getWhatsAppShareUrl(formData, formData.phone)} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="cal-btn cal-whatsapp"
                        >
                          <span>💬 Save VIP Pass to WhatsApp</span>
                        </a>

                        {/* Calendar Buttons */}
                        <div className="cal-sub-row">
                          <a 
                            href={getGoogleCalendarUrl()} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="cal-btn cal-google"
                          >
                            <span>🗓️ Google Cal</span>
                          </a>

                          <button 
                            type="button"
                            onClick={downloadIcsFile}
                            className="cal-btn cal-apple"
                          >
                            <span>🍏 Apple / .ics</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Help notice */}
                  <div className="vip-contact-reminder">
                    <p>
                      For any questions or changes, please contact <a href="tel:0790353699" style={{ color: '#d4af37' }}>079 035 3699</a>
                    </p>
                  </div>

                  <div className="vip-footer-links">
                    <button type="button" onClick={resetForm} className="reset-rsvp-btn">
                      Submit another RSVP
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  className="rsvp-form" 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Full Name */}
                  <div className="form-group">
                    <label htmlFor="name">FULL NAME</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      required 
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="form-row">
                    <div className="form-group half">
                      <label htmlFor="email">EMAIL ADDRESS</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleChange}
                        required 
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="form-group half">
                      <label htmlFor="phone">WHATSAPP NUMBER</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 082 123 4567"
                      />
                    </div>
                  </div>

                  {/* Groom or Bride side selector */}
                  <div className="form-group">
                    <label htmlFor="guestOf">ARE YOU CELEBRATING WITH?</label>
                    <select
                      id="guestOf"
                      name="guestOf"
                      value={formData.guestOf}
                      onChange={handleChange}
                    >
                      <option value="Both Groom & Bride">🥂 Both Groom &amp; Bride (Mutual Friends / Family)</option>
                      <option value="Groom's Guest (Nhlanhla)">🤵 Groom's Guest (Nhlanhla)</option>
                      <option value="Bride's Guest (Lerato)">👰 Bride's Guest (Lerato)</option>
                    </select>
                  </div>

                  {/* Attendance & Guest Count */}
                  <div className="form-row">
                    <div className="form-group half">
                      <label htmlFor="attending">WILL YOU ATTEND?</label>
                      <select 
                        id="attending" 
                        name="attending"
                        value={formData.attending}
                        onChange={handleChange}
                      >
                        <option value="yes">Joyfully Accept</option>
                        <option value="no">Regretfully Decline</option>
                      </select>
                    </div>

                    <div className="form-group half">
                      <label htmlFor="guests">ADDITIONAL GUESTS (MAX 2)</label>
                      <select 
                        id="guests" 
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        disabled={formData.attending === 'no'}
                      >
                        <option value="0">0 (Just me)</option>
                        <option value="1">+1 Additional Guest</option>
                        <option value="2">+2 Additional Guests</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional Guest Name(s) (Optional) */}
                  {formData.attending === 'yes' && formData.guests !== '0' && (
                    <motion.div 
                      className="form-group"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <label htmlFor="guestNames">ADDITIONAL GUEST NAME(S) (OPTIONAL)</label>
                      <input 
                        type="text" 
                        id="guestNames" 
                        name="guestNames" 
                        value={formData.guestNames}
                        onChange={handleChange}
                        placeholder={formData.guests === '1' ? 'e.g. Jane Doe (Partner)' : 'e.g. Jane Doe, Mark Doe'}
                      />
                    </motion.div>
                  )}

                  {/* Dietary Requirements */}
                  <div className="form-group">
                    <label htmlFor="dietary">DIETARY REQUIREMENTS</label>
                    <textarea 
                      id="dietary" 
                      name="dietary" 
                      rows="2"
                      value={formData.dietary}
                      onChange={handleChange}
                      placeholder="Allergies, vegetarian, halaal, kosher, etc."
                    ></textarea>
                  </div>

                  {/* Song Request */}
                  <div className="form-group">
                    <label htmlFor="song">SONG REQUEST FOR THE DANCEFLOOR 🎶</label>
                    <input 
                      type="text" 
                      id="song" 
                      name="song" 
                      value={formData.song}
                      onChange={handleChange}
                      placeholder="What will get you on the dance floor?"
                    />
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'CONFIRMING...' : 'CONFIRM RSVP'}
                  </button>

                  {/* Form Footer Contact Callout */}
                  <div className="form-bottom-inquiry">
                    <p className="form-inquiry-text">
                      For any additional information or inquiries, please call or WhatsApp <br />
                      <a href="tel:0790353699" className="form-phone-link">
                        <Phone size={14} /> <strong>079 035 3699</strong>
                      </a>
                      <span className="inquiry-sep">•</span>
                      <a 
                        href="https://wa.me/27790353699?text=Hi%20Nhlanhla%20%26%20Lerato%2C%20I%20have%20an%20inquiry%20regarding%20the%20wedding!" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="form-whatsapp-link"
                      >
                        <MessageSquare size={14} /> WhatsApp Us
                      </a>
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPForm;
