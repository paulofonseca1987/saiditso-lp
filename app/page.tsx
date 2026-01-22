export default function Home() {
  return (
    <main className="main">
      <section className="hero">
        <div className="logo-container">
          <svg className="logo" width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 28C10 15.85 19.85 6 32 6H78C90.15 6 100 15.85 100 28V48C100 60.15 90.15 70 78 70H55L30 90V70H32C19.85 70 10 60.15 10 48V28Z" fill="#1a1a1a" stroke="#27272a" strokeWidth="1"/>
            <circle cx="38" cy="38" r="5" fill="#666"/>
            <circle cx="55" cy="38" r="5" fill="#666"/>
            <circle cx="72" cy="38" r="5" fill="#666"/>
            <circle cx="90" cy="62" r="18" fill="#22c55e"/>
            <path d="M82 62L88 68L100 56" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h1 className="tagline">
          They said it.<br />
          <span className="tagline-accent">Now prove it.</span>
        </h1>

        <p className="subtitle">
          Conversation insurance for professionals. Aggregate all your messages,
          build relationship context, and generate verifiable proof of what was said.
        </p>

        <div className="features">
          <div className="feature">
            <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>Unified messaging</span>
          </div>
          <div className="feature">
            <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Personal CRM</span>
          </div>
          <div className="feature">
            <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span>Verifiable proofs</span>
          </div>
          <div className="feature">
            <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>Privacy-first</span>
          </div>
        </div>

        <div className="cta-section">
          <form className="email-form" action="https://formspree.io/f/mojjgzjn" method="POST">
            <input
              type="email"
              name="email"
              className="email-input"
              placeholder="Enter your email"
              required
            />
            <button type="submit" className="cta-button">
              Join Waitlist
            </button>
          </form>
          <p className="cta-note">Be the first to know when we launch.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <a
            href="https://x.com/paulofonseca"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            @paulofonseca
          </a>
          <span className="footer-link">saidit.so</span>
        </div>
      </footer>
    </main>
  )
}
