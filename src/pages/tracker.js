// ============================================================
// Application Tracker — Kanban Board with Drag-and-Drop
// ============================================================
import { applications } from '../data.js';

const columns = {
  applied:   { label: 'Applied',   icon: '📬', color: 'var(--c-sky)',     cls: 'col-applied' },
  screening: { label: 'Screening', icon: '🔎', color: 'var(--c-amber)',   cls: 'col-screening' },
  interview: { label: 'Interview', icon: '🎙️', color: 'var(--c-primary-2)',cls: 'col-interview' },
  offer:     { label: 'Offer! 🎉', icon: '🎁', color: 'var(--c-emerald)', cls: 'col-offer' },
};

let cards = applications.map(a => ({ ...a }));
let draggedId = null;
let addModalOpen = false;

export function renderTracker() {
  const countByStatus = {};
  Object.keys(columns).forEach(k => { countByStatus[k] = cards.filter(c => c.status === k).length; });

  return `
    <div class="fade-in">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <div>
          <h1 class="page-title">📋 Application Tracker</h1>
          <p class="page-subtitle">Drag cards across stages · Track milestones · Manage documents</p>
        </div>
        <button class="btn btn-primary" id="add-app-btn">+ Add Application</button>
      </div>

      <!-- Summary Stats -->
      <div class="grid-4 mb-6">
        ${Object.entries(columns).map(([key, col]) => `
          <div class="stat-card" style="border-left:3px solid ${col.color}">
            <div style="font-size:24px">${col.icon}</div>
            <div>
              <div class="stat-value" style="color:${col.color}">${countByStatus[key]}</div>
              <div class="stat-label">${col.label}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Pipeline Progress -->
      <div class="card" style="border-radius:var(--r-xl);margin-bottom:20px">
        <div style="font-size:14px;font-weight:600;margin-bottom:12px">Application Pipeline</div>
        <div style="position:relative;display:flex;align-items:center;gap:0">
          ${Object.entries(columns).map(([key, col], idx, arr) => {
            const cnt = countByStatus[key];
            const isDone = key === 'offer';
            return `
              <div style="flex:1;text-align:center;position:relative">
                <div style="width:40px;height:40px;border-radius:50%;background:${cnt>0?col.color:'var(--c-surface-2)'};border:2px solid ${col.color};display:flex;align-items:center;justify-content:center;margin:0 auto 6px;font-size:18px;transition:all 0.3s">
                  ${cnt > 0 ? col.icon : '○'}
                </div>
                <div style="font-size:11px;font-weight:600;color:${cnt>0?col.color:'var(--t-muted)'}">${col.label}</div>
                <div style="font-size:20px;font-weight:800;color:var(--t-primary)">${cnt}</div>
                ${idx < arr.length-1 ? `<div style="position:absolute;top:19px;left:50%;right:-50%;height:2px;background:${cnt>0?col.color:'var(--c-border)'};z-index:0"></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Kanban Board -->
      <div class="kanban-board" id="kanban-board">
        ${Object.entries(columns).map(([status, col]) => {
          const colCards = cards.filter(c => c.status === status);
          return `
            <div class="kanban-col ${col.cls}" data-status="${status}" id="col-${status}">
              <div class="kanban-col-header">
                <span class="kanban-col-title">${col.icon} ${col.label}</span>
                <span class="kanban-count">${colCards.length}</span>
              </div>
              <div class="kanban-cards" id="cards-${status}">
                ${colCards.map(card => renderKanbanCard(card, col.color)).join('')}
                <div class="kanban-drop-zone" data-drop="${status}">
                  Drop here
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Add Application Modal -->
      <div id="add-app-modal" class="${addModalOpen?'':'hidden'}" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px">
        <div style="background:var(--c-bg-2);border:1px solid var(--c-border);border-radius:var(--r-2xl);width:100%;max-width:480px;padding:28px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
            <h3 style="font-size:18px;font-weight:700">Add Application</h3>
            <button id="close-add-modal" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--t-muted)">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div class="input-group">
              <label class="input-label">Company</label>
              <input class="input-field" id="new-company" placeholder="e.g. Google" />
            </div>
            <div class="input-group">
              <label class="input-label">Role</label>
              <input class="input-field" id="new-role" placeholder="e.g. SDE Intern" />
            </div>
            <div class="input-group">
              <label class="input-label">Status</label>
              <select class="select-field" id="new-status">
                ${Object.entries(columns).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}
              </select>
            </div>
            <div class="input-group">
              <label class="input-label">Deadline</label>
              <input class="input-field" id="new-deadline" type="text" placeholder="e.g. Apr 30" />
            </div>
            <button class="btn btn-primary w-full" id="save-new-app" style="justify-content:center;margin-top:4px">Save Application</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderKanbanCard(card, accentColor) {
  const priorityColors = { high: 'var(--c-rose)', medium: 'var(--c-amber)', low: 'var(--c-teal)' };
  const priority = card.priority || 'medium';
  return `
    <div class="kanban-card" draggable="true" data-card-id="${card.id}"
         style="border-left:3px solid ${accentColor}">
      <div style="font-size:10px;color:var(--t-muted);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">
        ${card.logo} ${card.company}
      </div>
      <div class="role">${card.role}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">
        <div class="deadline">📅 ${card.deadline}</div>
        <span style="width:8px;height:8px;border-radius:50%;background:${priorityColors[priority]};display:inline-block" title="${priority} priority"></span>
      </div>
    </div>
  `;
}

// ---------- Events ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'tracker') return;
  attachTrackerEvents();
});

function attachTrackerEvents() {
  // Add application modal
  document.getElementById('add-app-btn')?.addEventListener('click', () => {
    document.getElementById('add-app-modal')?.classList.remove('hidden');
  });
  document.getElementById('close-add-modal')?.addEventListener('click', () => {
    document.getElementById('add-app-modal')?.classList.add('hidden');
  });

  document.getElementById('save-new-app')?.addEventListener('click', () => {
    const company = document.getElementById('new-company')?.value.trim();
    const role = document.getElementById('new-role')?.value.trim();
    const status = document.getElementById('new-status')?.value;
    const deadline = document.getElementById('new-deadline')?.value.trim();
    if (!company || !role) return;

    const newCard = {
      id: 'a' + Date.now(),
      company,
      role,
      status,
      deadline: deadline || 'TBD',
      logo: '📋',
      priority: 'medium',
    };
    cards.push(newCard);

    const container = document.getElementById(`cards-${status}`);
    if (container) {
      const dropZone = container.querySelector('.kanban-drop-zone');
      const col = columns[status];
      const cardEl = document.createElement('div');
      cardEl.innerHTML = renderKanbanCard(newCard, col.color);
      const wrapped = cardEl.firstElementChild;
      container.insertBefore(wrapped, dropZone);
      attachCardDragEvents(wrapped);
    }

    updateColCounts();
    document.getElementById('add-app-modal')?.classList.add('hidden');
    showToast2(`✅ ${company} — ${role} added!`);
  });

  // Close modal on backdrop click
  document.getElementById('add-app-modal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('add-app-modal')) {
      document.getElementById('add-app-modal').classList.add('hidden');
    }
  });

  // Drag-and-drop on kanban cards
  document.querySelectorAll('.kanban-card').forEach(card => attachCardDragEvents(card));

  // Drop zones
  document.querySelectorAll('.kanban-drop-zone').forEach(zone => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      if (!draggedId) return;

      const newStatus = zone.closest('.kanban-col').dataset.status;
      const card = cards.find(c => c.id === draggedId);
      if (!card || card.status === newStatus) return;

      const oldStatus = card.status;
      card.status = newStatus;

      // Move DOM element
      const cardEl = document.querySelector(`[data-card-id="${draggedId}"]`);
      const newZone = document.getElementById(`cards-${newStatus}`);
      const newDropZone = newZone.querySelector('.kanban-drop-zone');
      if (cardEl && newZone) {
        // Update border color
        const col = columns[newStatus];
        cardEl.style.borderLeftColor = col.color;
        newZone.insertBefore(cardEl, newDropZone);
      }

      updateColCounts();
      draggedId = null;

      if (newStatus === 'offer') showToast2('🎉 Congratulations! Offer received!');
    });
  });
}

function attachCardDragEvents(cardEl) {
  cardEl.addEventListener('dragstart', () => {
    draggedId = cardEl.dataset.cardId;
    cardEl.classList.add('dragging');
    setTimeout(() => cardEl.style.opacity = '0.5', 0);
  });
  cardEl.addEventListener('dragend', () => {
    cardEl.classList.remove('dragging');
    cardEl.style.opacity = '1';
    draggedId = null;
  });
}

function updateColCounts() {
  Object.keys(columns).forEach(status => {
    const colCards = cards.filter(c => c.status === status);
    const colHeader = document.querySelector(`#col-${status} .kanban-count`);
    if (colHeader) colHeader.textContent = colCards.length;
    // Update stat cards
    const statVal = document.querySelectorAll('.stat-value')[Object.keys(columns).indexOf(status)];
    if (statVal) statVal.textContent = colCards.length;
  });
}

function showToast2(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--c-bg-3);border:1px solid var(--c-border-2);color:var(--t-primary);padding:12px 18px;border-radius:var(--r-md);font-size:14px;z-index:9999;animation:fadeIn 0.3s ease;box-shadow:var(--shadow-lg)`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
