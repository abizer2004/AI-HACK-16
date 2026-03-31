// ============================================================
// Skill Analyzer Page — NLP Resume Parser + Radar Chart + Roadmap
// ============================================================
import { skillProfile, extractSkillsFromResume, jobs } from '../data.js';

let uploadedSkills = null;
let analysisDone = false;
let activeTab = 'gap';

export function renderSkillAnalyzer() {
  return `
    <div class="fade-in">
      <div class="page-header">
        <h1 class="page-title">🧠 AI Skill Analyzer</h1>
        <p class="page-subtitle">NLP-driven resume parsing & skill gap analysis against your target roles</p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:24px;align-items:start">

        <!-- Left: Upload + Target Role -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- Resume Upload -->
          <div class="card" style="border-radius:var(--r-xl)">
            <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">📄 Upload Resume</h3>
            <div class="upload-zone" id="resume-drop-zone">
              <div class="upload-icon">📋</div>
              <div class="upload-text">Drop your resume here</div>
              <div class="upload-sub">PDF, DOC, DOCX · Max 5MB</div>
              <input type="file" id="resume-file-input" accept=".pdf,.doc,.docx" style="display:none"/>
              <button class="btn btn-primary btn-sm" style="margin-top:14px" onclick="document.getElementById('resume-file-input').click()">Browse Files</button>
            </div>
            <div id="upload-result" style="margin-top:12px;display:none">
              <div style="display:flex;align-items:center;gap:10px;padding:12px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.2);border-radius:var(--r-md)">
                <span style="font-size:20px">✅</span>
                <div>
                  <div style="font-size:13px;font-weight:600;color:#34d399">Resume Parsed Successfully</div>
                  <div style="font-size:11px;color:var(--t-muted)" id="extracted-count">Extracting skills...</div>
                </div>
              </div>
            </div>

            <!-- OR paste text -->
            <div class="divider"></div>
            <div class="input-group">
              <label class="input-label">Or paste resume text / skills</label>
              <textarea class="input-field" id="resume-text" rows="5" placeholder="e.g. Python, Machine Learning, React, Node.js, SQL, TensorFlow, system design..." style="resize:vertical;line-height:1.6"></textarea>
            </div>
            <button class="btn btn-primary w-full" style="margin-top:12px;justify-content:center" id="analyze-btn">
              🤖 Analyze with AI
            </button>
          </div>

          <!-- Target Role Selector -->
          <div class="card" style="border-radius:var(--r-xl)">
            <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">🎯 Target Role</h3>
            <div class="input-group mb-4">
              <label class="input-label">Compare against job description</label>
              <select class="select-field" id="target-job-select">
                <option value="">Select a target internship...</option>
                ${jobs.map(j => `<option value="${j.id}">${j.company} — ${j.title} (${j.matchScore}%)</option>`).join('')}
              </select>
            </div>
            <div class="input-group">
              <label class="input-label">Or paste Job Description (JD)</label>
              <textarea class="input-field" id="jd-text" rows="4" placeholder="Paste the full JD here for NLP analysis..." style="resize:vertical"></textarea>
            </div>
            <button class="btn btn-secondary w-full" style="margin-top:12px;justify-content:center" id="compare-jd-btn">
              ⚡ Compare with JD
            </button>
          </div>
        </div>

        <!-- Right: Analysis Results -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- Radar Chart Card -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="section-header mb-4">
              <h3 class="section-title">Skill Radar Chart</h3>
              <div style="display:flex;gap:12px;font-size:12px">
                <span style="color:var(--c-primary-2)">● Current</span>
                <span style="color:var(--c-teal)">● Target</span>
              </div>
            </div>
            <div style="display:flex;justify-content:center;align-items:center;padding:10px 0">
              <canvas id="radar-canvas" width="340" height="320" style="max-width:100%"></canvas>
            </div>
          </div>

          <!-- Analysis Tabs -->
          <div class="card" style="border-radius:var(--r-xl)">
            <div class="tabs" style="margin-bottom:20px">
              <button class="tab ${activeTab==='gap'?'active':''}" data-analyzer-tab="gap">Skill Gap</button>
              <button class="tab ${activeTab==='roadmap'?'active':''}" data-analyzer-tab="roadmap">Learning Roadmap</button>
              <button class="tab ${activeTab==='compare'?'active':''}" data-analyzer-tab="compare">JD Comparison</button>
            </div>

            <div id="analyzer-tab-content">
              ${renderAnalyzerTab(activeTab)}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAnalyzerTab(tab) {
  if (tab === 'gap') return renderGapTab();
  if (tab === 'roadmap') return renderRoadmapTab();
  if (tab === 'compare') return renderCompareTab();
  return '';
}

function renderGapTab() {
  const entries = Object.entries(skillProfile.target);
  return `
    <div>
      <div style="font-size:13px;color:var(--t-muted);margin-bottom:16px">Your current skill level vs. target proficiency for ML/SDE roles</div>
      ${entries.map(([skill, target]) => {
        const current = skillProfile.current[skill] || 0;
        const gap = target - current;
        const barColor = gap <= 5 ? 'var(--c-emerald)' : gap <= 20 ? 'var(--c-amber)' : 'var(--c-rose)';
        return `
          <div style="margin-bottom:18px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;align-items:center">
              <span style="font-weight:500;color:var(--t-primary)">${skill}</span>
              <div style="display:flex;align-items:center;gap:8px">
                <span style="color:var(--c-primary-2)">${current}%</span>
                <span style="color:var(--t-muted)">→</span>
                <span style="color:var(--c-teal)">${target}%</span>
                ${gap > 0 ? `<span class="badge badge-${gap<=5?'emerald':gap<=20?'amber':'rose'}" style="font-size:10px">-${gap}%</span>` : '<span class="badge badge-emerald" style="font-size:10px">✓</span>'}
              </div>
            </div>
            <div style="position:relative;height:8px;background:var(--c-surface-2);border-radius:var(--r-full);overflow:hidden">
              <div style="position:absolute;left:0;top:0;height:100%;width:${current}%;background:var(--g-brand);border-radius:var(--r-full);transition:width 1s ease"></div>
              <div style="position:absolute;left:0;top:0;height:100%;width:${target}%;background:rgba(45,212,191,0.2);border-radius:var(--r-full)"></div>
              ${gap > 0 ? `<div style="position:absolute;left:${current}%;top:0;height:100%;width:${gap}%;background:repeating-linear-gradient(45deg,transparent,transparent 3px,rgba(45,212,191,0.3) 3px,rgba(45,212,191,0.3) 6px);border-radius:0 var(--r-full) var(--r-full) 0"></div>` : ''}
            </div>
          </div>
        `;
      }).join('')}
      <div style="display:flex;gap:12px;margin-top:20px;padding:14px;background:var(--c-surface);border-radius:var(--r-md)">
        <div style="flex:1;text-align:center">
          <div style="font-size:22px;font-weight:800;color:var(--c-emerald)">3</div>
          <div style="font-size:11px;color:var(--t-muted)">Strong Skills</div>
        </div>
        <div style="flex:1;text-align:center">
          <div style="font-size:22px;font-weight:800;color:var(--c-amber)">3</div>
          <div style="font-size:11px;color:var(--t-muted)">Need Improvement</div>
        </div>
        <div style="flex:1;text-align:center">
          <div style="font-size:22px;font-weight:800;color:var(--c-rose)">2</div>
          <div style="font-size:11px;color:var(--t-muted)">Critical Gaps</div>
        </div>
      </div>
    </div>
  `;
}

function renderRoadmapTab() {
  return `
    <div>
      <div style="font-size:13px;color:var(--t-muted);margin-bottom:16px">Personalized learning path to close your skill gaps</div>
      ${skillProfile.roadmap.map((item, i) => `
        <div style="display:flex;gap:14px;margin-bottom:18px;align-items:flex-start">
          <div style="width:32px;height:32px;border-radius:var(--r-full);background:${item.priority==='high'?'rgba(244,63,94,0.15)':item.priority==='medium'?'rgba(245,158,11,0.15)':'rgba(16,185,129,0.12)'};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:${item.priority==='high'?'#fb7185':item.priority==='medium'?'#fbbf24':'#34d399'};flex-shrink:0">${i+1}</div>
          <div style="flex:1;background:var(--c-surface);border-radius:var(--r-md);padding:14px;border:1px solid var(--c-border)">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
              <div style="font-size:14px;font-weight:700;color:var(--t-primary)">${item.skill}</div>
              <span class="badge badge-${item.priority==='high'?'rose':item.priority==='medium'?'amber':'emerald'}">${item.priority} priority</span>
            </div>
            <div style="font-size:12px;color:var(--t-muted);margin-bottom:8px">Gap: ${item.gap}% · Estimated: ${item.gap > 20 ? '4-6 weeks' : '2-3 weeks'}</div>
            <div style="font-size:12px;color:var(--t-secondary);margin-bottom:6px;font-weight:600">Recommended Courses:</div>
            ${item.courses.map(c => `
              <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:var(--r-sm);background:var(--c-bg-2);margin-bottom:4px">
                <span style="font-size:14px">📚</span>
                <span style="font-size:12px;color:var(--c-primary-2)">${c}</span>
                <span style="margin-left:auto;font-size:11px;color:var(--t-muted)">→</span>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
      <div style="text-align:center;padding:14px;background:linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.05));border:1px solid rgba(99,102,241,0.15);border-radius:var(--r-md)">
        <div style="font-size:13px;color:var(--t-secondary)">Estimated time to close all gaps: <strong style="color:var(--c-primary-2)">10-14 weeks</strong></div>
      </div>
    </div>
  `;
}

function renderCompareTab() {
  const skills = uploadedSkills || ['Python', 'Machine Learning', 'React', 'SQL'];
  const targetSkills = ['Python', 'Machine Learning', 'Node.js', 'System Design', 'Docker', 'AWS'];
  const matched = skills.filter(s => targetSkills.map(t=>t.toLowerCase()).includes(s.toLowerCase()));
  const missing = targetSkills.filter(t => !skills.map(s=>s.toLowerCase()).includes(t.toLowerCase()));

  return `
    <div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--c-primary-2);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.08em">Your Skills (${skills.length})</div>
          <div class="tag-list">
            ${skills.map(s => `<span class="badge ${matched.map(m=>m.toLowerCase()).includes(s.toLowerCase())?'badge-emerald':'badge-primary'}">${s}</span>`).join('')}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--c-teal);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.08em">JD Required (${targetSkills.length})</div>
          <div class="tag-list">
            ${targetSkills.map(s => `<span class="badge ${matched.map(m=>m.toLowerCase()).includes(s.toLowerCase())?'badge-emerald':'badge-rose'}">${s}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="padding:14px;background:var(--c-surface);border-radius:var(--r-md)">
        <div style="font-size:13px;font-weight:600;color:var(--t-primary);margin-bottom:4px">
          Match Score: <span style="color:var(--c-emerald)">${Math.round(matched.length/targetSkills.length*100)}%</span>
        </div>
        <div style="font-size:12px;color:var(--t-muted)">
          Matched: ${matched.join(', ')} · Missing: <span style="color:var(--c-rose)">${missing.join(', ')}</span>
        </div>
      </div>
    </div>
  `;
}

// ---------- Events & Radar Drawing ----------
document.addEventListener('page-mounted', (e) => {
  if (e.detail.page !== 'skill-analyzer') return;

  setTimeout(() => {
    drawRadar();
    attachSkillAnalyzerEvents();
  }, 100);
});

function attachSkillAnalyzerEvents() {
  // Analyze button
  document.getElementById('analyze-btn')?.addEventListener('click', () => {
    const text = document.getElementById('resume-text')?.value;
    const extracted = extractSkillsFromResume(text || 'Python Machine Learning React SQL Node.js');
    uploadedSkills = extracted;
    analysisDone = true;

    const resulDiv = document.getElementById('upload-result');
    const countDiv = document.getElementById('extracted-count');
    if (resulDiv) resulDiv.style.display = 'block';
    if (countDiv) countDiv.textContent = `${extracted.length} skills extracted: ${extracted.slice(0,4).join(', ')}...`;
    updateAnalyzerContent('gap');
    showToast(`✅ Analyzed! ${extracted.length} skills extracted.`);
  });

  // File input
  document.getElementById('resume-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const resulDiv = document.getElementById('upload-result');
      const countDiv = document.getElementById('extracted-count');
      if (resulDiv) resulDiv.style.display = 'block';
      if (countDiv) countDiv.textContent = `Parsing "${file.name}"...`;
      setTimeout(() => {
        uploadedSkills = ['Python', 'Machine Learning', 'TensorFlow', 'React', 'SQL', 'Node.js', 'Git'];
        if (countDiv) countDiv.textContent = `7 skills extracted from ${file.name}`;
        showToast(`📄 Resume parsed: ${file.name}`);
      }, 1200);
    }
  });

  // Drop zone
  const dropZone = document.getElementById('resume-drop-zone');
  if (dropZone) {
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragging'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragging');
      const file = e.dataTransfer.files[0];
      if (file) {
        showToast(`📄 Parsing ${file.name}...`);
        setTimeout(() => {
          uploadedSkills = ['Python', 'ML', 'React', 'SQL', 'Docker'];
          const resulDiv = document.getElementById('upload-result');
          const countDiv = document.getElementById('extracted-count');
          if (resulDiv) resulDiv.style.display = 'block';
          if (countDiv) countDiv.textContent = `5 skills extracted from ${file.name}`;
        }, 1000);
      }
    });
  }

  // Analyzer tabs
  document.querySelectorAll('[data-analyzer-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-analyzer-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTab = tab.dataset.analyzerTab;
      updateAnalyzerContent(activeTab);
    });
  });

  // Compare JD
  document.getElementById('compare-jd-btn')?.addEventListener('click', () => {
    const jdText = document.getElementById('jd-text')?.value;
    const selectedJob = document.getElementById('target-job-select')?.value;
    if (!jdText && !selectedJob) {
      showToast('⚠️ Please provide a JD or select a role first');
      return;
    }
    activeTab = 'compare';
    updateAnalyzerContent('compare');
    document.querySelectorAll('[data-analyzer-tab]').forEach(t => t.classList.toggle('active', t.dataset.analyzerTab === 'compare'));
    showToast('✅ JD analysis complete!');
  });
}

