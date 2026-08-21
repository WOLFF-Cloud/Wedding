/**
 * Upload & Update Wedding Email Templates in Mailchimp
 */
import fs from 'fs';
import path from 'path';

const apiKey = process.env.MAILCHIMP_API_KEY || process.argv[2];
if (!apiKey) {
  console.error('Error: Please provide MAILCHIMP_API_KEY in environment or as argument.');
  process.exit(1);
}
const serverPrefix = apiKey.split('-')[1] || 'us22';
const baseUrl = `https://${serverPrefix}.api.mailchimp.com/3.0`;
const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`;

const templatesToUpload = [
  {
    name: "Wedding 1: VIP RSVP Confirmation & Calendar Pass",
    file: "01-instant-rsvp-confirmation.html",
    id: 8371
  },
  {
    name: "Wedding 2: Travel & Lodging Guide (T-60 Days)",
    file: "02-travel-and-accommodation.html",
    id: 8372
  },
  {
    name: "Wedding 3: Dress Code & Style Guide (T-30 Days)",
    file: "03-dress-code-guide.html",
    id: 8373
  },
  {
    name: "Wedding 4: Final Itinerary & Arrival (T-7 Days)",
    file: "04-final-itinerary-and-arrival.html",
    id: 8374
  },
  {
    name: "Wedding 5: Post-Wedding Photo Vault & Thank You",
    file: "05-thank-you-and-photos.html",
    id: 8375
  },
  {
    name: "Wedding 6: Polite Regrets (RSVP Declined)",
    file: "06-rsvp-declined-regrets.html",
    id: 8376
  }
];

async function apiRequest(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json'
    }
  };
  if (data) {
    options.body = JSON.stringify(data);
  }

  const res = await fetch(`${baseUrl}${endpoint}`, options);
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`[${res.status}] ${json.detail || json.title || JSON.stringify(json)}`);
  }
  return json;
}

async function updateAll() {
  for (const t of templatesToUpload) {
    const filePath = path.join(process.cwd(), 'email-templates', t.file);
    const htmlContent = fs.readFileSync(filePath, 'utf-8');

    try {
      await apiRequest(`/templates/${t.id}`, 'PATCH', {
        name: t.name,
        html: htmlContent
      });
      console.log(`  ✓ Updated template in Mailchimp: "${t.name}" (ID: ${t.id})`);
    } catch (err) {
      console.error(`  ❌ Error updating "${t.name}": ${err.message}`);
    }
  }
  console.log('\n🎉 ALL TEMPLATES UPDATED IN MAILCHIMP!');
}

updateAll().catch(console.error);
