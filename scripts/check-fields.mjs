async function checkFields() {
  const apiKey = process.env.MAILCHIMP_API_KEY || process.argv[2];
  if (!apiKey) {
    console.error('Error: Please provide MAILCHIMP_API_KEY in environment or as argument.');
    process.exit(1);
  }
  const authHeader = 'Basic ' + Buffer.from('anystring:' + apiKey).toString('base64');
  const res = await fetch('https://us22.api.mailchimp.com/3.0/lists/09811018ef/merge-fields?count=50', {
    headers: { 'Authorization': authHeader }
  });
  const data = await res.json();
  console.log('Merge fields in Mailchimp:');
  data.merge_fields.forEach(m => {
    console.log(` - Tag: *|${m.tag}|* | Form Param: MERGE${m.merge_id} | Name: "${m.name}" | Type: ${m.type}`);
  });
}

checkFields().catch(console.error);