function updateAnalyzerContent(tab) {
  const el = document.getElementById('analyzer-tab-content');
  if (el) el.innerHTML = renderAnalyzerTab(tab);
}

function drawRadar() {
  const canvas = document.getElementById('radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = 340;
  canvas.height = 320;

  const cx = 170, cy = 160, radius = 120;
  const skills = Object.keys(skillProfile.current);
  const n = skills.length;
  const angles = skills.map((_, i) => (i * 2 * Math.PI / n) - Math.PI / 2);

  const primaryRGB = '99,102,241';
  const tealRGB = '45,212,191';

  function polarToXY(angle, r) {
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  }

  // Background rings
  for (let ring = 5; ring >= 1; ring--) {
    const r = (radius / 5) * ring;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const pt = polarToXY(angles[i], r);
      i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(${primaryRGB},0.12)`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = ring % 2 === 0 ? 'rgba(99,102,241,0.015)' : 'transparent';
    ctx.fill();
  }

  // Spokes
  angles.forEach(a => {
    const pt = polarToXY(a, radius);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(pt.x, pt.y);
    ctx.strokeStyle = `rgba(${primaryRGB},0.15)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Target polygon
  ctx.beginPath();
  skills.forEach((skill, i) => {
    const val = skillProfile.target[skill] / 100;
    const pt = polarToXY(angles[i], radius * val);
    i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fillStyle = `rgba(${tealRGB},0.08)`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${tealRGB},0.6)`;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Current polygon (animated)
  ctx.beginPath();
  skills.forEach((skill, i) => {
    const val = skillProfile.current[skill] / 100;
    const pt = polarToXY(angles[i], radius * val);
    i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  grad.addColorStop(0, `rgba(${primaryRGB},0.35)`);
  grad.addColorStop(1, `rgba(${primaryRGB},0.08)`);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = `rgba(${primaryRGB},0.9)`;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dots on current
  skills.forEach((skill, i) => {
    const val = skillProfile.current[skill] / 100;
    const pt = polarToXY(angles[i], radius * val);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${primaryRGB})`;
    ctx.fill();
    ctx.strokeStyle = 'var(--c-bg)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Labels
  ctx.fillStyle = 'rgba(148,163,184,0.9)';
  ctx.font = '12px Inter, sans-serif';
  ctx.textAlign = 'center';
  skills.forEach((skill, i) => {
    const labelPt = polarToXY(angles[i], radius + 20);
    let x = labelPt.x, y = labelPt.y;
    if (y < cy - 5) y -= 12;
    if (y > cy + 5) y += 12;
    ctx.fillText(skill.split('/')[0], x, y);
  });
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--c-bg-3);border:1px solid var(--c-border-2);color:var(--t-primary);padding:12px 18px;border-radius:var(--r-md);font-size:14px;z-index:9999;animation:fadeIn 0.3s ease;box-shadow:var(--shadow-lg)`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
