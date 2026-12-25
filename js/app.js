/**
 * Daniel De Arruda Destro — Portfolio Interactive Logic
 * Pure vanilla JS — renders everything from window.PORTFOLIO_DATA (js/data.js).
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    compass: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    message: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9L12 3z"></path></svg>`,
    planet: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"></circle><path d="M2.5 14.5C2 11.5 6.5 8 12 6.8s10-.2 9.5 2.7-4.5 6.5-10 7.7-8.5.3-9-2.7z"></path></svg>`,
    sigma: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 7V4H6l6 8-6 8h12v-3"></path></svg>`,
    grid: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
    book: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    pen: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
    wave: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"></path><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"></path><path d="M2 7c2-3 4-3 6 0s4 3 6 0 4-3 6 0"></path></svg>`,
    atom: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"></path></svg>`,
    bolt: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    landmark: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    link: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    medal: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
  };

  const state = {
    year: "all",
    category: "all",
    view: "grid",
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function renderHeroAndAbout() {
    const p = data.profile;
    document.getElementById("heroAvailability").textContent = p.availabilityBadge;
    document.getElementById("heroName").textContent = p.fullName;
    document.getElementById("heroHeadline").textContent = p.headline;
    document.getElementById("heroSummary").textContent = p.summary;
    document.getElementById("portraitMonogram").textContent = p.initials;
    document.getElementById("chipOlympiads").textContent = String(data.olympiads.length);
    document.getElementById("chipCourses").textContent = String(data.courses.length);

    if (p.photoUrl) {
      const frame = document.getElementById("portraitFrame");
      frame.innerHTML = `<img src="${escapeHtml(p.photoUrl)}" alt="Portrait of ${escapeHtml(p.fullName)}" />`;
    }

    document.getElementById("heroMeta").innerHTML = `
      <span class="hero-meta-item">${ICONS.mapPin} ${escapeHtml(p.location)}</span>
      <span class="hero-meta-item">${ICONS.medal} 11 Knowledge Olympiads (2024–2026)</span>
    `;

    document.getElementById("aboutParagraphs").innerHTML = p.aboutParagraphs
      .map(
        (text) =>
          `<p class="${text.includes("[Placeholder") ? "is-placeholder" : ""}">${escapeHtml(text)}</p>`
      )
      .join("");

    document.getElementById("goalsCloud").innerHTML = p.goals
      .map((goal) => `<span class="tag-chip">${escapeHtml(goal)}</span>`)
      .join("");

    document.getElementById("pillarsGrid").innerHTML = p.pillars
      .map(
        (pillar) => `
          <div class="pillar-card">
            <div class="pillar-icon">${ICONS[pillar.icon] || ICONS.sparkles}</div>
            <h3>${escapeHtml(pillar.title)}</h3>
            <p>${escapeHtml(pillar.description)}</p>
          </div>
        `
      )
      .join("");

    document.getElementById("languagesList").innerHTML = p.languages
      .map(
        (lang) => `
          <div class="lang-row ${lang.placeholder ? "is-placeholder" : ""}">
            <div>
              <span class="lang-name">${escapeHtml(lang.name)}</span>
              <span class="lang-note">${escapeHtml(lang.note)}</span>
            </div>
            <span class="lang-level">${escapeHtml(lang.level)}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("skillsCloud").innerHTML = p.skills
      .map(
        (skill) =>
          `<span class="tag-chip ${skill.includes("[") ? "is-placeholder" : ""}">${escapeHtml(skill)}</span>`
      )
      .join("");
  }

  function renderEducation() {
    const container = document.getElementById("educationTimeline");
    container.innerHTML = data.education
      .map((item, idx) => {
        const isCurrent = idx === 0;
        return `
          <article class="card edu-item reveal">
            <span class="edu-dot ${isCurrent ? "is-current" : ""}" aria-hidden="true"></span>
            <div class="edu-header">
              <div>
                <div class="edu-level-row">
                  <h3 class="edu-level">${escapeHtml(item.level)}</h3>
                  <span class="edu-br">(${escapeHtml(item.brazilianEquivalent)})</span>
                  ${item.isPlaceholder ? '<span class="placeholder-tag">Placeholder</span>' : ""}
                </div>
                <p class="edu-institution">${escapeHtml(item.institution)}</p>
              </div>
              <div class="edu-meta">
                <span class="edu-period">${escapeHtml(item.period)}</span>
                <span class="pill-outline">${escapeHtml(item.status)}</span>
              </div>
            </div>

            <div class="edu-details-row">
              <span><strong>Location:</strong> ${escapeHtml(item.location)}</span>
              <span><strong>Academic Standing:</strong> ${escapeHtml(item.gpa)}</span>
            </div>

            <ul class="edu-highlights">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>
        `;
      })
      .join("");
  }

  function renderCourses() {
    const grid = document.getElementById("coursesGrid");
    document.getElementById("coursesCountPill").textContent =
      `${String(data.courses.length).padStart(2, "0")} Courses`;

    grid.innerHTML = data.courses
      .map(
        (course) => `
          <button
            type="button"
            class="course-card ${course.isPlaceholder ? "is-placeholder" : ""}"
            data-course-id="${course.id}"
            aria-label="Open details for ${escapeHtml(course.title)}"
          >
            <div>
              <div class="course-top">
                <span class="course-num">${escapeHtml(course.number)}</span>
                <span class="course-cat">${escapeHtml(course.category)}</span>
              </div>
              <h3 class="course-title">${escapeHtml(course.title)}</h3>
              <p class="course-provider">${escapeHtml(course.provider)}</p>
              <p class="course-summary">${escapeHtml(course.summary)}</p>
            </div>
            <div class="course-footer">
              <span>${escapeHtml(course.year)} · ${escapeHtml(course.duration)}</span>
              <span class="course-more">Details →</span>
            </div>
          </button>
        `
      )
      .join("");

    grid.querySelectorAll(".course-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.courseId);
        const course = data.courses.find((c) => c.id === id);
        if (course) openCourseModal(course);
      });
    });
  }

  function openCourseModal(course) {
    const modal = document.getElementById("courseModal");
    const body = document.getElementById("modalBody");
    const certBlock = course.certificateUrl
      ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(course.certificateUrl)}" target="_blank" rel="noopener noreferrer">View Certificate ↗</a>`
      : `<span class="placeholder-tag">Certificate URL Placeholder</span>`;

    body.innerHTML = `
      <div class="card-tag-row" style="padding-right:40px;">
        <span class="course-num">Course ${escapeHtml(course.number)}</span>
        ${course.isPlaceholder ? '<span class="placeholder-tag">Placeholder Entry</span>' : ""}
      </div>
      <h3 id="modalCourseTitle" class="mini-title" style="margin-bottom:6px;">${escapeHtml(course.title)}</h3>
      <p style="margin:0;color:var(--accent);font-weight:600;font-size:0.95rem;">${escapeHtml(course.provider)}</p>

      <div class="modal-meta-grid">
        <div class="modal-meta-box">
          <span>Category</span>
          <strong>${escapeHtml(course.category)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Year</span>
          <strong>${escapeHtml(course.year)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Duration</span>
          <strong>${escapeHtml(course.duration)}</strong>
        </div>
      </div>

      <p style="margin:0 0 16px;color:var(--text-secondary);font-size:0.96rem;">${escapeHtml(course.summary)}</p>

      <h4 style="margin:0 0 8px;font-family:var(--font-mono);font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">Key Outcomes &amp; Topics</h4>
      <ul class="modal-list">
        ${course.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
      </ul>

      <div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        ${certBlock}
        <button type="button" class="btn btn-outline btn-sm" id="modalDoneBtn">Close</button>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modalDoneBtn").addEventListener("click", closeCourseModal);
    document.getElementById("modalCloseBtn").focus();
  }

  function closeCourseModal() {
    const modal = document.getElementById("courseModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function getFilteredOlympiads() {
    return data.olympiads
      .filter((oly) => state.category === "all" || oly.category === state.category)
      .map((oly) => {
        const medals = oly.medals.filter(
          (m) => state.year === "all" || String(m.year) === state.year
        );
        return { ...oly, filteredMedals: medals };
      })
      .filter((oly) => oly.filteredMedals.length > 0);
  }

  function renderMedalStats() {
    const counts = {
      olympiads: data.olympiads.length,
      gold: 0,
      silver: 0,
      bronze: 0,
      honorable: 0,
      placeholder: 0,
    };

    data.olympiads.forEach((oly) => {
      oly.medals.forEach((m) => {
        if (state.year !== "all" && String(m.year) !== state.year) return;
        if (state.category !== "all" && oly.category !== state.category) return;
        if (counts[m.tier] !== undefined) counts[m.tier] += 1;
      });
    });

    const stats = [
      { label: "Olympiads", value: counts.olympiads, cls: "" },
      { label: "Gold Medals", value: counts.gold, cls: "is-gold" },
      { label: "Silver Medals", value: counts.silver, cls: "is-silver" },
      { label: "Bronze Medals", value: counts.bronze, cls: "is-bronze" },
      { label: "Honorable Mentions", value: counts.honorable, cls: "is-honorable" },
      { label: "Pending Slots", value: counts.placeholder, cls: "" },
    ];

    document.getElementById("medalStatsGrid").innerHTML = stats
      .map(
        (s) => `
          <div class="stat-card">
            <span class="stat-value ${s.cls}">${s.value}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderOlympiads() {
    renderMedalStats();
    const container = document.getElementById("olympiadsContainer");
    const items = getFilteredOlympiads();

    if (items.length === 0) {
      container.className = "olympiads-grid reveal is-visible";
      container.innerHTML = `<div class="empty-state">No entries match the selected filters. Try another year or knowledge field.</div>`;
      return;
    }

    if (state.view === "grid") {
      container.className = "olympiads-grid reveal is-visible";
      container.innerHTML = items
        .map((oly) => {
          const sortedMedals = [...oly.filteredMedals].sort((a, b) => a.year - b.year);
          const countText = `${sortedMedals.length} ${sortedMedals.length === 1 ? "slot" : "slots"}`;
          return `
            <article class="olympiad-card">
              <div class="oly-header">
                <div class="oly-icon">${ICONS[oly.icon] || ICONS.medal}</div>
                <div class="oly-titles">
                  <div class="oly-badge-row">
                    <span class="oly-acronym">${escapeHtml(oly.acronym)}</span>
                    <span class="oly-category">${escapeHtml(oly.categoryLabel)}</span>
                  </div>
                  <h3 class="oly-name-en">${escapeHtml(oly.nameEn)}</h3>
                  <p class="oly-name-pt">${escapeHtml(oly.namePt)}</p>
                </div>
              </div>

              <p class="oly-desc">${escapeHtml(oly.description)}</p>

              <div class="medals-list">
                <div class="medals-list-label">
                  <span>Medals &amp; Honors (2024–2026)</span>
                  <span>${countText}</span>
                </div>
                ${sortedMedals
                  .map(
                    (m) => `
                      <div class="medal-row tier-${escapeHtml(m.tier)}">
                        <div class="medal-left">
                          <span class="medal-year">${escapeHtml(m.year)}</span>
                          <span class="medal-award">${escapeHtml(m.award)}</span>
                        </div>
                        <span class="medal-detail">${escapeHtml(m.detail)}</span>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            </article>
          `;
        })
        .join("");
      return;
    }

    // Timeline view grouped by year (2026 -> 2025 -> 2024)
    const byYear = {};
    items.forEach((oly) => {
      oly.filteredMedals.forEach((m) => {
        if (!byYear[m.year]) byYear[m.year] = [];
        byYear[m.year].push({ oly, medal: m });
      });
    });

    const years = Object.keys(byYear)
      .map(Number)
      .sort((a, b) => b - a);

    container.className = "olympiads-timeline reveal is-visible";
    container.innerHTML = years
      .map((year) => {
        const entries = byYear[year];
        return `
          <div class="year-group">
            <div class="year-group-header">
              <span class="year-badge">${year}</span>
              <span class="year-rule" aria-hidden="true"></span>
              <span class="year-count">${entries.length} ${entries.length === 1 ? "entry" : "entries"}</span>
            </div>
            <div class="timeline-medals-grid">
              ${entries
                .map(
                  ({ oly, medal }) => `
                    <div class="timeline-medal-card tier-${escapeHtml(medal.tier)}">
                      <div class="tl-left">
                        <h4>${escapeHtml(oly.nameEn)}</h4>
                        <p>${escapeHtml(oly.acronym)} · ${escapeHtml(medal.detail)}</p>
                      </div>
                      <span class="tl-badge tier-${escapeHtml(medal.tier)}">${escapeHtml(medal.award)}</span>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderContact() {
    const p = data.profile;
    document.getElementById("contactLinks").innerHTML = `
      <a class="contact-link-item" href="mailto:${escapeHtml(p.email)}">
        ${ICONS.mail}
        <span>${escapeHtml(p.email)}</span>
      </a>
      <a class="contact-link-item" href="${escapeHtml(p.linkedinUrl)}" ${p.linkedinUrl.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        ${ICONS.link}
        <span>${escapeHtml(p.linkedinLabel)}</span>
      </a>
      <a class="contact-link-item" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">
        ${ICONS.globe}
        <span>${escapeHtml(p.githubLabel)}</span>
      </a>
      <div class="contact-link-item">
        ${ICONS.mapPin}
        <span>${escapeHtml(p.location)}</span>
      </div>
    `;
    document.getElementById("footerYear").textContent = String(new Date().getFullYear());
  }

  function bindEvents() {
    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("dd-theme", next);
      } catch (e) {}
    });

    // Print CV
    document.getElementById("printCvBtn").addEventListener("click", () => {
      window.print();
    });

    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    mobileBtn.addEventListener("click", () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      mobileBtn.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Olympiad filters
    document.querySelectorAll("#yearFilters .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#yearFilters .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.year = btn.dataset.year;
        renderOlympiads();
      });
    });

    document.querySelectorAll("#categoryFilters .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#categoryFilters .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.category = btn.dataset.category;
        renderOlympiads();
      });
    });

    document.querySelectorAll("#viewSwitch .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#viewSwitch .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.view = btn.dataset.view;
        renderOlympiads();
      });
    });

    // Modal close events
    document.getElementById("modalCloseBtn").addEventListener("click", closeCourseModal);
    document.getElementById("courseModal").addEventListener("click", (e) => {
      if (e.target.id === "courseModal") closeCourseModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCourseModal();
    });

    // Copy email
    document.getElementById("copyEmailBtn").addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
    });

    // Contact form -> mailto composer
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const org = document.getElementById("senderOrg").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        showToast("Please complete your name, email, and message.");
        return;
      }

      const subject = encodeURIComponent(
        `Opportunity Inquiry from ${name}${org ? " (" + org + ")" : ""}`
      );
      const body = encodeURIComponent(
        `Hello Daniel,\n\n${message}\n\nBest regards,\n${name}${org ? "\n" + org : ""}\n${email}`
      );
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach((el) => observer.observe(el));
  }

  renderHeroAndAbout();
  renderEducation();
  renderCourses();
  renderOlympiads();
  renderContact();
  bindEvents();
  initScrollReveal();
})();
