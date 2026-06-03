import { useEffect, useState } from "react";
import {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} from "./api.js";
import ArticleForm from "./components/ArticleForm.jsx";
import ArticleCard from "./components/ArticleCard.jsx";

// The whole app is a simple state machine with four "views":
//   list   → browse + search all articles
//   view   → read one article
//   create → write a new article
//   edit   → edit an existing article
export default function App() {
  const [view, setView] = useState("list");
  const [articles, setArticles] = useState([]);
  const [active, setActive] = useState(null); // the article being viewed/edited
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load the article list (optionally filtered by the search box).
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

  // Load once on first render.
  useEffect(() => {
    loadArticles();
  }, []);

  function handleSearch(e) {
    e.preventDefault();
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
    if (!window.confirm("Delete this article? This cannot be undone.")) return;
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
    <div className="app">
      <header className="topbar">
        <h1 className="logo" onClick={() => setView("list")}>
          📝 Articly
        </h1>
        <button className="btn primary" onClick={() => setView("create")}>
          + Write article
        </button>
      </header>

      {error && <p className="error container">{error}</p>}

      {/* LIST VIEW */}
      {view === "list" && (
        <>
          <section className="hero">
            <h2>Share your story with the world</h2>
            <p>
              Post an article about anything — weather, news, dogs, education,
              the stock market. Then browse and search what everyone else is
              writing.
            </p>
          </section>
          <main className="container">
            <form className="search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search articles by title, category, author or text..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
                {articles.map((a) => (
                  <ArticleCard key={a._id} article={a} onOpen={openArticle} />
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {/* SINGLE ARTICLE VIEW */}
      {view === "view" && active && (
        <main className="container">
          <button className="btn link" onClick={() => setView("list")}>
            ← Back to articles
          </button>
          <article className="card full-article">
            <span className="badge">{active.category}</span>
            <h2>{active.title}</h2>
            <p className="meta">
              By {active.author} ·{" "}
              {new Date(active.createdAt).toLocaleString()}
            </p>
            <div className="body">{active.content}</div>
            <div className="actions">
              <button
                className="btn"
                onClick={() => setView("edit")}
              >
                Edit
              </button>
              <button
                className="btn danger"
                onClick={() => handleDelete(active._id)}
              >
                Delete
              </button>
            </div>
          </article>
        </main>
      )}

      {/* CREATE VIEW */}
      {view === "create" && (
        <main className="container">
          <h2 className="page-title">Write a new article</h2>
          <ArticleForm
            onSubmit={handleCreate}
            onCancel={() => setView("list")}
            submitLabel="Publish"
          />
        </main>
      )}

      {/* EDIT VIEW */}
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
    </div>
  );
}
