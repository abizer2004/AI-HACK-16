// ============================================================
// Registration Page — Student & Recruiter registration
// ============================================================
import { registerStudent, registerRecruiter } from '../auth.js';
import { navigate } from '../app.js';

export function renderRegister(role = 'student') {
  const isStudent = role === 'student';

  return `
    <div class="auth-page">
      <div class="auth-bg-effects">
        <div class="auth-orb auth-orb-1"></div>
        <div class="auth-orb auth-orb-2"></div>
        <div class="auth-orb auth-orb-3"></div>
      </div>

      <div class="auth-container fade-in">
        <!-- Left branding panel -->
        <div class="auth-branding">
          <div class="auth-brand-content">
            <div class="landing-logo" style="margin-bottom:32px;font-size:24px;justify-content:center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#gLogoR)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <defs><linearGradient id="gLogoR" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient></defs>
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              UniPortal
            </div>
            <h2 class="auth-brand-title">
              ${isStudent ? 'Start Your Journey to<br/><span class="gradient-text">Dream Internships</span>' : 'Find the Best<br/><span class="gradient-text">Verified Talent</span>'}
            </h2>
            <p class="auth-brand-desc">
              ${isStudent
                ? 'Join 50,000+ students using AI-powered matching and blockchain-verified portfolios to land top internships.'
                : 'Access AI-ranked applicants with blockchain-verified project contributions. No more fake resumes.'}
            </p>
            
            <div class="auth-features">
              ${isStudent ? `
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">🎯</span>
                  <div>
                    <div class="auth-feature-title">AI Match Score</div>
                    <div class="auth-feature-desc">Get personalized opportunity matches up to 95%</div>
                  </div>
                </div>
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">📊</span>
                  <div>
                    <div class="auth-feature-title">Skill Roadmaps</div>
                    <div class="auth-feature-desc">Visual gap analysis to close every weakness</div>
                  </div>
                </div>
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">🤝</span>
                  <div>
                    <div class="auth-feature-title">Industry Mentors</div>
                    <div class="auth-feature-desc">Connect with Google, Microsoft, Adobe professionals</div>
                  </div>
                </div>
              ` : `
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">🤖</span>
                  <div>
                    <div class="auth-feature-title">AI-Ranked Applicants</div>
                    <div class="auth-feature-desc">NLP matches candidates to your job descriptions</div>
                  </div>
                </div>
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">⛓️</span>
                  <div>
                    <div class="auth-feature-title">Verified Portfolios</div>
                    <div class="auth-feature-desc">Blockchain-proven project contributions</div>
                  </div>
                </div>
                <div class="auth-feature-item">
                  <span class="auth-feature-icon">📋</span>
                  <div>
                    <div class="auth-feature-title">Smart Hiring Pipeline</div>
                    <div class="auth-feature-desc">Post opportunities, track & shortlist effortlessly</div>
                  </div>
                </div>
              `}
            </div>
          </div>
        </div>

        <!-- Right register form -->
        <div class="auth-form-panel">
          <div class="auth-form-inner">
            <h2 class="auth-form-title">${isStudent ? '🎓 Student Registration' : '🏢 Recruiter Registration'}</h2>
            <p class="auth-form-subtitle">Create your ${isStudent ? 'student' : 'recruiter'} account</p>

            <!-- Switch role -->
            <div class="auth-tabs" id="register-tabs">
              <button class="auth-tab ${isStudent ? 'active' : ''}" data-reg-tab="student">
                🎓 Student
              </button>
              <button class="auth-tab ${!isStudent ? 'active' : ''}" data-reg-tab="recruiter">
                🏢 Recruiter
              </button>
            </div>

            <!-- Form -->
            <form id="register-form" class="auth-form" autocomplete="off">
              <!-- Common fields -->
              <div class="input-group">
                <label class="input-label">Full Name *</label>
                <div class="auth-input-wrap">
                  <span class="auth-input-icon">👤</span>
                  <input type="text" class="input-field auth-input" id="reg-name" placeholder="Enter your full name" required />
                </div>
              </div>

              <div class="input-group">
                <label class="input-label">Email Address *</label>
                <div class="auth-input-wrap">
                  <span class="auth-input-icon">📧</span>
                  <input type="email" class="input-field auth-input" id="reg-email" 
                         placeholder="${isStudent ? 'your.name@college.ac.in' : 'you@company.com'}" required />
                </div>
              </div>

              <div class="input-group">
                <label class="input-label">Password *</label>
                <div class="auth-input-wrap">
                  <span class="auth-input-icon">🔒</span>
                  <input type="password" class="input-field auth-input" id="reg-password" 
                         placeholder="Minimum 6 characters" required minlength="6" />
                </div>
                <div class="password-strength" id="password-strength">
                  <div class="password-strength-bar" id="password-bar"></div>
                </div>
                <div class="password-strength-text" id="password-text"></div>
              </div>

              <!-- Student-specific fields -->
              ${isStudent ? `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                  <div class="input-group">
                    <label class="input-label">College / University</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">🏛️</span>
                      <input type="text" class="input-field auth-input" id="reg-college" placeholder="e.g. IIT Bombay" />
                    </div>
                  </div>
                  <div class="input-group">
                    <label class="input-label">Branch & Year</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">📚</span>
                      <input type="text" class="input-field auth-input" id="reg-branch" placeholder="e.g. CSE, Year 3" />
                    </div>
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:2fr 1fr;gap:12px">
                  <div class="input-group">
                    <label class="input-label">Skills (comma separated)</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">💡</span>
                      <input type="text" class="input-field auth-input" id="reg-skills" placeholder="Python, React, ML..." />
                    </div>
                  </div>
                  <div class="input-group">
                    <label class="input-label">CGPA</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">📊</span>
                      <input type="number" class="input-field auth-input" id="reg-cgpa" placeholder="8.5" step="0.1" min="0" max="10" />
                    </div>
                  </div>
                </div>
              ` : `
                <div class="input-group">
                  <label class="input-label">Company Name</label>
                  <div class="auth-input-wrap">
                    <span class="auth-input-icon">🏢</span>
                    <input type="text" class="input-field auth-input" id="reg-company" placeholder="e.g. Google, Microsoft" />
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                  <div class="input-group">
                    <label class="input-label">Designation</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">💼</span>
                      <input type="text" class="input-field auth-input" id="reg-designation" placeholder="e.g. HR Lead" />
                    </div>
                  </div>
                  <div class="input-group">
                    <label class="input-label">Industry Domain</label>
                    <div class="auth-input-wrap">
                      <span class="auth-input-icon">🌐</span>
                      <select class="select-field auth-input" id="reg-domain" style="padding-left:36px">
                        <option value="Technology">Technology</option>
                        <option value="Finance">Finance</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Research">Research</option>
                        <option value="Education">Education</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              `}

              <div id="register-error" class="auth-error hidden"></div>

              <button type="submit" class="btn btn-primary btn-lg auth-submit-btn" id="register-submit">
                <span id="register-btn-text">Create Account 🚀</span>
                <span id="register-spinner" class="auth-spinner hidden"></span>
              </button>
            </form>

            <!-- Login link -->
            <div class="auth-footer-link">
              Already have an account? 
              <a class="auth-link" id="go-to-login" style="cursor:pointer">Sign in →</a>
            </div>

            <div class="auth-footer-link" style="margin-top:8px">
              <a class="auth-link" id="back-to-landing-reg" style="cursor:pointer;font-size:12px">← Back to landing page</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---------- Event Attachment ----------
export function attachRegisterEvents(currentRole = 'student') {
  // Tab switching
  document.querySelectorAll('[data-reg-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const newRole = tab.dataset.regTab;
      navigate(newRole === 'student' ? 'register-student' : 'register-recruiter');
    });
  });

  // Password strength indicator
  document.getElementById('reg-password')?.addEventListener('input', (e) => {
    const val = e.target.value;
    const bar = document.getElementById('password-bar');
    const text = document.getElementById('password-text');
    
    let strength = 0;
    if (val.length >= 6) strength++;
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    const percent = (strength / 5) * 100;
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
    const colors = ['', '#f43f5e', '#f59e0b', '#f59e0b', '#10b981', '#10b981'];

    if (bar) {
      bar.style.width = `${percent}%`;
      bar.style.background = colors[strength] || '#f43f5e';
    }
    if (text) {
      text.textContent = val.length > 0 ? labels[strength] : '';
      text.style.color = colors[strength] || '#64748b';
    }
  });

  // Form submit
  document.getElementById('register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleRegister(currentRole);
  });

  // Login link
  document.getElementById('go-to-login')?.addEventListener('click', () => {
    navigate('login');
  });

  // Back to landing
  document.getElementById('back-to-landing-reg')?.addEventListener('click', () => {
    navigate('landing');
  });
}

function handleRegister(role) {
  const submitBtn = document.getElementById('register-submit');
  const btnText = document.getElementById('register-btn-text');
  const spinner = document.getElementById('register-spinner');

  hideRegError();

  // Show loading
  if (submitBtn) submitBtn.disabled = true;
  if (btnText) btnText.textContent = 'Creating account...';
  if (spinner) spinner.classList.remove('hidden');

  setTimeout(() => {
    let result;
    if (role === 'student') {
      result = registerStudent({
        name: document.getElementById('reg-name')?.value.trim(),
        email: document.getElementById('reg-email')?.value.trim(),
        password: document.getElementById('reg-password')?.value,
        college: document.getElementById('reg-college')?.value.trim(),
        branch: document.getElementById('reg-branch')?.value.trim(),
        cgpa: document.getElementById('reg-cgpa')?.value,
        skills: document.getElementById('reg-skills')?.value,
      });
    } else {
      result = registerRecruiter({
        name: document.getElementById('reg-name')?.value.trim(),
        email: document.getElementById('reg-email')?.value.trim(),
        password: document.getElementById('reg-password')?.value,
        company: document.getElementById('reg-company')?.value.trim(),
        designation: document.getElementById('reg-designation')?.value.trim(),
        companyDomain: document.getElementById('reg-domain')?.value,
      });
    }

    if (result.success) {
      if (role === 'recruiter') {
        navigate('recruiter');
      } else {
        navigate('dashboard');
      }
    } else {
      showRegError(result.error);
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Create Account 🚀';
      if (spinner) spinner.classList.add('hidden');
    }
  }, 1000);
}

function showRegError(msg) {
  const el = document.getElementById('register-error');
  if (el) {
    el.textContent = '⚠️ ' + msg;
    el.classList.remove('hidden');
  }
}

function hideRegError() {
  const el = document.getElementById('register-error');
  if (el) el.classList.add('hidden');
}
