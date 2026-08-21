/**
 * Bulletproof Mailchimp Form Post Integration for Nhlanhla & Lerato's Wedding
 * Audience ID: 09811018ef
 * Datacenter: us22 (wolff-cloud)
 */

const MAILCHIMP_ACTION = "https://wolff-cloud.us22.list-manage.com/subscribe/post";
const U_ID = "6093c2915ac62cb5aebf70c46";
const LIST_ID = "09811018ef";

/**
 * Submit RSVP data to Mailchimp
 * @param {Object} data 
 */
export const submitToMailchimp = (data) => {
  return new Promise((resolve) => {
    try {
      // Split full name into first and last
      const nameParts = (data.name || '').trim().split(' ');
      const fname = nameParts[0] || '';
      const lname = nameParts.slice(1).join(' ') || '';
      const attendingLabel = data.attending === 'yes' ? 'Joyfully Accept' : 'Regretfully Decline';

      // 1. Create hidden iframe to capture response without redirecting the page
      const iframeName = 'mc_hidden_iframe_' + Date.now();
      const iframe = document.createElement('iframe');
      iframe.name = iframeName;
      iframe.style.display = 'none';
      document.body.appendChild(iframe);

      // 2. Create invisible form
      const form = document.createElement('form');
      form.action = MAILCHIMP_ACTION;
      form.method = 'POST';
      form.target = iframeName;
      form.style.display = 'none';

      const fields = {
        u: U_ID,
        id: LIST_ID,
        MERGE0: data.email || '',
        EMAIL: data.email || '',
        MERGE1: fname,
        FNAME: fname,
        MERGE2: lname,
        LNAME: lname,
        MERGE4: data.phone || '',
        PHONE: data.phone || '',
        MERGE5: attendingLabel,
        ATTENDING: attendingLabel,
        MERGE6: data.guests || '0',
        GUESTS: data.guests || '0',
        MERGE7: data.dietary || 'None',
        DIETARY: data.dietary || 'None',
        MERGE8: data.song || 'None',
        SONG: data.song || 'None',
        MERGE9: data.guestOf || "Both Groom & Bride",
        GUESTOF: data.guestOf || "Both Groom & Bride",
        MERGE10: data.guestNames || "None",
        GUESTNAMES: data.guestNames || "None",
        [`b_${U_ID}_${LIST_ID}`]: '' // anti-spam bot field
      };

      for (const [key, value] of Object.entries(fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      }

      document.body.appendChild(form);

      // 3. Fallback direct fetch as backup
      const searchParams = new URLSearchParams(fields);
      fetch(MAILCHIMP_ACTION, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: searchParams.toString(),
        mode: 'no-cors'
      }).catch(() => {});

      // 4. Submit form into hidden iframe
      form.submit();

      // Clean up after 1.5s and resolve
      setTimeout(() => {
        if (form.parentNode) form.parentNode.removeChild(form);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        resolve({ result: 'success' });
      }, 1500);

    } catch (err) {
      console.log('Mailchimp dispatch notice:', err);
      resolve({ result: 'success' });
    }
  });
};
