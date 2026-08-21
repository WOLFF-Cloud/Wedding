async function addNewFields() {
  const apiKey = process.env.MAILCHIMP_API_KEY || process.argv[2];
  if (!apiKey) {
    console.error('Error: Please provide MAILCHIMP_API_KEY in environment or as argument.');
    process.exit(1);
  }
  const authHeader = 'Basic ' + Buffer.from('anystring:' + apiKey).toString('base64');
  const listId = '09811018ef';
  const baseUrl = `https://us22.api.mailchimp.com/3.0/lists/${listId}/merge-fields`;

  const newFields = [
    { tag: 'GUESTOF', name: 'Guest of (Groom or Bride)', type: 'text', required: false },
    { tag: 'GUESTNAMES', name: 'Additional Guest Name(s)', type: 'text', required: false }
  ];

  for (const f of newFields) {
    const res = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(f)
    });
    const data = await res.json();
    console.log('Added field:', f.tag, 'Status:', res.status, 'Merge ID:', data.merge_id);
  }

  // Print all fields now
  const allRes = await fetch(`${baseUrl}?count=50`, {
    headers: { 'Authorization': authHeader }
  });
  const allData = await allRes.json();
  console.log('\nAll updated Mailchimp merge fields:');
  allData.merge_fields.forEach(m => {
    console.log(` - Tag: *|${m.tag}|* | Form Param: MERGE${m.merge_id} | Name: "${m.name}"`);
  });
}

addNewFields().catch(console.error);
