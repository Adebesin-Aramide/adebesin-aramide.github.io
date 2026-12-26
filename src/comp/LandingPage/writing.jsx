import { Link } from "react-router-dom"
import { WritingSection } from "../../assets/styles"
import { blogPosts } from "../../pages/blog"

const latest = blogPosts.slice(0, 3)

const Writing = () => {
  return (
    <WritingSection id="writing">
      <h1>Writing</h1>

      <div className="writing-grid">
        {latest.map((post) => (
          <article key={post.id} className="writing-card">
            <div className="writing-meta">
              <span className="writing-date">{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            {post.links && post.links[0] && (
              <a href={post.links[0].url} target="_blank" rel="noopener noreferrer">
                {post.links[0].text || "Read post"} <span aria-hidden="true">→</span>
              </a>
            )}
          </article>
        ))}
      </div>

      <div className="show-more-wrap">
        <Link to="/blog" className="show-more">
          View all {blogPosts.length} posts <span aria-hidden="true">→</span>
        </Link>
      </div>
    </WritingSection>
  )
}

export default Writing