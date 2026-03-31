// ============================================================
// Mentor Connect Page
// ============================================================
import { mentors } from '../data.js';

let activeFilter = 'all';
let requestSent = new Set();

export function renderMentorConnect() {
  return `
    <div class="fade-in">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <div>
          <h1 class="page-title">🤝 Mentor Connect</h1>
          <p class="page-subtitle">Connect with top industry professionals & academicians for guidance</p>
        </div>
        <span class="badge badge-emerald" style="padding:8px 16px;font-size:13px">🟢 ${mentors.filter(m=>m.availability==='Available').length} Mentors Available</span>
      </div>

      <!-- Search + Filter -->
      <div style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
        <div style="flex:1;min-width:200px;display:flex;align-items:center;gap:10px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-md);padding:10px 14px">
          <span>🔍</span>
          <input type="text" class="input-field" id="mentor-search" placeholder="Search by name, domain, or company..." style="background:none;border:none;padding:0;font-size:14px"/>
        </div>
        <select class="select-field" id="mentor-filter" style="width:180px">
          <option value="all">All Domains</option>
          <option value="ML/AI">ML / AI</option>
          <option value="SDE">Software Dev</option>
          <option value="Product">Product</option>
          <option value="Design">Design</option>
          <option value="Data">Data Science</option>
        </select>
      </div>

      <!-- Filter Tags -->
      <div class="tag-list mb-6">
        <span class="tag ${activeFilter==='all'?'active':''}" data-mentor-filter="all">All Mentors</span>
        <span class="tag" data-mentor-filter="Available">🟢 Available</span>
        <span class="tag" data-mentor-filter="Free">💚 Free Sessions</span>
        <span class="tag" data-mentor-filter="Google">🔍 Google</span>
        <span class="tag" data-mentor-filter="Microsoft">🪟 Microsoft</span>
        <span class="tag" data-mentor-filter="IIT">🏛️ IIT Faculty</span>
      </div>

      <!-- Stats Row -->
      <div class="grid-4 mb-6">
        <div class="stat-card">
          <div class="stat-icon stat-icon-emerald">🤝</div>
          <div>
            <div class="stat-value">${mentors.length}</div>
            <div class="stat-label">Total Mentors</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary">🏢</div>
          <div>
            <div class="stat-value">6</div>
            <div class="stat-label">Top Companies</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-teal">⭐</div>
          <div>
            <div class="stat-value">4.83</div>
            <div class="stat-label">Avg Rating</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-amber">👥</div>
          <div>
            <div class="stat-value">467</div>
            <div class="stat-label">Students Mentored</div>
          </div>
        </div>
      </div>

      <!-- Co-Sponsored Projects Banner -->
      <div style="background:linear-gradient(135deg,rgba(99,102,241,0.1),rgba(139,92,246,0.06));border:1px solid rgba(99,102,241,0.2);border-radius:var(--r-xl);padding:20px 24px;margin-bottom:24px">
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
          <div style="font-size:32px">🏛️</div>
          <div style="flex:1">
            <div style="font-size:15px;font-weight:700;margin-bottom:6px">Industry × Academia Co-sponsored Projects</div>
            <p style="font-size:13px;color:var(--t-secondary)">Connect with mentors who can sponsor your academic project with real-world industry problems &amp; datasets.</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:140px">
            <div class="badge badge-primary">🔬 Research Projects: 12</div>
            <div class="badge badge-teal">💰 Sponsored: ₹2.4L/yr avg</div>
          </div>
        </div>
      </div>

      <!-- Mentor Grid -->
      <div class="grid-3" id="mentor-grid">
        ${mentors.map(m => renderMentorCard(m)).join('')}
      </div>

      <!-- Mentor Request Modal -->
      <div id="mentor-modal" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
        <div id="mentor-modal-content" style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:520px;padding:28px">
        </div>
      </div>
    </div>
  `;
}

