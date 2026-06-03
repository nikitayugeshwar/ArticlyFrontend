import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} from "../api.js";
import ArticleForm from "./ArticleForm.jsx";
import ArticleCard from "./ArticleCard.jsx";

export default function ArticlesPage({ composeSignal, onOpenContact }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [view, setView] = useState("list");
  const [articles, setArticles] = useState([]);
  const [active, setActive] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadArticles(term = "") {
    setLoading(true);
    setError("");
    try {
      const data = await getArticles(term);
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    if (composeSignal > 0) {
      setError("");
      setView("create");
    }
  }, [composeSignal]);

  useEffect(() => {
    if (location.state?.view !== "create") {
      return;
    }

    setError("");
    setView("create");
    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate]);

  function goToList() {
    setError("");
    setActive(null);
    setView("list");
  }

  function goToCreate() {
    setError("");
    setView("create");
  }

  function handleSearch(event) {
    event.preventDefault();
    loadArticles(search);
  }

  async function openArticle(id) {
    setError("");
    try {
      const data = await getArticle(id);
      setActive(data);
      setView("view");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreate(data) {
    try {
      await createArticle(data);
      setView("list");
      loadArticles(search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(data) {
    try {
      const updated = await updateArticle(active._id, data);
      setActive(updated);
      setView("view");
      loadArticles(search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this article? This cannot be undone.")) {
      return;
    }

    try {
      await deleteArticle(id);
      setView("list");
      setActive(null);
      loadArticles(search);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      {error && <p className="error container">{error}</p>}

      {view === "list" && (
        <>
          <section className="hero">
            <div className="hero-copy">
              <h2>Share your story with the world</h2>
              <p>
                Post an article about anything - weather, news, dogs,
                education, or the stock market. Then browse and search what
                everyone else is writing.
              </p>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn ghost-light"
                onClick={onOpenContact}
              >
                Contact us
              </button>
              <button type="button" className="btn primary" onClick={goToCreate}>
                Start writing
              </button>
            </div>
          </section>

          <main className="container">
            <form className="search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search articles by title, category, author or text..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button className="btn primary" type="submit">
                Search
              </button>
              {search && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setSearch("");
                    loadArticles("");
                  }}
                >
                  Clear
                </button>
              )}
            </form>

            {loading ? (
              <div className="spinner" />
            ) : articles.length === 0 ? (
              <p className="empty">
                No articles found. Be the first to write one!
              </p>
            ) : (
              <div className="grid">
                {articles.map((article) => (
                  <ArticleCard
                    key={article._id}
                    article={article}
                    onOpen={openArticle}
                  />
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {view === "view" && active && (
        <main className="container">
          <button type="button" className="btn link" onClick={goToList}>
            Back to articles
          </button>

          <article className="card full-article">
            <span className="badge">{active.category}</span>
            <h2>{active.title}</h2>
            <p className="meta">
              By {active.author} · {new Date(active.createdAt).toLocaleString()}
            </p>
            <div className="body">{active.content}</div>

            <div className="actions">
              <button
                type="button"
                className="btn"
                onClick={() => setView("edit")}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn danger"
                onClick={() => handleDelete(active._id)}
              >
                Delete
              </button>
            </div>
          </article>
        </main>
      )}

      {view === "create" && (
        <main className="container">
          <h2 className="page-title">Write a new article</h2>
          <ArticleForm
            onSubmit={handleCreate}
            onCancel={goToList}
            submitLabel="Publish"
          />
        </main>
      )}

      {view === "edit" && active && (
        <main className="container">
          <h2 className="page-title">Edit article</h2>
          <ArticleForm
            initial={active}
            onSubmit={handleUpdate}
            onCancel={() => setView("view")}
            submitLabel="Save changes"
          />
        </main>
      )}
    </>
  );
}
