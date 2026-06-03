import { useEffect, useState } from "react";
import { getArticles } from "../api.js";
import ArticleCard from "../components/ArticleCard.jsx";

// Landing page: browse and search all articles.
export default function HomePage() {
  const [articles, setArticles] = useState([]);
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

  return (
    <>
      {error && <p className="error container">{error}</p>}

      <section className="hero">
        <h2>Share your story with the world</h2>
        <p>
          Post an article about anything — weather, news, dogs, education, the
          stock market. Then browse and search what everyone else is writing.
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
          <p className="empty">No articles found. Be the first to write one!</p>
        ) : (
          <div className="grid">
            {articles.map((a) => (
              <ArticleCard key={a._id} article={a} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