function renderMentorCard(mentor) {
  const isSent = requestSent.has(mentor.id);
  const stars = '⭐'.repeat(Math.floor(mentor.rating));
  const halfStar = mentor.rating % 1 >= 0.5 ? '½' : '';

  return `
    <div class="mentor-card">
      <div style="position:relative;margin-bottom:4px">
        <div class="mentor-avatar" style="background:${mentor.avatarBg}">${mentor.avatar}</div>
        <span class="badge ${mentor.availability==='Available'?'badge-emerald':'badge-amber'}"
              style="position:absolute;bottom:0;right:calc(50% - 60px);font-size:10px">
          ${mentor.availability === 'Available' ? '🟢 Available' : '🟡 Busy'}
        </span>
      </div>
      <div class="mentor-name">${mentor.name}</div>
      <div class="mentor-title">${mentor.title}</div>
      <div class="mentor-stars">${stars}${halfStar} <span style="color:var(--t-muted);font-size:12px">${mentor.rating} (${mentor.reviews} reviews)</span></div>

      <div style="display:flex;justify-content:center;gap:16px;margin-bottom:14px">
        <div style="text-align:center">
          <div style="font-size:16px;font-weight:800;color:var(--t-primary)">${mentor.projects}</div>
          <div style="font-size:10px;color:var(--t-muted)">Projects</div>
        </div>
        <div style="color:var(--c-border);line-height:32px">|</div>
        <div style="text-align:center">
          <div style="font-size:16px;font-weight:800;color:var(--t-primary)">${mentor.mentees}</div>
          <div style="font-size:10px;color:var(--t-muted)">Mentees</div>
        </div>
        <div style="color:var(--c-border);line-height:32px">|</div>
        <div style="text-align:center">
          <div style="font-size:13px;font-weight:700;color:${mentor.fee.includes('Free')?'var(--c-emerald)':'var(--t-primary)'}">${mentor.fee.includes('Free')?'Free':mentor.fee.split('/')[0]}</div>
          <div style="font-size:10px;color:var(--t-muted)">Session</div>
        </div>
      </div>

      <div class="tag-list" style="justify-content:center;margin-bottom:14px">
        ${mentor.expertise.slice(0,3).map(e => `<span class="tag">${e}</span>`).join('')}
      </div>

      <div style="display:flex;gap:8px">
        <button class="btn btn-secondary btn-sm" style="flex:1;justify-content:center" data-mentor-view="${mentor.id}">
          View Profile
        </button>
        <button class="btn ${isSent?'btn-secondary':'btn-primary'} btn-sm" style="flex:1;justify-content:center"
                data-mentor-request="${mentor.id}" ${isSent?'disabled':''}>
          ${isSent ? '✅ Sent' : '📩 Request'}
        </button>
      </div>
    </div>
  `;
}

// ---------- Events ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'mentor-connect') return;
  attachMentorEvents();
});

function attachMentorEvents() {
  // Search
  document.getElementById('mentor-search')?.addEventListener('input', filterMentors);
  document.getElementById('mentor-filter')?.addEventListener('change', filterMentors);

  // Filter tags
  document.querySelectorAll('[data-mentor-filter]').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('[data-mentor-filter]').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      activeFilter = tag.dataset.mentorFilter;
      filterMentors();
    });
  });

  // Mentor card buttons
  document.addEventListener('click', handleMentorClick);
}

function filterMentors() {
  const search = document.getElementById('mentor-search')?.value.toLowerCase() || '';
  const domain = document.getElementById('mentor-filter')?.value || 'all';

  let filtered = mentors.filter(m => {
    const matchSearch = !search ||
      m.name.toLowerCase().includes(search) ||
      m.domain.toLowerCase().includes(search) ||
      m.company.toLowerCase().includes(search) ||
      m.expertise.some(e => e.toLowerCase().includes(search));
    const matchDomain = domain === 'all' || m.domain.toLowerCase().includes(domain.toLowerCase());
    const matchFilter = activeFilter === 'all' ||
      (activeFilter === 'Available' && m.availability === 'Available') ||
      (activeFilter === 'Free' && m.fee.toLowerCase().includes('free')) ||
      m.company.toLowerCase().includes(activeFilter.toLowerCase()) ||
      (activeFilter === 'IIT' && m.company.includes('IIT'));
    return matchSearch && matchDomain && matchFilter;
  });

  const grid = document.getElementById('mentor-grid');
  if (grid) {
    grid.innerHTML = filtered.length
      ? filtered.map(m => renderMentorCard(m)).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--t-muted)">No mentors found</div>`;
  }
}

