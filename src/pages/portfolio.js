// ============================================================
// Portfolio Page — Blockchain-Verified Project Portfolio
// ============================================================
import { projects, generateBlockchainHash, currentUser } from '../data.js';

let localProjects = [...projects];
let verifyingId = null;

export function renderPortfolio() {
  const verified = localProjects.filter(p => p.verified).length;
  const total = localProjects.length;

  return `
    <div class="fade-in">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <div>
          <h1 class="page-title">📁 Project Portfolio</h1>
          <p class="page-subtitle">Blockchain-verified project contributions · Tamper-proof individual attribution</p>
        </div>
        <button class="btn btn-primary" id="add-project-btn">+ Add Project</button>
      </div>

      <!-- Portfolio Stats -->
      <div class="grid-4 mb-6">
        <div class="stat-card">
          <div class="stat-icon stat-icon-teal">📁</div>
          <div>
            <div class="stat-value">${total}</div>
            <div class="stat-label">Total Projects</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-emerald">⛓️</div>
          <div>
            <div class="stat-value">${verified}</div>
            <div class="stat-label">Blockchain Verified</div>
            <div class="stat-change up">${Math.round(verified/total*100)}% verified</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-amber">⭐</div>
          <div>
            <div class="stat-value">${localProjects.reduce((s,p) => s+p.stars, 0)}</div>
            <div class="stat-label">GitHub Stars</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary">📝</div>
          <div>
            <div class="stat-value">${localProjects.reduce((s,p) => s+p.githubCommits, 0)}</div>
            <div class="stat-label">Total Commits</div>
          </div>
        </div>
      </div>

      <!-- Blockchain Verification Banner -->
      <div style="background:linear-gradient(135deg,rgba(45,212,191,0.08),rgba(16,185,129,0.04));border:1px solid rgba(45,212,191,0.2);border-radius:var(--r-xl);padding:20px 24px;margin-bottom:24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap">
        <div style="font-size:36px">⛓️</div>
        <div style="flex:1;min-width:200px">
          <div style="font-size:16px;font-weight:700;margin-bottom:4px">Blockchain-Verified Attribution System</div>
          <p style="font-size:13px;color:var(--t-secondary)">
            Every project is hashed and recorded on an immutable ledger. Individual contributions are cryptographically verified,
            solving the group project attribution problem for recruiters.
          </p>
        </div>
        <div style="text-align:right;min-width:160px">
          <div style="display:flex;align-items:center;gap:8px;background:rgba(45,212,191,0.1);border:1px solid rgba(45,212,191,0.2);padding:8px 14px;border-radius:var(--r-md);margin-bottom:8px">
            <span style="color:var(--c-teal)">⛓️</span>
            <span style="font-size:12px;color:var(--t-secondary)">Network: ETH Sepolia</span>
          </div>
          <div style="font-size:11px;color:var(--t-muted)">Last synced: 2 min ago</div>
        </div>
      </div>

      <!-- Projects Grid -->
      <div style="display:flex;flex-direction:column;gap:20px" id="projects-list">
        ${localProjects.map(p => renderProjectCard(p)).join('')}
      </div>

      <!-- Share Portfolio CTA -->
      <div style="margin-top:24px;text-align:center;padding:28px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-xl)">
        <div style="font-size:22px;margin-bottom:10px">🔗</div>
        <div style="font-size:16px;font-weight:700;margin-bottom:8px">Share Your Verified Portfolio</div>
        <p style="font-size:13px;color:var(--t-muted);margin-bottom:16px">Generate a public link with blockchain verification QR code for recruiters</p>
        <div style="display:flex;align-items:center;gap:8px;max-width:460px;margin:0 auto">
          <div style="flex:1;background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-md);padding:10px 14px;font-family:var(--f-mono);font-size:12px;color:var(--c-teal)">
            uniportal.io/portfolio/${currentUser.name.split(' ').join('-').toLowerCase()}
          </div>
          <button class="btn btn-teal btn-sm" id="copy-portfolio-link">Copy Link</button>
        </div>
      </div>

      <!-- Add Project Modal -->
      <div id="add-project-modal" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
        <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:520px;padding:28px;max-height:90vh;overflow-y:auto">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
            <h3 style="font-size:18px;font-weight:700">Add New Project</h3>
            <button id="close-project-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div class="input-group">
              <label class="input-label">Project Title</label>
              <input class="input-field" id="new-proj-title" placeholder="e.g. Smart Healthcare AI" />
            </div>
            <div class="input-group">
              <label class="input-label">Organization</label>
              <input class="input-field" id="new-proj-org" placeholder="e.g. IIT Bombay × Tata" />
            </div>
            <div class="input-group">
              <label class="input-label">Description</label>
              <textarea class="input-field" id="new-proj-desc" rows="3" placeholder="Brief description..." style="resize:none"></textarea>
            </div>
            <div class="input-group">
              <label class="input-label">Tech Stack (comma separated)</label>
              <input class="input-field" id="new-proj-tech" placeholder="Python, React, Docker..." />
            </div>
            <div class="input-group">
              <label class="input-label">Your Contribution %</label>
              <input class="input-field" id="new-proj-contrib" type="number" min="1" max="100" placeholder="e.g. 40" />
            </div>
            <div style="padding:12px;background:rgba(45,212,191,0.08);border:1px solid rgba(45,212,191,0.2);border-radius:var(--r-md);font-size:12px;color:var(--t-secondary)">
              ⛓️ This project will be automatically hashed and submitted for blockchain verification
            </div>
            <button class="btn btn-primary" style="justify-content:center" id="save-new-project">
              ⛓️ Save & Verify on Blockchain
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProjectCard(project) {
  const statusColors = { completed: 'badge-emerald', ongoing: 'badge-amber' };
  const typeColors = { 'Academic Project': 'badge-primary', 'Co-sponsored Research': 'badge-teal', 'Research': 'badge-sky' };

  return `
    <div class="project-card" data-project-id="${project.id}">
      <div class="project-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:4px">
            <h3 class="project-title">${project.title}</h3>
            ${project.verified ? '<span class="verified-badge">Blockchain Verified</span>' : '<span class="badge badge-amber">⏳ Pending Verification</span>'}
          </div>
          <div class="project-org">🏛️ ${project.org} · ${project.year}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
          <span class="badge ${statusColors[project.status] || 'badge-primary'}">${project.status}</span>
          <span class="badge ${typeColors[project.type] || 'badge-primary'}" style="font-size:10px">${project.type}</span>
        </div>
      </div>

      <p style="font-size:13px;color:var(--t-secondary);line-height:1.6;margin:12px 0">${project.description}</p>

      <!-- Tech Stack -->
      <div class="tag-list mb-4">
        ${project.techStack.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>

      <div class="divider"></div>

      <!-- Contribution Breakdown -->
      <div class="contribution-section">
        <div style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--t-secondary)">
          👥 Individual Contribution Breakdown
          <span style="font-size:11px;color:var(--t-muted);font-weight:400;margin-left:8px">
            (Blockchain-verified · Immutable record)
          </span>
        </div>
        ${project.members.map(m => `
          <div class="member-contribution">
            <div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:${memberGradient(m.avatar)};flex-shrink:0">${m.avatar}</div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px">
                <span style="font-weight:600;color:${m.avatar==='AS'?'var(--c-primary-2)':'var(--t-secondary)'}">${m.name} ${m.avatar==='AS'?'(You)':''}</span>
                <span style="color:var(--t-muted)">${m.tasks}</span>
                <span style="font-weight:700;color:${m.contribution>=35?'var(--c-emerald)':'var(--t-primary)'}">${m.contribution}%</span>
              </div>
              <div class="progress-bar member-contrib-bar">
                <div class="progress-fill" style="width:${m.contribution}%;background:${m.avatar==='AS'?'var(--g-brand)':'rgba(148,163,184,0.4)'}"></div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Blockchain Hash -->
      ${project.verified ? `
        <div style="margin-top:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
            <div style="font-size:11px;color:var(--t-muted)">Transaction Hash</div>
            <span style="font-size:11px;color:var(--c-teal)">⛓️ Sepolia Testnet</span>
          </div>
          <div class="chain-hash" style="cursor:pointer" title="Click to view on explorer">${project.hash}</div>
        </div>
      ` : `
        <button class="btn btn-teal btn-sm" id="verify-btn-${project.id}" style="margin-top:14px">
          ⛓️ Verify on Blockchain
        </button>
      `}

      <!-- Footer Stats -->
      <div style="display:flex;align-items:center;gap:16px;margin-top:14px;padding-top:14px;border-top:1px solid var(--c-border)">
        <span style="font-size:12px;color:var(--t-muted)">⭐ ${project.stars} Stars</span>
        <span style="font-size:12px;color:var(--t-muted)">📝 ${project.githubCommits} Commits</span>
        ${project.blockchainTx ? `<span style="font-size:12px;color:var(--c-teal)">🔗 ${project.blockchainTx}</span>` : ''}
        <span style="margin-left:auto">
          <button class="btn btn-ghost btn-sm" onclick="this.textContent='Copied!';setTimeout(()=>this.textContent='Share',1500)">Share</button>
        </span>
      </div>
    </div>
  `;
}

function memberGradient(initials) {
  const gradients = {
    AS: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    PP: 'linear-gradient(135deg,#f43f5e,#ec4899)',
    RK: 'linear-gradient(135deg,#f59e0b,#f97316)',
    SG: 'linear-gradient(135deg,#10b981,#059669)',
    MN: 'linear-gradient(135deg,#38bdf8,#0ea5e9)',
    KR: 'linear-gradient(135deg,#a855f7,#7c3aed)',
    AI: 'linear-gradient(135deg,#2dd4bf,#0f766e)',
  };
  return gradients[initials] || 'linear-gradient(135deg,#6366f1,#8b5cf6)';
}

// ---------- Events ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'portfolio') return;
  attachPortfolioEvents();
});

