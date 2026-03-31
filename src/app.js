// ============================================================
// UniPortal — App Shell & Client-Side Router (with Auth)
// ============================================================
import { renderLanding } from './pages/landing.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderOpportunities } from './pages/opportunities.js';
import { renderSkillAnalyzer } from './pages/skill-analyzer.js';
import { renderPortfolio } from './pages/portfolio.js';
import { renderMentorConnect } from './pages/mentor-connect.js';
import { renderTracker } from './pages/tracker.js';
import { renderRecruiter } from './pages/recruiter.js';
import { renderLogin, attachLoginEvents } from './pages/login.js';
import { renderRegister, attachRegisterEvents } from './pages/register.js';
import { initAuth, isLoggedIn, getCurrentUser, getUserRole, logout } from './auth.js';
import { notifications } from './data.js';

let currentPage = 'landing';
let notifOpen = false;

const studentNavItems = [
  { id: 'dashboard',    icon: '⚡', label: 'Dashboard',         badge: null },
  { id: 'opportunities',icon: '🔍', label: 'Opportunities',     badge: '12' },
  { id: 'skill-analyzer',icon:'🧠', label: 'Skill Analyzer',    badge: null },
  { id: 'tracker',      icon: '📋', label: 'Application Tracker', badge: '6' },
  { id: 'portfolio',    icon: '📁', label: 'Portfolio',          badge: null },
  { id: 'mentor-connect',icon:'🤝', label: 'Mentor Connect',    badge: null },
];

const recruiterNavItems = [
  { id: 'recruiter',    icon: '🏢', label: 'Recruiter Portal',  badge: null },
];

// Auth-free pages
const publicPages = ['landing', 'login', 'register-student', 'register-recruiter'];

