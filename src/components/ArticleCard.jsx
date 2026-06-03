import { Link } from "react-router-dom";

// Compact preview of an article in the list view. Links to the full article.
export default function ArticleCard({ article }) {
  const date = new Date(article.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Short preview of the body text.
  const preview =
    article.content.length > 160
      ? article.content.slice(0, 160) + "…"
      : article.content;

  return (
    <Link to={`/article/${article._id}`} className="card article-card">
      <span className="badge">{article.category}</span>
      <h3>{article.title}</h3>
      <p className="preview">{preview}</p>
      <p className="meta">
        By {article.author} · {date}
      </p>
    </Link>
  );
}
