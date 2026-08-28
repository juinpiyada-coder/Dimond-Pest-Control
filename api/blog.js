import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async function handler(req, res) {
  const { id } = req.query;

  // Find index.html across potential Vercel / local output locations
  let html = '';
  const possiblePaths = [
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
    path.resolve(__dirname, '../dist/index.html'),
    path.resolve(__dirname, '../index.html')
  ];

  for (const p of possiblePaths) {
    try {
      if (fs.existsSync(p)) {
        html = fs.readFileSync(p, 'utf8');
        break;
      }
    } catch (e) {
      // ignore errors
    }
  }

  if (!html) {
    // Basic fallback HTML if file isn't found
    html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Diamond Pest Control</title></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>`;
  }

  if (!id) {
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    return res.status(200).send(html);
  }

  try {
    // Fetch blog post details from backend API
    let blog = null;
    const response = await fetch(`https://dimondpastbe.com/api/blogs/${encodeURIComponent(id)}`);
    if (response.ok) {
      blog = await response.json();
    } else {
      // Fallback: if live backend returns 404 for a slug, fetch all blogs and match
      const listResp = await fetch('https://dimondpastbe.com/api/blogs');
      if (listResp.ok) {
        const allBlogs = await listResp.json();
        if (Array.isArray(allBlogs)) {
          blog = allBlogs.find(b => 
            b.slug === id || 
            b.slug?.toLowerCase() === id?.toLowerCase() || 
            String(b.blog_id) === String(id) || 
            String(b.id) === String(id)
          );
        }
      }
    }

    if (blog && !blog.error && blog.title) {
        const title = `${blog.title} | Diamond Pest Control`;
        const description = blog.short_description || (blog.content ? blog.content.substring(0, 150) + '...' : 'Read this article from Diamond Pest Control.');
        const url = `https://diamondpestcontrolpvt.com/blog/${blog.slug || blog.blog_id || id}`;
        
        let imageUrl = 'https://diamondpestcontrolpvt.com/logo1.png';
        if (blog.featured_image) {
          if (blog.featured_image.startsWith('http://') || blog.featured_image.startsWith('https://')) {
            imageUrl = blog.featured_image;
          } else if (blog.featured_image.startsWith('/')) {
            imageUrl = `https://dimondpastbe.com${blog.featured_image}`;
          } else {
            imageUrl = `https://diamondpestcontrolpvt.com/${blog.featured_image}`;
          }
        }

        // Replace title
        html = html.replace(/<title>.*?<\/title>/ims, `<title>${title}</title>`);
        
        // Replace meta description
        html = html.replace(/<meta name="description" content=".*?"\s*\/>/ims, `<meta name="description" content="${description.replace(/"/g, '&quot;')}" />`);
        
        // Replace OG Title, Description, Image, URL
        html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/ims, `<meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />`);
        html = html.replace(/<meta property="og:description" content=".*?"\s*\/>/ims, `<meta property="og:description" content="${description.replace(/"/g, '&quot;')}" />`);
        html = html.replace(/<meta property="og:image" content=".*?"\s*\/>/ims, `<meta property="og:image" content="${imageUrl}" />`);
        html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/ims, `<meta property="og:url" content="${url}" />`);

        // Add additional OG and twitter tags into <head>
        const extraTags = `
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${url}" />
    <meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta name="twitter:description" content="${description.replace(/"/g, '&quot;')}" />
    <meta name="twitter:image" content="${imageUrl}" />`;
        
        html = html.replace('</head>', `${extraTags}\n  </head>`);
      }
    }
  } catch (err) {
    console.error('Error fetching blog meta in Vercel function:', err);
  }

  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  return res.status(200).send(html);
}
