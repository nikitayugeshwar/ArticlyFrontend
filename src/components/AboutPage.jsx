// About Us page. All content here is static for now — values, stats, team and
// timeline are hard-coded and can later be swapped for data from the API.
import { Link } from "react-router-dom";

const STATS = [
  { value: "12K+", label: "Articles published" },
  { value: "4.5K", label: "Active writers" },
  { value: "180+", label: "Countries reached" },
  { value: "99.9%", label: "Uptime" },
];

const VALUES = [
  {
    icon: "✍️",
    title: "Anyone can write",
    text: "No gatekeepers, no approval queues. If you have a story — weather, news, dogs, the stock market — it deserves a place.",
  },
  {
    icon: "🌍",
    title: "Open to the world",
    text: "Every article is searchable and free to read. Knowledge feels better when it travels.",
  },
  {
    icon: "⚡",
    title: "Fast & simple",
    text: "A clean editor, instant publishing, and a reading experience that gets out of your way.",
  },
  {
    icon: "🤝",
    title: "Built on trust",
    text: "We keep things honest and human. Your words stay yours, and your readers always come first.",
  },
];

const TEAM = [
  { name: "Ava Mitchell", role: "Founder & CEO", emoji: "👩‍💼" },
  { name: "Liam Carter", role: "Head of Engineering", emoji: "👨‍💻" },
  { name: "Sofia Rossi", role: "Lead Designer", emoji: "🎨" },
  { name: "Noah Kim", role: "Community Lead", emoji: "🌟" },
];

const TIMELINE = [
  { year: "2021", text: "Articly starts as a weekend project to share local news." },
  { year: "2022", text: "We open up to writers everywhere and cross 1,000 articles." },
  { year: "2023", text: "Search, categories and a fresh new editor arrive." },
  { year: "2024", text: "The community grows past 100,000 readers a month." },
];

export default function AboutPage() {
  return (
    <div className="about">
      {/* Hero */}
      <section className="hero about-hero">
        <span className="about-eyebrow">About Articly</span>
        <h2>Stories worth sharing, from people worth hearing</h2>
        <p>
          Articly is a home for everyday writers. We believe a good story
          shouldn&apos;t need a press pass — just something to say and the
          space to say it.
        </p>
      </section>

      <main className="container">
        {/* Stats */}
        <section className="about-stats">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card card">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </section>

        {/* Mission */}
        <section className="about-section">
          <span className="about-tag">Our mission</span>
          <h3 className="about-heading">
            Give everyone a simple, beautiful place to publish.
          </h3>
          <p className="about-lead">
            The internet made it possible for anyone to write — but most
            platforms still feel cluttered, locked down, or built for
            advertisers instead of readers. We&apos;re building the opposite: a
            calm, fast, open space where the words come first and publishing
            takes seconds.
          </p>
        </section>

        {/* Values */}
        <section className="about-section">
          <span className="about-tag">What we stand for</span>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div key={v.title} className="value-card card">
                <span className="value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="about-section">
          <span className="about-tag">Our journey</span>
          <ol className="timeline">
            {TIMELINE.map((t) => (
              <li key={t.year} className="timeline-item">
                <span className="timeline-year">{t.year}</span>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Team */}
        <section className="about-section">
          <span className="about-tag">The people behind it</span>
          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.name} className="team-card card">
                <span className="team-avatar">{m.emoji}</span>
                <h4>{m.name}</h4>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="about-cta">
          <h3>Ready to share your story?</h3>
          <p>Join thousands of writers and publish your first article today.</p>
          <div className="about-cta-actions">
            <Link to="/write" className="btn primary">
              ✍️ Start writing
            </Link>
            <Link to="/" className="btn ghost">
              Browse articles
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
