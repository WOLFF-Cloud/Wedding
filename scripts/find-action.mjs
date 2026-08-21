async function findAction() {
  const r = await fetch('http://eepurl.com/nuV9Vkq87s', { redirect: 'follow' });
  console.log('Final URL:', r.url);
  const html = await r.text();
  
  const actionMatch = html.match(/action="([^"]+)"/i);
  console.log('Action:', actionMatch ? actionMatch[1] : 'none');
  
  const uMatch = html.match(/name="u"\s+value="([^"]+)"/i);
  const idMatch = html.match(/name="id"\s+value="([^"]+)"/i);
  console.log('u:', uMatch ? uMatch[1] : 'none');
  console.log('id:', idMatch ? idMatch[1] : 'none');
}

findAction().catch(console.error);
