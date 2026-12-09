(function () {
  const meta = window.PORTFOLIO_META || {};
  const projects = window.PORTFOLIO_PROJECTS || [];

  const brandNameEl = document.getElementById("brand-name");
  const titleEl = document.getElementById("portfolio-title");
  const subtitleEl = document.getElementById("portfolio-subtitle");
  const githubLinkEl = document.getElementById("github-link");
  const footerOwnerEl = document.getElementById("footer-owner");
  const currentYearEl = document.getElementById("current-year");
  const heroStatsEl = document.getElementById("hero-stats");
  const filtersEl = document.getElementById("platform-filters");
  const gridEl = document.getElementById("projects-grid");

  const modalEl = document.getElementById("project-modal");
  const modalBodyEl = document.getElementById("modal-body");
  const modalCloseEl = document.getElementById("modal-close");

  if (meta.owner) {
    brandNameEl.textContent = meta.owner;
    footerOwnerEl.textContent = meta.owner;
  }
  if (meta.title) titleEl.textContent = meta.title;
  if (meta.subtitle) subtitleEl.textContent = meta.subtitle;
  if (meta.githubUrl) githubLinkEl.href = meta.githubUrl;
  currentYearEl.textContent = String(new Date().getFullYear());

  const allPlatforms = Array.from(
    new Set(projects.flatMap((project) => project.platforms || []))
  );

  const totalLabs = projects.reduce(
    (sum, p) => sum + (p.sections || []).reduce((s, sec) => s + (sec.labs || []).length, 0),
    0
  );

  heroStatsEl.innerHTML = [
    `<div class="stat-pill">Проектов: <strong>${projects.length}</strong></div>`,
    totalLabs ? `<div class="stat-pill">Лабораторных работ: <strong>${totalLabs}</strong></div>` : "",
    allPlatforms.length
      ? `<div class="stat-pill">Платформы: <strong>${allPlatforms.join(", ")}</strong></div>`
      : ""
  ].join("");

  let activeFilter = "Все";

  function renderFilters() {
    const options = ["Все", ...allPlatforms];
    filtersEl.innerHTML = options
      .map(
        (platform) =>
          `<button type="button" class="filter-btn ${platform === activeFilter ? "active" : ""}" data-platform="${escapeHtml(platform)}">${escapeHtml(platform)}</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.platform;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const filtered =
      activeFilter === "Все"
        ? projects
        : projects.filter((p) => (p.platforms || []).includes(activeFilter));

    gridEl.innerHTML = filtered
      .map((project) => {
        const badges = (project.platforms || [])
          .map((item) => `<span class="badge">${escapeHtml(item)}</span>`)
          .join("");

        const videoBlock = project.video
          ? `<div class="card-media">
               <video controls preload="metadata" playsinline ${project.poster ? `poster="${escapeHtml(project.poster)}"` : ""}>
                 <source src="${escapeHtml(project.video)}" type="video/mp4" />
               </video>
             </div>`
          : "";

        return `
          <article class="project-card">
            ${videoBlock}
            <div class="card-body">
              <div class="card-top">
                <span class="category-tag">${escapeHtml(project.category || "Проект")}</span>
                ${project.status ? `<span class="status-tag">${escapeHtml(project.status)}</span>` : ""}
              </div>
              <h3 class="card-title">${escapeHtml(project.title)}</h3>
              <p class="card-description">${escapeHtml(project.shortDescription)}</p>
              <div class="badge-list">${badges}</div>
              <div class="card-actions">
                <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(project.id)}">
                  Подробнее и разделы
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    gridEl.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.openProject));
    });
  }

  function openModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    const platforms = (project.platforms || [])
      .map((p) => `<span class="badge">${escapeHtml(p)}</span>`)
      .join("");
    const devices = (project.devices || [])
      .map((d) => `<span class="badge">${escapeHtml(d)}</span>`)
      .join("");

    const highlights = (project.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const sections = (project.sections || [])
      .map(
        (sec, idx) => `
          <details class="lab-section" ${idx === 0 ? "open" : ""}>
            <summary>${escapeHtml(sec.title)}</summary>
            <ul>
              ${(sec.labs || []).map((lab) => `<li>${escapeHtml(lab)}</li>`).join("")}
            </ul>
          </details>
        `
      )
      .join("");

    modalBodyEl.innerHTML = `
      ${
        project.video
          ? `<video class="modal-video" controls preload="metadata" playsinline ${project.poster ? `poster="${escapeHtml(project.poster)}"` : ""}>
               <source src="${escapeHtml(project.video)}" type="video/mp4" />
             </video>`
          : ""
      }
      <div class="card-top">
        <span class="category-tag">${escapeHtml(project.category || "Проект")}</span>
      </div>
      <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
      <p class="modal-text">${escapeHtml(project.fullDescription || project.shortDescription)}</p>

      <div class="badge-list">
        ${platforms}
        ${devices}
      </div>

      ${
        highlights
          ? `<h3 class="modal-subtitle">Ключевые возможности</h3>
             <ul class="highlights-list">${highlights}</ul>`
          : ""
      }

      ${
        sections
          ? `<h3 class="modal-subtitle">Разделы и лабораторные работы</h3>
             <div class="sections-accordion">${sections}</div>`
          : ""
      }
    `;

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalEl.hidden = true;
    document.body.style.overflow = "";
    const activeVideo = modalBodyEl.querySelector("video");
    if (activeVideo) activeVideo.pause();
  }

  modalCloseEl.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalEl.hidden) closeModal();
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  renderFilters();
  renderProjects();
})();
