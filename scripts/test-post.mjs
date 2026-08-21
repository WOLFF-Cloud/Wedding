async function testPost() {
  const formData = new URLSearchParams();
  formData.append("u", "6093c2915ac62cb5aebf70c46");
  formData.append("id", "09811018ef");
  formData.append("MERGE0", "testguest888@gmail.com");
  formData.append("MERGE1", "TestGuest");
  formData.append("MERGE2", "Eight");
  formData.append("MERGE5", "Joyfully Accept");
  formData.append("MERGE6", "1");
  formData.append("MERGE7", "None");
  formData.append("MERGE8", "Dancing Queen");

  const res = await fetch("https://wolff-cloud.us22.list-manage.com/subscribe/post", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
    },
    body: formData.toString()
  });

  console.log("Status:", res.status, "Redirected:", res.redirected, "URL:", res.url);
}

testPost().catch(console.error);
