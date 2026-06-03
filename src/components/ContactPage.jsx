import { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialForm = {
  name: "",
  email: "",
  topic: "General support",
  message: "",
};

const contactChannels = [
  {
    label: "Editorial support",
    title: "Need help publishing a story?",
    description:
      "Reach out for help with drafts, categories, formatting, or article updates.",
    actionLabel: "support@articly.com",
    actionHref: "mailto:support@articly.com",
  },
  {
    label: "Partnerships",
    title: "Collaborate with the team",
    description:
      "Talk to us about guest writing, product partnerships, or sponsored content.",
    actionLabel: "partners@articly.com",
    actionHref: "mailto:partners@articly.com",
  },
  {
    label: "Press desk",
    title: "Media and launch questions",
    description:
      "If you are covering Articly or need a quick quote, we can point you to the right person.",
    actionLabel: "press@articly.com",
    actionHref: "mailto:press@articly.com",
  },
  {
    label: "Community",
    title: "Feedback from readers and writers",
    description:
      "Send feature requests, report bugs, or share what would make publishing easier.",
    actionLabel: "community@articly.com",
    actionHref: "mailto:community@articly.com",
  },
];

const faqItems = [
  {
    question: "How quickly do you reply?",
    answer:
      "Most messages get a response within one business day, and urgent publishing issues are prioritized first.",
  },
  {
    question: "Can I pitch a feature idea?",
    answer:
      "Yes. The contact form is a good place to describe the problem you are solving and how often it comes up.",
  },
  {
    question: "Do you help with article formatting?",
    answer:
      "Yes. We can help with titles, categories, content cleanup, and general publishing flow questions.",
  },
];

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));

    if (status.type) {
      setStatus({ type: "", message: "" });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        message: "Please add your name, email address, and a short message.",
      });
      return;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailIsValid) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address so the team can reply.",
      });
      return;
    }

    setStatus({
      type: "success",
      message:
        "Thanks for reaching out. Your form has been captured in the frontend and is ready for backend delivery wiring.",
    });
    setForm(initialForm);
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <div className="contact-hero-copy">
            <span className="badge contact-badge">Contact us</span>
            <h2>Let&apos;s make publishing feel human.</h2>
            <p>
              Whether you are reporting a bug, pitching a feature, or asking for
              editorial help, the Articly team is here to support the next step.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn ghost-light"
                onClick={() => navigate("/")}
              >
                Browse articles
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => navigate("/write")}
              >
                Write with us
              </button>
            </div>
          </div>

          <aside className="card contact-hero-panel">
            <p className="contact-panel-label">Support snapshot</p>
            <h3>Fast answers for writers, editors, and partners</h3>

            <div className="contact-stats">
              <div>
                <strong>&lt; 1 business day</strong>
                <span>Average response time</span>
              </div>
              <div>
                <strong>4 contact lanes</strong>
                <span>Support, community, press, and partnerships</span>
              </div>
              <div>
                <strong>Mon to Fri</strong>
                <span>Live triage from 9:00 AM to 6:00 PM</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="container contact-layout">
        <div className="contact-info-stack">
          <div className="contact-section-heading">
            <p className="section-kicker">How to reach us</p>
            <h3>Choose the lane that matches your question</h3>
            <p className="section-copy">
              Each path lands with the team most likely to help quickly, so you
              are not bounced around.
            </p>
          </div>

          <div className="contact-cards">
            {contactChannels.map((channel) => (
              <article key={channel.title} className="card contact-card">
                <p className="contact-card-label">{channel.label}</p>
                <h4>{channel.title}</h4>
                <p>{channel.description}</p>
                <a href={channel.actionHref}>{channel.actionLabel}</a>
              </article>
            ))}
          </div>

          <article className="card contact-note">
            <p className="contact-card-label">Office hours</p>
            <h4>Weekday support with clear next steps</h4>
            <p>
              Share screenshots, links, or article titles in your message if the
              request is tied to a specific post. That helps us resolve issues
              faster and with less back and forth.
            </p>
          </article>
        </div>

        <aside className="card form contact-form-card">
          <div className="contact-form-head">
            <p className="section-kicker">Send a message</p>
            <h3>Tell us what you need</h3>
            <p className="section-copy">
              The form validates in the frontend and is ready to connect to an
              API endpoint whenever you want submission handling.
            </p>
          </div>

          {status.message && (
            <p className={`status-banner ${status.type}`} aria-live="polite">
              {status.message}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row">
              <label>
                Name *
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </label>

              <label>
                Email *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label>
              Topic
              <select name="topic" value={form.topic} onChange={handleChange}>
                <option>General support</option>
                <option>Editorial help</option>
                <option>Bug report</option>
                <option>Partnerships</option>
                <option>Press inquiry</option>
              </select>
            </label>

            <label>
              Message *
              <textarea
                rows={8}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a little about your request..."
              />
            </label>

            <div className="actions">
              <button type="submit" className="btn primary">
                Send message
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setForm(initialForm);
                  setStatus({ type: "", message: "" });
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </aside>
      </section>

      <section className="container contact-faq">
        <div className="contact-section-heading">
          <p className="section-kicker">Quick answers</p>
          <h3>Questions we hear a lot</h3>
        </div>

        <div className="faq-grid">
          {faqItems.map((item) => (
            <article key={item.question} className="card faq-item">
              <h4>{item.question}</h4>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
