import { useState } from "react";

// Form used for both creating and editing an article.
// `initial` pre-fills the fields (used when editing).
export default function ArticleForm({ initial, onSubmit, onCancel, submitLabel }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [category, setCategory] = useState(initial?.category || "");
  const [author, setAuthor] = useState(initial?.author || "");
  const [content, setContent] = useState(initial?.content || "");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }
    setError("");
    onSubmit({
      title: title.trim(),
      category: category.trim() || "General",
      author: author.trim() || "Anonymous",
      content: content.trim(),
    });
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}

      <label>
        Title *
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="An interesting headline..."
        />
      </label>

      <div className="row">
        <label>
          Category
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="weather, news, dogs, stocks..."
          />
        </label>

        <label>
          Author
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
          />
        </label>
      </div>

      <label>
        Content *
        <textarea
          rows={10}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your article here..."
        />
      </label>

      <div className="actions">
        <button type="submit" className="btn primary">
          {submitLabel || "Publish"}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
