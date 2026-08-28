async function checkBlogs() {
  try {
    console.log("Fetching /api/blogs...");
    const res = await fetch('https://dimondpastbe.com/api/blogs');
    const data = await res.json();
    if (Array.isArray(data)) {
      console.log(`Found ${data.length} blogs.`);
      data.forEach(b => {
        console.log(`ID: ${b.blog_id || b.id} | Slug: "${b.slug}" | Title: "${b.title}"`);
      });
      
      const testSlug = "pest-control-protect-home-business-unwanted-pests";
      const match = data.find(b => b.slug === testSlug || b.slug?.toLowerCase() === testSlug.toLowerCase());
      console.log("\nMatch for testSlug in list:", match ? `Found ID ${match.blog_id}` : "NOT FOUND");
    } else {
      console.log("Response not an array:", data);
    }
  } catch (err) {
    console.error(err);
  }
}
checkBlogs();
