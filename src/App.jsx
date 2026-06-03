import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./components/AboutPage.jsx";
import ContactPage from "./components/ContactPage.jsx";
import WritePage from "./pages/WritePage.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import EditPage from "./pages/EditPage.jsx";

// All navigation is handled by react-router-dom. The Layout renders the shared
// top bar and an <Outlet /> where the matched page below is rendered.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="write" element={<WritePage />} />
        <Route path="article/:id" element={<ArticlePage />} />
        <Route path="article/:id/edit" element={<EditPage />} />
        {/* Unknown paths fall back to the article list. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