function handleMentorClick(e) {
  const requestBtn = e.target.closest('[data-mentor-request]');
  if (requestBtn && !requestBtn.disabled) {
    const id = requestBtn.dataset.mentorRequest;
    requestSent.add(id);
    requestBtn.textContent = '✅ Sent';
    requestBtn.disabled = true;
    requestBtn.classList.remove('btn-primary');
    requestBtn.classList.add('btn-secondary');
    const mentor = mentors.find(m => m.id === id);
    showMentorToast(`📩 Mentorship request sent to ${mentor?.name}!`);
    return;
  }

  const viewBtn = e.target.closest('[data-mentor-view]');
  if (viewBtn) {
    const id = viewBtn.dataset.mentorView;
    const mentor = mentors.find(m => m.id === id);
    if (mentor) showMentorModal(mentor);
  }
}

function showMentorModal(mentor) {
  const modal = document.getElementById('mentor-modal');
  const content = document.getElementById('mentor-modal-content');
  if (!modal || !content) return;
  const isSent = requestSent.has(mentor.id);

  content.innerHTML = `
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <h3 style="font-size:18px;font-weight:700">Mentor Profile</h3>
        <button id="close-mentor-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
      </div>

      <div style="text-align:center;margin-bottom:20px">
        <div class="mentor-avatar" style="background:${mentor.avatarBg};width:80px;height:80px;font-size:36px;margin:0 auto 12px">${mentor.avatar}</div>
        <div style="font-size:20px;font-weight:800;">${mentor.name}</div>
        <div style="font-size:14px;color:var(--t-muted);margin-top:4px">${mentor.title}</div>
        <div style="margin-top:8px">
          <span class="badge ${mentor.availability==='Available'?'badge-emerald':'badge-amber'}">${mentor.availability}</span>
        </div>
      </div>

      <div class="divider"></div>

      <div style="display:flex;justify-content:space-around;margin:16px 0">
        <div style="text-align:center"><div style="font-size:22px;font-weight:800">${mentor.projects}</div><div style="font-size:11px;color:var(--t-muted)">Projects</div></div>
        <div style="text-align:center"><div style="font-size:22px;font-weight:800">${mentor.mentees}</div><div style="font-size:11px;color:var(--t-muted)">Mentees</div></div>
        <div style="text-align:center"><div style="font-size:22px;font-weight:800">${mentor.rating}</div><div style="font-size:11px;color:var(--t-muted)">Rating</div></div>
        <div style="text-align:center"><div style="font-size:14px;font-weight:700;color:${mentor.fee.includes('Free')?'var(--c-emerald)':'var(--t-primary)'}">${mentor.fee.includes('Free')?'Free':mentor.fee.split('/')[0]}</div><div style="font-size:11px;color:var(--t-muted)">Session</div></div>
      </div>

      <div class="divider"></div>

      <div style="margin:14px 0">
        <div style="font-size:13px;font-weight:700;margin-bottom:8px;color:var(--t-secondary)">Expertise</div>
        <div class="tag-list">${mentor.expertise.map(e=>`<span class="badge badge-primary">${e}</span>`).join('')}</div>
      </div>

      <div style="margin:14px 0">
        <div style="font-size:13px;font-weight:700;margin-bottom:8px;color:var(--t-secondary)">Book a Session</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          ${['Mon 2PM','Tue 4PM','Wed 11AM','Thu 3PM','Fri 1PM','Sat 10AM'].map(t => `
            <button class="btn btn-ghost btn-sm" style="font-size:11px" onclick="this.classList.toggle('btn-primary');this.classList.toggle('btn-ghost')">${t}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn btn-primary" style="flex:1;justify-content:center" id="send-mentor-request-modal" data-mentor-id="${mentor.id}" ${isSent?'disabled':''}>
          ${isSent ? '✅ Request Sent' : '📩 Send Mentorship Request'}
        </button>
        <button class="btn btn-secondary btn-sm" id="close-mentor-modal-2">Cancel</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.getElementById('close-mentor-modal')?.addEventListener('click', () => modal.classList.add('hidden'));
  document.getElementById('close-mentor-modal-2')?.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

  document.getElementById('send-mentor-request-modal')?.addEventListener('click', (ev) => {
    const id = ev.currentTarget.dataset.mentorId;
    requestSent.add(id);
    ev.currentTarget.textContent = '✅ Request Sent';
    ev.currentTarget.disabled = true;
    showMentorToast(`📩 Request sent to ${mentor.name}!`);
    setTimeout(() => modal.classList.add('hidden'), 1500);
  });
}

function showMentorToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--c-bg-3);border:1px solid var(--c-border-2);color:var(--t-primary);padding:12px 18px;border-radius:var(--r-md);font-size:14px;z-index:9999;animation:fadeIn 0.3s ease;box-shadow:var(--shadow-lg)`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
