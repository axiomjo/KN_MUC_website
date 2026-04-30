// ============================================================
//  script.js — Logic only. No content here.
//  All text and data lives in projectData.js.
// ============================================================

import projectData, { aboutData, aboutTextData } from './projectData.js';


// ── STATE ─────────────────────────────────────────────────────
let useWebP = false;


// ── RENDER: ABOUT ─────────────────────────────────────────────
function renderAbout() {
  const { heading, paragraphs, skills, photo } = aboutData;

  // Overlay: a transparent PNG that floats on top of the main photo.
  // Works via position:absolute inside a position:relative wrapper.
  // Set photo.overlay to "" in projectData.js to disable it.
  const overlayHTML = photo.overlay
    ? `<img
         src="${photo.overlay}"
         alt=""
         aria-hidden="true"
         style="position:absolute; top:0; left:0;
                width:100%; height:100%;
                object-fit:contain; pointer-events:none;"
       >`
    : '';

  document.getElementById('about-photo').innerHTML = `
    <div style="position:relative; width:100%;">
      <img
        src="${photo.main}"
        alt="${photo.alt}"
        class="rounded-4 w-100"
        style="aspect-ratio:3/4; object-fit:cover; display:block; background:#dee2e6;"
        onerror="this.style.background='#dee2e6'; this.removeAttribute('src');"
      >
      ${overlayHTML}
    </div>
  `;

  document.getElementById('about-heading').textContent = heading;

  const parasHTML  = paragraphs.map(p => `<p class="text-secondary mt-3" style="line-height:1.8;">${p}</p>`).join('');
  const skillsHTML = skills.map(s => `<li>${s}</li>`).join('');
  document.getElementById('about-body').innerHTML =
    parasHTML + `<ul class="text-secondary mt-2" style="line-height:2;">${skillsHTML}</ul>`;
}


// ── RENDER: ABOUT TEXT ────────────────────────────────────────
function renderAboutText() {
  const { heading, paragraphs, stats } = aboutTextData;

  document.getElementById('about-text-heading').textContent = heading;

  document.getElementById('about-text-body').innerHTML = paragraphs
    .map(p => `<p class="text-secondary" style="line-height:1.9;">${p}</p>`)
    .join('');

  document.getElementById('about-text-stats').innerHTML = stats
    .map(s => `
      <div class="col text-center">
        <div class="display-6 fw-bold text-info">${s.value}</div>
        <div class="text-muted" style="font-size:.85rem;">${s.label}</div>
      </div>
    `).join('');
}


// ── RENDER: PROJECT CARDS ─────────────────────────────────────
function renderCards() {
  const list = document.getElementById('project-list');
  list.innerHTML = '';

  projectData.forEach(p => {
    // Use your nested images.webp / images.png structure
    const imgSrc     = useWebP ? p.images.webp : p.images.png;
    const format     = useWebP ? 'WebP' : 'PNG';
    const badgeColor = useWebP
      ? 'bg-success-subtle text-success border-success-subtle'
      : 'bg-secondary-subtle text-secondary border-secondary-subtle';

    // Use your techStack array for badges
    const tagsHTML = p.techStack
      .map(t => `<span class="badge bg-info text-dark me-1">${t}</span>`)
      .join('');

    const linkHTML = p.link
      ? `<a href="${p.link}" target="_blank" class="btn btn-sm btn-outline-secondary mt-2">View →</a>`
      : '';

    list.innerHTML += `
      <div class="col">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="${imgSrc}"
            alt="${p.title}"
            class="card-img-top rounded-top"
            style="aspect-ratio:16/9; object-fit:cover; background:#dee2e6;"
            onerror="this.style.background='#dee2e6'; this.removeAttribute('src');"
          >
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h5 class="card-title mb-0">${p.title}</h5>
              <span class="border ${badgeColor}"
                style="font-size:.68rem; font-weight:700; padding:2px 8px; border-radius:999px; white-space:nowrap;">
                ${format}
              </span>
            </div>
            <p class="card-text text-muted" style="font-size:.88rem;">${p.description}</p>
            <div class="mt-auto">
              <div>${tagsHTML}</div>
              ${linkHTML}
            </div>
          </div>
        </div>
      </div>`;
  });
}


// ── TOGGLE HANDLER ────────────────────────────────────────────
function initToggle() {
  const toggle = document.getElementById('formatToggle');
  if (!toggle) return;

  toggle.addEventListener('change', function () {
    useWebP = this.checked;

    document.getElementById('toggleLabel').textContent = useWebP ? 'WebP ⚡' : 'PNG';

    const badge = document.getElementById('formatBadge');
    badge.textContent = useWebP ? 'WebP' : 'PNG';
    badge.className = useWebP
      ? 'bg-info-subtle text-info border border-info-subtle'
      : 'bg-secondary-subtle text-secondary border border-secondary-subtle';
    // re-apply the shared pill styles (className replaces everything)
    badge.style.cssText = 'font-size:.68rem; font-weight:700; padding:2px 10px; border-radius:999px;';

    renderCards();
  });
}


// ── INIT ──────────────────────────────────────────────────────
// DOMContentLoaded fires after the HTML is fully parsed,
// so it's safe to query for elements here.
document.addEventListener('DOMContentLoaded', function () {
  renderAbout();
  renderAboutText();
  renderCards();
  initToggle();
});