export function navigate(page) {
  // Auth guard — redirect to login if trying to access protected page while logged out
  if (!publicPages.includes(page) && !isLoggedIn()) {
    currentPage = 'login';
    renderApp();
    return;
  }

  // If logged in and trying to go to login/register, redirect to appropriate dashboard
  if (isLoggedIn() && (page === 'login' || page.startsWith('register'))) {
    const role = getUserRole();
    currentPage = role === 'recruiter' ? 'recruiter' : 'dashboard';
    renderApp();
    return;
  }

  // Role-based access control
  if (isLoggedIn()) {
    const role = getUserRole();
    if (role === 'recruiter' && !['recruiter', 'landing'].includes(page)) {
      currentPage = 'recruiter';
      renderApp();
      return;
    }
    if (role === 'student' && page === 'recruiter') {
      currentPage = 'dashboard';
      renderApp();
      return;
    }
  }

  currentPage = page;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function renderApp() {
  const app = document.getElementById('app');

  // Initialize auth on first render
  initAuth();

  // Restore saved theme
  const savedTheme = localStorage.getItem('uniportal_theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }

  // Public pages (no shell)
  if (currentPage === 'landing') {
    app.innerHTML = renderLanding();
    attachLandingEvents();
    return;
  }

  if (currentPage === 'login') {
    app.innerHTML = renderLogin();
    attachLoginEvents();
    return;
  }

  if (currentPage === 'register-student') {
    app.innerHTML = renderRegister('student');
    attachRegisterEvents('student');
    return;
  }

  if (currentPage === 'register-recruiter') {
    app.innerHTML = renderRegister('recruiter');
    attachRegisterEvents('recruiter');
    return;
  }

  // Protected pages — require login
  if (!isLoggedIn()) {
    currentPage = 'login';
    app.innerHTML = renderLogin();
    attachLoginEvents();
    return;
  }

  const user = getCurrentUser();
  const role = getUserRole();

  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar(user, role)}
      <div class="main-content">
        ${renderTopbar(user)}
        <div class="page-content">
          ${renderPage()}
        </div>
      </div>
    </div>
    ${renderProfileModal(user)}
  `;

  attachShellEvents();
  attachPageEvents();
}

function renderSidebar(user, role) {
  const navItems = role === 'recruiter' ? recruiterNavItems : studentNavItems;
  
  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        </div>
        <span class="sidebar-logo-text">UniPortal</span>
      </div>

      <nav class="sidebar-nav">
        <div class="sidebar-label">${role === 'recruiter' ? 'Recruiter' : 'Student'}</div>
        ${navItems.map(item => `
          <div class="nav-item ${currentPage === item.id ? 'active' : ''}"
               data-nav="${item.id}" id="nav-${item.id}">
            <span class="nav-icon">${item.icon}</span>
            <span>${item.label}</span>
            ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </div>
        `).join('')}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-user" id="sidebar-profile-btn" style="margin-bottom:8px">
          <div class="user-avatar">${user.avatar || 'U'}</div>
          <div class="user-info">
            <div class="user-name">${user.name || 'User'}</div>
            <div class="user-role">${role === 'recruiter' ? (user.company || 'Recruiter') : (user.college ? user.college.split('—')[0].trim() : 'Student')}</div>
          </div>
          <span style="font-size:18px;color:var(--t-muted)">⚙️</span>
        </div>
        <button class="btn btn-ghost w-full" id="logout-btn" style="justify-content:center;font-size:13px;gap:8px">
          🚪 Logout
        </button>
      </div>
    </aside>
  `;
}

function renderTopbar(user) {
  const unreadCount = notifications.filter(n => n.unread).length;
  const pageTitles = {
    dashboard: 'Dashboard',
    opportunities: 'Opportunity Discovery',
    'skill-analyzer': 'AI Skill Analyzer',
    tracker: 'Application Tracker',
    portfolio: 'Project Portfolio',
    'mentor-connect': 'Mentor Connect',
    recruiter: 'Recruiter Portal',
  };

  return `
    <header class="topbar" id="topbar">
      <div class="topbar-search" id="global-search-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--t-muted);flex-shrink:0">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" placeholder="Search opportunities, skills, projects..." id="global-search" />
      </div>
      <div style="font-size:18px;font-weight:700;color:var(--t-secondary)">${pageTitles[currentPage] || ''}</div>
      <div class="topbar-actions">
        <button class="topbar-btn" id="theme-toggle" title="Toggle theme" aria-label="Toggle theme">${document.body.classList.contains('light-mode') ? '☀️' : '🌙'}</button>
        <div style="position:relative">
          <button class="topbar-btn" id="notif-btn" title="Notifications" aria-label="Notifications">
            🔔
            ${unreadCount > 0 ? '<span class="notif-dot"></span>' : ''}
          </button>
          <div id="notif-panel" class="notif-panel ${notifOpen ? '' : 'hidden'}">
            <div class="notif-header">
              Notifications
              <span class="badge badge-primary" style="margin-left:8px">${unreadCount} new</span>
            </div>
            ${notifications.map(n => `
              <div class="notif-item ${n.unread ? 'unread' : ''}">
                <span style="font-size:18px">${n.icon}</span>
                <div>
                  <div class="notif-text">${n.text}</div>
                  <div class="notif-time">${n.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="user-avatar" style="cursor:pointer;width:36px;height:36px;font-size:13px" id="user-avatar-topbar">${user.avatar || 'U'}</div>
      </div>
    </header>
  `;
}

function renderProfileModal(user) {
  const role = getUserRole();
  return `
    <div id="profile-modal" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
      <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:480px;padding:32px;max-height:90vh;overflow-y:auto">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
          <h3 style="font-size:20px;font-weight:700">My Profile</h3>
          <button id="close-profile-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
        </div>

        <div style="text-align:center;margin-bottom:24px">
          <div class="user-avatar" style="width:72px;height:72px;font-size:24px;margin:0 auto 12px">${user.avatar || 'U'}</div>
          <div style="font-size:20px;font-weight:800">${user.name || 'User'}</div>
          <div style="font-size:14px;color:var(--t-muted);margin-top:4px">${user.email || ''}</div>
          <span class="badge ${role === 'student' ? 'badge-primary' : 'badge-teal'}" style="margin-top:8px">${role === 'student' ? '🎓 Student' : '🏢 Recruiter'}</span>
        </div>

        <div class="divider"></div>

        ${role === 'student' ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0">
            <div style="padding:12px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
              <div style="font-size:20px;font-weight:800;color:var(--c-primary-2)">${user.aiScore || 0}%</div>
              <div style="font-size:11px;color:var(--t-muted)">AI Profile Score</div>
            </div>
            <div style="padding:12px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
              <div style="font-size:20px;font-weight:800;color:var(--c-emerald)">${user.cgpa || 'N/A'}</div>
              <div style="font-size:11px;color:var(--t-muted)">CGPA</div>
            </div>
          </div>

          <div style="margin:16px 0">
            <div style="font-size:13px;font-weight:600;color:var(--t-secondary);margin-bottom:8px">College</div>
            <div style="font-size:14px;color:var(--t-primary)">${user.college || 'Not specified'}</div>
          </div>

          <div style="margin:16px 0">
            <div style="font-size:13px;font-weight:600;color:var(--t-secondary);margin-bottom:8px">Skills</div>
            <div class="tag-list">
              ${(user.skills || []).map(s => `<span class="badge badge-primary">${s}</span>`).join('') || '<span style="color:var(--t-muted)">No skills added yet</span>'}
            </div>
          </div>
        ` : `
          <div style="margin:16px 0">
            <div style="font-size:13px;font-weight:600;color:var(--t-secondary);margin-bottom:8px">Company</div>
            <div style="font-size:14px;color:var(--t-primary)">${user.company || 'Not specified'}</div>
          </div>
          <div style="margin:16px 0">
            <div style="font-size:13px;font-weight:600;color:var(--t-secondary);margin-bottom:8px">Designation</div>
            <div style="font-size:14px;color:var(--t-primary)">${user.designation || 'Not specified'}</div>
          </div>
        `}

        <div style="display:flex;gap:12px;margin-top:24px">
          <button class="btn btn-secondary" style="flex:1;justify-content:center" onclick="document.getElementById('profile-modal').classList.add('hidden')">Close</button>
          <button class="btn btn-primary" style="flex:1;justify-content:center" id="profile-logout-btn">🚪 Logout</button>
        </div>
      </div>
    </div>
  `;
}

function renderPage() {
  switch (currentPage) {
    case 'dashboard':        return renderDashboard();
    case 'opportunities':    return renderOpportunities();
    case 'skill-analyzer':   return renderSkillAnalyzer();
    case 'tracker':          return renderTracker();
    case 'portfolio':        return renderPortfolio();
    case 'mentor-connect':   return renderMentorConnect();
    case 'recruiter':        return renderRecruiter();
    default:                 return renderDashboard();
  }
}

function attachShellEvents() {
  // Navigation
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.nav));
  });

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', () => {
    logout();
    navigate('landing');
  });

  // Profile modal
  document.getElementById('sidebar-profile-btn')?.addEventListener('click', () => {
    document.getElementById('profile-modal')?.classList.remove('hidden');
  });
  document.getElementById('user-avatar-topbar')?.addEventListener('click', () => {
    document.getElementById('profile-modal')?.classList.remove('hidden');
  });
  document.getElementById('close-profile-modal')?.addEventListener('click', () => {
    document.getElementById('profile-modal')?.classList.add('hidden');
  });
  document.getElementById('profile-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'profile-modal') {
      document.getElementById('profile-modal').classList.add('hidden');
    }
  });
  document.getElementById('profile-logout-btn')?.addEventListener('click', () => {
    logout();
    navigate('landing');
  });

  // Notifications toggle
  const notifBtn = document.getElementById('notif-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifOpen = !notifOpen;
      const panel = document.getElementById('notif-panel');
      if (panel) panel.classList.toggle('hidden', !notifOpen);
    });
  }

  document.addEventListener('click', () => {
    notifOpen = false;
    const panel = document.getElementById('notif-panel');
    if (panel) panel.classList.add('hidden');
  }, { once: true });

  // Theme toggle (dark/light mode)
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const btn = document.getElementById('theme-toggle');
    const isLight = document.body.classList.contains('light-mode');
    if (btn) btn.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('uniportal_theme', isLight ? 'light' : 'dark');
  });
}

function attachLandingEvents() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.nav));
  });
  // Animate stat counters
  animateCounters();
}

function attachPageEvents() {
  const evt = new CustomEvent('page-mounted', { detail: { page: currentPage } });
  document.dispatchEvent(evt);
}

function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();
    function update(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(update);
  });
}
