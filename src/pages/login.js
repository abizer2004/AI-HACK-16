// ============================================================
// Login Page — Student & Recruiter dual-tab login
// ============================================================
import { login } from '../auth.js';
import { navigate } from '../app.js';

let activeTab = 'student';

export function renderLogin() {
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
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#gLogo2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <defs><linearGradient id="gLogo2" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient></defs>
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              UniPortal
            </div>
            <h2 class="auth-brand-title">Bridge the Gap Between<br/><span class="gradient-text">Academia & Industry</span></h2>
            <p class="auth-brand-desc">AI-powered internship matching, blockchain-verified portfolios, and end-to-end project lifecycle management.</p>
            
            <div class="auth-features">
              <div class="auth-feature-item">
                <span class="auth-feature-icon">🧠</span>
                <div>
                  <div class="auth-feature-title">NLP-Driven Matching</div>
                  <div class="auth-feature-desc">AI parses your resume to find perfect opportunities</div>
                </div>
              </div>
              <div class="auth-feature-item">
                <span class="auth-feature-icon">⛓️</span>
                <div>
                  <div class="auth-feature-title">Blockchain Verified</div>
                  <div class="auth-feature-desc">Tamper-proof project contribution tracking</div>
                </div>
              </div>
              <div class="auth-feature-item">
                <span class="auth-feature-icon">🎯</span>
                <div>
                  <div class="auth-feature-title">Skill Gap Analysis</div>
                  <div class="auth-feature-desc">Visual roadmaps to close every skill gap</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right login form -->
        <div class="auth-form-panel">
          <div class="auth-form-inner">
            <h2 class="auth-form-title">Welcome back 👋</h2>
            <p class="auth-form-subtitle">Sign in to continue to UniPortal</p>

            <!-- Role tabs -->
            <div class="auth-tabs" id="login-tabs">
              <button class="auth-tab ${activeTab === 'student' ? 'active' : ''}" data-login-tab="student">
                🎓 Student
              </button>
              <button class="auth-tab ${activeTab === 'recruiter' ? 'active' : ''}" data-login-tab="recruiter">
                🏢 Recruiter
              </button>
            </div>

            <!-- Form -->
            <form id="login-form" class="auth-form" autocomplete="off">
              <div class="input-group">
                <label class="input-label">Email Address</label>
                <div class="auth-input-wrap">
                  <span class="auth-input-icon">📧</span>
                  <input type="email" class="input-field auth-input" id="login-email" 
                         placeholder="${activeTab === 'student' ? 'arjun@iitb.ac.in' : 'recruiter@google.com'}" 
                         required autocomplete="off" />
                </div>
              </div>

              <div class="input-group">
                <label class="input-label">Password</label>
                <div class="auth-input-wrap">
                  <span class="auth-input-icon">🔒</span>
                  <input type="password" class="input-field auth-input" id="login-password" 
                         placeholder="Enter your password" required autocomplete="off" />
                  <button type="button" class="auth-toggle-pass" id="toggle-password" title="Show password">👁️</button>
                </div>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <label class="auth-checkbox-label">
                  <input type="checkbox" id="remember-me" checked /> 
                  <span>Remember me</span>
                </label>
                <a class="auth-link" style="font-size:12px;cursor:pointer">Forgot password?</a>
              </div>

              <div id="login-error" class="auth-error hidden"></div>

              <button type="submit" class="btn btn-primary btn-lg auth-submit-btn" id="login-submit">
                <span id="login-btn-text">Sign In</span>
                <span id="login-spinner" class="auth-spinner hidden"></span>
              </button>
            </form>

            <!-- Demo credentials hint -->
            <div class="auth-demo-hint" id="demo-credentials">
              <div class="auth-demo-title">🎯 Demo Credentials</div>
              <div class="auth-demo-row">
                <span class="auth-demo-label">Email:</span>
                <code class="auth-demo-value" id="demo-email">${activeTab === 'student' ? 'arjun@iitb.ac.in' : 'recruiter@google.com'}</code>
              </div>
              <div class="auth-demo-row">
                <span class="auth-demo-label">Password:</span>
                <code class="auth-demo-value">password123</code>
              </div>
              <button class="btn btn-ghost btn-sm auth-fill-demo" id="fill-demo-btn" type="button">
                ⚡ Auto-fill demo credentials
              </button>
            </div>

            <!-- Register link -->
            <div class="auth-footer-link">
              Don't have an account? 
              <a class="auth-link" id="go-to-register" style="cursor:pointer">Create one →</a>
            </div>

            <!-- Back to landing -->
            <div class="auth-footer-link" style="margin-top:8px">
              <a class="auth-link" id="back-to-landing" style="cursor:pointer;font-size:12px">← Back to landing page</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---------- Event Attachment ----------
export function attachLoginEvents() {
  // Tab switching
  document.querySelectorAll('[data-login-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.loginTab;
      document.querySelectorAll('[data-login-tab]').forEach(t => t.classList.toggle('active', t.dataset.loginTab === activeTab));
      
      const emailInput = document.getElementById('login-email');
      const demoEmail = document.getElementById('demo-email');
      if (emailInput) {
        emailInput.placeholder = activeTab === 'student' ? 'arjun@iitb.ac.in' : 'recruiter@google.com';
        emailInput.value = '';
      }
      if (demoEmail) {
        demoEmail.textContent = activeTab === 'student' ? 'arjun@iitb.ac.in' : 'recruiter@google.com';
      }
      hideError();
    });
  });

  // Toggle password visibility
  document.getElementById('toggle-password')?.addEventListener('click', () => {
    const passInput = document.getElementById('login-password');
    const btn = document.getElementById('toggle-password');
    if (passInput) {
      const isPass = passInput.type === 'password';
      passInput.type = isPass ? 'text' : 'password';
      btn.textContent = isPass ? '🙈' : '👁️';
    }
  });

  // Fill demo credentials
  document.getElementById('fill-demo-btn')?.addEventListener('click', () => {
    const emailInput = document.getElementById('login-email');
    const passInput = document.getElementById('login-password');
    if (emailInput && passInput) {
      emailInput.value = activeTab === 'student' ? 'arjun@iitb.ac.in' : 'recruiter@google.com';
      passInput.value = 'password123';
      emailInput.classList.add('auth-filled');
      passInput.classList.add('auth-filled');
      setTimeout(() => {
        emailInput.classList.remove('auth-filled');
        passInput.classList.remove('auth-filled');
      }, 800);
    }
  });

  // Form submit
  document.getElementById('login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLogin();
  });

  // Register link
  document.getElementById('go-to-register')?.addEventListener('click', () => {
    navigate(activeTab === 'student' ? 'register-student' : 'register-recruiter');
  });

  // Back to landing
  document.getElementById('back-to-landing')?.addEventListener('click', () => {
    navigate('landing');
  });
}

