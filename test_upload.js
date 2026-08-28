const fetch = require('node-fetch');

async function testUpload() {
  try {
    const payload = {
      title: 'Test Blog Post Image',
      slug: 'test-blog-post-image-' + Date.now(),
      short_description: 'Test',
      content: 'Test content',
      featured_image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=',
      image_data: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA='
    };
    const res = await fetch('https://dimondpastbe.com/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
    
    // Now fetch it to see what got saved
    const res2 = await fetch('https://dimondpastbe.com/api/blogs');
    const blogs = await res2.json();
    const myBlog = blogs.find(b => b.slug === payload.slug);
    console.log("Saved blog:", JSON.stringify(myBlog, null, 2));
    
  } catch (err) {
    console.error(err);
  }
}
testUpload();
