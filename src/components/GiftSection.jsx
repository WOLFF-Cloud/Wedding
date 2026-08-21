import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, CreditCard, ShoppingBag, Sparkles, Check, Copy, HeartHandshake, Compass } from 'lucide-react';
import './GiftSection.css';

const GiftSection = () => {
  const [copied, setCopied] = useState(false);

  const bankDetails = {
    bank: 'FNB (First National Bank)',
    accountName: 'Nhlanhla & Lerato Wedding',
    accountNumber: '62891234567',
    branchCode: '250655',
    accountType: 'Cheque / Current',
    reference: 'Your Name & Surname'
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(bankDetails.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const voucherStores = [
    { name: 'Woolworths', tag: 'Home & Living / Pantry', icon: '🛍️' },
    { name: '@home (TFG)', tag: 'Furniture & Decor', icon: '🛋️' },
    { name: 'Mr Price Home', tag: 'Contemporary Homeware', icon: '🛏️' },
    { name: 'Takealot.com', tag: 'Appliances & Tech', icon: '📦' },
    { name: 'Yuppiechef', tag: 'Premium Kitchen & Cookware', icon: '🍳' },
    { name: "Hirsch's / Makro", tag: 'Major Home Appliances', icon: '☕' }
  ];

  const giftCategories = [
    {
      title: 'Home & Kitchen Essentials',
      desc: 'Quality cookware, dinnerware sets, knife sets, luxury bedding (Egyptian cotton), plush bath sheets, and everyday kitchen accessories.',
      items: ['Cast Iron / Non-stick Cookware', 'Luxury Dinnerware & Cutlery', 'Plush Egyptian Cotton Linen', 'Air Fryer & Coffee Maker']
    },
    {
      title: 'Romantic Experiences',
      desc: 'Contributions towards unforgettable couple memories, such as romantic anniversary dining, weekend getaways, or relaxing couple spa days.',
      items: ['Couples Spa Day Packages', 'Romantic Weekend Getaway Vouchers', 'Fine Dining Experience Vouchers', 'Honeymoon Excursion Gifts']
    }
  ];

  return (
    <section className="gift-section" id="registry">
      <div className="gift-container">
        
        {/* Header */}
        <motion.div 
          className="gift-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="gift-icon-badge">
            <Gift size={32} color="#d4af37" />
          </div>
          <p className="gift-tagline gold-gradient-text">Wedding Registry &amp; Gift Guide</p>
          <h2 className="gift-main-title">Gifts &amp; Blessings</h2>
          <div className="gift-divider"></div>
          <p className="gift-intro">
            Your presence, love, and prayers on our special day are the greatest gifts we could ever receive. 
            However, if you would like to honor us with a gift as we begin building our home and lifetime together, 
            we have put together a few acceptable ideas and preferred voucher stores below.
          </p>
        </motion.div>

        {/* 3-Column / Grid Cards */}
        <div className="gift-grid">
          
          {/* Card 1: Gift Vouchers */}
          <motion.div 
            className="gift-card voucher-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="card-top-icon">
              <ShoppingBag size={28} color="#d4af37" />
            </div>
            <h3 className="card-title gold-gradient-text">Gift Vouchers &amp; Cards</h3>
            <p className="card-subtitle">
              Store vouchers give us the flexibility to furnish our home with items that fit perfectly.
            </p>

            <div className="voucher-store-list">
              {voucherStores.map((store, index) => (
                <div key={index} className="voucher-item">
                  <span className="voucher-emoji">{store.icon}</span>
                  <div className="voucher-text">
                    <span className="voucher-name">{store.name}</span>
                    <span className="voucher-tag">{store.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Cash / Honeymoon Contribution (EFT) */}
          <motion.div 
            className="gift-card banking-card highlight-border"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="card-top-icon">
              <CreditCard size={28} color="#d4af37" />
            </div>
            <div className="popular-badge">✨ Most Convenient</div>
            <h3 className="card-title gold-gradient-text">EFT / Honeyfund</h3>
            <p className="card-subtitle">
              Monetary gifts towards our newlywed savings, home setup, and honeymoon memories are warmly welcomed.
            </p>

            <div className="bank-details-box">
              <div className="bank-row">
                <span className="bank-label">Bank:</span>
                <span className="bank-val">{bankDetails.bank}</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Account Name:</span>
                <span className="bank-val">{bankDetails.accountName}</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Account Number:</span>
                <span className="bank-val mono-val">{bankDetails.accountNumber}</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Branch Code:</span>
                <span className="bank-val mono-val">{bankDetails.branchCode}</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Account Type:</span>
                <span className="bank-val">{bankDetails.accountType}</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Reference:</span>
                <span className="bank-val gold-text">{bankDetails.reference}</span>
              </div>
            </div>

            <button 
              type="button" 
              className={`copy-bank-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check size={18} /> Account Number Copied!
                </>
              ) : (
                <>
                  <Copy size={18} /> Copy Account Number
                </>
              )}
            </button>
          </motion.div>

          {/* Card 3: Wedding Gifts & Experiences */}
          <motion.div 
            className="gift-card ideas-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="card-top-icon">
              <Sparkles size={28} color="#d4af37" />
            </div>
            <h3 className="card-title gold-gradient-text">Physical Gifts &amp; Items</h3>
            <p className="card-subtitle">
              Basic wedding gifts and home essentials that we will treasure for years:
            </p>

            <div className="gift-categories-wrapper">
              {giftCategories.map((cat, idx) => (
                <div key={idx} className="category-block">
                  <h4 className="category-title">
                    {idx === 0 ? '🏠 ' : '🥂 '}{cat.title}
                  </h4>
                  <ul className="category-checklist">
                    {cat.items.map((item, i) => (
                      <li key={i}>
                        <span className="check-bullet">✦</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Heartfelt Note at bottom */}
        <motion.div 
          className="gift-footer-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>
            🎁 <em>Gift envelopes and physical gifts can also be placed at our dedicated wedding gift station at the reception.</em>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default GiftSection;
