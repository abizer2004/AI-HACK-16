// ============================================================
// Recruiter Portal Page
// ============================================================
import { recruiterApplicants } from '../data.js';
import { navigate } from '../app.js';

let jobPostings = [
  { id: 'rj001', title: 'SDE Intern — Backend', domain: 'SDE', status: 'active', applicants: 127, deadline: 'Apr 30', stipend: '₹80,000/mo', skills: ['Go', 'Python', 'Kubernetes'] },
  { id: 'rj002', title: 'ML Research Intern', domain: 'ML/AI', status: 'active', applicants: 89, deadline: 'Apr 25', stipend: '₹1,00,000/mo', skills: ['PyTorch', 'NLP', 'Python'] },
  { id: 'rj003', title: 'Data Analyst Intern', domain: 'Data', status: 'closed', applicants: 204, deadline: 'Apr 10', stipend: '₹60,000/mo', skills: ['SQL', 'Tableau', 'Python'] },
];

let postModalOpen = false;

export function renderRecruiter() {
  const totalApplicants = recruiterApplicants.length;
  const interviews = recruiterApplicants.filter(a => a.status === 'interview').length;
  const avgScore = Math.round(recruiterApplicants.reduce((s, a) => s + a.score, 0) / totalApplicants);
  const verified = recruiterApplicants.filter(a => a.verified).length;

  return `
    <div class="fade-in">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <div>
          <h1 class="page-title">🏢 Recruiter Portal</h1>
          <p class="page-subtitle">Post opportunities · AI-rank applicants · Verify blockchain portfolios</p>
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-ghost btn-sm">📊 Analytics</button>
          <button class="btn btn-primary" id="post-job-btn">+ Post Opportunity</button>
        </div>
      </div>

      <!-- Recruiter Stats -->
      <div class="grid-4 mb-6">
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary">📬</div>
          <div>
            <div class="stat-value">${totalApplicants}</div>
            <div class="stat-label">Total Applicants</div>
            <div class="stat-change up">↑ 23 this week</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-emerald">🎙️</div>
          <div>
            <div class="stat-value">${interviews}</div>
            <div class="stat-label">At Interview Stage</div>
            <div class="stat-change up">↑ 1 today</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-amber">🤖</div>
          <div>
            <div class="stat-value">${avgScore}%</div>
            <div class="stat-label">Avg AI Match Score</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-teal">⛓️</div>
          <div>
            <div class="stat-value">${verified}</div>
            <div class="stat-label">Blockchain Verified</div>
            <div class="stat-change">${Math.round(verified/totalApplicants*100)}% of applicants</div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:24px;align-items:start">

        <!-- Applicant Ranking -->
        <div>
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header mb-0">
              <h3 class="section-title">🤖 AI-Ranked Applicants</h3>
              <div style="display:flex;gap:8px;">
                <select class="select-field" id="rank-filter" style="width:140px;font-size:12px;padding:6px 10px">
                  <option value="all">All Roles</option>
                  <option value="interview">At Interview</option>
                  <option value="screening">Screening</option>
                  <option value="applied">New</option>
                </select>
              </div>
            </div>

            <!-- AI Rank Explanation -->
            <div style="padding:10px 12px;background:rgba(99,102,241,0.07);border-radius:var(--r-md);margin:12px 0;font-size:12px;color:var(--t-secondary)">
              🤖 Ranked by <strong>NLP Resume-JD Match Score</strong> + Blockchain-verified project contributions + CGPA
            </div>

            <div id="applicants-list">
              ${recruiterApplicants.map((a, i) => renderApplicantRow(a, i)).join('')}
            </div>
          </div>
        </div>

        <!-- Right Panel -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- Posted Opportunities -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header mb-4">
              <h3 class="section-title">📋 Posted Opportunities</h3>
              <span class="badge badge-emerald">${jobPostings.filter(j=>j.status==='active').length} active</span>
            </div>
            ${jobPostings.map(job => `
              <div style="padding:12px;border-radius:var(--r-md);border:1px solid var(--c-border);margin-bottom:10px;transition:all var(--t-base)"
                   onmouseenter="this.style.background='var(--c-surface-2)'" onmouseleave="this.style.background='transparent'">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:6px">
                  <div style="font-size:14px;font-weight:700">${job.title}</div>
                  <span class="badge ${job.status==='active'?'badge-emerald':'badge-rose'}" style="font-size:10px">${job.status}</span>
                </div>
                <div style="font-size:12px;color:var(--t-muted);margin-bottom:6px">${job.stipend} · Due ${job.deadline}</div>
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span style="font-size:12px;color:var(--t-secondary)">👥 ${job.applicants} applicants</span>
                  <div style="display:flex;gap:6px">
                    <button class="btn btn-ghost btn-sm" style="font-size:11px">Edit</button>
                    <button class="btn btn-ghost btn-sm" style="font-size:11px">View</button>
                  </div>
                </div>
              </div>
            `).join('')}
            <button class="btn btn-secondary w-full" id="post-job-btn-2" style="justify-content:center;margin-top:4px;font-size:13px">+ Add New Posting</button>
          </div>

          <!-- Blockchain Verification Panel -->
          <div class="blockchain-card">
            <div style="font-size:14px;font-weight:700;margin-bottom:10px">⛓️ Portfolio Verification</div>
            <p style="font-size:13px;color:var(--t-secondary);line-height:1.6;margin-bottom:14px">
              Verify candidate project portfolios directly on-chain. No more fake resumes — every contribution is cryptographically proven.
            </p>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${recruiterApplicants.filter(a=>a.verified).slice(0,3).map(a => `
                <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:rgba(45,212,191,0.06);border-radius:var(--r-md)">
                  <div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:var(--g-brand)">${a.avatar}</div>
                  <div style="flex:1;min-width:0">
                    <div style="font-size:12px;font-weight:600;color:var(--t-primary)">${a.name}</div>
                    <div style="font-size:10px;color:var(--t-muted)">Portfolio verified on-chain</div>
                  </div>
                  <span class="badge badge-emerald" style="font-size:10px">✓</span>
                </div>
              `).join('')}
            </div>
            <button class="btn btn-teal btn-sm w-full" style="margin-top:12px;justify-content:center">
              Verify All Portfolios
            </button>
          </div>

          <!-- Quick Analytics -->
          <div class="card" style="border-radius:var(--r-xl)">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:16px">📊 Application Analytics</h3>
            ${[
              { label: 'IIT / NIT Colleges', value: 67, color: 'var(--g-brand)' },
              { label: 'ML/SDE Domain', value: 72, color: 'var(--g-teal)' },
              { label: 'Blockchain Verified', value: Math.round(verified/totalApplicants*100), color: 'linear-gradient(90deg,#10b981,#34d399)' },
              { label: 'Match Score > 80%', value: recruiterApplicants.filter(a=>a.score>=80).length/totalApplicants*100, color: 'linear-gradient(90deg,#f59e0b,#fbbf24)' },
            ].map(item => `
              <div style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px">
                  <span style="color:var(--t-secondary)">${item.label}</span>
                  <span style="font-weight:700">${Math.round(item.value)}%</span>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(item.value)}%;background:${item.color}"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Post Job Modal -->
      <div id="post-job-modal" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
        <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:560px;padding:28px;max-height:90vh;overflow-y:auto">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
            <h3 style="font-size:18px;font-weight:700">Post New Opportunity</h3>
            <button id="close-post-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div class="input-group">
              <label class="input-label">Role Title</label>
              <input class="input-field" id="new-job-title" placeholder="e.g. ML Engineering Intern" />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="input-group">
                <label class="input-label">Domain</label>
                <select class="select-field" id="new-job-domain">
                  <option value="SDE">Software Dev</option>
                  <option value="ML/AI">ML / AI</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Research">Research</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Stipend</label>
                <input class="input-field" id="new-job-stipend" placeholder="₹60,000/mo" />
              </div>
            </div>
            <div class="input-group">
              <label class="input-label">Required Skills (comma separated)</label>
              <input class="input-field" id="new-job-skills" placeholder="Python, React, SQL..." />
            </div>
            <div class="input-group">
              <label class="input-label">Job Description</label>
              <textarea class="input-field" id="new-job-desc" rows="4" placeholder="Describe the role, responsibilities..." style="resize:none"></textarea>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="input-group">
                <label class="input-label">Duration</label>
                <input class="input-field" id="new-job-duration" placeholder="3 months" />
              </div>
              <div class="input-group">
                <label class="input-label">Deadline</label>
                <input class="input-field" id="new-job-deadline" placeholder="May 15, 2026" />
              </div>
            </div>
            <div style="padding:12px;background:rgba(99,102,241,0.07);border-radius:var(--r-md);font-size:12px;color:var(--t-secondary)">
              🤖 AI will automatically match and rank applicants by NLP skill-score once posted
            </div>
            <button class="btn btn-primary" style="justify-content:center" id="submit-job-post">
              🚀 Post Opportunity
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApplicantRow(applicant, index) {
  const rank = index + 1;
  const rankColors = { 1: 'var(--c-amber)', 2: '#94a3b8', 3: '#cd7f32' };
  const statusBadge = {
    applied: 'badge-sky', screening: 'badge-amber', interview: 'badge-primary', offer: 'badge-emerald'
  };

  return `
    <div class="applicant-row" data-applicant-id="${applicant.id}">
      <div class="applicant-rank" style="color:${rankColors[rank] || 'var(--t-muted)'}">
        ${rank <= 3 ? (rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉') : `#${rank}`}
      </div>
      <div class="user-avatar" style="background:var(--g-brand);width:36px;height:36px;font-size:12px;flex-shrink:0">${applicant.avatar}</div>
      <div class="applicant-info">
        <div class="applicant-name">${applicant.name} ${applicant.verified ? '<span class="verified-badge" style="font-size:10px;padding:2px 6px">Verified</span>' : ''}</div>
        <div class="applicant-edu">${applicant.college}</div>
        <div class="tag-list" style="margin-top:4px">${applicant.skills.map(s=>`<span class="tag" style="font-size:10px;padding:2px 8px">${s}</span>`).join('')}</div>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div class="match-score-pill match-${applicant.score>=80?'high':applicant.score>=65?'mid':'low'}" style="font-size:12px;margin-bottom:6px">${applicant.score}%</div>
        <span class="badge ${statusBadge[applicant.status]}" style="font-size:10px">${applicant.status}</span>
      </div>
    </div>
  `;
}

// ---------- Events ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'recruiter') return;
  attachRecruiterEvents();
});

function attachRecruiterEvents() {
  // Post job modal
  const openModal = () => document.getElementById('post-job-modal')?.classList.remove('hidden');
  document.getElementById('post-job-btn')?.addEventListener('click', openModal);
  document.getElementById('post-job-btn-2')?.addEventListener('click', openModal);
  document.getElementById('close-post-modal')?.addEventListener('click', () => {
    document.getElementById('post-job-modal')?.classList.add('hidden');
  });
  document.getElementById('post-job-modal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('post-job-modal'))
      document.getElementById('post-job-modal').classList.add('hidden');
  });

  document.getElementById('submit-job-post')?.addEventListener('click', () => {
    const title = document.getElementById('new-job-title')?.value.trim();
    const domain = document.getElementById('new-job-domain')?.value;
    const stipend = document.getElementById('new-job-stipend')?.value.trim();
    const skills = document.getElementById('new-job-skills')?.value.split(',').map(s=>s.trim()).filter(Boolean);
    const deadline = document.getElementById('new-job-deadline')?.value.trim();
    if (!title) { showRecToast('⚠️ Please fill in the role title'); return; }

    const newJob = { id: 'rj' + Date.now(), title, domain, status: 'active', applicants: 0, deadline: deadline || 'TBD', stipend: stipend || 'TBD', skills };
    jobPostings.unshift(newJob);
    document.getElementById('post-job-modal')?.classList.add('hidden');
    
    // Clear form fields
    ['new-job-title', 'new-job-stipend', 'new-job-skills', 'new-job-desc', 'new-job-duration', 'new-job-deadline'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    showRecToast(`🚀 "${title}" posted! AI matching in progress...`);
    
    // Re-render to show new job
    navigate('recruiter');
  });

  // Filter applicants
  document.getElementById('rank-filter')?.addEventListener('change', (e) => {
    const val = e.target.value;
    const filtered = val === 'all' ? recruiterApplicants : recruiterApplicants.filter(a=>a.status===val);
    const list = document.getElementById('applicants-list');
    if (list) list.innerHTML = filtered.map((a, i) => renderApplicantRow(a, i)).join('');
  });

  // Analytics button
  document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.includes('Analytics') && !btn.id) {
      btn.addEventListener('click', () => showAnalyticsModal());
    }
  });

  // Edit / View buttons on posted jobs
  document.querySelectorAll('.btn-ghost.btn-sm').forEach(btn => {
    const text = btn.textContent.trim();
    if (text === 'Edit') {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showRecToast('📝 Edit mode — feature coming soon in next sprint!');
      });
    }
    if (text === 'View') {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showRecToast('📋 Opening detailed view...');
      });
    }
  });

  // Verify All Portfolios button
  document.querySelectorAll('.btn-teal').forEach(btn => {
    if (btn.textContent.includes('Verify All')) {
      btn.addEventListener('click', () => {
        btn.textContent = '⏳ Verifying...';
        btn.disabled = true;
        btn.style.opacity = '0.6';
        setTimeout(() => {
          btn.textContent = '✅ All Verified!';
          btn.style.opacity = '1';
          showRecToast('⛓️ All candidate portfolios verified on blockchain!');
          setTimeout(() => {
            btn.textContent = 'Verify All Portfolios';
            btn.disabled = false;
          }, 2000);
        }, 2000);
      });
    }
  });

  // Applicant row click — show detail
  document.querySelectorAll('.applicant-row').forEach(row => {
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      const id = row.dataset.applicantId;
      const applicant = recruiterApplicants.find(a => a.id === id);
      if (applicant) showApplicantModal(applicant);
    });
  });
}

function showAnalyticsModal() {
  const existing = document.getElementById('analytics-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'analytics-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px';
  modal.innerHTML = `
    <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:560px;padding:28px;max-height:90vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <h3 style="font-size:20px;font-weight:700">📊 Recruitment Analytics</h3>
        <button id="close-analytics" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
      </div>
      
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
        <div style="padding:16px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
          <div style="font-size:28px;font-weight:800;color:var(--c-primary-2)">420</div>
          <div style="font-size:12px;color:var(--t-muted)">Total Applications</div>
        </div>
        <div style="padding:16px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
          <div style="font-size:28px;font-weight:800;color:var(--c-emerald)">85%</div>
          <div style="font-size:12px;color:var(--t-muted)">Response Rate</div>
        </div>
        <div style="padding:16px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
          <div style="font-size:28px;font-weight:800;color:var(--c-amber)">12</div>
          <div style="font-size:12px;color:var(--t-muted)">Avg Days to Hire</div>
        </div>
        <div style="padding:16px;background:var(--c-surface);border-radius:var(--r-md);text-align:center">
          <div style="font-size:28px;font-weight:800;color:var(--c-teal)">92%</div>
          <div style="font-size:12px;color:var(--t-muted)">Candidate Satisfaction</div>
        </div>
      </div>
      
      <div style="margin-bottom:16px">
        <div style="font-size:14px;font-weight:700;margin-bottom:12px">Application Sources</div>
        ${[
          { label: 'Direct Applications', value: 45, color: 'var(--g-brand)' },
          { label: 'AI-Matched', value: 35, color: 'var(--g-teal)' },
          { label: 'Referrals', value: 20, color: 'linear-gradient(90deg,#f59e0b,#fbbf24)' },
        ].map(item => `
          <div style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
              <span style="color:var(--t-secondary)">${item.label}</span>
              <span style="font-weight:700">${item.value}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${item.value}%;background:${item.color}"></div></div>
          </div>
        `).join('')}
      </div>

      <button class="btn btn-secondary w-full" style="justify-content:center" onclick="document.getElementById('analytics-modal').remove()">Close</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('close-analytics')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

function showApplicantModal(applicant) {
  const existing = document.getElementById('applicant-detail-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'applicant-detail-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px';
  
  const statusColors = { applied: 'badge-sky', screening: 'badge-amber', interview: 'badge-primary', offer: 'badge-emerald' };
  
  modal.innerHTML = `
    <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:480px;padding:28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <h3 style="font-size:18px;font-weight:700">Applicant Profile</h3>
        <button id="close-applicant-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
      </div>

      <div style="text-align:center;margin-bottom:20px">
        <div class="user-avatar" style="width:64px;height:64px;font-size:20px;margin:0 auto 12px">${applicant.avatar}</div>
        <div style="font-size:20px;font-weight:800">${applicant.name}</div>
        <div style="font-size:13px;color:var(--t-muted);margin-top:4px">${applicant.college}</div>
        <div style="margin-top:8px;display:flex;justify-content:center;gap:8px">
          <span class="match-score-pill match-${applicant.score>=80?'high':applicant.score>=65?'mid':'low'}">${applicant.score}% Match</span>
          <span class="badge ${statusColors[applicant.status]}">${applicant.status}</span>
          ${applicant.verified ? '<span class="verified-badge">Verified</span>' : ''}
        </div>
      </div>

      <div class="divider"></div>

      <div style="margin:16px 0">
        <div style="font-size:13px;font-weight:600;color:var(--t-secondary);margin-bottom:8px">Skills</div>
        <div class="tag-list">${applicant.skills.map(s => `<span class="badge badge-primary">${s}</span>`).join('')}</div>
      </div>

      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="this.textContent='📩 Shortlisted!';this.disabled=true;this.style.background='var(--c-emerald)'">Shortlist</button>
        <button class="btn btn-secondary" style="flex:1;justify-content:center" onclick="document.getElementById('applicant-detail-modal').remove()">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('close-applicant-modal')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

function showRecToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--c-bg-3);border:1px solid var(--c-border-2);color:var(--t-primary);padding:12px 18px;border-radius:var(--r-md);font-size:14px;z-index:9999;animation:fadeIn 0.3s ease;box-shadow:var(--shadow-lg)`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

