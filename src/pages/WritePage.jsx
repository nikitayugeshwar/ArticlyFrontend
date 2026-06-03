import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createArticle } from "../api.js";
import ArticleForm from "../components/ArticleForm.jsx";

// Create a brand new article, then jump to it on success.
export default function WritePage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleCreate(data) {
    try {
      const created = await createArticle(data);
      navigate(`/article/${created._id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      {error && <p className="error">{error}</p>}
      <h2 className="page-title">Write a new article</h2>
      <ArticleForm
        onSubmit={handleCreate}
        onCancel={() => navigate("/")}
        submitLabel="Publish"
      />
    </main>
  );
}
