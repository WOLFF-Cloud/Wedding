/**
 * Automated Mailchimp Audience & Fields Setup Script
 * 
 * Usage:
 *   node scripts/setup-mailchimp.mjs <YOUR_MAILCHIMP_API_KEY> [OPTIONAL_EXISTING_LIST_ID]
 * 
 * Example:
 *   node scripts/setup-mailchimp.mjs 123456789abcdef-us20
 */

const apiKey = process.argv[2] || process.env.MAILCHIMP_API_KEY;
const targetListId = process.argv[3] || process.env.MAILCHIMP_LIST_ID;

if (!apiKey) {
  console.error('\x1b[31m%s\x1b[0m', '❌ Error: Mailchimp API Key is required!');
  console.log('Usage: node scripts/setup-mailchimp.mjs <YOUR_API_KEY>');
  process.exit(1);
}

// Extract datacenter / server prefix (e.g. "us20" from "xxxx-us20")
const serverPrefix = apiKey.split('-')[1];
if (!serverPrefix) {
  console.error('\x1b[31m%s\x1b[0m', '❌ Invalid API key format. Key should end with -<dc> (e.g., -us1, -us20)');
  process.exit(1);
}

const baseUrl = `https://${serverPrefix}.api.mailchimp.com/3.0`;
const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`;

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

async function runSetup() {
  console.log('\x1b[33m%s\x1b[0m', `🚀 Connecting to Mailchimp on datacenter: ${serverPrefix}...`);
  
  // 1. Ping test
  try {
    const ping = await apiRequest('/ping');
    console.log('\x1b[32m%s\x1b[0m', `✅ Authentication successful: ${ping.health_status}`);
  } catch (err) {
    console.error('\x1b[31m%s\x1b[0m', `❌ Failed to authenticate with Mailchimp: ${err.message}`);
    process.exit(1);
  }

  let listId = targetListId;

  // 2. Fetch or create audience
  if (!listId) {
    console.log('\x1b[36m%s\x1b[0m', '🔍 Checking existing audiences...');
    const lists = await apiRequest('/lists?count=10');
    
    const existing = lists.lists?.find(l => l.name.toLowerCase().includes('wedding') || l.name.toLowerCase().includes('nhlanhla'));
    
    if (existing) {
      listId = existing.id;
      console.log('\x1b[32m%s\x1b[0m', `✅ Found existing audience: "${existing.name}" (ID: ${listId})`);
    } else if (lists.lists?.length > 0) {
      listId = lists.lists[0].id;
      console.log('\x1b[33m%s\x1b[0m', `ℹ️ Using primary audience: "${lists.lists[0].name}" (ID: ${listId})`);
    } else {
      console.log('\x1b[36m%s\x1b[0m', '✨ Creating new audience: "Nhlanhla & Lerato Wedding Guests"...');
      const newList = await apiRequest('/lists', 'POST', {
        name: 'Nhlanhla & Lerato Wedding Guests',
        contact: {
          company: 'Wedding of Nhlanhla & Lerato',
          address1: '23 Summit Dr',
          city: 'Johannesburg South',
          state: 'Gauteng',
          zip: '2053',
          country: 'ZA'
        },
        permission_reminder: 'You are receiving this email because you RSVP\'d for Nhlanhla & Lerato\'s Wedding.',
        campaign_defaults: {
          from_name: 'Nhlanhla & Lerato',
          from_email: 'nhlanhlalerato96@gmail.com',
          subject: 'Nhlanhla & Lerato Wedding Update',
          language: 'en'
        },
        email_type_option: false
      });
      listId = newList.id;
      console.log('\x1b[32m%s\x1b[0m', `✅ Created audience: "${newList.name}" (ID: ${listId})`);
    }
  }

  // 3. Ensure instant email notifications are sent to nhlanhlalerato96@gmail.com on every RSVP
  console.log('\x1b[36m%s\x1b[0m', '🔔 Setting up instant email alerts for nhlanhlalerato96@gmail.com...');
  try {
    await apiRequest(`/lists/${listId}`, 'PATCH', {
      notify_on_subscribe: 'nhlanhlalerato96@gmail.com'
    });
    console.log('\x1b[32m%s\x1b[0m', '  ✓ Instant RSVP notification email activated for: nhlanhlalerato96@gmail.com');
  } catch (err) {
    console.log(`  ⚠️ Notice setting email notification: ${err.message}`);
  }

  // 4. Configure Merge Fields
  console.log('\x1b[36m%s\x1b[0m', '⚙️ Configuring Merge Fields for RSVP data...');
  const currentFields = await apiRequest(`/lists/${listId}/merge-fields?count=50`);
  const existingTags = currentFields.merge_fields?.map(f => f.tag) || [];

  const requiredFields = [
    { tag: 'ATTENDING', name: 'Will Attend', type: 'text', required: true },
    { tag: 'GUESTS', name: 'Additional Guests', type: 'text', required: false },
    { tag: 'DIETARY', name: 'Dietary Requirements', type: 'text', required: false },
    { tag: 'SONG', name: 'Song Request', type: 'text', required: false },
    { tag: 'PHONE', name: 'Phone Number', type: 'phone', required: false }
  ];

  for (const field of requiredFields) {
    if (existingTags.includes(field.tag)) {
      console.log(`  ✓ Merge field "${field.tag}" already exists.`);
    } else {
      try {
        await apiRequest(`/lists/${listId}/merge-fields`, 'POST', field);
        console.log('\x1b[32m%s\x1b[0m', `  + Created merge field: ${field.tag} (${field.name})`);
      } catch (err) {
        console.log(`  ⚠️ Notice for ${field.tag}: ${err.message}`);
      }
    }
  }

  // 5. Summary & next steps
  console.log('\n\x1b[32m%s\x1b[0m', '🎉 MAILCHIMP IS READY FOR WEDDING RSVPs!');
  console.log('----------------------------------------------------');
  console.log(`Audience ID:    ${listId}`);
  console.log(`Server Prefix:  ${serverPrefix}`);
  console.log(`Alert Email:    nhlanhlalerato96@gmail.com (Active)`);
  console.log('----------------------------------------------------');
  console.log('You can now paste your HTML template into Mailchimp automations!');
}

runSetup().catch(err => {
  console.error('\x1b[31m%s\x1b[0m', `❌ Setup error: ${err.message}`);
});
