// ============================================================
// Landing Page — Hero, Features, How It Works, CTA
// ============================================================

export function renderLanding() {
  return `
    <div class="landing-page">
      <!-- Navigation -->
      <nav class="landing-nav">
        <div class="landing-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#gLogo)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <defs><linearGradient id="gLogo" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient></defs>
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          UniPortal
        </div>
        <div class="landing-nav-links">
          <a href="#features-section">Features</a>
          <a href="#how-it-works-section">How it Works</a>
          <a data-nav="login">For Recruiters</a>
          <a href="#footer-section">Contact</a>
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-primary btn-sm" data-nav="login" id="get-started-btn">Get Started →</button>
        </div>
      </nav>

      <!-- Hero -->
      <section class="landing-hero">
        <div class="hero-badge">
          🚀 AI-HACK-16 — Powered by NLP + Blockchain
        </div>
        <h1 class="hero-title">
          Bridge the Gap Between<br/>
          <span class="gradient-text">Academia & Industry</span>
        </h1>
        <p class="hero-subtitle">
          A centralized, blockchain-verified portal combining NLP-driven internship matching,
          skill-gap analysis, and verifiable project portfolios — all in one intelligent platform.
        </p>
        <div class="hero-cta">
          <button class="btn btn-primary btn-lg" data-nav="login" id="hero-cta-primary">
            🎓 Student Login / Register
          </button>
          <button class="btn btn-secondary btn-lg" data-nav="login" id="hero-cta-recruiter">
            🏢 Recruiter Login / Register
          </button>
        </div>
        <div class="hero-stats">
          <div style="text-align:center">
            <div class="hero-stat-value counter" data-target="50000">0</div>
            <div class="hero-stat-label">Active Students</div>
          </div>
          <div style="color:var(--c-border);font-size:24px;user-select:none">|</div>
          <div style="text-align:center">
            <div class="hero-stat-value counter" data-target="12000">0</div>
            <div class="hero-stat-label">Internship Listings</div>
          </div>
          <div style="color:var(--c-border);font-size:24px;user-select:none">|</div>
          <div style="text-align:center">
            <div class="hero-stat-value counter" data-target="3400">0</div>
            <div class="hero-stat-label">Verified Projects</div>
          </div>
          <div style="color:var(--c-border);font-size:24px;user-select:none">|</div>
          <div style="text-align:center">
            <div class="hero-stat-value counter" data-target="870">0</div>
            <div class="hero-stat-label">Industry Mentors</div>
          </div>
        </div>

        <!-- Floating Cards -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;max-width:960px;margin:60px auto 0">
          <div class="card card-gradient fade-in float-anim" style="animation-delay:0.1s">
            <div style="font-size:11px;color:var(--t-muted);margin-bottom:6px">🎯 AI MATCH SCORE</div>
            <div style="font-size:32px;font-weight:800;color:#34d399;font-family:var(--f-display)">94%</div>
            <div style="font-size:12px;color:var(--t-secondary)">Google SDE Intern</div>
            <div class="progress-bar mt-2"><div class="progress-fill" style="width:94%"></div></div>
          </div>
          <div class="card fade-in float-anim" style="background:linear-gradient(135deg,rgba(56,189,248,0.1) 0%,rgba(99,102,241,0.06) 100%);border:1px solid rgba(56,189,248,0.2);animation-delay:0.2s">
            <div style="font-size:11px;color:var(--t-muted);margin-bottom:6px">📊 SKILL GAP ANALYSIS</div>
            <div style="font-size:13px;font-weight:600;color:var(--t-primary);margin-bottom:6px">System Design</div>
            <div class="progress-bar"><div class="progress-fill" style="width:45%;background:linear-gradient(90deg,#f59e0b,#f43f5e)"></div></div>
            <div style="font-size:11px;color:var(--c-amber);margin-top:6px">Gap detected · 3 courses recommended</div>
          </div>
          <div class="blockchain-card fade-in" style="animation-delay:0.3s">
            <div class="verified-badge" style="margin-bottom:8px">Blockchain Verified</div>
            <div style="font-size:13px;font-weight:600;margin-bottom:4px">Smart Traffic AI Project</div>
            <div class="chain-hash">0xa3f4b2c1...e8f5</div>
            <div style="font-size:11px;color:var(--t-muted);margin-top:6px">Your contribution: 38% · Immutable</div>
          </div>
          <div class="card card-gradient fade-in float-anim" style="animation-delay:0.4s">
            <div style="font-size:11px;color:var(--t-muted);margin-bottom:6px">📬 NEW NOTIFICATION</div>
            <div style="font-size:13px;font-weight:600;color:var(--t-primary)">Google shortlisted you! 🎉</div>
            <div style="font-size:11px;color:var(--c-emerald);margin-top:4px">Interview Round 1 — Apr 15</div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="features-section" id="features-section">
        <div style="text-align:center;margin-bottom:48px">
          <h2 style="font-size:36px;font-weight:800;margin-bottom:12px">Everything You Need to<br/><span class="gradient-text">Launch Your Career</span></h2>
          <p style="color:var(--t-secondary);font-size:16px;max-width:500px;margin:0 auto">One platform for intelligent matching, skill building, and verified credentials</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon stat-icon-primary">🧠</div>
            <h3 class="feature-title">NLP-Driven Skill Matching</h3>
            <p class="feature-desc">Our AI parses your resume against thousands of JDs to compute hyper-personalized match scores and identify exact skill gaps.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon stat-icon-teal">⛓️</div>
            <h3 class="feature-title">Blockchain-Verified Portfolios</h3>
            <p class="feature-desc">Every project contribution is hashed and stored on-chain, giving recruiters tamper-proof proof of your individual work in group projects.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon stat-icon-amber">📋</div>
            <h3 class="feature-title">End-to-End Application Tracking</h3>
            <p class="feature-desc">Visual Kanban board tracks every application milestone from submission to offer, with automated reminders and document management.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon stat-icon-emerald">🤝</div>
            <h3 class="feature-title">Industry Mentor Network</h3>
            <p class="feature-desc">Connect with top engineers and researchers at Google, Microsoft, Adobe and more. Get guidance on projects and career navigation.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon stat-icon-rose">🏛️</div>
            <h3 class="feature-title">Co-Sponsored Academic Projects</h3>
            <p class="feature-desc">Discover real-world problems co-sponsored by industry partners, giving academic projects immediate commercial relevance.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon stat-icon-sky">🎯</div>
            <h3 class="feature-title">Skill Gap Roadmap</h3>
            <p class="feature-desc">Visual radar charts comparing your current skills to target roles, with curated course recommendations to close every gap.</p>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="how-it-works" style="text-align:center" id="how-it-works-section">
        <h2 style="font-size:36px;font-weight:800;margin-bottom:8px">How It Works</h2>
        <p style="color:var(--t-secondary);font-size:16px">Four simple steps to your dream internship</p>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-num">1</div>
            <h4 class="step-title">Upload Resume</h4>
            <p class="step-desc">Our NLP engine parses your resume and builds a rich skill profile automatically.</p>
          </div>
          <div class="step-card">
            <div class="step-num">2</div>
            <h4 class="step-title">Get AI Matches</h4>
            <p class="step-desc">Receive personalized match scores against thousands of internships and research positions.</p>
          </div>
          <div class="step-card">
            <div class="step-num">3</div>
            <h4 class="step-title">Build & Verify</h4>
            <p class="step-desc">Complete academic projects with blockchain-verified contribution tracking.</p>
          </div>
          <div class="step-card">
            <div class="step-num">4</div>
            <h4 class="step-title">Land the Offer</h4>
            <p class="step-desc">Track applications, connect with mentors, and secure your placement with a verified portfolio.</p>
          </div>
        </div>
      </section>

      <!-- CTA Banner -->
      <section style="padding:64px 40px;background:var(--c-bg-2);text-align:center">
        <div style="max-width:600px;margin:0 auto">
          <h2 style="font-size:32px;font-weight:800;margin-bottom:16px">Ready to Accelerate<br/><span class="gradient-text">Your Academic-to-Industry Journey?</span></h2>
          <p style="color:var(--t-secondary);margin-bottom:32px">Join 50,000+ students already using UniPortal to land top internships with verified, AI-matched profiles.</p>
          <button class="btn btn-primary btn-lg" data-nav="login" style="margin:0 auto">Start Free — No Credit Card Needed →</button>
        </div>
      </section>

      <!-- Footer -->
      <footer id="footer-section" style="padding:40px;border-top:1px solid var(--c-border);display:flex;justify-content:space-between;align-items:center;color:var(--t-muted);font-size:13px">
        <div style="display:flex;align-items:center;gap:10px;font-weight:600;color:var(--t-secondary)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          UniPortal · AI-HACK-16
        </div>
        <div>© 2026 UniPortal · Built for AI-HACK-16 Hackathon</div>
        <div style="display:flex;gap:20px">
          <span>Privacy</span><span>Terms</span><span>API</span>
        </div>
      </footer>
    </div>
  `;
}
