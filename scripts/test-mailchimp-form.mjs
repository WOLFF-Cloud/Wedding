import fs from 'fs';

async function test() {
  const res = await fetch('https://wolff-cloud.us22.list-manage.com/subscribe?u=6093c2915ac62cb5aebf70c46&id=09811018ef');
  const html = await res.text();
  
  const formActionMatch = html.match(/<form[^>]+action="([^">]+)"/i);
  console.log('Form Action:', formActionMatch ? formActionMatch[1] : 'Not found');

  const inputMatches = [...html.matchAll(/name="([^"]+)"/g)].map(m => m[1]);
  console.log('Inputs found in Mailchimp form:', inputMatches);
}

test().catch(console.error);
