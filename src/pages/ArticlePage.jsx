import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getArticle, deleteArticle } from "../api.js";

// Read a single article, identified by the :id route param.
export default function ArticlePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getArticle(id)
      .then((data) => {
        if (!cancelled) setArticle(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    if (!window.confirm("Delete this article? This cannot be undone.")) return;
    try {
      await deleteArticle(id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <main className="container">
        <div className="spinner" />
      </main>
    );
  }

  return (
    <main className="container">
      {error && <p className="error">{error}</p>}

      <Link to="/" className="btn link">
        ← Back to articles
      </Link>

      {article && (
        <article className="card full-article">
          <span className="badge">{article.category}</span>
          <h2>{article.title}</h2>
          <p className="meta">
            By {article.author} ·{" "}
            {new Date(article.createdAt).toLocaleString()}
          </p>
          <div className="body">{article.content}</div>
          <div className="actions">
            <Link to={`/article/${article._id}/edit`} className="btn">
              Edit
            </Link>
            <button className="btn danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </article>
      )}
    </main>
  );
}
