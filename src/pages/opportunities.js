// ============================================================
// Opportunities Page — Smart Search + Job Cards
// ============================================================
import { jobs } from '../data.js';

let activeFilters = { domain: 'all', type: 'all', search: '' };
let savedJobs = new Set(['j006', 'j001']);

export function renderOpportunities() {
  return `
    <div class="fade-in">
      <div class="page-header">
        <h1 class="page-title">🔍 Opportunity Discovery</h1>
        <p class="page-subtitle">AI-matched internships, research projects, and co-sponsored opportunities</p>
      </div>

      <!-- Search & Filter Bar -->
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-xl);padding:20px;margin-bottom:24px">
        <div style="display:flex;gap:12px;margin-bottom:14px;flex-wrap:wrap">
          <div style="flex:1;min-width:200px;display:flex;align-items:center;gap:10px;background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-md);padding:10px 14px">
            <span style="font-size:16px">🔍</span>
            <input type="text" placeholder="Search by role, company, or skill..." id="opp-search" class="input-field" style="background:none;border:none;padding:0;font-size:14px" value="${activeFilters.search}"/>
          </div>
          <select class="select-field" id="opp-domain-filter" style="width:160px">
            <option value="all">All Domains</option>
            <option value="SDE">Software Dev</option>
            <option value="ML/AI">ML / AI</option>
            <option value="Data Science">Data Science</option>
            <option value="Research">Research</option>
          </select>
          <select class="select-field" id="opp-type-filter" style="width:160px">
            <option value="all">All Types</option>
            <option value="Internship">Internship</option>
            <option value="Research Internship">Research</option>
            <option value="Academic Project">Academic Project</option>
          </select>
          <button class="btn btn-primary" id="opp-search-btn">Search</button>
        </div>
        <!-- Filter Tags -->
        <div class="tag-list">
          <span class="tag active" data-domain="all">All</span>
          <span class="tag" data-domain="SDE">🖥️ SDE</span>
          <span class="tag" data-domain="ML/AI">🧠 ML/AI</span>
          <span class="tag" data-domain="Data Science">📊 Data Science</span>
          <span class="tag" data-domain="Research">🔬 Research</span>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs" id="opp-tabs">
        <button class="tab active" data-tab="all">All Opportunities</button>
        <button class="tab" data-tab="internship">Internships</button>
        <button class="tab" data-tab="academic">Academic Projects</button>
        <button class="tab" data-tab="saved">Saved (${savedJobs.size})</button>
      </div>

      <!-- Results Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <div style="font-size:14px;color:var(--t-muted)">
          Showing <strong style="color:var(--t-primary)" id="opp-count">${jobs.length}</strong> opportunities · Sorted by AI Match
        </div>
        <div style="display:flex;gap:8px;font-size:12px;color:var(--t-muted)">
          <span>🤖 AI Match</span>&nbsp;|&nbsp;
          <span>📅 Deadline</span>&nbsp;|&nbsp;
          <span>💰 Stipend</span>
        </div>
      </div>

      <!-- Featured Banner -->
      <div style="background:linear-gradient(135deg,rgba(99,102,241,0.12),rgba(139,92,246,0.08));border:1px solid rgba(99,102,241,0.2);border-radius:var(--r-xl);padding:20px 24px;margin-bottom:20px;display:flex;align-items:center;gap:16px">
        <span style="font-size:32px">⭐</span>
        <div style="flex:1">
          <div style="font-size:11px;color:var(--c-primary-2);font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Featured · Highest Match for You</div>
          <div style="font-size:17px;font-weight:700;color:var(--t-primary)">IITB Research × NLP Co-sponsored Project</div>
          <div style="font-size:13px;color:var(--t-secondary)">6-month industry-backed academic project · 93% match · ₹15,000/mo</div>
        </div>
        <div style="text-align:right">
          <div class="match-score-pill match-high" style="font-size:16px;padding:6px 14px;margin-bottom:8px">93% Match</div>
          <button class="btn btn-primary btn-sm" onclick="document.getElementById('apply-j006').click()">Apply Now</button>
        </div>
      </div>

      <!-- Job Cards Grid -->
      <div class="grid-auto" id="jobs-grid">
        ${renderJobCards(jobs)}
      </div>

      <!-- Job Detail Modal -->
      <div id="job-modal" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
        <div id="job-modal-content" style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:640px;max-height:90vh;overflow-y:auto">
        </div>
      </div>
    </div>
  `;
}

