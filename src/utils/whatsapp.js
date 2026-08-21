/**
 * WhatsApp VIP Confirmation & Dispatch Utility
 * Nhlanhla & Lerato's Wedding • October 10, 2026
 */

/**
 * Format a South African / International phone number to WhatsApp international digits
 * e.g., '082 123 4567' -> '27821234567'
 */
export const normalizePhoneNumber = (phone) => {
  if (!phone) return '';
  let cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '27' + cleaned.substring(1);
  }
  return cleaned;
};

/**
 * Generate formatted luxury text for WhatsApp VIP Ticket
 */
export const generateWhatsAppVIPMessage = (formData) => {
  const isAttending = formData.attending === 'yes';
  const guestCount = parseInt(formData.guests || '0', 10);
  const totalSeats = guestCount + 1;

  if (!isAttending) {
    return (
      `✨ *NHLANHLA & LERATO’S WEDDING* ✨\n` +
      `━━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 *Guest:* ${formData.name || 'Honored Guest'}\n` +
      `❌ *Status:* Regretfully Declined\n\n` +
      `Thank you for letting us know! You will be dearly missed on our special day.\n` +
      `_With love, Nhlanhla & Lerato_ ❤️\n\n` +
      `📞 *For inquiries:* 079 035 3699`
    );
  }

  return (
    `✨ *NHLANHLA & LERATO’S WEDDING* ✨\n` +
    `━━━━━━━━━━━━━━━━━━━━━\n` +
    `🎟️ *VIP WEDDING CONFIRMATION PASS*\n\n` +
    `👤 *Guest Name:* ${formData.name || 'Honored Guest'}\n` +
    `🥂 *Celebrating With:* ${formData.guestOf || 'Both Groom & Bride'}\n` +
    `✅ *Attendance:* Joyfully Confirmed\n` +
    `👥 *Total Reserved Seats:* ${totalSeats} (You + ${guestCount} Guest${guestCount !== 1 ? 's' : ''})\n` +
    (formData.guestNames && formData.guestNames.trim() && formData.guestNames !== 'None' ? `🏷️ *Guest Name(s):* ${formData.guestNames}\n` : '') +
    `🥗 *Dietary Notes:* ${formData.dietary || 'None'}\n` +
    (formData.song ? `🎶 *Song Request:* ${formData.song}\n` : '') +
    `\n━━━━━━━━━━━━━━━━━━━━━\n` +
    `🗓️ *Date:* Saturday, 10 October 2026\n` +
    `⏰ *Time:* 14:00 PM (Arrival) • 15:00 PM (Ceremony)\n` +
    `📍 *Venue:* The Chosen Venue\n` +
    `23 Summit Dr, Rispark, Johannesburg South, 2053\n` +
    `👑 *Dress Code:* Traditional Wear (*Strictly No White*)\n` +
    `📞 *Inquiries & Info:* 079 035 3699\n\n` +
    `🗺️ *GPS Directions:* https://maps.google.com/?q=The+Chosen+Venue+23+Summit+Dr+Rispark\n` +
    `━━━━━━━━━━━━━━━━━━━━━\n` +
    `_We can't wait to celebrate our forever with you! 🥂_`
  );
};

/**
 * Generate WhatsApp URL (wa.me link)
 * @param {Object} formData 
 * @param {string} [recipientPhone] - Optional recipient phone (e.g. self or couple)
 */
export const getWhatsAppShareUrl = (formData, recipientPhone = '') => {
  const message = generateWhatsAppVIPMessage(formData);
  const encodedText = encodeURIComponent(message);
  const target = normalizePhoneNumber(recipientPhone);

  if (target) {
    return `https://wa.me/${target}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
};
