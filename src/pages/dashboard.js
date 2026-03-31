// ============================================================
// Dashboard Page
// ============================================================
import { currentUser, applications, jobs, notifications, skillProfile } from '../data.js';
import { navigate } from '../app.js';

export function renderDashboard() {
  const recentApps = applications.slice(0, 4);
  const topJobs = jobs.filter(j => j.matchScore >= 80).slice(0, 3);
  const unread = notifications.filter(n => n.unread);

  return `
    <div class="fade-in">
      <!-- Page Header -->
      <div class="page-header"
           style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <div>
          <h1 class="page-title">Good afternoon, ${currentUser.name.split(' ')[0]} 👋</h1>
          <p class="page-subtitle">${currentUser.college} · CGPA ${currentUser.cgpa}</p>
        </div>
        <div style="display:flex;gap:12px;align-items:center">
          <button class="btn btn-secondary btn-sm" id="view-profile-btn">View Profile</button>
          <button class="btn btn-primary btn-sm" id="upload-resume-dash">
            ✨ Update Resume
          </button>
        </div>
      </div>

      <!-- Stat Row -->
      <div class="grid-4 mb-6">
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary">📬</div>
          <div>
            <div class="stat-value">${applications.length}</div>
            <div class="stat-label">Total Applications</div>
            <div class="stat-change up">↑ 3 this week</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-emerald">✅</div>
          <div>
            <div class="stat-value">${applications.filter(a=>a.status==='interview'||a.status==='offer').length}</div>
            <div class="stat-label">Interviews / Offers</div>
            <div class="stat-change up">↑ 1 new offer</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-teal">🏆</div>
          <div>
            <div class="stat-value">3</div>
            <div class="stat-label">Verified Projects</div>
            <div class="stat-change up">↑ 1 verified today</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-amber">⭐</div>
          <div>
            <div class="stat-value">${currentUser.aiScore}%</div>
            <div class="stat-label">AI Profile Score</div>
            <div class="stat-change up">↑ 4% from last week</div>
          </div>
        </div>
      </div>

      <!-- Main Dashboard Grid -->
      <div class="dashboard-grid">
        <!-- Left Column -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- AI Match Score Card -->
          <div class="ai-score-card glow-pulse">
            <div class="score-circle">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(99,102,241,0.15)" stroke-width="10"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="url(#scoreGrad)" stroke-width="10"
                  stroke-linecap="round"
                  stroke-dasharray="${Math.round(2 * Math.PI * 50 * currentUser.aiScore / 100)} ${Math.round(2 * Math.PI * 50 * (1 - currentUser.aiScore / 100))}"
                  style="transition:stroke-dasharray 1s ease"/>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#6366f1"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                  </linearGradient>
                </defs>
              </svg>
              <div class="score-value">${currentUser.aiScore}%</div>
            </div>
            <div style="flex:1">
              <div style="font-size:11px;color:var(--t-muted);margin-bottom:4px;letter-spacing:0.08em;text-transform:uppercase">AI Profile Score</div>
              <div style="font-size:20px;font-weight:700;margin-bottom:8px">Strong Candidate Profile</div>
              <p style="font-size:13px;color:var(--t-secondary);line-height:1.6;margin-bottom:16px">
                Your profile matches well with ML/SDE roles. Top skills: Python, ML, React.
                Boost System Design skills to hit 90%+.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${currentUser.skills.map(s => `<span class="badge badge-primary">${s}</span>`).join('')}
              </div>
            </div>
          </div>

          <!-- Quick Skill Overview -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header">
              <h3 class="section-title">Skill Snapshot</h3>
              <button class="btn btn-ghost btn-sm" id="full-analyzer-btn">Full Analysis →</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px">
              ${Object.entries(skillProfile.current).slice(0,5).map(([skill, val]) => `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
                    <span style="color:var(--t-secondary)">${skill}</span>
                    <span style="font-weight:600;color:var(--t-primary)">${val}%</span>
                  </div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width:${val}%;background:${val>=80?'linear-gradient(90deg,#10b981,#34d399)':val>=60?'var(--g-brand)':'linear-gradient(90deg,#f43f5e,#fb7185)'}"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Recent Applications -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header">
              <h3 class="section-title">Recent Applications</h3>
              <button class="btn btn-ghost btn-sm" id="view-tracker-btn">View All →</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${recentApps.map(app => {
                const statusColors = { applied:'sky', screening:'amber', interview:'primary', offer:'emerald' };
                const statusLabels = { applied:'Applied', screening:'Screening', interview:'Interview', offer:'Offer!' };
                return `
                  <div style="display:flex;align-items:center;gap:14px;padding:12px;border-radius:var(--r-md);border:1px solid var(--c-border);transition:background var(--t-base)"
                       onmouseenter="this.style.background='var(--c-surface-2)'" onmouseleave="this.style.background='transparent'">
                    <span style="font-size:24px">${app.logo}</span>
                    <div style="flex:1;min-width:0">
                      <div style="font-weight:600;font-size:14px;color:var(--t-primary)">${app.role}</div>
                      <div style="font-size:12px;color:var(--t-muted)">${app.company} · Due ${app.deadline}</div>
                    </div>
                    <span class="badge badge-${statusColors[app.status]}">${statusLabels[app.status]}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- Notifications -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header mb-4">
              <h3 class="section-title">Activity</h3>
              <span class="badge badge-rose" style="font-size:11px">${unread.length} new</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${unread.slice(0,4).map(n => `
                <div style="display:flex;align-items:flex-start;gap:12px;padding:10px;border-radius:var(--r-md);background:rgba(99,102,241,0.05);border:1px solid rgba(99,102,241,0.12)">
                  <span style="font-size:20px;flex-shrink:0">${n.icon}</span>
                  <div>
                    <div style="font-size:13px;color:var(--t-primary);line-height:1.5">${n.text}</div>
                    <div style="font-size:11px;color:var(--t-muted);margin-top:4px">${n.time}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Top Matches -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header mb-4">
              <h3 class="section-title">Top Matches</h3>
              <button class="btn btn-ghost btn-sm" id="view-opps-btn">All →</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${topJobs.map(job => `
                <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--r-md);border:1px solid var(--c-border);cursor:pointer;transition:all var(--t-base)"
                     onmouseenter="this.style.background='var(--c-surface-2)'" onmouseleave="this.style.background='transparent'">
                  <span style="font-size:22px">${job.logo}</span>
                  <div style="flex:1;min-width:0">
                    <div style="font-size:13px;font-weight:600;color:var(--t-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${job.title}</div>
                    <div style="font-size:11px;color:var(--t-muted)">${job.company}</div>
                  </div>
                  <span class="match-score-pill match-high" style="font-size:12px">${job.matchScore}%</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Blockchain Portfolio Preview -->
          <div class="blockchain-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
              <div style="font-size:14px;font-weight:700">Portfolio Verification</div>
              <span class="verified-badge">On-Chain</span>
            </div>
            <div style="font-size:13px;color:var(--t-secondary);margin-bottom:8px">2 of 3 projects verified on blockchain</div>
            <div class="progress-bar progress-teal" style="margin-bottom:12px">
              <div class="progress-fill" style="width:67%;background:var(--g-teal)"></div>
            </div>
            <div style="font-size:12px;color:var(--t-muted);margin-bottom:4px">Latest hash:</div>
            <div class="chain-hash">0xa3f4b2c1d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4</div>
            <button class="btn btn-teal btn-sm w-full" id="view-portfolio-btn" style="margin-top:12px;justify-content:center">
              View Full Portfolio
            </button>
          </div>
        </div>
      </div>

      <!-- Upcoming Milestones Timeline -->
      <div class="card" style="border-radius:var(--r-xl);margin-top:20px">
        <div class="section-header mb-4">
          <h3 class="section-title">📅 Upcoming Milestones</h3>
          <span class="text-sm text-muted">Next 30 days</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px">
          ${[
            { date:'Apr 10', event:'IITB NLP Project Deadline', type:'deadline', color:'var(--c-teal)', icon:'📁' },
            { date:'Apr 15', event:'Google Interview Round 1', type:'interview', color:'var(--c-primary-2)', icon:'🎙️' },
            { date:'Apr 18', event:'Adobe Application Deadline', type:'deadline', color:'var(--c-amber)', icon:'⏰' },
            { date:'Apr 20', event:'Microsoft Screening Call', type:'interview', color:'var(--c-emerald)', icon:'📞' },
            { date:'Apr 25', event:'Swiggy DS Application Due', type:'deadline', color:'var(--c-rose)', icon:'🛵' },
          ].map(m => `
            <div style="padding:14px;border-radius:var(--r-md);border-left:3px solid ${m.color};background:var(--c-surface);display:flex;gap:12px;align-items:flex-start">
              <span style="font-size:20px">${m.icon}</span>
              <div>
                <div style="font-size:12px;font-weight:700;color:${m.color};margin-bottom:2px">${m.date}</div>
                <div style="font-size:13px;color:var(--t-primary)">${m.event}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// Attach dashboard-specific events
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'dashboard') return;

  document.getElementById('full-analyzer-btn')?.addEventListener('click', () => navigate('skill-analyzer'));
  document.getElementById('view-tracker-btn')?.addEventListener('click', () => navigate('tracker'));
  document.getElementById('view-opps-btn')?.addEventListener('click', () => navigate('opportunities'));
  document.getElementById('view-portfolio-btn')?.addEventListener('click', () => navigate('portfolio'));
  
  // View Profile button — opens profile modal
  document.getElementById('view-profile-btn')?.addEventListener('click', () => {
    document.getElementById('profile-modal')?.classList.remove('hidden');
  });

  // Update Resume button — navigate to skill analyzer
  document.getElementById('upload-resume-dash')?.addEventListener('click', () => {
    navigate('skill-analyzer');
  });
});

