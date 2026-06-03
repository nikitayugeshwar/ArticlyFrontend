import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getArticle, updateArticle } from "../api.js";
import ArticleForm from "../components/ArticleForm.jsx";

// Edit an existing article identified by the :id route param.
export default function EditPage() {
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

  async function handleUpdate(data) {
    try {
      await updateArticle(id, data);
      navigate(`/article/${id}`);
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
      <h2 className="page-title">Edit article</h2>
      {article && (
        <ArticleForm
          initial={article}
          onSubmit={handleUpdate}
          onCancel={() => navigate(`/article/${id}`)}
          submitLabel="Save changes"
        />
      )}
    </main>
  );
}