function handleLogin() {
  const email = document.getElementById('login-email')?.value.trim();
  const password = document.getElementById('login-password')?.value;
  const submitBtn = document.getElementById('login-submit');
  const btnText = document.getElementById('login-btn-text');
  const spinner = document.getElementById('login-spinner');

  if (!email || !password) {
    showError('Please enter both email and password');
    return;
  }

  // Show loading state
  if (submitBtn) submitBtn.disabled = true;
  if (btnText) btnText.textContent = 'Signing in...';
  if (spinner) spinner.classList.remove('hidden');
  hideError();

  // Simulate network delay
  setTimeout(() => {
    const result = login(email, password);

    if (result.success) {
      // Check if user role matches selected tab
      if (result.user.role !== activeTab) {
        showError(`This account is registered as a ${result.user.role}. Please use the ${result.user.role} tab.`);
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Sign In';
        if (spinner) spinner.classList.add('hidden');
        // Switch tab automatically
        activeTab = result.user.role;
        document.querySelectorAll('[data-login-tab]').forEach(t => t.classList.toggle('active', t.dataset.loginTab === activeTab));
        return;
      }

      // Navigate based on role
      if (result.user.role === 'recruiter') {
        navigate('recruiter');
      } else {
        navigate('dashboard');
      }
    } else {
      showError(result.error);
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Sign In';
      if (spinner) spinner.classList.add('hidden');
    }
  }, 800);
}

function showError(msg) {
  const el = document.getElementById('login-error');
  if (el) {
    el.textContent = '⚠️ ' + msg;
    el.classList.remove('hidden');
  }
}

function hideError() {
  const el = document.getElementById('login-error');
  if (el) el.classList.add('hidden');
}
