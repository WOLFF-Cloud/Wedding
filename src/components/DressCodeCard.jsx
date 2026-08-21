import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle, Shirt, Scissors } from 'lucide-react';
import './DressCodeCard.css';

const DressCodeCard = () => {
  return (
    <section className="dress-code-section" id="dress-code">
      <div className="dress-code-container">
        
        <motion.div 
          className="dress-code-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Header */}
          <div className="dress-code-badge">
            <Sparkles size={16} /> ATTIRE &amp; THEME
          </div>
          
          <h2 className="dress-code-title">
            The Dress Code: <span className="gold-gradient-text">Traditional Wear</span>
          </h2>
          
          <p className="dress-code-subtitle">
            Celebrate our heritage, love, and cultural pride with us in your finest traditional attire.
          </p>

          {/* CRITICAL CALLOUT: STRICTLY NO WHITE */}
          <div className="no-white-banner">
            <div className="no-white-icon">
              <AlertCircle size={26} color="#ff4d4d" />
            </div>
            <div className="no-white-content">
              <h4 className="no-white-heading">IMPORTANT DRESS CODE RULE: STRICTLY NO WHITE</h4>
              <p className="no-white-text">
                Guests are kindly and strictly requested <strong>NOT to wear white, ivory, cream, or off-white</strong>. 
                All shades of white are exclusively reserved for the bride. Please embrace rich, vibrant cultural colors, traditional prints, and earth tones!
              </p>
            </div>
          </div>

          {/* Styling Inspiration Grid */}
          <div className="attire-guides-grid">
            
            {/* Gentlemen */}
            <div className="attire-guide-box">
              <div className="attire-icon-title">
                <Shirt size={22} color="#d4af37" />
                <h3>For Gentlemen</h3>
              </div>
              <p className="attire-desc">
                Traditional African attire, modern tailored suits with traditional fabric accents (Shweshwe, Kente, African print blazers), or formal cultural shirts paired with tailored trousers and formal shoes.
              </p>
              <div className="attire-tags">
                <span>Traditional Shirts</span>
                <span>Tailored Suits</span>
                <span>Cultural Regalia</span>
                <span>Rich Jewel Tones</span>
              </div>
            </div>

            {/* Ladies */}
            <div className="attire-guide-box">
              <div className="attire-icon-title">
                <Scissors size={22} color="#d4af37" />
                <h3>For Ladies</h3>
              </div>
              <p className="attire-desc">
                Stunning traditional dresses, floor-length African print gowns, modern traditional skirts and corsets, elegant doeks / head wraps, and beautiful cultural beadwork in vibrant, joyous colors.
              </p>
              <div className="attire-tags">
                <span>Traditional Gowns</span>
                <span>Shweshwe &amp; Umbhaco</span>
                <span>Vibrant Colors</span>
                <span>Cultural Beadwork</span>
              </div>
            </div>

          </div>

          {/* Color Palette Display */}
          <div className="palette-wrapper">
            <span className="palette-label">RECOMMENDED PALETTE:</span>
            <div className="palette-swatches">
              <div className="swatch-item">
                <div className="swatch-circle" style={{ background: '#d4af37' }}></div>
                <span>Royal Gold</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-circle" style={{ background: '#7e1818' }}></div>
                <span>Rich Burgundy</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-circle" style={{ background: '#1c3144' }}></div>
                <span>Midnight Navy</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-circle" style={{ background: '#1a4314' }}></div>
                <span>Emerald Green</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-circle" style={{ background: '#b25d1e' }}></div>
                <span>Warm Ochre</span>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default DressCodeCard;
