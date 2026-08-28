const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dimondpastbe.com/api';

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const apiCall = async (endpoint, method = 'GET', body = null) => {
  const options = {
    method,
    headers: getAuthHeaders(),
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok || (data && data.error)) {
    const error = (data && data.error) || response.statusText;
    throw new Error(error);
  }

  return data;
};

export const getBlogSlug = (blog) => {
  if (!blog) return '';
  if (typeof blog === 'string') {
    return blog.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  if (blog.slug && typeof blog.slug === 'string' && blog.slug.trim()) {
    return blog.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  if (blog.title && typeof blog.title === 'string' && blog.title.trim()) {
    return blog.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  return String(blog.blog_id || blog.id || 'post');
};

