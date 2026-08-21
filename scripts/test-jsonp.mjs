async function testCorrectDomain() {
  const url = new URL("https://us22.list-manage.com/subscribe/post-json");
  url.searchParams.append("u", "6093c2915ac62cb5aebf70c46");
  url.searchParams.append("id", "09811018ef");
  url.searchParams.append("c", "test_cb");
  url.searchParams.append("EMAIL", "testguest999@example.com");
  url.searchParams.append("FNAME", "Thabisile");
  url.searchParams.append("LNAME", "M");
  url.searchParams.append("MERGE0", "testguest999@example.com");
  url.searchParams.append("MERGE1", "Thabisile");
  url.searchParams.append("MERGE2", "M");
  url.searchParams.append("MERGE5", "Joyfully Accept");
  url.searchParams.append("MERGE6", "1");
  url.searchParams.append("MERGE7", "None");
  url.searchParams.append("MERGE8", "Song");
  url.searchParams.append("b_6093c2915ac62cb5aebf70c46_09811018ef", "");

  console.log("Fetching:", url.toString());
  const res = await fetch(url.toString(), {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
  });
  const text = await res.text();
  console.log("Response text:", text);
}

testCorrectDomain().catch(console.error);