function renderJobCards(jobList) {
  if (!jobList.length) return `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--t-muted)">No opportunities found matching your criteria</div>`;

  return jobList.map(job => {
    const matchClass = job.matchScore >= 80 ? 'match-high' : job.matchScore >= 65 ? 'match-mid' : 'match-low';
    const isSaved = savedJobs.has(job.id);
    return `
      <div class="job-card fade-in" data-job-id="${job.id}">
        <div class="job-header">
          <div style="display:flex;align-items:center;gap:12px">
            <div class="company-logo" style="background:${job.bgColor}">${job.logo}</div>
            <div>
              <div class="job-company">${job.company}</div>
              <div class="job-title">${job.title}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <div class="match-score-pill ${matchClass}">${job.matchScore}% match</div>
            ${job.isAcademic ? '<span class="badge badge-teal">Academic</span>' : ''}
            ${job.featured ? '<span class="badge badge-amber">⭐ Featured</span>' : ''}
          </div>
        </div>

        <div class="job-meta">
          <span class="job-meta-item">📍 ${job.location}</span>
          <span class="job-meta-item">⏱️ ${job.duration}</span>
          <span class="job-meta-item">💰 ${job.stipend}</span>
        </div>

        <p style="font-size:13px;color:var(--t-secondary);line-height:1.6;margin:10px 0">${job.description}</p>

        <div class="tag-list mb-4">
          ${job.skills.map(s => `<span class="tag">${s}</span>`).join('')}
        </div>

        <!-- Skill Gap indicator -->
        <div style="margin:12px 0;padding:10px;background:var(--c-surface-2);border-radius:var(--r-md)">
          <div style="font-size:11px;color:var(--t-muted);margin-bottom:6px;">Skill Match</div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${job.matchScore}%"></div>
          </div>
          <div style="font-size:11px;color:var(--t-muted);margin-top:4px">${job.matchScore}% of required skills matched · ${100-job.matchScore}% gap to close</div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px">
          <div>
            <span style="font-size:12px;color:var(--t-muted)">📅 Deadline: <strong style="color:var(--c-rose)">${job.deadline}</strong></span>
            <span style="font-size:12px;color:var(--t-muted);margin-left:12px">👥 ${job.applicants.toLocaleString()} applicants</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-icon btn-ghost save-btn" data-job-id="${job.id}" title="Save job" aria-label="Save job">
              ${isSaved ? '❤️' : '🤍'}
            </button>
            <button class="btn btn-primary btn-sm apply-btn" id="apply-${job.id}" data-job-id="${job.id}">Apply</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ---------- Events ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'opportunities') return;
  attachOpportunityEvents();
});

function attachOpportunityEvents() {
  // Search
  const searchInput = document.getElementById('opp-search');
  const searchBtn = document.getElementById('opp-search-btn');

  if (searchBtn) {
    searchBtn.addEventListener('click', filterJobs);
  }
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') filterJobs(); });
  }

  // Domain filter tags
  document.querySelectorAll('[data-domain]').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('[data-domain]').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      activeFilters.domain = tag.dataset.domain;
      filterJobs();
    });
  });

  // Tabs
  document.querySelectorAll('#opp-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#opp-tabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabVal = tab.dataset.tab;
      let filtered = jobs;
      if (tabVal === 'internship') filtered = jobs.filter(j => !j.isAcademic);
      else if (tabVal === 'academic') filtered = jobs.filter(j => j.isAcademic);
      else if (tabVal === 'saved') filtered = jobs.filter(j => savedJobs.has(j.id));
      updateGrid(filtered);
    });
  });

  // Save buttons
  document.addEventListener('click', handleJobClick);
}

function filterJobs() {
  const search = document.getElementById('opp-search')?.value.toLowerCase() || '';
  const domain = document.getElementById('opp-domain-filter')?.value || 'all';

  let filtered = jobs.filter(j => {
    const matchesSearch = !search ||
      j.title.toLowerCase().includes(search) ||
      j.company.toLowerCase().includes(search) ||
      j.skills.some(s => s.toLowerCase().includes(search));
    const matchesDomain = domain === 'all' || j.domain === domain;
    return matchesSearch && matchesDomain;
  });

  updateGrid(filtered);
}

function updateGrid(filtered) {
  const grid = document.getElementById('jobs-grid');
  const countEl = document.getElementById('opp-count');
  if (grid) grid.innerHTML = renderJobCards(filtered);
  if (countEl) countEl.textContent = filtered.length;
}

function handleJobClick(e) {
  // Save button
  const saveBtn = e.target.closest('.save-btn');
  if (saveBtn) {
    const jobId = saveBtn.dataset.jobId;
    if (savedJobs.has(jobId)) {
      savedJobs.delete(jobId);
      saveBtn.textContent = '🤍';
    } else {
      savedJobs.add(jobId);
      saveBtn.textContent = '❤️';
    }
    return;
  }

  // Apply button
  const applyBtn = e.target.closest('.apply-btn');
  if (applyBtn) {
    const jobId = applyBtn.dataset.jobId;
    const job = jobs.find(j => j.id === jobId);
    if (job) showJobModal(job);
    return;
  }

  // Click on job card to show detail
  const jobCard = e.target.closest('.job-card');
  if (jobCard && !e.target.closest('button')) {
    const jobId = jobCard.dataset.jobId;
    const job = jobs.find(j => j.id === jobId);
    if (job) showJobModal(job);
  }

  // Close modal
  if (e.target.id === 'job-modal' || e.target.id === 'close-modal') {
    document.getElementById('job-modal').classList.add('hidden');
  }
}

function showJobModal(job) {
  const modal = document.getElementById('job-modal');
  const content = document.getElementById('job-modal-content');
  if (!modal || !content) return;

  const matchClass = job.matchScore >= 80 ? 'match-high' : job.matchScore >= 65 ? 'match-mid' : 'match-low';
  content.innerHTML = `
    <div style="padding:28px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:14px">
          <div class="company-logo" style="background:${job.bgColor};width:56px;height:56px;font-size:28px">${job.logo}</div>
          <div>
            <div style="font-size:20px;font-weight:700;color:var(--t-primary)">${job.title}</div>
            <div style="font-size:14px;color:var(--t-muted);margin-top:2px">${job.company} · ${job.location}</div>
          </div>
        </div>
        <button id="close-modal" style="background:none;border:none;cursor:pointer;font-size:24px;color:var(--t-muted);padding:4px">✕</button>
      </div>

      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px">
        <span class="badge badge-primary">⏱️ ${job.duration}</span>
        <span class="badge badge-teal">💰 ${job.stipend}</span>
        <span class="badge badge-amber">📅 Due ${job.deadline}</span>
        <span class="badge badge-sky">👥 ${job.applicants} applicants</span>
        <span class="match-score-pill ${matchClass}">🎯 ${job.matchScore}% Match</span>
      </div>

      <div class="divider"></div>

      <div style="margin:20px 0">
        <h4 style="font-size:15px;font-weight:700;margin-bottom:8px">About This Role</h4>
        <p style="font-size:14px;color:var(--t-secondary);line-height:1.7">${job.description}. This is an excellent opportunity to gain hands-on experience in a high-impact environment. You'll be working with some of the best engineers in the industry on real problems that affect millions of users.</p>
      </div>

      <div style="margin:20px 0">
        <h4 style="font-size:15px;font-weight:700;margin-bottom:10px">Required Skills</h4>
        <div class="tag-list">
          ${job.skills.map(s => `<span class="badge badge-primary">${s}</span>`).join('')}
        </div>
      </div>

      <div style="margin:20px 0">
        <h4 style="font-size:15px;font-weight:700;margin-bottom:10px">Your Skill Match</h4>
        <div style="background:var(--c-surface);border-radius:var(--r-md);padding:14px">
          <div class="progress-bar" style="height:8px;margin-bottom:8px">
            <div class="progress-fill" style="width:${job.matchScore}%"></div>
          </div>
          <div style="font-size:13px;color:var(--t-secondary)">
            Your profile matches <strong>${job.matchScore}%</strong> of the requirements.
            ${job.matchScore < 85 ? `Consider strengthening: ${job.skills.filter(s => !['Python','React','Machine Learning'].includes(s)).slice(0,2).join(', ')}.` : 'Excellent match!'}
          </div>
        </div>
      </div>

      <div style="display:flex;gap:12px;margin-top:24px">
        <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="
          this.textContent='✅ Applied!'; this.disabled=true; this.style.background='var(--c-emerald)';
          setTimeout(()=>document.getElementById('job-modal').classList.add('hidden'),1500)">
          Apply Now
        </button>
        <button class="btn btn-secondary" onclick="document.getElementById('job-modal').classList.add('hidden')">Close</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.getElementById('close-modal')?.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
}
