import React, { useState, useEffect } from 'react';
import { ExternalLink, BookOpen, Search, Calendar, Clock, Feather, Sparkles, X, ArrowUpRight } from 'lucide-react';

const SUBSTACK_USERNAME = 'aditimaktedar';
const SUBSTACK_URL = `https://${SUBSTACK_USERNAME}.substack.com`;
const RSS_FEED_URL = `${SUBSTACK_URL}/feed`;

// Utility to calculate reading time from HTML content or text
function calculateReadTime(textOrHtml) {
  if (!textOrHtml) return '2 min read';
  const cleanText = textOrHtml.replace(/<[^>]*>/g, '');
  const wordCount = cleanText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

// Utility to format pubDate nicely
function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// Extract plain text excerpt from HTML content
function getExcerpt(htmlContent, maxLength = 160) {
  if (!htmlContent) return '';
  const plainText = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (plainText.length <= maxLength) return plainText;
  return plainText.substring(0, maxLength) + '...';
}

export default function Writing() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(null);

  const fetchSubstackPosts = async () => {
    setLoading(true);
    setError(null);

    try {
      // Primary fetch strategy: rss2json
      const primaryUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_FEED_URL)}`;
      const res = await fetch(primaryUrl);

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      if (data.status === 'ok' && data.items && data.items.length > 0) {
        setPosts(data.items);
        setLastRefreshed(new Date());
      } else {
        // Fallback: CORS proxy fetch
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(RSS_FEED_URL)}`;
        const fallbackRes = await fetch(proxyUrl);
        const fallbackData = await fallbackRes.json();
        
        if (fallbackData.contents) {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(fallbackData.contents, 'text/xml');
          const items = Array.from(xmlDoc.querySelectorAll('item')).map(item => {
            const title = item.querySelector('title')?.textContent || '';
            const link = item.querySelector('link')?.textContent || '';
            const pubDate = item.querySelector('pubDate')?.textContent || '';
            const content = item.querySelector('encoded')?.textContent || item.querySelector('description')?.textContent || '';
            const enclosure = item.querySelector('enclosure')?.getAttribute('url') || '';

            return {
              title,
              link,
              pubDate,
              content,
              description: getExcerpt(content, 180),
              thumbnail: enclosure
            };
          });

          if (items.length > 0) {
            setPosts(items);
            setLastRefreshed(new Date());
          } else {
            throw new Error('No items found in feed');
          }
        } else {
          throw new Error('Unable to parse RSS feed from Substack');
        }
      }
    } catch (err) {
      console.error('Error fetching Substack feed:', err);
      setError('Could not load Substack articles automatically. Please check your connection or visit Substack directly.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubstackPosts();
  }, []);

  const filteredPosts = posts.filter(post => {
    const q = searchQuery.toLowerCase();
    const titleMatch = post.title?.toLowerCase().includes(q);
    const descMatch = (post.description || post.content)?.toLowerCase().includes(q);
    return titleMatch || descMatch;
  });

  return (
    <section className="writing-section" id="writing">
      <div className="container">

        {/* Hero Header */}
        <div className="writing-header">
          <div className="writing-badge-wrapper">
            <span className="writing-sync-badge">
              <Sparkles size={14} className="badge-sparkle" /> Live Substack Sync
            </span>
          </div>

          <h1 className="writing-title">Writing & Essays</h1>
          
          <p className="writing-subtitle">
            Reflections on design, tech, self-growth, and life. 
            Articles published on my Substack automatically sync here in real time.
          </p>

          <div className="writing-cta-group">
            <a 
              href={`${SUBSTACK_URL}/subscribe`}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary substack-btn"
            >
              <Feather size={16} /> Subscribe on Substack <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Search & Meta Bar */}
        <div className="writing-controls">
          <div className="writing-search-box">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search essays by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="writing-search-input"
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
          </div>

          {lastRefreshed && (
            <div className="writing-last-updated">
              Last synced: {formatDate(lastRefreshed)}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && posts.length === 0 && (
          <div className="writing-grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="writing-card skeleton-card">
                <div className="skeleton-thumb"></div>
                <div className="skeleton-body">
                  <div className="skeleton-line short"></div>
                  <div className="skeleton-line title"></div>
                  <div className="skeleton-line text"></div>
                  <div className="skeleton-line text"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && posts.length === 0 && (
          <div className="writing-error-box">
            <BookOpen size={36} />
            <h3>Unable to sync feed</h3>
            <p>{error}</p>
            <div className="error-actions">
              <button onClick={fetchSubstackPosts} className="btn btn-secondary">
                Try Again
              </button>
              <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Read directly on Substack <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}

        {/* Posts Grid */}
        {!loading && filteredPosts.length > 0 && (
          <div className="writing-grid">
            {filteredPosts.map((post, idx) => {
              const thumbnail = post.thumbnail || post.enclosure?.link;
              const readTime = calculateReadTime(post.content || post.description);
              const formattedDate = formatDate(post.pubDate);
              const excerpt = getExcerpt(post.description || post.content);

              return (
                <article key={post.guid || post.link || idx} className="writing-card">
                  {thumbnail && (
                    <div className="writing-card-image-wrap">
                      <img src={thumbnail} alt={post.title} className="writing-card-image" loading="lazy" />
                    </div>
                  )}

                  <div className="writing-card-content">
                    <div className="writing-card-meta">
                      <span className="meta-item">
                        <Calendar size={13} /> {formattedDate}
                      </span>
                      <span className="meta-dot">•</span>
                      <span className="meta-item">
                        <Clock size={13} /> {readTime}
                      </span>
                    </div>

                    <h2 className="writing-card-title">
                      <a href={post.link} target="_blank" rel="noopener noreferrer">
                        {post.title}
                      </a>
                    </h2>

                    <p className="writing-card-excerpt">
                      {excerpt}
                    </p>

                    <div className="writing-card-footer">
                      <button 
                        onClick={() => setSelectedPost(post)} 
                        className="quick-read-link"
                      >
                        <BookOpen size={14} /> Quick Preview
                      </button>

                      <a 
                        href={post.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="read-substack-link"
                      >
                        Read on Substack <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Empty Search Result */}
        {!loading && posts.length > 0 && filteredPosts.length === 0 && (
          <div className="writing-empty-box">
            <p>No articles matched your search query "<strong>{searchQuery}</strong>".</p>
            <button onClick={() => setSearchQuery('')} className="btn btn-secondary">
              Clear Search
            </button>
          </div>
        )}

        {/* Footer Substack Banner */}
        <div className="writing-footer-banner">
          <div className="banner-content">
            <Feather size={28} className="banner-icon" />
            <div>
              <h3>Never miss an essay</h3>
              <p>Subscribe to receive new posts directly in your inbox whenever I publish on Substack.</p>
            </div>
          </div>
          <a 
            href={`${SUBSTACK_URL}/subscribe`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
          >
            Subscribe to {SUBSTACK_USERNAME} <ExternalLink size={14} />
          </a>
        </div>

      </div>

      {/* Inline Article Preview Modal */}
      {selectedPost && (
        <div className="article-modal-backdrop" onClick={() => setSelectedPost(null)}>
          <div className="article-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="article-modal-header">
              <div className="article-modal-meta">
                <span>{formatDate(selectedPost.pubDate)}</span>
                <span>•</span>
                <span>{calculateReadTime(selectedPost.content || selectedPost.description)}</span>
              </div>
              <button className="article-modal-close" onClick={() => setSelectedPost(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <div className="article-modal-body">
              <h1 className="article-modal-title">{selectedPost.title}</h1>
              
              {selectedPost.content ? (
                <div 
                  className="article-modal-text" 
                  dangerouslySetInnerHTML={{ __html: selectedPost.content }} 
                />
              ) : (
                <p className="article-modal-text">{selectedPost.description}</p>
              )}
            </div>

            <div className="article-modal-footer">
              <a 
                href={selectedPost.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Join discussion on Substack <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