function attachPortfolioEvents() {
  // Add project modal
  document.getElementById('add-project-btn')?.addEventListener('click', () => {
    document.getElementById('add-project-modal')?.classList.remove('hidden');
  });
  document.getElementById('close-project-modal')?.addEventListener('click', () => {
    document.getElementById('add-project-modal')?.classList.add('hidden');
  });
  document.getElementById('add-project-modal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('add-project-modal'))
      document.getElementById('add-project-modal').classList.add('hidden');
  });

  document.getElementById('save-new-project')?.addEventListener('click', () => {
    const title = document.getElementById('new-proj-title')?.value.trim();
    const org = document.getElementById('new-proj-org')?.value.trim();
    const desc = document.getElementById('new-proj-desc')?.value.trim();
    const tech = document.getElementById('new-proj-tech')?.value.split(',').map(t=>t.trim()).filter(Boolean);
    const contrib = parseInt(document.getElementById('new-proj-contrib')?.value) || 50;
    if (!title) return;

    const hash = generateBlockchainHash({ title, org });
    const newProject = {
      id: 'p' + Date.now(),
      title,
      org: org || 'Personal Project',
      type: 'Academic Project',
      status: 'ongoing',
      verified: false,
      hash,
      year: '2026',
      techStack: tech.length ? tech : ['Python'],
      members: [{ name: currentUser.name, avatar: 'AS', contribution: contrib, tasks: 'Lead Developer' }],
      description: desc || 'New project added to portfolio.',
      githubCommits: 0,
      stars: 0,
      blockchainTx: null,
    };

    localProjects.unshift(newProject);
    const list = document.getElementById('projects-list');
    if (list) {
      const div = document.createElement('div');
      div.innerHTML = renderProjectCard(newProject);
      list.insertBefore(div.firstElementChild, list.firstChild);
    }

    document.getElementById('add-project-modal')?.classList.add('hidden');
    showPortfolioToast(`✅ "${title}" added! Submitting for blockchain verification...`);
    setTimeout(() => startVerification(newProject.id), 2000);
  });

  // Verify button
  document.querySelectorAll('[id^="verify-btn-"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.id.replace('verify-btn-', '');
      startVerification(id);
    });
  });

  // Copy portfolio link
  document.getElementById('copy-portfolio-link')?.addEventListener('click', () => {
    const link = `uniportal.io/portfolio/${currentUser.name.split(' ').join('-').toLowerCase()}`;
    navigator.clipboard?.writeText(link);
    showPortfolioToast('🔗 Portfolio link copied!');
  });
}

function startVerification(projectId) {
  const btn = document.getElementById(`verify-btn-${projectId}`);
  if (btn) {
    btn.textContent = '⏳ Verifying...';
    btn.disabled = true;
    btn.style.opacity = '0.6';
  }
  setTimeout(() => {
    const proj = localProjects.find(p => p.id === projectId);
    if (proj) {
      proj.verified = true;
      proj.hash = generateBlockchainHash(proj);
      proj.blockchainTx = '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6);
    }
    const card = document.querySelector(`[data-project-id="${projectId}"]`);
    if (card && proj) {
      card.outerHTML = renderProjectCard(proj);
    }
    showPortfolioToast('✅ Project verified on blockchain!');
  }, 3000);
}

function showPortfolioToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--c-bg-3);border:1px solid var(--c-border-2);color:var(--t-primary);padding:12px 18px;border-radius:var(--r-md);font-size:14px;z-index:9999;animation:fadeIn 0.3s ease;box-shadow:var(--shadow-lg)`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
