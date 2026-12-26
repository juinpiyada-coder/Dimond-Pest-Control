import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { apiCall, getBlogSlug } from '../utils/api';
import { MapPin, ShieldCheck, Target, ChevronDown } from 'lucide-react';
import { FiTwitter, FiFacebook, FiLinkedin } from 'react-icons/fi';
import { Calendar, User, Clock, Share2, Copy } from 'lucide-react';
import SEO from '../components/SEO';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [blog, setBlog] = useState(null);

  // Comments State
  const [comments, setComments] = useState([]);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  useEffect(() => {
    if (blog) {
      fetchComments(blog.blog_id || blog.id || id);
    }
  }, [blog]);

  const fetchComments = async (blogId) => {
    try {
      const response = await apiCall(`/blogs/${blogId}/comments`);
      setComments(response || []);
    } catch (err) {
      console.error('Failed to fetch comments', err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const actualId = blog?.blog_id || blog?.id || id;
    setSubmittingComment(true);
    try {
      const newComment = await apiCall(`/blogs/${actualId}/comments`, 'POST', {
        author_name: newCommentName,
        content: newCommentText
      });
      setComments([newComment, ...comments]);
      setNewCommentName('');
      setNewCommentText('');
    } catch (err) {
      alert('Failed to post comment. Please try again.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const fetchBlog = async () => {
    try {
      setLoading(true);
      let response;
      try {
        response = await apiCall(`/blogs/${id}`);
      } catch (err) {
        // Fallback: match by slug or id from all blogs
        const allBlogs = await apiCall('/blogs');
        if (Array.isArray(allBlogs)) {
          const targetId = String(id).toLowerCase().trim();
          const found = allBlogs.find(b => {
            const bSlug = getBlogSlug(b);
            return (
              bSlug === targetId ||
              b.slug === id ||
              b.slug?.toLowerCase() === targetId ||
              String(b.blog_id) === targetId ||
              String(b.id) === targetId
            );
          });
          if (found) {
            response = found;
          } else {
            throw err;
          }
        } else {
          throw err;
        }
      }

      if (response && !response.error) {
        setBlog(response);
        // Canonicalize URL to slug in the address bar if an ID was used
        const correctSlug = getBlogSlug(response);
        if (correctSlug && String(id) !== correctSlug && window.location.pathname.startsWith('/blog/')) {
          window.history.replaceState(null, '', `/blog/${correctSlug}`);
        }
      } else {
        throw new Error('Blog not found');
      }
    } catch (err) {
      setError('Failed to load this blog post. It may have been removed.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  if (error || !blog) {
    return (
      <div className="page container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <div style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '2rem', borderRadius: '0.5rem', display: 'inline-block', marginBottom: '2rem' }}>
          {error}
        </div>
        <div>
          <button onClick={() => navigate('/blog')} className="btn btn-primary">Return to Blog List</button>
        </div>
      </div>
    );
  }

  const handleShare = (platform) => {
    const cleanUrl = `${window.location.origin}/blog/${getBlogSlug(blog)}`;
    const url = encodeURIComponent(cleanUrl);
    const title = encodeURIComponent(blog.title);
    let shareUrl = '';
    
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      default:
        return;
    }
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }}>
      {blog && (
        <SEO 
          title={`${blog.title} | Diamond Pest Control Kolkata`}
          description={blog.short_description || `Read about ${blog.title}. Professional pest control guidance across Golf Green, Jadavpur, Garia, Kasba, Behala, Salt Lake, New Town & all Kolkata.`}
          keywords={`Pest Control Golf Green, Pest Control Jadavpur, Pest Control Tollygunge, Pest Control Garia, Pest Control Kasba, Pest Control Behala, Pest Control Salt Lake, Pest Control New Town, ${blog.title}, pest control blog Kolkata`}
          url={`/blog/${getBlogSlug(blog)}`}
          image={blog.featured_image}
          type="article"
        />
      )}
      {/* Hero Section */}
      <div style={{
        position: 'relative',
        width: '100%',
        minHeight: '450px',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#ffffff', // White background
        padding: '4rem 2rem',
        color: '#111827' // Dark text for contrast
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', zIndex: 2 }}>
          {/* Breadcrumbs */}
          <style>{`
            .breadcrumb-link {
              color: #4b5563;
              text-decoration: none;
              font-weight: bold;
              transition: color 0.2s;
            }
            .breadcrumb-link:hover {
              color: #0072ce;
              text-decoration: underline;
            }
          `}</style>
          <div style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', color: '#4b5563' }}>
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span>&gt;</span>
            <Link to="/blog" className="breadcrumb-link">Blog</Link>
            <span>&gt;</span>
            {blog.category ? (
              <>
                <Link to={`/blog?category=${encodeURIComponent(blog.category)}`} className="breadcrumb-link">{blog.category}</Link>
                <span>&gt;</span>
              </>
            ) : (
              <>
                <Link to="/blog" className="breadcrumb-link">Pest Solutions</Link>
                <span>&gt;</span>
              </>
            )}
            <span>{blog.title}</span>
          </div>

          {/* Title */}
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700', 
            margin: 0, 
            maxWidth: '900px', 
            lineHeight: 1.3,
            letterSpacing: '-0.02em',
            color: '#111827'
          }}>
            {blog.title}
          </h1>
        </div>

        {/* Bottom Chevron/V-shape */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          width: '100px',
          height: '40px'
        }}>
          <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5,5 L30,25 L55,5" stroke="#e5e7eb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '3rem 1.5rem',
        display: 'flex',
        flexDirection: 'row',
        gap: '3rem',
        alignItems: 'flex-start',
        flexWrap: 'wrap'
      }}>
        
        {/* Left Column - Article Content */}
        <div style={{ flex: '1 1 65%', minWidth: '300px' }}>
          
          <div 
            className="blog-content"
            style={{ 
              fontSize: '1.125rem', 
              lineHeight: 1.8, 
              color: '#374151',
              fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }}
          >
            {(() => {
              if (!blog.content) return null;

              const imageElement = blog.featured_image ? (
                <div style={{ margin: '3rem auto', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img 
                    src={blog.featured_image?.startsWith('/') ? `${(import.meta.env.VITE_API_BASE_URL || '').replace('/api', '')}${blog.featured_image}` : blog.featured_image} 
                    alt="Blog Illustration" 
                    style={{ 
                      maxWidth: '100%', 
                      maxHeight: '500px',
                      objectFit: 'cover',
                      borderRadius: '16px', 
                      boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.15)',
                      display: 'block'
                    }} 
                  />
                </div>
              ) : null;

              const hasHtml = /<[a-z][\s\S]*>/i.test(blog.content);

              if (hasHtml) {
                // If HTML, try to insert image after middle paragraph
                const splitTag = '</p>';
                const parts = blog.content.split(splitTag);
                if (parts.length > 2) {
                  const mid = Math.floor(parts.length / 2);
                  const firstHalf = parts.slice(0, mid).join(splitTag) + splitTag;
                  const secondHalf = parts.slice(mid).join(splitTag);
                  return (
                    <>
                      <div dangerouslySetInnerHTML={{ __html: firstHalf }} />
                      {imageElement}
                      <div dangerouslySetInnerHTML={{ __html: secondHalf }} />
                    </>
                  );
                } else {
                  return (
                    <>
                      {imageElement}
                      <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                    </>
                  );
                }
              }

              // Process plain text to look beautiful
              const textBlocks = blog.content.split(/\n\s*\n/).filter(p => p.trim() !== '');
              const mid = Math.floor(textBlocks.length / 2);

              return (
                <>
                  {textBlocks.map((block, idx) => {
                    // Heuristic for heading: short length, no periods at the end
                    const isHeading = block.length < 80 && !block.includes('\n') && !block.endsWith('.');
                    
                    return (
                      <React.Fragment key={idx}>
                        {idx === mid && imageElement}
                        {isHeading ? (
                          <h2 style={{ 
                            fontSize: '1.75rem', 
                            fontWeight: '700', 
                            color: '#111827', 
                            marginTop: '2.5rem', 
                            marginBottom: '1rem',
                            lineHeight: 1.3
                          }}>
                            {block}
                          </h2>
                        ) : (
                          <p style={{ 
                            marginBottom: '1.5rem', 
                            fontSize: '1.125rem', 
                            lineHeight: 1.8, 
                            color: '#374151',
                            letterSpacing: '0.01em'
                          }}>
                            {block.split('\n').map((line, i) => {
                              // Pseudo list item check
                              const isListItem = line.trim().startsWith('-') || line.trim().startsWith('*');
                              if (isListItem) {
                                return (
                                  <span key={i} style={{ display: 'block', paddingLeft: '1.5rem', position: 'relative', marginBottom: '0.5rem' }}>
                                    <span style={{ position: 'absolute', left: '0.25rem', top: '0', color: '#e3000f', fontWeight: 'bold' }}>•</span>
                                    {line.replace(/^[-*]\s*/, '')}
                                  </span>
                                );
                              }
                              return (
                                <React.Fragment key={i}>
                                  {line}
                                  {i < block.split('\n').length - 1 && <br />}
                                </React.Fragment>
                              );
                            })}
                          </p>
                        )}
                      </React.Fragment>
                    );
                  })}
                  {textBlocks.length === 0 && (
                    <>
                      {imageElement}
                      <p>{blog.content}</p>
                    </>
                  )}
                </>
              );
            })()}
          </div>
          
          {/* Added CSS for rendered HTML content to match styles */}
          <style dangerouslySetInnerHTML={{__html: `
            .blog-content p {
              margin-bottom: 1.75rem;
              letter-spacing: 0.01em;
            }
            .blog-content h2, .blog-content h3 {
              font-weight: 700;
              margin-top: 2.5rem;
              margin-bottom: 1.25rem;
              color: #111827;
              line-height: 1.3;
            }
            .blog-content h2 {
              font-size: 1.75rem;
            }
            .blog-content ul {
              margin-left: 1.5rem;
              margin-bottom: 1.5rem;
            }
            .blog-content li {
              margin-bottom: 0.75rem;
              position: relative;
            }
            .blog-content img {
              max-width: 100%;
              height: auto;
              margin: 3rem auto;
              display: block;
              border-radius: 16px;
              box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.15);
            }
            .blog-content strong {
              font-weight: 700;
              color: #111827;
            }
          `}} />

          {/* Social Share & Tags - Moved from original */}
          <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '1rem', alignItems: 'center' }}>
             <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Share:</span>
             <button onClick={() => handleShare('twitter')} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', cursor: 'pointer' }}><FiTwitter size={14} /></button>
             <button onClick={() => handleShare('facebook')} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', cursor: 'pointer' }}><FiFacebook size={14} /></button>
             <button onClick={() => handleShare('linkedin')} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', cursor: 'pointer' }}><FiLinkedin size={14} /></button>
          </div>

          {/* Comments Section */}
          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '2rem' }}>Comments ({comments.length})</h3>
            
            <div style={{ backgroundColor: '#f9fafb', padding: '1.5rem', borderRadius: '0.25rem', marginBottom: '2rem', border: '1px solid #e5e7eb' }}>
              <h4 style={{ margin: '0 0 1rem 0', fontSize: '1rem', color: '#374151' }}>Leave a Comment</h4>
              <form onSubmit={handleCommentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={newCommentName} 
                  onChange={e => setNewCommentName(e.target.value)} 
                  required 
                  style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.25rem', outline: 'none', fontFamily: 'inherit' }}
                />
                <textarea 
                  placeholder="Your Comment..." 
                  value={newCommentText} 
                  onChange={e => setNewCommentText(e.target.value)} 
                  required 
                  rows="3"
                  style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.25rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
                />
                <button type="submit" disabled={submittingComment} style={{ alignSelf: 'flex-start', backgroundColor: '#0072ce', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>
                  {submittingComment ? 'Posting...' : 'Post Comment'}
                </button>
              </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {comments.map(c => (
                <div key={c.comment_id} style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', flexShrink: 0, borderRadius: '50%', backgroundColor: '#e5e7eb', overflow: 'hidden' }}>
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(c.author_name)}&background=f1f5f9&color=334155`} alt={c.author_name} style={{ width: '100%', height: '100%' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 600, color: '#111827' }}>{c.author_name}</span>
                      <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                    <p style={{ color: '#4b5563', margin: 0, lineHeight: 1.5 }}>{c.content}</p>
                  </div>
                </div>
              ))}
              {comments.length === 0 && <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No comments yet. Be the first to share your thoughts!</p>}
            </div>
          </div>

        </div>

        {/* Right Column - Sidebar */}
        <div style={{ flex: '1 1 30%', minWidth: '300px', position: 'sticky', top: '2rem' }}>
          <div style={{ 
            borderTop: '4px solid #e3000f', 
            padding: '2rem 1.5rem', 
            backgroundColor: '#fff', 
            boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
            textAlign: 'center'
          }}>
            <h3 style={{ 
              fontSize: '1.4rem', 
              fontWeight: 'normal', 
              color: '#333', 
              marginBottom: '1.5rem',
              marginTop: 0
            }}>
              Experience is everything.
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem', color: '#4b5563' }}>
              <MapPin size={36} strokeWidth={1.5} />
              <ShieldCheck size={36} strokeWidth={1.5} />
              <Target size={36} strokeWidth={1.5} />
            </div>

            <div style={{ 
              backgroundColor: '#f3f4f6', 
              padding: '1.5rem', 
              marginBottom: '1.5rem', 
              fontSize: '0.95rem', 
              color: '#333',
              lineHeight: 1.5,
              textAlign: 'left'
            }}>
              Don't just imagine your business with no pests...experience complete protection with Diamond Pest Control.
            </div>

            <button 
              onClick={() => navigate('/contact')}
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                border: '1px solid #0072ce', 
                color: '#0072ce', 
                backgroundColor: 'transparent', 
                borderRadius: '4px', 
                fontWeight: 'bold', 
                fontSize: '1rem', 
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#f0f7fc';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Contact us today!
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogPost;
