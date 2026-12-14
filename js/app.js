/**
 * 초등 5학년 라인댄스 표현활동 웹앱 메인 로직 (js/app.js)
 */

(function () {
  "use strict";

  const resources = Array.isArray(window.LINEDANCE_RESOURCES) ? window.LINEDANCE_RESOURCES : [];
  const unit = window.LINEDANCE_UNIT || {};

  // 자료실 필터 상태
  const filterState = {
    topic: "all",
    difficulty: "all",
    type: "all",
    sort: "difficulty-asc",
    query: ""
  };

  // 모둠 상태
  let currentGroupId = null;

  // 8박자 카운터 상태
  let beatTimer = null;
  let currentBeat = 0;
  let audioCtx = null;

  const DIFF_LABELS = {
    1: "★ 입문",
    2: "★★ 보통",
    3: "★★★ 도전"
  };

  const TYPE_META = {
    youtube: { label: "유튜브", icon: "smart_display", btnText: "유튜브 영상 보기" },
    web: { label: "웹자료", icon: "language", btnText: "웹 자료 열기" },
    text: { label: "스텝카드", icon: "menu_book", btnText: "스텝 카드 보기" }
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
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  // ================= 탭 전환 =================
  function switchTab(tabId) {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 기본 스텝 목록 (자료실에 정의된 18개 기본 스텝 그대로 사용)
  function getBasicSteps() {
    return resources.filter((r) => r.topic === "기본 스텝" && r.type === "text" && r.stepMeta);
  }

  function getCurrentGroupObject() {
    const groups = unit.groups || [];
    return groups.find((g) => g.id === currentGroupId) || groups[0] || null;
  }

  function openResourcesWithFilter(topic, type) {
    filterState.topic = topic || "all";
    filterState.type = type || "all";
    filterState.difficulty = "all";
    filterState.query = "";
    const searchEl = document.getElementById("resource-search");
    if (searchEl) searchEl.value = "";

    document.querySelectorAll("#topic-chips .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.topic === filterState.topic);
    });
    document.querySelectorAll("#type-chips .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.type === filterState.type);
    });
    document.querySelectorAll("#difficulty-chips .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.diff === "all");
    });

    switchTab("resources");
    renderResources();
  }

  function initNavigation() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.goto));
    });

    document.querySelectorAll("[data-goto-composer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("groups");
        setTimeout(() => {
          const el = document.getElementById("composer-section");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      });
    });

    document.querySelectorAll("[data-goto-steps]").forEach((btn) => {
      btn.addEventListener("click", () => openResourcesWithFilter("기본 스텝", "text"));
    });

    const quickCounterBtn = document.getElementById("btn-quick-counter");
    if (quickCounterBtn) {
      quickCounterBtn.addEventListener("click", () => {
        switchTab("groups");
        setTimeout(() => {
          const el = document.getElementById("beat-counter-card");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      });
    }
  }

  // ================= TAB 1: 수업 안내 =================
  function renderHome() {
    if (unit.classTitle) {
      document.getElementById("page-title").textContent = unit.classTitle;
    }
    if (unit.notice) {
      document.getElementById("notice-text").textContent = unit.notice;
    }

    if (unit.todayLesson) {
      const badgeEl = document.getElementById("today-badge");
      const titleEl = document.getElementById("today-title");
      const stepsEl = document.getElementById("today-steps");
      if (badgeEl) badgeEl.textContent = unit.todayLesson.badge || "오늘의 활동";
      if (titleEl) titleEl.textContent = unit.todayLesson.title || "";
      if (stepsEl) {
        stepsEl.innerHTML = (unit.todayLesson.steps || [])
          .map((st) => `<li>${escapeHtml(st)}</li>`)
          .join("");
      }
    }

    const stagesGrid = document.getElementById("stages-grid");
    const stages = unit.stages || [];
    stagesGrid.innerHTML = stages
      .map((s) => {
        const isCurrent = s.status === "진행 중";
        const isDone = s.status === "완료";
        const cardClass = isCurrent ? "current" : isDone ? "done" : "";
        return `
          <article class="stage-card ${cardClass}">
            <div class="stage-top">
              <span class="stage-step">
                <span class="material-symbols-rounded">${escapeHtml(s.icon || "flag")}</span>
              </span>
              <span class="stage-badge">${escapeHtml(s.sessions)} · ${escapeHtml(s.status)}</span>
            </div>
            <h3>${s.step}단계. ${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.goal)}</p>
          </article>
        `;
      })
      .join("");

    if (unit.aboutLineDance) {
      document.getElementById("about-title").textContent = unit.aboutLineDance.title;
      document.getElementById("about-points").innerHTML = (unit.aboutLineDance.points || [])
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join("");
      document.getElementById("about-source").textContent = `출처: ${unit.aboutLineDance.source}`;
    }

    // 홈: 체육관용 큰 글자 핵심 필수 조건 카드
    const mustGrid = document.getElementById("home-must-grid");
    if (mustGrid && Array.isArray(unit.minimumRequirements)) {
      mustGrid.innerHTML = unit.minimumRequirements
        .map(
          (req) => `
          <article class="must-card" data-goto-criteria="true" tabindex="0" role="button" aria-label="${escapeHtml(req.title)} 자세히 보기">
            <div class="must-card-top">
              <span class="material-symbols-rounded">${escapeHtml(req.icon || "check_circle")}</span>
              <span>${escapeHtml(req.title)}</span>
            </div>
            <div class="must-card-headline">${escapeHtml(req.bigHeadline)}</div>
            <p class="must-card-sub">${escapeHtml(req.shortRule)}</p>
          </article>
        `
        )
        .join("");
      mustGrid.querySelectorAll("[data-goto-criteria]").forEach((el) => {
        el.addEventListener("click", () => switchTab("criteria"));
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            switchTab("criteria");
          }
        });
      });
    }

    // 홈: 모둠별 연습 방법 10단계
    const steps10El = document.getElementById("practice-steps-10");
    if (steps10El && Array.isArray(unit.practiceSteps10)) {
      steps10El.innerHTML = unit.practiceSteps10
        .map(
          (text, idx) => `
          <li>
            <span class="practice-step-num">${idx + 1}</span>
            <span>${escapeHtml(text)}</span>
          </li>
        `
        )
        .join("");
    }

    // 홈: 모둠장의 역할과 활동 약속
    const lpGrid = document.getElementById("leader-promises-grid");
    if (lpGrid && unit.leaderAndPromises) {
      const lp = unit.leaderAndPromises;
      lpGrid.innerHTML = `
        <article class="card mint-tint">
          <h3><span class="material-symbols-rounded">workspace_premium</span> 모둠장의 역할</h3>
          <p class="leader-role-intro">${escapeHtml(lp.leaderIntro || "")}</p>
          <ul class="styled-list">
            ${(lp.leaderRoles || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ul>
        </article>
        <article class="card orange-tint">
          <h3><span class="material-symbols-rounded">favorite</span> 모둠원 모두가 지켜야 할 약속</h3>
          <ul class="styled-list">
            ${(lp.memberPromises || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
        </article>
      `;
    }
  }

  // ================= TAB 2: 자료실 =================
  function buildTopicChips() {
    const container = document.getElementById("topic-chips");
    const topics = Array.from(new Set(resources.map((r) => r.topic).filter(Boolean)));
    const allTopics = ["all", ...topics];

    container.innerHTML = allTopics
      .map((topic) => {
        const label = topic === "all" ? "전체" : topic;
        const active = filterState.topic === topic ? "active" : "";
        return `<button class="chip ${active}" data-topic="${escapeHtml(topic)}" type="button">${escapeHtml(label)}</button>`;
      })
      .join("");

    container.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        filterState.topic = chip.dataset.topic;
        container.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderResources();
      });
    });
  }

  function getFilteredAndSortedResources() {
    const q = filterState.query.trim().toLowerCase();

    const filtered = resources.filter((item) => {
      if (filterState.topic !== "all" && item.topic !== filterState.topic) return false;
      if (filterState.difficulty !== "all" && String(item.difficulty) !== filterState.difficulty) return false;
      if (filterState.type !== "all" && item.type !== filterState.type) return false;
      if (q) {
        const bodyText = Array.isArray(item.textBody) ? item.textBody.join(" ") : "";
        const haystack = `${item.title} ${item.summary} ${item.topic} ${item.source} ${bodyText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      switch (filterState.sort) {
        case "difficulty-asc":
          return (a.difficulty - b.difficulty) || a.title.localeCompare(b.title, "ko");
        case "difficulty-desc":
          return (b.difficulty - a.difficulty) || a.title.localeCompare(b.title, "ko");
        case "topic":
          return a.topic.localeCompare(b.topic, "ko") || (a.difficulty - b.difficulty);
        case "newest":
          return String(b.addedDate || "").localeCompare(String(a.addedDate || ""));
        case "title":
          return a.title.localeCompare(b.title, "ko");
        default:
          return 0;
      }
    });

    return filtered;
  }

  function renderResources() {
    const list = getFilteredAndSortedResources();
    const grid = document.getElementById("resources-grid");
    const countEl = document.getElementById("resource-count");

    countEl.textContent = `총 ${list.length}개의 자료 (전체 ${resources.length}개 중)`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <span class="material-symbols-rounded" style="font-size:40px;color:var(--primary);">search_off</span>
          <p><strong>조건에 맞는 자료가 없어요.</strong><br/>검색어를 지우거나 필터를 초기화해 보세요.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((item) => {
        const diffText = DIFF_LABELS[item.difficulty] || "★ 입문";
        const typeInfo = TYPE_META[item.type] || TYPE_META.web;

        const actionBtn =
          item.type === "text"
            ? `<button class="pill-btn primary" type="button" data-open-text="${escapeHtml(item.id)}">
                 <span class="material-symbols-rounded">${typeInfo.icon}</span>
                 <span>${typeInfo.btnText}</span>
               </button>`
            : `<a class="pill-btn ${item.type === "youtube" ? "accent" : "primary"}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                 <span class="material-symbols-rounded">${typeInfo.icon}</span>
                 <span>${typeInfo.btnText}</span>
               </a>`;

        const sourceHtml = item.sourceUrl
          ? `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.source)}</a>`
          : escapeHtml(item.source || "출처 미기재");

        const diagrams = window.LINEDANCE_DIAGRAMS || {};
        const diagramHtml =
          item.type === "text" && item.diagramKey && typeof diagrams[item.diagramKey] === "function"
            ? `<div class="card-diagram-preview" data-open-text="${escapeHtml(item.id)}" title="크게 보기">${diagrams[item.diagramKey]()}</div>`
            : "";

        const isBasicStep = Boolean(item.stepMeta);
        const isSelected = isBasicStep && isStepSelectedInComposer(item.id);
        const stepMetaHtml = isBasicStep
          ? `<div class="step-meta-chips">
               <span class="step-meta-chip">${escapeHtml(item.stepMeta.beats)}박자</span>
               <span class="step-meta-chip">${escapeHtml(item.stepMeta.beatUnit)}</span>
             </div>`
          : "";
        const selectBtnHtml = isBasicStep
          ? `<button class="step-select-btn ${isSelected ? "selected" : ""}" type="button" data-toggle-step="${escapeHtml(item.id)}">
               <span class="material-symbols-rounded" style="font-size:18px;">${isSelected ? "check_circle" : "add_circle_outline"}</span>
               <span>${isSelected ? "작품에 선택됨" : "작품에 사용"}</span>
             </button>`
          : "";

        return `
          <article class="resource-card">
            <div class="card-badges">
              <span class="badge badge-topic">${escapeHtml(item.topic)}</span>
              <span class="badge badge-diff-${item.difficulty}">${diffText}</span>
              <span class="badge badge-type ${escapeHtml(item.type)}">${typeInfo.label}</span>
            </div>

            <h3 class="resource-title">${escapeHtml(item.title)}</h3>
            ${stepMetaHtml}
            ${diagramHtml}
            <p class="resource-summary">${escapeHtml(item.summary)}</p>

            <div class="resource-action">
              ${actionBtn}
              ${selectBtnHtml}
              <span class="duration-tag">${escapeHtml(item.duration || "")}</span>
            </div>

            <div class="resource-source">
              <span class="material-symbols-rounded">menu_book</span>
              <span><strong>출처:</strong> ${sourceHtml}</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = resources.find((r) => r.id === btn.dataset.openText);
        if (found) openTextModal(found);
      });
    });

    grid.querySelectorAll("[data-toggle-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleStepInComposer(btn.dataset.toggleStep);
      });
    });

    updateResourceBridgeBar();
  }

  function initResourceControls() {
    buildTopicChips();

    document.getElementById("resource-search").addEventListener("input", (e) => {
      filterState.query = e.target.value;
      renderResources();
    });

    document.getElementById("resource-sort").addEventListener("change", (e) => {
      filterState.sort = e.target.value;
      renderResources();
    });

    document.querySelectorAll("#difficulty-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        filterState.difficulty = chip.dataset.diff;
        document.querySelectorAll("#difficulty-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderResources();
      });
    });

    document.querySelectorAll("#type-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        filterState.type = chip.dataset.type;
        document.querySelectorAll("#type-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderResources();
      });
    });

    document.getElementById("btn-reset-filters").addEventListener("click", () => {
      filterState.topic = "all";
      filterState.difficulty = "all";
      filterState.type = "all";
      filterState.query = "";
      filterState.sort = "difficulty-asc";

      document.getElementById("resource-search").value = "";
      document.getElementById("resource-sort").value = "difficulty-asc";

      document.querySelectorAll("#topic-chips .chip, #difficulty-chips .chip, #type-chips .chip").forEach((c) => {
        const isAll = c.dataset.topic === "all" || c.dataset.diff === "all" || c.dataset.type === "all";
        c.classList.toggle("active", isAll);
      });

      renderResources();
      showToast("필터를 초기화했어요.");
    });

    renderResources();
  }

  // 텍스트 스텝 카드 모달
  function openTextModal(item) {
    const modal = document.getElementById("text-modal");
    const diffText = DIFF_LABELS[item.difficulty] || "★ 입문";

    document.getElementById("modal-badges").innerHTML = `
      <span class="badge badge-topic">${escapeHtml(item.topic)}</span>
      <span class="badge badge-diff-${item.difficulty}">${diffText}</span>
      <span class="badge badge-type text">스텝카드</span>
    `;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-summary").textContent = item.summary;

    // 기본 스텝 상세 메타 정보 (박자, 1회 기준, 발 순서, 연결 시 주의점)
    const metaBox = document.getElementById("modal-step-meta");
    if (metaBox) {
      if (item.stepMeta) {
        metaBox.innerHTML = `
          <div><strong>필요 박자 및 1회 기준:</strong> ${escapeHtml(item.stepMeta.beatUnit)}</div>
          <div><strong>발의 움직임 순서:</strong> ${escapeHtml(item.stepMeta.footOrder)}</div>
          <div><strong>다른 스텝과 연결할 때 주의할 점:</strong> ${escapeHtml(item.stepMeta.connectTip)}</div>
        `;
        metaBox.hidden = false;
      } else {
        metaBox.innerHTML = "";
        metaBox.hidden = true;
      }
    }

    const diagramBox = document.getElementById("modal-diagram");
    const diagrams = window.LINEDANCE_DIAGRAMS || {};
    if (diagramBox && item.diagramKey && typeof diagrams[item.diagramKey] === "function") {
      diagramBox.innerHTML = diagrams[item.diagramKey]();
      diagramBox.hidden = false;
    } else if (diagramBox) {
      diagramBox.innerHTML = "";
      diagramBox.hidden = true;
    }

    document.getElementById("modal-steps").innerHTML = (item.textBody || [])
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    // 모달 하단 액션 (작품 스텝 선택 / 관련 영상 / 작품 구성 도구 바로가기)
    const actionsBox = document.getElementById("modal-step-actions");
    if (actionsBox) {
      const btns = [];
      if (item.stepMeta) {
        const selected = isStepSelectedInComposer(item.id);
        btns.push(`
          <button class="pill-btn ${selected ? "primary" : "accent"}" type="button" id="modal-btn-toggle-step">
            <span class="material-symbols-rounded">${selected ? "check_circle" : "add_circle"}</span>
            <span>${selected ? "우리 모둠 작품에 선택됨 (해제)" : "우리 모둠 작품 스텝으로 선택"}</span>
          </button>
        `);
        if (item.stepMeta.videoResourceId) {
          const vid = resources.find((r) => r.id === item.stepMeta.videoResourceId);
          if (vid && vid.url) {
            btns.push(`
              <a class="pill-btn ghost" href="${escapeHtml(vid.url)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-rounded">smart_display</span>
                <span>참고 연습 영상 보기</span>
              </a>
            `);
          }
        }
      }
      if (["res-35", "res-36", "res-37", "res-38"].includes(item.id) || item.stepMeta) {
        btns.push(`
          <button class="pill-btn ghost" type="button" id="modal-btn-goto-composer">
            <span class="material-symbols-rounded">edit_calendar</span>
            <span>작품 구성 도구로 이동</span>
          </button>
        `);
      }
      if (btns.length > 0) {
        actionsBox.innerHTML = btns.join("");
        actionsBox.hidden = false;
        const toggleBtn = document.getElementById("modal-btn-toggle-step");
        if (toggleBtn) {
          toggleBtn.addEventListener("click", () => {
            toggleStepInComposer(item.id);
            openTextModal(item);
          });
        }
        const gotoBtn = document.getElementById("modal-btn-goto-composer");
        if (gotoBtn) {
          gotoBtn.addEventListener("click", () => {
            modal.hidden = true;
            switchTab("groups");
            setTimeout(() => {
              const el = document.getElementById("composer-section");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 120);
          });
        }
      } else {
        actionsBox.innerHTML = "";
        actionsBox.hidden = true;
      }
    }

    document.getElementById("modal-source-text").textContent = `출처: ${item.source}`;

    modal.hidden = false;
  }

  function initModal() {
    const modal = document.getElementById("text-modal");
    const closeBtn = document.getElementById("modal-close");

    closeBtn.addEventListener("click", () => {
      modal.hidden = true;
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
    });
  }

  // ================= TAB 3: 모둠 활동 (localStorage 저장) =================
  function getGroupStorageKey(groupId) {
    return `linedance_v1_group_${groupId}`;
  }

  function loadGroupState(group) {
    try {
      const raw = localStorage.getItem(getGroupStorageKey(group.id));
      if (raw) return JSON.parse(raw);
    } catch (_) {
      // ignore storage errors
    }
    return {
      song: group.defaultSong || "",
      memo: "",
      checks: (unit.checklistItems || []).map(() => false)
    };
  }

  function saveGroupState(groupId, state) {
    try {
      localStorage.setItem(getGroupStorageKey(groupId), JSON.stringify(state));
      const status = document.getElementById("save-status");
      status.innerHTML = `<span class="material-symbols-rounded">cloud_done</span> 자동 저장됨`;
    } catch (_) {
      // ignore
    }
  }

  function renderSelectedGroup() {
    const groups = unit.groups || [];
    const group = groups.find((g) => g.id === currentGroupId) || groups[0];
    if (!group) return;

    currentGroupId = group.id;
    try {
      localStorage.setItem("linedance_v1_selected_group", group.id);
    } catch (_) {}

    document.querySelectorAll(".group-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.groupId === group.id);
    });

    const state = loadGroupState(group);
    document.getElementById("selected-group-name").textContent = group.name;
    document.getElementById("selected-group-zone").textContent = `연습 구역: ${group.zone}`;
    document.getElementById("selected-group-members").innerHTML = (group.members || [])
      .map((m) => {
        const isLeader = group.leader && m === group.leader;
        if (isLeader) {
          return `<span class="member-tag is-leader"><span class="material-symbols-rounded">star</span>${escapeHtml(m)} <em>모둠장</em></span>`;
        }
        return `<span class="member-tag">${escapeHtml(m)}</span>`;
      })
      .join("");

    // 모둠별 지정 유튜브 음악 링크 박스 렌더링
    const musicBox = document.getElementById("group-music-box");
    if (musicBox) {
      if (group.musicUrl) {
        const sourceText = group.musicSource ? `출처: ${escapeHtml(group.musicSource)}` : "교사 등록 모둠 음악 링크";
        const bpmValue = Number(group.musicBpm);
        const bpmHtml = bpmValue
          ? `
            <div class="group-music-bpm">
              <div class="group-music-bpm-text">
                <span class="material-symbols-rounded">speed</span>
                <strong>권장 박자: ${bpmValue} BPM</strong>
                ${group.musicBpmNote ? `<span class="bpm-note">${escapeHtml(group.musicBpmNote)}</span>` : ""}
              </div>
              <button class="bpm-sync-btn" type="button" data-sync-bpm="${bpmValue}">
                <span class="material-symbols-rounded">graphic_eq</span>
                <span>카운터에 맞추기</span>
              </button>
            </div>
          `
          : "";
        musicBox.innerHTML = `
          <div class="group-music-top">
            <div class="group-music-info">
              <strong><span class="material-symbols-rounded">music_video</span> ${escapeHtml(group.musicTitle || "우리 모둠 발표 음악")}</strong>
              <p>${sourceText}</p>
            </div>
            <a class="pill-btn accent" href="${escapeHtml(group.musicUrl)}" target="_blank" rel="noopener noreferrer">
              <span class="material-symbols-rounded">smart_display</span>
              <span>우리 모둠 음악 열기</span>
            </a>
          </div>
          ${bpmHtml}
        `;
        const syncBtn = musicBox.querySelector("[data-sync-bpm]");
        if (syncBtn) {
          syncBtn.addEventListener("click", () => {
            const targetBpm = Number(syncBtn.dataset.syncBpm);
            const slider = document.getElementById("bpm-slider");
            const bpmVal = document.getElementById("bpm-value");
            if (slider && bpmVal && targetBpm) {
              const clamped = Math.max(70, Math.min(140, targetBpm));
              slider.value = clamped;
              bpmVal.textContent = clamped;
              if (beatTimer) startBeatCounter();
              showToast(`8박자 카운터를 ${clamped} BPM으로 맞췄어요!`);
              const counterEl = document.getElementById("beat-counter-card");
              if (counterEl) counterEl.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          });
        }
      } else {
        musicBox.innerHTML = `
          <div class="group-music-info">
            <strong><span class="material-symbols-rounded">music_note</span> ${escapeHtml(group.musicTitle || "음악 선정 전")}</strong>
            <p>모둠 음악을 정해 선생님께 제출하면, 이곳에 우리 모둠 전용 유튜브 링크가 연결돼요!</p>
          </div>
        `;
      }
    }

    const songInput = document.getElementById("group-song-input");
    const memoInput = document.getElementById("group-memo-input");
    songInput.value = state.song || "";
    memoInput.value = state.memo || "";

    renderChecklist(group, state);
    renderComposerForCurrentGroup();
    updateResourceBridgeBar();
    renderResources();
  }

  function renderChecklist(group, state) {
    const items = unit.checklistItems || [];
    const container = document.getElementById("group-checklist");
    const checks = Array.isArray(state.checks) ? state.checks : items.map(() => false);

    container.innerHTML = items
      .map((text, idx) => {
        const checked = Boolean(checks[idx]);
        return `
          <label class="check-item ${checked ? "checked" : ""}">
            <input type="checkbox" data-check-idx="${idx}" ${checked ? "checked" : ""} />
            <span>${escapeHtml(text)}</span>
          </label>
        `;
      })
      .join("");

    const doneCount = checks.filter(Boolean).length;
    document.getElementById("checklist-progress").textContent = `${doneCount} / ${items.length} 완료`;

    container.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.checkIdx);
        const latest = loadGroupState(group);
        if (!Array.isArray(latest.checks)) latest.checks = items.map(() => false);
        latest.checks[idx] = cb.checked;
        saveGroupState(group.id, latest);
        renderChecklist(group, latest);
      });
    });
  }

  function initGroups() {
    const groups = unit.groups || [];
    const selector = document.getElementById("group-selector");

    let savedId = null;
    try {
      savedId = localStorage.getItem("linedance_v1_selected_group");
    } catch (_) {}
    currentGroupId = groups.some((g) => g.id === savedId) ? savedId : (groups[0] && groups[0].id);

    selector.innerHTML = groups
      .map((g) => `<button class="group-chip" data-group-id="${escapeHtml(g.id)}" type="button">${escapeHtml(g.name)}</button>`)
      .join("");

    selector.querySelectorAll(".group-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentGroupId = btn.dataset.groupId;
        renderSelectedGroup();
      });
    });

    const songInput = document.getElementById("group-song-input");
    const memoInput = document.getElementById("group-memo-input");

    function handleTextSave() {
      const group = groups.find((g) => g.id === currentGroupId);
      if (!group) return;
      const latest = loadGroupState(group);
      latest.song = songInput.value;
      latest.memo = memoInput.value;
      saveGroupState(group.id, latest);
    }

    songInput.addEventListener("input", handleTextSave);
    memoInput.addEventListener("input", handleTextSave);

    document.getElementById("btn-copy-group").addEventListener("click", () => {
      const group = groups.find((g) => g.id === currentGroupId);
      if (!group) return;
      const state = loadGroupState(group);
      const items = unit.checklistItems || [];
      const done = (state.checks || []).filter(Boolean).length;

      const formattedMembers = (group.members || [])
        .map((m) => (group.leader && m === group.leader ? `${m}(모둠장)` : m))
        .join(", ");

      const summary = [
        `[${group.name}] 연습 기록`,
        `- 모둠원: ${formattedMembers}`,
        `- 발표 곡명: ${state.song || "미정"}`,
        `- 체크리스트: ${done}/${items.length} 완료`,
        `- 안무·역할 메모:\n${state.memo || "(작성된 메모 없음)"}`
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(
          () => showToast("모둠 기록을 복사했어요!"),
          () => showToast("복사에 실패했어요. 직접 선택해 복사해 주세요.")
        );
      } else {
        showToast("이 브라우저에서는 자동 복사를 지원하지 않아요.");
      }
    });

    document.getElementById("btn-reset-group").addEventListener("click", () => {
      const group = groups.find((g) => g.id === currentGroupId);
      if (!group) return;
      if (!window.confirm(`${group.name}의 곡명, 메모, 체크리스트를 초기화할까요?`)) return;
      try {
        localStorage.removeItem(getGroupStorageKey(group.id));
      } catch (_) {}
      renderSelectedGroup();
      showToast(`${group.name} 기록을 초기화했어요.`);
    });

    // 모둠장 지원 설문 완료 상태 및 지원자 출석번호 반영
    const surveyBadge = document.getElementById("leader-survey-badge");
    const groupsDesc = document.getElementById("groups-section-desc");
    const applicantsCard = document.getElementById("leader-applicants-card");
    const applicantsList = document.getElementById("leader-applicants-list");
    if (unit.leaderSurvey && unit.leaderSurvey.completed) {
      if (surveyBadge) {
        const labelEl = surveyBadge.querySelector("span:last-child");
        if (labelEl && unit.leaderSurvey.badge) {
          labelEl.textContent = unit.leaderSurvey.badge;
        }
        surveyBadge.hidden = false;
      }
      if (groupsDesc && unit.leaderSurvey.note) {
        groupsDesc.textContent = unit.leaderSurvey.note;
      }
      if (applicantsCard && applicantsList && Array.isArray(unit.leaderSurvey.applicants) && unit.leaderSurvey.applicants.length > 0) {
        applicantsList.innerHTML = unit.leaderSurvey.applicants
          .map(
            (num) => `
              <span class="leader-tag">
                <span class="material-symbols-rounded">star</span>
                <span>${escapeHtml(num)}</span>
              </span>
            `
          )
          .join("");
        applicantsCard.hidden = false;
      }
    }

    // 요일별 수업 장소 & 연습 공간 카드 렌더링
    const spacesGrid = document.getElementById("practice-spaces-grid");
    if (spacesGrid) {
      const spaces = unit.practiceSpaces || [];
      spacesGrid.innerHTML = spaces
        .map((sp) => {
          const tintClass = sp.tone === "orange" ? "orange-tint" : "mint-tint";
          const dayBadgeClass = sp.tone === "orange" ? "space-day-badge orange" : "space-day-badge mint";
          const pointsHtml = (sp.points || [])
            .map((pt) => `<li>${escapeHtml(pt)}</li>`)
            .join("");
          const rotationHtml = sp.rotationTip
            ? `
              <div class="rotation-tip">
                <span class="material-symbols-rounded">sync</span>
                <span>${escapeHtml(sp.rotationTip)}</span>
              </div>
            `
            : "";
          const diagramHtml = sp.hasMirrorDiagram
            ? `
              <div class="mirror-room-diagram" aria-label="건강해짐 공간 구조: 교실 2개 연결, 양쪽 끝 전신 거울">
                <div class="mirror-wall left">
                  <span class="material-symbols-rounded">flip</span>
                  <span>전신 거울</span>
                </div>
                <div class="mirror-room-body">
                  <div class="room-cell">교실 공간 1</div>
                  <div class="room-divider" aria-hidden="true">연결</div>
                  <div class="room-cell">교실 공간 2</div>
                </div>
                <div class="mirror-wall right">
                  <span class="material-symbols-rounded">flip</span>
                  <span>전신 거울</span>
                </div>
              </div>
            `
            : "";

          return `
            <article class="card space-card ${tintClass}">
              <div class="space-card-top">
                <span class="${dayBadgeClass}">${escapeHtml(sp.day)}</span>
                <span class="space-icon material-symbols-rounded">${escapeHtml(sp.icon || "location_on")}</span>
              </div>
              <h4 class="space-title">${escapeHtml(sp.name)}</h4>
              <p class="space-summary">${escapeHtml(sp.summary || "")}</p>
              ${diagramHtml}
              ${rotationHtml}
              <ul class="space-points">${pointsHtml}</ul>
            </article>
          `;
        })
        .join("");
    }

    // 역할 분담 카드 렌더링
    const rolesGrid = document.getElementById("roles-grid");
    rolesGrid.innerHTML = (unit.roles || [])
      .map(
        (r) => `
        <article class="role-card">
          <span class="role-icon material-symbols-rounded">${escapeHtml(r.icon)}</span>
          <h4>${escapeHtml(r.title)}</h4>
          <p>${escapeHtml(r.desc)}</p>
        </article>
      `
      )
      .join("");

    renderSelectedGroup();
  }

  // ================= 8박자 연습 카운터 (Web Audio 초경량 메트로놈) =================
  function playClick(isAccent) {
    const soundOn = document.getElementById("beat-sound-toggle").checked;
    if (!soundOn) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = isAccent ? 880 : 620;
      gain.gain.setValueAtTime(isAccent ? 0.28 : 0.16, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.09);
    } catch (_) {
      // audio not supported
    }
  }

  function tickBeat() {
    currentBeat = (currentBeat % 8) + 1;
    const isAccent = currentBeat === 1 || currentBeat === 5;
    document.querySelectorAll(".beat-dot").forEach((dot) => {
      const num = Number(dot.dataset.beat);
      dot.classList.toggle("active", num === currentBeat);
      dot.classList.toggle("accent-beat", num === 1 || num === 5);
    });
    playClick(isAccent);
  }

  function startBeatCounter() {
    stopBeatCounter();
    const bpm = Number(document.getElementById("bpm-slider").value) || 104;
    const intervalMs = Math.round((60 / bpm) * 1000);
    currentBeat = 0;
    tickBeat();
    beatTimer = setInterval(tickBeat, intervalMs);

    const btn = document.getElementById("btn-toggle-beat");
    btn.innerHTML = `<span class="material-symbols-rounded">stop</span><span>카운터 멈춤</span>`;
  }

  function stopBeatCounter() {
    if (beatTimer) {
      clearInterval(beatTimer);
      beatTimer = null;
    }
    document.querySelectorAll(".beat-dot").forEach((dot) => dot.classList.remove("active"));
    const btn = document.getElementById("btn-toggle-beat");
    if (btn) {
      btn.innerHTML = `<span class="material-symbols-rounded">play_arrow</span><span>카운터 시작</span>`;
    }
  }

  function initBeatCounter() {
    const slider = document.getElementById("bpm-slider");
    const bpmVal = document.getElementById("bpm-value");
    const btnToggle = document.getElementById("btn-toggle-beat");

    function updateBpm(val) {
      const clamped = Math.max(70, Math.min(140, val));
      slider.value = clamped;
      bpmVal.textContent = clamped;
      if (beatTimer) startBeatCounter();
    }

    slider.addEventListener("input", () => updateBpm(Number(slider.value)));
    document.getElementById("btn-bpm-down").addEventListener("click", () => updateBpm(Number(slider.value) - 4));
    document.getElementById("btn-bpm-up").addEventListener("click", () => updateBpm(Number(slider.value) + 4));

    btnToggle.addEventListener("click", () => {
      if (beatTimer) {
        stopBeatCounter();
      } else {
        startBeatCounter();
      }
    });
  }

  // ================= TAB 4: 발표 & 평가 =================
  // 발표 순서표(presentation.orderGroupIds)에 맞춰 정렬된 모둠 목록 반환
  function getOrderedPresentationGroups() {
    const pres = unit.presentation || {};
    const groups = unit.groups || [];
    const orderIds = Array.isArray(pres.orderGroupIds) ? pres.orderGroupIds : [];

    if (orderIds.length === 0) return groups.slice();

    const ordered = [];
    const used = new Set();
    orderIds.forEach((id) => {
      const found = groups.find((g) => g.id === id);
      if (found && !used.has(found.id)) {
        ordered.push(found);
        used.add(found.id);
      }
    });
    groups.forEach((g) => {
      if (!used.has(g.id)) ordered.push(g);
    });
    return ordered;
  }

  // 발표 순서 기반 관찰 모둠(2개) 자동 공정 배정
  // - 5개 이상 모둠: 자기 순서(i)와 발표 직전(i-1, 다음 차례 준비)·직후(i+1)를 제외한 (i+2, i+3) 순환 배정
  // - 4개 모둠: 자기 순서(i)와 발표 직전(i-1)을 제외한 (i+1, i+2) 순환 배정
  // - 배정된 2개 모둠은 실제 발표 순서대로 정렬해 표시
  function computeObservationPairs(orderedGroups) {
    const pres = unit.presentation || {};
    if (pres.observationPairs && Object.keys(pres.observationPairs).length > 0) {
      return pres.observationPairs;
    }

    const ids = orderedGroups.map((g) => g.id);
    const n = ids.length;
    const pairs = {};
    if (n <= 1) return pairs;

    ids.forEach((id, i) => {
      if (n >= 5) {
        const idxA = (i + 2) % n;
        const idxB = (i + 3) % n;
        const sortedIdx = [idxA, idxB].sort((a, b) => a - b);
        pairs[id] = sortedIdx.map((idx) => ids[idx]);
      } else if (n === 4) {
        const idxA = (i + 1) % n;
        const idxB = (i + 2) % n;
        const sortedIdx = [idxA, idxB].sort((a, b) => a - b);
        pairs[id] = sortedIdx.map((idx) => ids[idx]);
      } else {
        // 2~3개 모둠 예외 처리: 자기 자신 제외, 가능하면 직전 발표 모둠도 제외
        const prevIdx = (i - 1 + n) % n;
        const candidates = ids
          .map((cid, idx) => ({ cid, idx }))
          .filter((item) => item.idx !== i && (n === 2 || item.idx !== prevIdx));
        pairs[id] = candidates.slice(0, 2).map((item) => item.cid);
      }
    });

    return pairs;
  }

  function renderPresentation() {
    const pres = unit.presentation || {};
    const orderedGroups = getOrderedPresentationGroups();

    // 모둠 데이터(groups) 및 발표 순서(orderGroupIds)와 연동하여 발표 순서표 자동 생성
    const rows = orderedGroups.length > 0
      ? orderedGroups.map((g, idx) => ({
          order: idx + 1,
          groupName: g.name,
          song: g.musicTitle || "음악 선정 전",
          musicUrl: g.musicUrl || "",
          musicBpm: g.musicBpm || null,
          formation: g.formation || "자유 대형"
        }))
      : (pres.order || []);

    document.getElementById("presentation-order-body").innerHTML = rows
      .map((row) => {
        const bpmTag = row.musicBpm
          ? `<div class="table-music-bpm"><span class="material-symbols-rounded">speed</span><span>${Number(row.musicBpm)} BPM</span></div>`
          : "";
        const songCell = row.musicUrl
          ? `<a class="table-music-link" href="${escapeHtml(row.musicUrl)}" target="_blank" rel="noopener noreferrer">
               <span class="material-symbols-rounded">smart_display</span>
               <span>${escapeHtml(row.song)}</span>
             </a>${bpmTag}`
          : escapeHtml(row.song);

        return `
          <tr>
            <td><span class="order-num">${row.order}</span></td>
            <td><strong>${escapeHtml(row.groupName)}</strong></td>
            <td>${songCell}</td>
            <td>${escapeHtml(row.formation)}</td>
          </tr>
        `;
      })
      .join("");

    document.getElementById("etiquette-list").innerHTML = (pres.etiquette || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("formations-grid").innerHTML = (pres.formations || [])
      .map(
        (f) => `
        <article class="formation-card">
          <h4>${escapeHtml(f.name)}</h4>
          <pre class="formation-diagram">${escapeHtml(f.diagram)}</pre>
          <p>${escapeHtml(f.tip)}</p>
        </article>
      `
      )
      .join("");

    document.getElementById("rubric-list").innerHTML = (pres.rubric || [])
      .map(
        (r) => `
        <div class="rubric-item">
          <strong>${escapeHtml(r.criterion)}</strong>
          <p>${escapeHtml(r.desc)}</p>
        </div>
      `
      )
      .join("");

    const formLink = document.getElementById("feedback-form-link");
    if (pres.feedbackFormUrl) {
      formLink.href = pres.feedbackFormUrl;
      formLink.hidden = false;
    }
  }

  // ================= 체육 시간 마무리: 내 아이패드 연습 기록 & 모둠 평가 =================
  function initPersonalLog() {
    const DRAFT_KEY = "linedance_v1_personal_log";
    const HISTORY_KEY = "linedance_v1_personal_history";
    const sessionInput = document.getElementById("personal-session-input");
    const nameInput = document.getElementById("personal-name-input");
    const practiceInput = document.getElementById("personal-practice-input");
    const reflectionInput = document.getElementById("personal-reflection-input");
    const evalContainer = document.getElementById("practice-eval-items");
    const archiveBtn = document.getElementById("btn-archive-personal");
    const copyBtn = document.getElementById("btn-copy-personal");
    const formBtn = document.getElementById("btn-practice-form");
    const resetBtn = document.getElementById("btn-reset-personal");
    const historyList = document.getElementById("personal-history-list");
    const historyCount = document.getElementById("history-count");
    if (!nameInput || !practiceInput || !reflectionInput || !evalContainer) return;

    const evalItems = unit.practiceEvalItems || [];
    const PRACTICE_LABELS = {
      1: "★ 아쉬워요",
      2: "★★ 보통이에요",
      3: "★★★ 최고예요"
    };

    let draftScores = {};

    function loadDraft() {
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          if (sessionInput && data.session) sessionInput.value = data.session;
          nameInput.value = data.name || "";
          practiceInput.value = data.practice || "";
          reflectionInput.value = data.reflection || "";
          draftScores = data.scores || {};
        }
      } catch (_) {}
      renderPracticeEval();
    }

    function saveDraft() {
      try {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            session: sessionInput ? sessionInput.value : "1차시",
            name: nameInput.value,
            practice: practiceInput.value,
            reflection: reflectionInput.value,
            scores: draftScores
          })
        );
      } catch (_) {}
    }

    function renderPracticeEval() {
      evalContainer.innerHTML = evalItems
        .map((item) => {
          const current = Number(draftScores[item.id] || 0);
          return `
            <div class="eval-row">
              <div class="eval-info">
                <strong>${escapeHtml(item.label)}</strong>
                <span>${escapeHtml(item.desc)}</span>
              </div>
              <div class="rating-buttons" role="group" aria-label="${escapeHtml(item.label)}">
                ${[1, 2, 3]
                  .map(
                    (s) => `
                  <button class="rating-btn ${current === s ? "active" : ""}" type="button" data-pe-id="${escapeHtml(item.id)}" data-pe-score="${s}">
                    ${PRACTICE_LABELS[s]}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("");

      evalContainer.querySelectorAll(".rating-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          draftScores[btn.dataset.peId] = Number(btn.dataset.peScore);
          saveDraft();
          renderPracticeEval();
        });
      });
    }

    function loadHistory() {
      try {
        const raw = localStorage.getItem(HISTORY_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return [];
    }

    function saveHistory(list) {
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
      } catch (_) {}
    }

    function renderHistory() {
      const list = loadHistory();
      if (historyCount) historyCount.textContent = `${list.length}건 저장됨`;
      if (!historyList) return;

      if (list.length === 0) {
        historyList.innerHTML = `<p class="muted-text" style="margin:0;">아직 쌓아둔 기록이 없어요. 수업 마무리 때 [오늘 기록 쌓아두기]를 눌러 발전 과정을 모아 보세요!</p>`;
        return;
      }

      historyList.innerHTML = list
        .map(
          (entry, idx) => `
          <div class="history-item">
            <div class="history-item-top">
              <strong>${escapeHtml(entry.session)} · ${escapeHtml(entry.practice || "연습 기록")}</strong>
              <span class="muted-text">${escapeHtml(entry.savedAt)}</span>
            </div>
            <p>${escapeHtml(entry.scoreSummary)}</p>
            ${entry.reflection ? `<p>${escapeHtml(entry.reflection)}</p>` : ""}
            <div style="margin-top:6px;text-align:right;">
              <button class="text-btn" type="button" data-del-history="${idx}">삭제</button>
            </div>
          </div>
        `
        )
        .join("");

      historyList.querySelectorAll("[data-del-history]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.delHistory);
          const updated = loadHistory();
          updated.splice(idx, 1);
          saveHistory(updated);
          renderHistory();
          showToast("선택한 지난 기록을 삭제했어요.");
        });
      });
    }

    function formatTodayText() {
      const scoreLines = evalItems.map((it) => {
        const s = draftScores[it.id];
        return `  · ${it.label}: ${s ? PRACTICE_LABELS[s] : "미선택"}`;
      });
      return [
        `[체육 시간 마무리 연습 기록 - ${sessionInput ? sessionInput.value : "1차시"}]`,
        `- 출석번호: ${nameInput.value || "(미입력)"}`,
        `- 오늘 연습한 동작/노래: ${practiceInput.value || "(미입력)"}`,
        `- 연습 & 모둠 점검:`,
        ...scoreLines,
        `- 잘된 점 · 고칠 점 · 모둠원에게 전하는 말:\n${reflectionInput.value || "(작성된 내용 없음)"}`
      ].join("\n");
    }

    [sessionInput, nameInput, practiceInput, reflectionInput].forEach((el) => {
      if (el) el.addEventListener("input", saveDraft);
      if (el && el.tagName === "SELECT") el.addEventListener("change", saveDraft);
    });

    if (archiveBtn) {
      archiveBtn.addEventListener("click", () => {
        const list = loadHistory();
        const now = new Date();
        const savedAt = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const scoreSummary = evalItems
          .map((it) => `${it.label}: ${draftScores[it.id] ? PRACTICE_LABELS[draftScores[it.id]] : "미선택"}`)
          .join(" / ");

        list.unshift({
          session: sessionInput ? sessionInput.value : "1차시",
          practice: practiceInput.value.trim(),
          reflection: reflectionInput.value.trim(),
          scoreSummary,
          savedAt
        });
        saveHistory(list);
        renderHistory();
        showToast("오늘 연습 기록을 내 아이패드에 쌓아 두었어요!");
      });
    }

    copyBtn.addEventListener("click", () => {
      const text = formatTodayText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast("오늘 기록을 복사했어요! 구글 폼에 붙여넣어 보세요."),
          () => showToast("복사에 실패했어요. 직접 선택해 복사해 주세요.")
        );
      } else {
        showToast("이 브라우저에서는 자동 복사를 지원하지 않아요.");
      }
    });

    if (formBtn) {
      const practiceUrl = (unit.forms && unit.forms.practiceReflectionUrl) || "";
      if (practiceUrl) {
        formBtn.href = practiceUrl;
      } else {
        formBtn.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("구글 폼 링크가 곧 연결될 예정이에요! 먼저 [오늘 기록 복사]를 눌러 두세요.");
        });
      }
    }

    resetBtn.addEventListener("click", () => {
      if (!window.confirm("현재 작성 중인 연습 기록 입력칸을 비울까요? (쌓아둔 지난 기록은 유지됩니다)")) return;
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch (_) {}
      nameInput.value = "";
      practiceInput.value = "";
      reflectionInput.value = "";
      draftScores = {};
      renderPracticeEval();
      showToast("입력칸을 비웠어요.");
    });

    loadDraft();
    renderHistory();
  }

  // ================= 최종 발표 평가: 관찰 모둠(2개) + 우리 모둠·자기 평가 =================
  function initPeerEvaluation() {
    const groups = unit.groups || [];
    const orderedGroups = getOrderedPresentationGroups();
    const orderIndexMap = new Map(orderedGroups.map((g, idx) => [g.id, idx + 1]));
    const evalItems = (unit.presentation && unit.presentation.peerEvaluationItems) || [];
    const observationPairs = computeObservationPairs(orderedGroups);
    const myGroupSelector = document.getElementById("my-eval-group-selector");
    const assignedBanner = document.getElementById("assigned-observe-banner");
    const selector = document.getElementById("eval-group-selector");
    const listEl = document.getElementById("peer-eval-items");
    const commentInput = document.getElementById("eval-comment-input");
    const selfListEl = document.getElementById("self-eval-items");
    const ourGroupNote = document.getElementById("eval-our-group-note");
    const selfNote = document.getElementById("eval-self-note");
    const finalFormBtn = document.getElementById("btn-final-form");
    if (!selector || !listEl || !commentInput || groups.length === 0) return;

    const RATING_LABELS = {
      1: "★ 노력해요",
      2: "★★ 잘했어요",
      3: "★★★ 최고예요"
    };

    const SELF_ITEMS = [
      { id: "ourGroup", label: "우리 모둠 발표 평가", desc: "우리 모둠은 서로 협동하며 연습한 만큼 멋지게 발표했나요?" },
      { id: "mySelf", label: "나 스스로의 평가", desc: "나는 라인댄스 전 과정에서 끝까지 성실하고 즐겁게 참여했나요?" }
    ];

    const SELF_KEY = "linedance_v1_final_self_eval";
    const MY_GROUP_KEY = "linedance_v1_eval_my_group";

    let myGroupId = groups[0].id;
    try {
      const savedMy = localStorage.getItem(MY_GROUP_KEY);
      if (savedMy && groups.some((g) => g.id === savedMy)) myGroupId = savedMy;
    } catch (_) {}

    let selectedEvalGroupId = (observationPairs[myGroupId] && observationPairs[myGroupId][0]) || groups[0].id;

    function getEvalKey(groupId) {
      return `linedance_v1_peer_eval_${groupId}`;
    }

    function loadEval(groupId) {
      try {
        const raw = localStorage.getItem(getEvalKey(groupId));
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return { scores: {}, comment: "" };
    }

    function saveEval(groupId, data) {
      try {
        localStorage.setItem(getEvalKey(groupId), JSON.stringify(data));
      } catch (_) {}
    }

    function loadSelfEval() {
      try {
        const raw = localStorage.getItem(SELF_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return { scores: {}, ourGroupNote: "", selfNote: "" };
    }

    function saveSelfEval(data) {
      try {
        localStorage.setItem(SELF_KEY, JSON.stringify(data));
      } catch (_) {}
    }

    function getAssignedIds() {
      return observationPairs[myGroupId] || [];
    }

    function renderMyGroupSelection() {
      if (!myGroupSelector || !assignedBanner) return;
      myGroupSelector.querySelectorAll(".group-chip").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.myGroup === myGroupId);
      });

      const assignedIds = getAssignedIds();
      const myOrder = orderIndexMap.get(myGroupId);
      const assignedNames = assignedIds
        .map((id) => groups.find((g) => g.id === id))
        .filter(Boolean)
        .map((g) => {
          const ord = orderIndexMap.get(g.id);
          const ordPrefix = ord ? `${ord}번째 · ` : "";
          return `<span class="assigned-tag">★ ${ordPrefix}${escapeHtml(g.name)}</span>`;
        })
        .join("");

      const orderHint = myOrder
        ? `<span class="muted-text" style="font-size:0.84rem; margin-left:4px;">(우리 모둠은 ${myOrder}번째 발표 · 직전 준비 차례는 제외!)</span>`
        : "";

      assignedBanner.innerHTML = `
        <span class="material-symbols-rounded">visibility</span>
        <span>내가 관찰할 2개 모둠:</span>
        ${assignedNames || "<span>배정 예정</span>"}
        ${orderHint}
      `;

      renderEvalGroupChips();
    }

    function renderEvalGroupChips() {
      const assignedIds = getAssignedIds();
      selector.innerHTML = groups
        .map((g) => {
          const isTarget = assignedIds.includes(g.id);
          const isActive = g.id === selectedEvalGroupId;
          const prefix = isTarget ? "★ " : "";
          return `<button class="group-chip ${isTarget ? "observe-target" : ""} ${isActive ? "active" : ""}" type="button" data-eval-group="${escapeHtml(g.id)}">${prefix}${escapeHtml(g.name)}</button>`;
        })
        .join("");

      selector.querySelectorAll(".group-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedEvalGroupId = btn.dataset.evalGroup;
          renderEvalGroupChips();
          renderEvalForGroup();
        });
      });
    }

    function renderEvalForGroup() {
      const data = loadEval(selectedEvalGroupId);
      commentInput.value = data.comment || "";

      listEl.innerHTML = evalItems
        .map((item) => {
          const currentScore = Number((data.scores && data.scores[item.id]) || 0);
          return `
            <div class="eval-row">
              <div class="eval-info">
                <strong>${escapeHtml(item.label)}</strong>
                <span>${escapeHtml(item.desc)}</span>
              </div>
              <div class="rating-buttons" role="group" aria-label="${escapeHtml(item.label)} 평가">
                ${[1, 2, 3]
                  .map(
                    (score) => `
                  <button class="rating-btn ${currentScore === score ? "active" : ""}" type="button" data-item-id="${escapeHtml(item.id)}" data-score="${score}">
                    ${RATING_LABELS[score]}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".rating-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const itemId = btn.dataset.itemId;
          const score = Number(btn.dataset.score);
          const latest = loadEval(selectedEvalGroupId);
          if (!latest.scores) latest.scores = {};
          latest.scores[itemId] = score;
          saveEval(selectedEvalGroupId, latest);
          renderEvalForGroup();
        });
      });
    }

    function renderSelfEval() {
      if (!selfListEl) return;
      const data = loadSelfEval();
      if (ourGroupNote) ourGroupNote.value = data.ourGroupNote || "";
      if (selfNote) selfNote.value = data.selfNote || "";

      selfListEl.innerHTML = SELF_ITEMS.map((item) => {
        const currentScore = Number((data.scores && data.scores[item.id]) || 0);
        return `
          <div class="eval-row">
            <div class="eval-info">
              <strong>${escapeHtml(item.label)}</strong>
              <span>${escapeHtml(item.desc)}</span>
            </div>
            <div class="rating-buttons" role="group" aria-label="${escapeHtml(item.label)}">
              ${[1, 2, 3]
                .map(
                  (score) => `
                <button class="rating-btn ${currentScore === score ? "active" : ""}" type="button" data-self-id="${escapeHtml(item.id)}" data-self-score="${score}">
                  ${RATING_LABELS[score]}
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      }).join("");

      selfListEl.querySelectorAll(".rating-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const latest = loadSelfEval();
          if (!latest.scores) latest.scores = {};
          latest.scores[btn.dataset.selfId] = Number(btn.dataset.selfScore);
          saveSelfEval(latest);
          renderSelfEval();
        });
      });
    }

    if (myGroupSelector) {
      myGroupSelector.innerHTML = groups
        .map((g) => `<button class="group-chip" type="button" data-my-group="${escapeHtml(g.id)}">${escapeHtml(g.name)}</button>`)
        .join("");

      myGroupSelector.querySelectorAll(".group-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          myGroupId = btn.dataset.myGroup;
          try {
            localStorage.setItem(MY_GROUP_KEY, myGroupId);
          } catch (_) {}
          const assigned = getAssignedIds();
          if (assigned.length > 0) selectedEvalGroupId = assigned[0];
          renderMyGroupSelection();
          renderEvalForGroup();
        });
      });
    }

    commentInput.addEventListener("input", () => {
      const latest = loadEval(selectedEvalGroupId);
      latest.comment = commentInput.value;
      saveEval(selectedEvalGroupId, latest);
    });

    function handleSelfNoteInput() {
      const latest = loadSelfEval();
      latest.ourGroupNote = ourGroupNote ? ourGroupNote.value : "";
      latest.selfNote = selfNote ? selfNote.value : "";
      saveSelfEval(latest);
    }

    if (ourGroupNote) ourGroupNote.addEventListener("input", handleSelfNoteInput);
    if (selfNote) selfNote.addEventListener("input", handleSelfNoteInput);

    function formatGroupEval(group) {
      const data = loadEval(group.id);
      const lines = evalItems.map((item) => {
        const s = data.scores && data.scores[item.id];
        return `  · ${item.label}: ${s ? RATING_LABELS[s] : "미평가"}`;
      });
      return [
        `[관찰 모둠: ${group.name}]`,
        ...lines,
        `  · 응원 메시지: ${data.comment || "(없음)"}`
      ].join("\n");
    }

    document.getElementById("btn-copy-all-eval").addEventListener("click", () => {
      const myGroup = groups.find((g) => g.id === myGroupId);
      const assignedIds = getAssignedIds();
      const targetGroups = assignedIds.length > 0
        ? assignedIds.map((id) => groups.find((g) => g.id === id)).filter(Boolean)
        : groups;

      const selfData = loadSelfEval();
      const selfLines = SELF_ITEMS.map((it) => {
        const s = selfData.scores && selfData.scores[it.id];
        return `  · ${it.label}: ${s ? RATING_LABELS[s] : "미평가"}`;
      });

      const fullText = [
        `[최종 발표 평가 기록 - 내 모둠: ${myGroup ? myGroup.name : "미선택"}]`,
        "",
        ...targetGroups.map(formatGroupEval),
        "",
        `[우리 모둠 & 자기 평가]`,
        ...selfLines,
        `  · 우리 모둠 잘한 점/아쉬운 점: ${selfData.ourGroupNote || "(없음)"}`,
        `  · 프로젝트 소감: ${selfData.selfNote || "(없음)"}`
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullText).then(
          () => showToast("관찰 2개 모둠 + 내 평가를 한 번에 복사했어요!"),
          () => showToast("복사에 실패했어요.")
        );
      }
    });

    if (finalFormBtn) {
      const finalUrl = (unit.forms && unit.forms.finalPresentationUrl) || "";
      if (finalUrl) {
        finalFormBtn.href = finalUrl;
      } else {
        finalFormBtn.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("최종 발표 구글 폼 링크가 곧 연결될 예정이에요! 먼저 복사를 눌러 두세요.");
        });
      }
    }

    document.getElementById("btn-reset-eval").addEventListener("click", () => {
      const group = groups.find((g) => g.id === selectedEvalGroupId);
      if (!group) return;
      if (!window.confirm(`${group.name}의 평가 내용을 초기화할까요?`)) return;
      try {
        localStorage.removeItem(getEvalKey(group.id));
      } catch (_) {}
      renderEvalForGroup();
      showToast(`${group.name} 평가를 초기화했어요.`);
    });

    renderMyGroupSelection();
    renderEvalForGroup();
    renderSelfEval();
  }

  // ================= TAB 2: 평가·필수 조건 & 4인/5인 대형 가이드 =================
  function buildTurnCompareSvg() {
    return `
      <svg viewBox="0 0 320 140" role="img" aria-label="방향 전환 예시: 제자리에서 90도, 180도 회전">
        <rect x="4" y="4" width="312" height="132" rx="14" fill="#f7fbfa" stroke="#dce8e5" />
        <text x="160" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#007d64">자리는 그대로! 바라보는 방향만 90° · 180° 회전</text>
        ${[70, 130, 190, 250]
          .map(
            (cx, i) => `
          <g class="anim-turn-dancer">
            <circle cx="${cx}" cy="78" r="17" fill="#009e7e" stroke="#00745c" stroke-width="2" />
            <polygon points="${cx},52 ${cx - 6},62 ${cx + 6},62" fill="#ff7828" />
            <text x="${cx}" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${i + 1}</text>
          </g>
        `
          )
          .join("")}
        <text x="160" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#546a67">주황색 화살표 = 바라보는 방향 (모두 같은 박자에 회전!)</text>
      </svg>
    `;
  }

  function buildFormationCompareSvg() {
    return `
      <svg viewBox="0 0 320 140" role="img" aria-label="대형 변화 예시: 일렬에서 V자 대형으로 실제 이동">
        <rect x="4" y="4" width="312" height="132" rx="14" fill="#fffaf6" stroke="#ffd8be" />
        <text x="160" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">음악을 멈추지 않고 실제로 걸어서 대형 모양 바꾸기!</text>
        <line x1="56" y1="74" x2="264" y2="74" stroke="#ffd5b8" stroke-dasharray="4 4" stroke-width="1.5" />
        <g class="anim-form-up">
          <circle cx="70" cy="74" r="15" fill="#ff7828" stroke="#c8520b" stroke-width="2" />
          <text x="70" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">1</text>
        </g>
        <g class="anim-form-down">
          <circle cx="130" cy="74" r="15" fill="#009e7e" stroke="#00745c" stroke-width="2" />
          <text x="130" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">2</text>
        </g>
        <g class="anim-form-down">
          <circle cx="190" cy="74" r="15" fill="#009e7e" stroke="#00745c" stroke-width="2" />
          <text x="190" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">3</text>
        </g>
        <g class="anim-form-up">
          <circle cx="250" cy="74" r="15" fill="#ff7828" stroke="#c8520b" stroke-width="2" />
          <text x="250" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">4</text>
        </g>
        <text x="160" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c4700">예: 일자 대형(1열) ↔ 브이(V) / 2열 대형으로 자리 이동</text>
      </svg>
    `;
  }

  function buildFormationGuideSvg(item) {
    const dots = (item.positions || [])
      .map((p) => {
        const cx = Math.round((p.x / 100) * 240);
        const cy = Math.round((p.y / 100) * 120) + 14;
        const fill = p.isCenter ? "#ff7828" : "#009e7e";
        const stroke = p.isCenter ? "#c8520b" : "#00745c";
        return `
          <g>
            <polygon points="${cx},${cy - 20} ${cx - 5},${cy - 12} ${cx + 5},${cy - 12}" fill="#ff7828" />
            <circle cx="${cx}" cy="${cy}" r="13" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${escapeHtml(p.id)}</text>
          </g>
        `;
      })
      .join("");

    return `
      <svg viewBox="0 0 240 144" role="img" aria-label="${escapeHtml(item.name)}">
        <rect x="4" y="4" width="232" height="136" rx="12" fill="#f7fbfa" stroke="#dce8e5" />
        <text x="120" y="17" text-anchor="middle" font-size="10" font-weight="800" fill="#546a67">▲ 정면 (관객 / 선생님 방향)</text>
        ${dots}
      </svg>
    `;
  }

  function renderCriteriaTab() {
    const assess = unit.assessment;
    if (!assess) return;

    const schedEl = document.getElementById("criteria-schedule-text");
    const indivEl = document.getElementById("criteria-individual-text");
    const noteEl = document.getElementById("criteria-class-note");
    if (schedEl) schedEl.textContent = assess.schedule || "";
    if (indivEl) indivEl.textContent = assess.individualNotice || "";
    if (noteEl) noteEl.textContent = assess.classRuleNote || "";

    // 100점 배점 스택 바
    const barEl = document.getElementById("scoring-stacked-bar");
    if (barEl && Array.isArray(assess.scoring)) {
      barEl.innerHTML = assess.scoring
        .map(
          (s) => `
          <div class="score-seg ${escapeHtml(s.color)}" style="width: ${s.points}%;" title="${escapeHtml(s.name)} ${s.points}점">
            ${escapeHtml(s.name)} ${s.points}
          </div>
        `
        )
        .join("");
    }

    // 100점 배점 상세 카드
    const listEl = document.getElementById("scoring-visual-list");
    if (listEl && Array.isArray(assess.scoring)) {
      listEl.innerHTML = assess.scoring
        .map(
          (s) => `
          <article class="scoring-item-card ${s.highlight ? "is-top" : ""}">
            <div class="scoring-item-head">
              <div class="scoring-item-title">
                <span>${escapeHtml(s.name)}</span>
                ${s.highlight ? `<span class="scoring-top-tag">가장 큰 배점!</span>` : ""}
              </div>
              <span class="scoring-pts-badge">${s.points}점</span>
            </div>
            <div class="scoring-sub-chips">
              ${(s.details || [])
                .map((d) => `<span class="scoring-sub-chip">${escapeHtml(d.label)} ${d.pts}점</span>`)
                .join("")}
            </div>
            <p class="scoring-item-tip">${escapeHtml(s.tip || "")}</p>
          </article>
        `
        )
        .join("");
    }

    // 필수 조건 요약표
    const reqTable = document.getElementById("requirements-summary-table");
    const reqCards = document.getElementById("requirements-cards-grid");
    const reqs = unit.minimumRequirements || [];
    if (reqTable) {
      reqTable.innerHTML = reqs
        .map(
          (r) => `
          <tr>
            <td><strong>${escapeHtml(r.title)}</strong></td>
            <td><span class="req-key-badge">${escapeHtml(r.bigHeadline)}</span></td>
            <td>${escapeHtml(r.shortRule)}</td>
          </tr>
        `
        )
        .join("");
    }
    if (reqCards) {
      reqCards.innerHTML = reqs
        .map(
          (r) => `
          <article class="req-detail-card">
            <div class="req-detail-head">
              <span class="req-detail-icon material-symbols-rounded">${escapeHtml(r.icon || "check_circle")}</span>
              <h4>${escapeHtml(r.title)}</h4>
            </div>
            <div class="req-big-pill">${escapeHtml(r.bigHeadline)}</div>
            <ul class="req-detail-list">
              ${(r.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
            ${
              r.linkAction
                ? `<div style="margin-top:auto;padding-top:6px;">
                     <button class="pill-btn ghost sm" type="button" data-req-link-topic="${escapeHtml(r.linkAction.topic)}">
                       <span class="material-symbols-rounded">open_in_new</span>
                       <span>${escapeHtml(r.linkAction.label)}</span>
                     </button>
                   </div>`
                : ""
            }
          </article>
        `
        )
        .join("");

      reqCards.querySelectorAll("[data-req-link-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openResourcesWithFilter(btn.dataset.reqLinkTopic, "text");
        });
      });
    }

    // 방향 전환 vs 대형 변화 SVG
    const turnBox = document.getElementById("svg-compare-turn");
    const formBox = document.getElementById("svg-compare-formation");
    if (turnBox) turnBox.innerHTML = buildTurnCompareSvg();
    if (formBox) formBox.innerHTML = buildFormationCompareSvg();

    // 4인 / 5인 대형 상세 가이드
    let activeFormationKey = "group4";
    const fGrid = document.getElementById("formation-guide-grid");
    const btnOpenRes = document.getElementById("btn-open-formation-resource");
    const btnOpenMoves = document.getElementById("btn-open-formation-moves");

    function renderFormationGuide(key) {
      activeFormationKey = key;
      const guide = unit.formationGuides && unit.formationGuides[key];
      if (!guide || !fGrid) return;
      fGrid.innerHTML = (guide.items || [])
        .map(
          (it) => `
          <article class="fguide-card">
            <h4>${escapeHtml(it.name)}</h4>
            <div class="fguide-svg-wrap">${buildFormationGuideSvg(it)}</div>
            <div class="fguide-meta">
              <div><strong>바라보는 방향:</strong> ${escapeHtml(it.facing)}</div>
              <div><strong>다음 대형 이동 방법:</strong> ${escapeHtml(it.moveHow)}</div>
              <div><strong>충돌 방지 주의 사항:</strong> ${escapeHtml(it.safety)}</div>
            </div>
          </article>
        `
        )
        .join("");
    }

    document.querySelectorAll("[data-fguide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-fguide]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderFormationGuide(btn.dataset.fguide);
      });
    });

    if (btnOpenRes) {
      btnOpenRes.addEventListener("click", () => {
        const guide = unit.formationGuides && unit.formationGuides[activeFormationKey];
        const found = guide && resources.find((r) => r.id === guide.resourceId);
        if (found) openTextModal(found);
      });
    }
    if (btnOpenMoves) {
      btnOpenMoves.addEventListener("click", () => {
        const found = resources.find((r) => r.id === "res-37");
        if (found) openTextModal(found);
      });
    }
    renderFormationGuide("group4");

    // 학교 평가계획서 기준
    const schoolEl = document.getElementById("school-plan-body");
    if (schoolEl && assess.schoolPlan) {
      const sp = assess.schoolPlan;
      schoolEl.innerHTML = `
        <div class="school-plan-meta">
          <span>단원: ${escapeHtml(sp.unit)}</span>
          <span>평가 방법: ${escapeHtml(sp.method)}</span>
        </div>
        <div><strong>평가 요소:</strong> ${escapeHtml(sp.element)}</div>
        <div>
          <strong>성취기준:</strong>
          <ul class="styled-list" style="margin-top:6px;">
            ${(sp.standards || []).map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <strong>성취수준 (상 · 중 · 하):</strong>
          <div class="school-levels-grid" style="margin-top:8px;">
            ${(sp.levels || [])
              .map(
                (lv) => `
                <div class="school-level-card">
                  <strong>${escapeHtml(lv.grade)}</strong>
                  <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">${escapeHtml(lv.desc)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }
  }

  // ================= 모둠별 작품 구성 도구 & 필수 조건 자동 점검 =================
  const DIRECTION_OPTIONS = ["정면 (앞)", "오른쪽 (90°)", "뒤쪽 (180°)", "왼쪽 (270°)", "자유 전환"];

  function getComposerStorageKey(groupId) {
    return `linedance_v2_composer_${groupId}`;
  }

  function createDefaultLyricSheet() {
    return [
      { part: "전주 (시작)", timeCue: "0:00~", lyrics: "", beats: 8, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "1절 앞", timeCue: "", lyrics: "", beats: 16, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "1절 뒤", timeCue: "", lyrics: "", beats: 16, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "후렴 1", timeCue: "", lyrics: "", beats: 16, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "2절", timeCue: "", lyrics: "", beats: 16, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "후렴 2", timeCue: "", lyrics: "", beats: 16, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" },
      { part: "마무리 (끝)", timeCue: "", lyrics: "", beats: 8, sectionRef: "", stepText: "", applied: "", direction: "정면 (앞)", formation: "" }
    ];
  }

  function createDefaultComposerState(group) {
    return {
      alias: group ? group.name : "",
      musicTitle: group && group.musicTitle && group.musicTitle !== "음악 선정 전" ? group.musicTitle : "",
      musicRange: "",
      durationMin: "",
      durationSec: "",
      bpm: group && group.musicBpm ? String(group.musicBpm) : "",
      routineRepeats: 2,
      selectedSteps: [],
      customSteps: [],
      appliedMoves: "",
      turnPlan: "",
      formStart: "",
      formMid: "",
      formEnd: "",
      startMove: "",
      endMove: "",
      rows: [
        { label: "시작", lyrics: "", beats: 8, stepId: "", applied: "", direction: "정면 (앞)", formation: "", repeats: 1, isCore: false },
        { label: "안무 1", lyrics: "", beats: 4, stepId: "", applied: "", direction: "정면 (앞)", formation: "", repeats: 2, isCore: true },
        { label: "안무 2", lyrics: "", beats: 4, stepId: "", applied: "", direction: "정면 (앞)", formation: "", repeats: 2, isCore: true },
        { label: "안무 3", lyrics: "", beats: 4, stepId: "", applied: "", direction: "오른쪽 (90°)", formation: "", repeats: 2, isCore: true },
        { label: "안무 4", lyrics: "", beats: 4, stepId: "", applied: "", direction: "정면 (앞)", formation: "", repeats: 2, isCore: true },
        { label: "마무리", lyrics: "", beats: 8, stepId: "", applied: "", direction: "정면 (앞)", formation: "", repeats: 1, isCore: false }
      ],
      lyricSheet: createDefaultLyricSheet(),
      manualChecks: {
        allParticipate: false,
        noPadding: false,
        rhythmKeep: false
      }
    };
  }

  function normalizeLyricSheetRows(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return createDefaultLyricSheet();
    return rows.map((r) =>
      Object.assign(
        {
          part: "",
          timeCue: "",
          lyrics: "",
          beats: 8,
          sectionRef: "",
          stepText: "",
          applied: "",
          direction: "정면 (앞)",
          formation: ""
        },
        r
      )
    );
  }

  function normalizeCustomSteps(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((c) => c && c.id && String(c.name || "").trim())
      .map((c) => ({
        id: String(c.id),
        name: String(c.name).trim(),
        beats: Math.max(1, Math.min(32, Number(c.beats) || 4))
      }));
  }

  function getAllStepsForState(st) {
    const builtIn = getBasicSteps().map((b) => Object.assign({ isCustom: false }, b));
    const customs = normalizeCustomSteps(st && st.customSteps).map((c) => ({
      id: c.id,
      isCustom: true,
      stepMeta: {
        shortName: c.name,
        beats: c.beats,
        footOrder: "스파크 영상 등 우리 모둠이 직접 추가한 기본 스텝 (영상을 보며 발 순서를 맞춰 연습해요!)"
      }
    }));
    return [...builtIn, ...customs];
  }

  function addCustomStepToGroup(name, beats) {
    const group = getCurrentGroupObject();
    if (!group) return null;
    const cleanName = String(name || "").trim();
    if (!cleanName) {
      showToast("추가할 스텝 이름을 먼저 적어 주세요! (예: 스파크 파타파타 스텝)");
      return null;
    }
    const cleanBeats = Math.max(1, Math.min(32, Number(beats) || 4));
    const st = loadComposerState(group);
    const existing = st.customSteps.find((c) => c.name === cleanName);
    if (existing) {
      if (!st.selectedSteps.includes(existing.id)) st.selectedSteps.push(existing.id);
      saveComposerState(group.id, st);
      renderComposerForCurrentGroup();
      updateResourceBridgeBar();
      showToast(`'${cleanName}' 스텝이 이미 있어 선택해 두었어요!`);
      return existing;
    }
    const newStep = {
      id: `custom-step-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: cleanName,
      beats: cleanBeats
    };
    st.customSteps.push(newStep);
    if (!st.selectedSteps.includes(newStep.id)) {
      st.selectedSteps.push(newStep.id);
    }
    saveComposerState(group.id, st);
    renderComposerForCurrentGroup();
    updateResourceBridgeBar();
    showToast(`'${cleanName}' (${cleanBeats}박) 기본 스텝을 추가했어요!`);
    return newStep;
  }

  function removeCustomStepFromGroup(stepId) {
    const group = getCurrentGroupObject();
    if (!group) return;
    const st = loadComposerState(group);
    const target = st.customSteps.find((c) => c.id === stepId);
    if (!target) return;
    st.customSteps = st.customSteps.filter((c) => c.id !== stepId);
    st.selectedSteps = st.selectedSteps.filter((id) => id !== stepId);
    st.rows.forEach((r) => {
      if (r.stepId === stepId) r.stepId = "";
    });
    saveComposerState(group.id, st);
    renderComposerForCurrentGroup();
    updateResourceBridgeBar();
    showToast(`직접 추가한 '${target.name}' 스텝을 삭제했어요.`);
  }

  function loadComposerState(group) {
    if (!group) return createDefaultComposerState(null);
    try {
      const raw = localStorage.getItem(getComposerStorageKey(group.id));
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = createDefaultComposerState(group);
        const rawRows = Array.isArray(parsed.rows) && parsed.rows.length > 0 ? parsed.rows : def.rows;
        const normalizedRows = rawRows.map((r) => Object.assign({ lyrics: "" }, r));
        return Object.assign(def, parsed, {
          selectedSteps: Array.isArray(parsed.selectedSteps) ? parsed.selectedSteps : [],
          customSteps: normalizeCustomSteps(parsed.customSteps),
          rows: normalizedRows,
          lyricSheet: normalizeLyricSheetRows(parsed.lyricSheet),
          manualChecks: Object.assign(def.manualChecks, parsed.manualChecks || {})
        });
      }
    } catch (_) {}
    return createDefaultComposerState(group);
  }

  function saveComposerState(groupId, state) {
    try {
      localStorage.setItem(getComposerStorageKey(groupId), JSON.stringify(state));
      const badge = document.getElementById("composer-save-status");
      if (badge) {
        badge.innerHTML = `<span class="material-symbols-rounded">tablet_mac</span> 자동 저장됨`;
      }
    } catch (_) {}
  }

  function isStepSelectedInComposer(stepId) {
    const group = getCurrentGroupObject();
    if (!group) return false;
    const st = loadComposerState(group);
    return Array.isArray(st.selectedSteps) && st.selectedSteps.includes(stepId);
  }

  function toggleStepInComposer(stepId) {
    const group = getCurrentGroupObject();
    if (!group) return;
    const st = loadComposerState(group);
    const idx = st.selectedSteps.indexOf(stepId);
    if (idx >= 0) {
      st.selectedSteps.splice(idx, 1);
      showToast(`${group.name} 선택 스텝에서 해제했어요.`);
    } else {
      st.selectedSteps.push(stepId);
      showToast(`${group.name} 작품 스텝으로 선택했어요! (${st.selectedSteps.length}개)`);
    }
    saveComposerState(group.id, st);
    renderComposerForCurrentGroup();
    updateResourceBridgeBar();
    renderResources();
  }

  function updateResourceBridgeBar() {
    const sumEl = document.getElementById("resource-selected-steps-summary");
    const listEl = document.getElementById("resource-selected-steps-list");
    if (!sumEl || !listEl) return;
    const group = getCurrentGroupObject();
    if (!group) return;
    const st = loadComposerState(group);
    const allSteps = getAllStepsForState(st);
    const names = st.selectedSteps
      .map((id) => allSteps.find((b) => b.id === id))
      .filter(Boolean)
      .map((b) => b.stepMeta.shortName.split(" (")[0]);

    sumEl.textContent = `${group.name} 선택 기본 스텝: ${names.length} / 5가지 이상`;
    listEl.textContent =
      names.length > 0
        ? `선택한 스텝: ${names.join(", ")}`
        : "기본 스텝 카드에서 [작품에 사용] 버튼을 눌러 5가지 이상 골라 보세요.";
  }

  function calculateComposerMetrics(st) {
    const routineReps = Math.max(1, Number(st.routineRepeats) || 1);
    let introOutroBeats = 0;
    let coreOneCycleBeats = 0;
    const stepCounts = {};

    (st.rows || []).forEach((row) => {
      const b = Math.max(0, Number(row.beats) || 0);
      const rep = Math.max(0, Number(row.repeats) || 0);
      const isCore = row.isCore !== undefined ? row.isCore : !(row.label === "시작" || row.label === "마무리");
      const rowBeats = b * rep;

      if (isCore) {
        coreOneCycleBeats += rowBeats;
      } else {
        introOutroBeats += rowBeats;
      }

      if (row.stepId) {
        const effectiveReps = isCore ? rep * routineReps : rep;
        stepCounts[row.stepId] = (stepCounts[row.stepId] || 0) + effectiveReps;
      }
    });

    const oneCycleTotal = introOutroBeats + coreOneCycleBeats;
    const totalBeats = introOutroBeats + coreOneCycleBeats * routineReps;
    const bpm = Number(st.bpm) || 0;
    const estSeconds = bpm >= 60 && bpm <= 200 && totalBeats > 0 ? Math.round((totalBeats / bpm) * 60) : 0;

    return { oneCycleTotal, totalBeats, estSeconds, stepCounts, routineReps };
  }

  function formatMinSec(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}분 ${String(s).padStart(2, "0")}초`;
  }

  function evaluateRequirements(st, metrics) {
    const basicSteps = getAllStepsForState(st);
    const inputMin = Number(st.durationMin) || 0;
    const inputSec = Number(st.durationSec) || 0;
    const manualTotalSec = inputMin * 60 + inputSec;
    const effectiveSec = Math.max(manualTotalSec, metrics.estSeconds);

    // 서로 다른 기본 스텝 (선택된 스텝 ∪ 구성표에 사용된 스텝)
    const usedStepIds = new Set([...(st.selectedSteps || []), ...Object.keys(metrics.stepCounts)]);
    const uniqueStepCount = usedStepIds.size;

    // 선택한 각 스텝 최소 2회 수행 여부
    const targetStepIds = Array.from(usedStepIds);
    const underRepeatedSteps = targetStepIds
      .filter((id) => (metrics.stepCounts[id] || 0) < 2)
      .map((id) => {
        const found = basicSteps.find((b) => b.id === id);
        return found ? found.stepMeta.shortName.split(" (")[0] : id;
      });
    const allStepsRepeated2 = targetStepIds.length >= 5 && underRepeatedSteps.length === 0;

    // 응용 동작 고유 개수
    const appliedSet = new Set();
    (st.appliedMoves || "")
      .split(/[,/\n]+/)
      .map((v) => v.trim())
      .filter(Boolean)
      .forEach((v) => appliedSet.add(v));
    (st.rows || []).forEach((r) => {
      const v = (r.applied || "").trim();
      if (v) appliedSet.add(v);
    });

    // 방향 전환 횟수 (구성표 연속 행 방향 변화)
    let tableDirChanges = 0;
    let prevDir = "";
    (st.rows || []).forEach((r) => {
      const d = (r.direction || "").trim();
      if (d) {
        if (prevDir && d !== prevDir) tableDirChanges += 1;
        prevDir = d;
      }
    });
    const planTurns = (st.turnPlan || "").trim().length >= 6 ? 1 : 0;
    const totalTurns = Math.max(tableDirChanges * metrics.routineReps >= 2 && tableDirChanges >= 1 ? tableDirChanges * metrics.routineReps : tableDirChanges, tableDirChanges + (planTurns && tableDirChanges === 1 ? 1 : 0));

    // 서로 다른 대형 & 대형 변화 횟수
    const formSet = new Set();
    [st.formStart, st.formMid, st.formEnd]
      .map((v) => (v || "").trim())
      .filter(Boolean)
      .forEach((v) => formSet.add(v));

    let tableFormChanges = 0;
    let prevForm = "";
    (st.rows || []).forEach((r) => {
      const f = (r.formation || "").trim();
      if (f) {
        formSet.add(f);
        if (prevForm && f !== prevForm) tableFormChanges += 1;
        prevForm = f;
      }
    });
    const presetFormChanges =
      (st.formStart || "").trim() && (st.formMid || "").trim() && st.formStart.trim() !== st.formMid.trim() ? 1 : 0;
    const presetFormChanges2 =
      (st.formMid || "").trim() && (st.formEnd || "").trim() && st.formMid.trim() !== st.formEnd.trim() ? 1 : 0;
    const formChanges = Math.max(tableFormChanges, presetFormChanges + presetFormChanges2);

    // 시작 동작 & 마무리 동작
    const startRow = (st.rows || []).find((r) => r.label === "시작");
    const endRow = (st.rows || []).find((r) => r.label === "마무리");
    const hasStart = Boolean((st.startMove || "").trim() || (startRow && ((startRow.applied || "").trim() || startRow.stepId)));
    const hasEnd = Boolean((st.endMove || "").trim() || (endRow && ((endRow.applied || "").trim() || endRow.stepId)));
    const allPart = Boolean(st.manualChecks && st.manualChecks.allParticipate);

    return [
      {
        label: "작품 길이 2분 이상",
        pass: effectiveSec >= 120,
        status: effectiveSec > 0 ? `현재 ${formatMinSec(effectiveSec)} (목표: 2분 이상)` : "예상 길이 또는 BPM을 입력해 주세요.",
        advice: "실제 춤추는 시간이 2분 이상(권장 2~3분)이 되도록 안무 구간이나 반복 횟수를 구성하고 예상 길이를 입력해 보세요."
      },
      {
        label: "기본 스텝 5가지 이상",
        pass: uniqueStepCount >= 5,
        status: `현재 ${uniqueStepCount}가지 선택됨 (목표: 5가지 이상)`,
        advice: `기본 스텝을 ${Math.max(1, 5 - uniqueStepCount)}가지 더 골라 보세요. 모든 모둠원이 정확하게 출 수 있는 스텝을 추천해요!`
      },
      {
        label: "선택한 각 스텝 최소 2회 수행",
        pass: allStepsRepeated2,
        status:
          targetStepIds.length === 0
            ? "아직 선택한 기본 스텝이 없어요."
            : underRepeatedSteps.length === 0
            ? "모든 선택 스텝이 2회 이상 들어가 있어요!"
            : `2회 미만 스텝: ${underRepeatedSteps.slice(0, 4).join(", ")}${underRepeatedSteps.length > 4 ? " 등" : ""}`,
        advice:
          underRepeatedSteps.length > 0
            ? `작품 구성표에서 '${underRepeatedSteps.slice(0, 3).join(", ")}' 스텝이 각각 최소 2회 이상 나오도록 배치해 보세요.`
            : "먼저 기본 스텝 5가지 이상을 고르고 구성표에 각 2회 이상 배치해 보세요."
      },
      {
        label: "기본 안무 구간 2회 이상 반복",
        pass: metrics.routineReps >= 2,
        status: `현재 ${metrics.routineReps}회 반복 (목표: 2회 이상)`,
        advice: "기본 안무 구간 반복 횟수를 2회 이상으로 설정해 보세요."
      },
      {
        label: "응용 동작 2가지 이상",
        pass: appliedSet.size >= 2,
        status: `현재 ${appliedSet.size}가지 입력됨 (목표: 2가지 이상)`,
        advice: "손·팔 움직임, 높낮이 변화 등 서로 다른 응용 동작을 2가지 이상 적어 보세요."
      },
      {
        label: "방향 전환 2회 이상",
        pass: totalTurns >= 2,
        status: `현재 구성표 방향 전환 ${tableDirChanges}회 (반복 반영 ${totalTurns}회)`,
        advice: "구성표의 '바라보는 방향'을 정면 → 오른쪽(90°) · 뒤쪽(180°) 등으로 최소 2회 이상 바뀌게 구성해 보세요."
      },
      {
        label: "서로 다른 대형 3가지 이상",
        pass: formSet.size >= 3,
        status: `현재 ${formSet.size}가지 대형 (목표: 시작 포함 3가지 이상)`,
        advice: "시작 대형 · 중간 대형 · 최종 대형에 서로 다른 대형 3가지 이상을 적어 보세요."
      },
      {
        label: "대형 변화 2회 이상",
        pass: formChanges >= 2,
        status: `현재 대형 이동 ${formChanges}회 (목표: 2회 이상)`,
        advice: "제자리 회전이 아닌, 실제로 자리를 이동해 대형을 바꾸는 구간을 최소 2회 이상 넣어 보세요."
      },
      {
        label: "시작 동작 구성",
        pass: hasStart,
        status: hasStart ? "모둠만의 시작 동작이 입력되었어요." : "시작 동작을 아직 적지 않았어요.",
        advice: "모둠원 모두가 함께 시작하는 '모둠만의 시작 동작'을 적어 보세요."
      },
      {
        label: "마무리 동작 구성",
        pass: hasEnd,
        status: hasEnd ? "모둠만의 마무리 동작이 입력되었어요." : "마무리 동작을 아직 적지 않았어요.",
        advice: "작품을 멋지게 끝맺는 '모둠만의 마무리 동작'을 적어 보세요."
      },
      {
        label: "모든 모둠원 참여 (직접 확인)",
        pass: allPart,
        status: allPart ? "모둠원 모두가 처음부터 끝까지 참여 확인!" : "아래 체크박스로 직접 확인해 주세요.",
        advice: "실제 연습에서 어려워하는 친구를 배제하지 않고 모두가 함께 참여하는지 확인한 뒤 체크해 주세요."
      }
    ];
  }

  function renderComposerCalcAndChecks(st) {
    const metrics = calculateComposerMetrics(st);
    const oneEl = document.getElementById("calc-one-cycle-beats");
    const totEl = document.getElementById("calc-total-beats");
    const estEl = document.getElementById("calc-est-time");
    if (oneEl) oneEl.textContent = `${metrics.oneCycleTotal}박자`;
    if (totEl) totEl.textContent = `${metrics.totalBeats}박자 (안무 ${metrics.routineReps}회 반복)`;
    if (estEl) {
      estEl.textContent =
        metrics.estSeconds > 0
          ? `약 ${formatMinSec(metrics.estSeconds)} (추정치)`
          : "BPM(60~180)을 입력하면 추정해요";
    }

    // 선택 스텝별 반복 횟수 뱃지
    const countEl = document.getElementById("comp-step-counts");
    if (countEl) {
      const basicSteps = getAllStepsForState(st);
      const ids = Array.from(new Set([...(st.selectedSteps || []), ...Object.keys(metrics.stepCounts)]));
      if (ids.length === 0) {
        countEl.innerHTML = `<span class="muted-text">위에서 우리 모둠이 쓸 기본 스텝을 5가지 이상 클릭해 보세요.</span>`;
      } else {
        countEl.innerHTML = ids
          .map((id) => {
            const found = basicSteps.find((b) => b.id === id);
            const name = found ? found.stepMeta.shortName.split(" (")[0] : id;
            const cnt = metrics.stepCounts[id] || 0;
            const ok = cnt >= 2;
            return `<span class="step-count-pill ${ok ? "ok" : "warn"}">${escapeHtml(name)}: ${cnt}회 ${ok ? "✓" : "(2회↑ 필요)"}</span>`;
          })
          .join("");
      }
    }

    // 11개 자동 점검 렌더링
    const checks = evaluateRequirements(st, metrics);
    const passCount = checks.filter((c) => c.pass).length;
    const pillEl = document.getElementById("auto-check-score-pill");
    if (pillEl) pillEl.textContent = `${passCount} / ${checks.length} 충족`;

    const gridEl = document.getElementById("auto-check-grid");
    if (gridEl) {
      gridEl.innerHTML = checks
        .map(
          (c) => `
          <div class="auto-check-item ${c.pass ? "pass" : "fail"}">
            <span class="material-symbols-rounded">${c.pass ? "check_circle" : "error_outline"}</span>
            <div>
              <strong>${escapeHtml(c.label)}</strong>
              <span>${escapeHtml(c.status)}</span>
            </div>
          </div>
        `
        )
        .join("");
    }

    const adviceEl = document.getElementById("auto-check-advice");
    if (adviceEl) {
      const fails = checks.filter((c) => !c.pass);
      if (fails.length === 0) {
        adviceEl.className = "auto-check-advice all-done";
        adviceEl.innerHTML = `<strong>모든 최소 필수 조건(11개)을 충족했어요!</strong> 이제 실제 음악에 맞춰 천천히 → 원래 속도로 연습하고, 아이패드로 촬영해 동작의 정확성과 표정을 더 멋지게 다듬어 보세요.`;
      } else {
        adviceEl.className = "auto-check-advice";
        adviceEl.innerHTML = `
          <strong>아직 보완이 필요한 부분 (${fails.length}개):</strong>
          <ul>
            ${fails.map((f) => `<li><strong>${escapeHtml(f.label)}:</strong> ${escapeHtml(f.advice)}</li>`).join("")}
          </ul>
        `;
      }
    }
  }

  function renderComposerTable(group, st) {
    const tbody = document.getElementById("composer-table-body");
    if (!tbody) return;
    const allSteps = getAllStepsForState(st);
    const builtInSteps = allSteps.filter((b) => !b.isCustom);
    const customSteps = allSteps.filter((b) => b.isCustom);

    const stepOptionsHtml = (selectedId) => {
      const opts = [`<option value="">-- 스텝 선택 --</option>`];
      if (customSteps.length > 0) {
        opts.push(`<optgroup label="★ 직접 추가한 스텝 (스파크 영상 등)">`);
        customSteps.forEach((b) => {
          const sel = b.id === selectedId ? "selected" : "";
          opts.push(`<option value="${escapeHtml(b.id)}" ${sel}>★ ${escapeHtml(b.stepMeta.shortName)} (${b.stepMeta.beats}박)</option>`);
        });
        opts.push(`</optgroup>`);
      }
      opts.push(`<optgroup label="자료실 기본 스텝">`);
      builtInSteps.forEach((b) => {
        const sel = b.id === selectedId ? "selected" : "";
        opts.push(`<option value="${escapeHtml(b.id)}" ${sel}>${escapeHtml(b.stepMeta.shortName)} (${b.stepMeta.beats}박)</option>`);
      });
      opts.push(`</optgroup>`);
      opts.push(`<option value="__ADD_CUSTOM__">+ 스파크 등 새 스텝 직접 입력...</option>`);
      return opts.join("");
    };

    const dirOptionsHtml = (selectedDir) =>
      DIRECTION_OPTIONS.map((d) => `<option value="${escapeHtml(d)}" ${d === selectedDir ? "selected" : ""}>${escapeHtml(d)}</option>`).join("");

    tbody.innerHTML = (st.rows || [])
      .map(
        (row, idx) => `
        <tr data-row-idx="${idx}">
          <td><input type="text" data-col="label" value="${escapeHtml(row.label)}" aria-label="순서" /></td>
          <td><input type="number" min="0" max="64" data-col="beats" value="${escapeHtml(row.beats)}" aria-label="박자" /></td>
          <td><select data-col="stepId" aria-label="기본 스텝">${stepOptionsHtml(row.stepId)}</select></td>
          <td><input type="text" data-col="applied" value="${escapeHtml(row.applied)}" placeholder="예: 팔 흔들기" aria-label="응용 동작" /></td>
          <td><select data-col="direction" aria-label="바라보는 방향">${dirOptionsHtml(row.direction)}</select></td>
          <td><input type="text" list="formation-preset-list" data-col="formation" value="${escapeHtml(row.formation)}" placeholder="예: 일자/V자" aria-label="대형" /></td>
          <td><input type="number" min="0" max="20" data-col="repeats" value="${escapeHtml(row.repeats)}" aria-label="반복 횟수" /></td>
          <td style="text-align:center;">
            <button class="row-del-btn" type="button" data-del-row="${idx}" title="행 삭제" aria-label="행 삭제">
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </td>
        </tr>
      `
      )
      .join("");

    tbody.querySelectorAll("input, select").forEach((el) => {
      const eventName = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, () => {
        const tr = el.closest("tr");
        const rIdx = Number(tr.dataset.rowIdx);
        const col = el.dataset.col;
        const latest = loadComposerState(group);
        if (!latest.rows[rIdx]) return;

        // 드롭다운에서 '+ 스파크 등 새 스텝 직접 입력...' 선택 시 즉시 입력받아 추가
        if (col === "stepId" && el.value === "__ADD_CUSTOM__") {
          const inputName = window.prompt("스파크 영상 등에서 추가할 기본 스텝 이름을 적어 주세요.\n(예: 스파크 파타파타 스텝, 5-6-7-8 힐터치)");
          if (!inputName || !inputName.trim()) {
            el.value = latest.rows[rIdx].stepId || "";
            return;
          }
          const inputBeatsRaw = window.prompt(`'${inputName.trim()}' 스텝의 1회 박자 수를 적어 주세요. (보통 2, 4, 8박자)`, "4");
          const created = addCustomStepToGroup(inputName.trim(), inputBeatsRaw || 4);
          if (created) {
            const refreshed = loadComposerState(group);
            if (refreshed.rows[rIdx]) {
              refreshed.rows[rIdx].stepId = created.id;
              refreshed.rows[rIdx].beats = created.beats;
              saveComposerState(group.id, refreshed);
              renderComposerForCurrentGroup();
            }
          }
          return;
        }

        if (col === "beats" || col === "repeats") {
          latest.rows[rIdx][col] = Number(el.value) || 0;
        } else {
          latest.rows[rIdx][col] = el.value;
        }

        // 스텝을 선택하면 기본 박자 수 자동 반영 & 선택 스텝 목록에 자동 포함
        if (col === "stepId" && el.value) {
          const found = getAllStepsForState(latest).find((b) => b.id === el.value);
          if (found && found.stepMeta) {
            latest.rows[rIdx].beats = found.stepMeta.beats;
            const beatsInput = tr.querySelector('[data-col="beats"]');
            if (beatsInput) beatsInput.value = found.stepMeta.beats;
            if (!latest.selectedSteps.includes(found.id)) {
              latest.selectedSteps.push(found.id);
              renderComposerStepPicker(group, latest);
              updateResourceBridgeBar();
              renderResources();
            }
          }
        }

        saveComposerState(group.id, latest);
        renderComposerCalcAndChecks(latest);
        if (col === "label") {
          renderLyricSheetTable(group, latest);
        }
      });
    });

    tbody.querySelectorAll("[data-del-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rIdx = Number(btn.dataset.delRow);
        const latest = loadComposerState(group);
        if (latest.rows.length <= 2) {
          showToast("최소 2개 이상의 구간은 남겨 두세요.");
          return;
        }
        latest.rows.splice(rIdx, 1);
        saveComposerState(group.id, latest);
        renderComposerTable(group, latest);
        renderLyricSheetTable(group, latest);
        renderComposerCalcAndChecks(latest);
      });
    });
  }

  function getStepShortNameById(stepId, st) {
    if (!stepId) return "";
    const found = getAllStepsForState(st).find((b) => b.id === stepId);
    return found ? found.stepMeta.shortName.split(" (")[0] : "";
  }

  function renderLyricSheetTable(group, st) {
    const tbody = document.getElementById("lyric-sheet-table-body");
    if (!tbody) return;

    const sectionLabels = (st.rows || []).map((r) => (r.label || "").trim()).filter(Boolean);
    const lyricRows = normalizeLyricSheetRows(st.lyricSheet);

    const sectionOptionsHtml = (selectedRef) => {
      const opts = [`<option value="">-- 안무 선택 --</option>`];
      sectionLabels.forEach((lbl) => {
        const sel = lbl === selectedRef ? "selected" : "";
        opts.push(`<option value="${escapeHtml(lbl)}" ${sel}>${escapeHtml(lbl)}</option>`);
      });
      if (selectedRef && !sectionLabels.includes(selectedRef)) {
        opts.push(`<option value="${escapeHtml(selectedRef)}" selected>${escapeHtml(selectedRef)}</option>`);
      }
      return opts.join("");
    };

    const dirOptionsHtml = (selectedDir) =>
      DIRECTION_OPTIONS.map((d) => `<option value="${escapeHtml(d)}" ${d === selectedDir ? "selected" : ""}>${escapeHtml(d)}</option>`).join("");

    tbody.innerHTML = lyricRows
      .map(
        (row, idx) => `
        <tr data-lrow-idx="${idx}">
          <td><input type="text" data-lcol="part" value="${escapeHtml(row.part)}" placeholder="예: 1절/후렴" aria-label="노래 구간" /></td>
          <td><input type="text" data-lcol="timeCue" value="${escapeHtml(row.timeCue)}" placeholder="0:15~" aria-label="시간" /></td>
          <td><input type="text" data-lcol="lyrics" value="${escapeHtml(row.lyrics)}" placeholder="예: 첫 소절 가사 적기" aria-label="노래 가사" /></td>
          <td><input type="number" min="0" max="128" data-lcol="beats" value="${escapeHtml(row.beats)}" aria-label="박자" /></td>
          <td><select data-lcol="sectionRef" aria-label="넣을 안무 순서">${sectionOptionsHtml(row.sectionRef)}</select></td>
          <td><input type="text" data-lcol="stepText" value="${escapeHtml(row.stepText)}" placeholder="자동 채움/직접 입력" aria-label="기본 스텝" /></td>
          <td><input type="text" data-lcol="applied" value="${escapeHtml(row.applied)}" placeholder="예: 팔 흔들기" aria-label="응용 동작" /></td>
          <td><select data-lcol="direction" aria-label="방향">${dirOptionsHtml(row.direction)}</select></td>
          <td><input type="text" list="formation-preset-list" data-lcol="formation" value="${escapeHtml(row.formation)}" placeholder="예: 일자/V자" aria-label="대형" /></td>
          <td style="text-align:center;">
            <div class="row-action-group">
              <button class="row-ins-btn" type="button" data-ins-lrow="${idx}" title="바로 아래에 새 구간 삽입" aria-label="바로 아래에 새 구간 삽입">
                <span class="material-symbols-rounded" style="font-size:17px;">add</span>
              </button>
              <button class="row-del-btn" type="button" data-del-lrow="${idx}" title="가사 구간 삭제" aria-label="가사 구간 삭제">
                <span class="material-symbols-rounded" style="font-size:17px;">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");

    const countBadge = document.getElementById("lyric-sheet-row-count");
    if (countBadge) {
      const totalSheetBeats = lyricRows.reduce((acc, r) => acc + Math.max(0, Number(r.beats) || 0), 0);
      countBadge.textContent = `현재 총 ${lyricRows.length}개 구간 · 합계 ${totalSheetBeats}박`;
    }

    tbody.querySelectorAll("input, select").forEach((el) => {
      const eventName = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, () => {
        const tr = el.closest("tr");
        const rIdx = Number(tr.dataset.lrowIdx);
        const col = el.dataset.lcol;
        const latest = loadComposerState(group);
        if (!latest.lyricSheet[rIdx]) return;

        if (col === "beats") {
          latest.lyricSheet[rIdx].beats = Number(el.value) || 0;
        } else {
          latest.lyricSheet[rIdx][col] = el.value;
        }

        // 2단계 안무 순서를 고르면 박자·기본 스텝·응용 동작·방향·대형을 자동으로 채워 줌!
        if (col === "sectionRef" && el.value) {
          const matched = (latest.rows || []).find((r) => (r.label || "").trim() === el.value);
          if (matched) {
            const totalRowBeats = Math.max(0, Number(matched.beats) || 0) * Math.max(1, Number(matched.repeats) || 1);
            const stepShort = getStepShortNameById(matched.stepId, latest);
            const fallbackMove =
              matched.label === "시작"
                ? (latest.startMove || "").trim()
                : matched.label === "마무리"
                ? (latest.endMove || "").trim()
                : "";

            if (totalRowBeats > 0) latest.lyricSheet[rIdx].beats = totalRowBeats;
            latest.lyricSheet[rIdx].stepText = stepShort || (matched.label === "시작" ? "시작 동작" : matched.label === "마무리" ? "마무리 동작" : "");
            latest.lyricSheet[rIdx].applied = (matched.applied || "").trim() || fallbackMove;
            latest.lyricSheet[rIdx].direction = matched.direction || "정면 (앞)";
            latest.lyricSheet[rIdx].formation = (matched.formation || "").trim();

            saveComposerState(group.id, latest);
            renderLyricSheetTable(group, latest);
            showToast(`'${el.value}' 동작을 자동으로 채웠어요!`);
            return;
          }
        }

        saveComposerState(group.id, latest);
      });
    });

    tbody.querySelectorAll("[data-ins-lrow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rIdx = Number(btn.dataset.insLrow);
        const latest = loadComposerState(group);
        latest.lyricSheet.splice(rIdx + 1, 0, {
          part: `구간 ${rIdx + 2}`,
          timeCue: "",
          lyrics: "",
          beats: 8,
          sectionRef: "",
          stepText: "",
          applied: "",
          direction: "정면 (앞)",
          formation: ""
        });
        saveComposerState(group.id, latest);
        renderLyricSheetTable(group, latest);
        showToast("선택한 줄 바로 아래에 새 가사 구간을 넣었어요!");
      });
    });

    tbody.querySelectorAll("[data-del-lrow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rIdx = Number(btn.dataset.delLrow);
        const latest = loadComposerState(group);
        if (latest.lyricSheet.length <= 1) {
          showToast("최소 1개 이상의 가사 구간은 남겨 두세요.");
          return;
        }
        latest.lyricSheet.splice(rIdx, 1);
        saveComposerState(group.id, latest);
        renderLyricSheetTable(group, latest);
      });
    });
  }

  function renderComposerStepPicker(group, st) {
    const picker = document.getElementById("comp-step-picker");
    if (!picker) return;
    const allSteps = getAllStepsForState(st);
    picker.innerHTML = allSteps
      .map((b) => {
        const active = (st.selectedSteps || []).includes(b.id);
        const shortLabel = b.stepMeta.shortName.split(" (")[0];
        if (b.isCustom) {
          return `<button class="step-pick-chip is-custom ${active ? "active" : ""}" type="button" data-pick-step="${escapeHtml(b.id)}">
            <span>${active ? "✓ " : ""}★ ${escapeHtml(shortLabel)} (${b.stepMeta.beats}박)</span>
            <span class="custom-step-del" data-del-custom-step="${escapeHtml(b.id)}" title="직접 추가한 스텝 삭제" aria-label="스텝 삭제">×</span>
          </button>`;
        }
        return `<button class="step-pick-chip ${active ? "active" : ""}" type="button" data-pick-step="${escapeHtml(b.id)}">${active ? "✓ " : ""}${escapeHtml(shortLabel)}</button>`;
      })
      .join("");

    picker.querySelectorAll("[data-del-custom-step]").forEach((delBtn) => {
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        removeCustomStepFromGroup(delBtn.dataset.delCustomStep);
      });
    });

    picker.querySelectorAll("[data-pick-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleStepInComposer(btn.dataset.pickStep);
      });
    });
  }

  function renderComposerForCurrentGroup() {
    const group = getCurrentGroupObject();
    if (!group) return;
    const st = loadComposerState(group);

    const badgeEl = document.getElementById("composer-group-badge");
    if (badgeEl) badgeEl.textContent = group.name;

    const fieldMap = {
      "comp-group-alias": st.alias,
      "comp-music-title": st.musicTitle,
      "comp-music-range": st.musicRange,
      "comp-duration-min": st.durationMin,
      "comp-duration-sec": st.durationSec,
      "comp-bpm": st.bpm,
      "comp-routine-repeats": st.routineRepeats,
      "comp-applied-moves": st.appliedMoves,
      "comp-turn-plan": st.turnPlan,
      "comp-form-start": st.formStart,
      "comp-form-mid": st.formMid,
      "comp-form-end": st.formEnd,
      "comp-start-move": st.startMove,
      "comp-end-move": st.endMove
    };

    Object.entries(fieldMap).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? "";
    });

    const cbAll = document.getElementById("comp-check-all-participate");
    const cbPad = document.getElementById("comp-check-no-padding");
    const cbRhy = document.getElementById("comp-check-rhythm-keep");
    if (cbAll) cbAll.checked = Boolean(st.manualChecks && st.manualChecks.allParticipate);
    if (cbPad) cbPad.checked = Boolean(st.manualChecks && st.manualChecks.noPadding);
    if (cbRhy) cbRhy.checked = Boolean(st.manualChecks && st.manualChecks.rhythmKeep);

    renderComposerStepPicker(group, st);
    renderComposerTable(group, st);
    renderLyricSheetTable(group, st);
    renderComposerCalcAndChecks(st);
  }

  function initComposer() {
    const inputBindings = [
      ["comp-group-alias", "alias"],
      ["comp-music-title", "musicTitle"],
      ["comp-music-range", "musicRange"],
      ["comp-duration-min", "durationMin"],
      ["comp-duration-sec", "durationSec"],
      ["comp-bpm", "bpm"],
      ["comp-routine-repeats", "routineRepeats"],
      ["comp-applied-moves", "appliedMoves"],
      ["comp-turn-plan", "turnPlan"],
      ["comp-form-start", "formStart"],
      ["comp-form-mid", "formMid"],
      ["comp-form-end", "formEnd"],
      ["comp-start-move", "startMove"],
      ["comp-end-move", "endMove"]
    ];

    inputBindings.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.addEventListener("input", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        st[key] = el.value;
        saveComposerState(group.id, st);
        renderComposerCalcAndChecks(st);
      });
    });

    const manualBindings = [
      ["comp-check-all-participate", "allParticipate"],
      ["comp-check-no-padding", "noPadding"],
      ["comp-check-rhythm-keep", "rhythmKeep"]
    ];
    manualBindings.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.addEventListener("change", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        st.manualChecks[key] = el.checked;
        saveComposerState(group.id, st);
        renderComposerCalcAndChecks(st);
      });
    });

    const btnSyncBpm = document.getElementById("btn-sync-counter-bpm");
    if (btnSyncBpm) {
      btnSyncBpm.addEventListener("click", () => {
        const slider = document.getElementById("bpm-slider");
        const bpmInput = document.getElementById("comp-bpm");
        const group = getCurrentGroupObject();
        if (!slider || !bpmInput || !group) return;
        bpmInput.value = slider.value;
        const st = loadComposerState(group);
        st.bpm = slider.value;
        saveComposerState(group.id, st);
        renderComposerCalcAndChecks(st);
        showToast(`8박자 카운터 BPM(${slider.value})을 적용했어요!`);
      });
    }

    const btnAddRow = document.getElementById("btn-add-section-row");
    if (btnAddRow) {
      btnAddRow.addEventListener("click", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        const coreCount = st.rows.filter((r) => r.label.startsWith("안무")).length;
        const newRow = {
          label: `안무 ${coreCount + 1}`,
          lyrics: "",
          beats: 4,
          stepId: "",
          applied: "",
          direction: "정면 (앞)",
          formation: "",
          repeats: 2,
          isCore: true
        };
        const endIdx = st.rows.findIndex((r) => r.label === "마무리");
        if (endIdx >= 0) {
          st.rows.splice(endIdx, 0, newRow);
        } else {
          st.rows.push(newRow);
        }
        saveComposerState(group.id, st);
        renderComposerTable(group, st);
        renderLyricSheetTable(group, st);
        renderComposerCalcAndChecks(st);
        showToast(`'${newRow.label}' 구간을 추가했어요!`);
      });
    }

    function appendLyricRows(count) {
      const group = getCurrentGroupObject();
      if (!group) return;
      const st = loadComposerState(group);
      for (let i = 0; i < count; i += 1) {
        st.lyricSheet.push({
          part: `구간 ${st.lyricSheet.length + 1}`,
          timeCue: "",
          lyrics: "",
          beats: 16,
          sectionRef: "",
          stepText: "",
          applied: "",
          direction: "정면 (앞)",
          formation: ""
        });
      }
      saveComposerState(group.id, st);
      renderLyricSheetTable(group, st);
      showToast(count > 1 ? `가사 구간 ${count}줄을 한 번에 추가했어요!` : "새 가사 구간을 추가했어요!");
    }

    const btnAddCustomStep = document.getElementById("btn-add-custom-step");
    const customStepNameInput = document.getElementById("comp-custom-step-name");
    const customStepBeatsInput = document.getElementById("comp-custom-step-beats");
    if (btnAddCustomStep && customStepNameInput) {
      const handleAddCustom = () => {
        const created = addCustomStepToGroup(customStepNameInput.value, customStepBeatsInput ? customStepBeatsInput.value : 4);
        if (created) {
          customStepNameInput.value = "";
          if (customStepBeatsInput) customStepBeatsInput.value = "4";
        }
      };
      btnAddCustomStep.addEventListener("click", handleAddCustom);
      customStepNameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleAddCustom();
        }
      });
    }

    const btnAddLyricRow = document.getElementById("btn-add-lyric-row");
    if (btnAddLyricRow) {
      btnAddLyricRow.addEventListener("click", () => appendLyricRows(1));
    }
    const btnAddLyricRowBottom = document.getElementById("btn-add-lyric-row-bottom");
    if (btnAddLyricRowBottom) {
      btnAddLyricRowBottom.addEventListener("click", () => appendLyricRows(1));
    }
    const btnAddLyricRowMulti = document.getElementById("btn-add-lyric-row-multi");
    if (btnAddLyricRowMulti) {
      btnAddLyricRowMulti.addEventListener("click", () => appendLyricRows(4));
    }

    const btnAutoFillLyric = document.getElementById("btn-autofill-lyric-sheet");
    if (btnAutoFillLyric) {
      btnAutoFillLyric.addEventListener("click", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        const prevSheet = normalizeLyricSheetRows(st.lyricSheet);
        const reps = Math.max(1, Number(st.routineRepeats) || 2);

        const startRows = (st.rows || []).filter((r) => r.label === "시작");
        const endRows = (st.rows || []).filter((r) => r.label === "마무리");
        const coreRows = (st.rows || []).filter((r) => r.label !== "시작" && r.label !== "마무리");

        const expanded = [];
        const pushFromRow = (r, defaultPart) => {
          const idx = expanded.length;
          const prev = prevSheet[idx] || {};
          const totalRowBeats = Math.max(0, Number(r.beats) || 0) * Math.max(1, Number(r.repeats) || 1);
          const stepShort = getStepShortNameById(r.stepId, st);
          const fallbackMove =
            r.label === "시작"
              ? (st.startMove || "").trim()
              : r.label === "마무리"
              ? (st.endMove || "").trim()
              : "";
          expanded.push({
            part: (prev.part || "").trim() || defaultPart,
            timeCue: prev.timeCue || "",
            lyrics: prev.lyrics || (r.lyrics || ""),
            beats: totalRowBeats || Number(r.beats) || 8,
            sectionRef: r.label || "",
            stepText: stepShort || (r.label === "시작" ? "시작 동작" : r.label === "마무리" ? "마무리 동작" : ""),
            applied: (r.applied || "").trim() || fallbackMove,
            direction: r.direction || "정면 (앞)",
            formation: (r.formation || "").trim()
          });
        };

        startRows.forEach((r) => pushFromRow(r, "전주 (시작)"));
        for (let c = 1; c <= reps; c += 1) {
          coreRows.forEach((r, i) => {
            const label = reps > 1 ? `${c}회차-${i + 1}` : `구간 ${i + 1}`;
            pushFromRow(r, label);
          });
        }
        endRows.forEach((r) => pushFromRow(r, "마무리 (끝)"));

        if (expanded.length === 0) {
          showToast("2단계 작품 구성표에 먼저 안무를 입력해 주세요.");
          return;
        }
        st.lyricSheet = expanded;
        saveComposerState(group.id, st);
        renderLyricSheetTable(group, st);
        showToast(`2단계 안무(${reps}회 반복)를 가사 시트에 자동 배치했어요! 이제 노래 가사만 적어 보세요.`);
      });
    }

    const btnCopy = document.getElementById("btn-copy-composer");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        const basicSteps = getAllStepsForState(st);
        const metrics = calculateComposerMetrics(st);
        const rowLines = (st.rows || []).map((r) => {
          const found = basicSteps.find((b) => b.id === r.stepId);
          const sName = found ? found.stepMeta.shortName.split(" (")[0] : "(미선택)";
          const lyricPart = (r.lyrics || "").trim() ? ` | 가사·신호: ${r.lyrics.trim()}` : "";
          return `  · ${r.label}${lyricPart} | ${r.beats}박×${r.repeats}회 | 스텝: ${sName} | 응용: ${r.applied || "-"} | 방향: ${r.direction} | 대형: ${r.formation || "-"}`;
        });
        const text = [
          `[라인댄스 작품 구성표 - ${st.alias || group.name}]`,
          `- 음악: ${st.musicTitle || "미정"} (구간: ${st.musicRange || "미정"})`,
          `- 예상 길이: ${st.durationMin || 0}분 ${st.durationSec || 0}초 / BPM: ${st.bpm || "미입력"} / 안무 반복: ${metrics.routineReps}회`,
          `- 대형 흐름: ${st.formStart || "미정"} → ${st.formMid || "미정"} → ${st.formEnd || "미정"}`,
          `- 시작 동작: ${st.startMove || "미정"}`,
          `- 마무리 동작: ${st.endMove || "미정"}`,
          `- 작품 구성표:`,
          ...rowLines
        ].join("\n");

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showToast("작품 구성표를 복사했어요!"),
            () => showToast("복사에 실패했어요.")
          );
        }
      });
    }

    const btnReset = document.getElementById("btn-reset-composer");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        if (!window.confirm(`${group.name}의 작품 구성표와 선택 스텝을 모두 초기화할까요?`)) return;
        try {
          localStorage.removeItem(getComposerStorageKey(group.id));
        } catch (_) {}
        renderComposerForCurrentGroup();
        updateResourceBridgeBar();
        renderResources();
        showToast(`${group.name} 작품 구성표를 초기화했어요.`);
      });
    }

    renderComposerForCurrentGroup();
  }

  // ================= 4단계: 제출 코드 복사·불러오기 & 초등 5학년 A4 연습 시트 인쇄 =================
  function copyTextRobust(text, onSuccess, onFail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, () => fallbackCopy(text, onSuccess, onFail));
    } else {
      fallbackCopy(text, onSuccess, onFail);
    }
  }

  function fallbackCopy(text, onSuccess, onFail) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) onSuccess();
      else onFail();
    } catch (_) {
      onFail();
    }
  }

  function encodeUtf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function decodeBase64ToUtf8(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeComposerShareCode(group, st) {
    const payload = {
      v: 2,
      groupId: group.id,
      groupName: group.name,
      data: st
    };
    const token = `LD5:${encodeUtf8ToBase64(JSON.stringify(payload))}`;
    return `[${group.name} 라인댄스 작품 제출 코드]\n${token}`;
  }

  function decodeComposerShareCode(rawText) {
    const text = String(rawText || "").trim();
    const match = text.match(/LD5:([A-Za-z0-9+/=]+)/);
    if (!match) {
      throw new Error("올바른 제출 코드(LD5:...)를 찾지 못했습니다.");
    }
    const jsonStr = decodeBase64ToUtf8(match[1]);
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !parsed.data || typeof parsed.data !== "object") {
      throw new Error("제출 코드 안의 작품 데이터가 올바르지 않습니다.");
    }
    return parsed;
  }

  function buildPrintSheetHtml(group, st) {
    const basicSteps = getAllStepsForState(st);
    const metrics = calculateComposerMetrics(st);
    const checks = evaluateRequirements(st, metrics);
    const passCount = checks.filter((c) => c.pass).length;

    const membersText = (group.members || [])
      .map((m) => (group.leader && m === group.leader ? `★${m}(모둠장)` : m))
      .join(" · ");

    const musicTitle = (st.musicTitle || group.musicTitle || "음악 미정").trim();
    const bpmText = st.bpm ? `${st.bpm} BPM` : group.musicBpm ? `${group.musicBpm} BPM` : "BPM 미입력";
    const rangeText = (st.musicRange || "").trim() || "전체(또는 연습 구간)";
    const inputSec = (Number(st.durationMin) || 0) * 60 + (Number(st.durationSec) || 0);
    const timeText = inputSec > 0 ? formatMinSec(inputSec) : metrics.estSeconds > 0 ? `약 ${formatMinSec(metrics.estSeconds)}` : "연습 시 측정";

    const formationFlow = [st.formStart, st.formMid, st.formEnd]
      .map((v) => (v || "").trim())
      .filter(Boolean)
      .join("  →  ") || "시작 대형 → 중간 대형 → 최종 대형 (미입력)";

    const lyricRows = normalizeLyricSheetRows(st.lyricSheet);
    const hasCustomLyricSheet = lyricRows.some(
      (r) => (r.lyrics || "").trim() || (r.sectionRef || "").trim() || (r.stepText || "").trim() || (r.applied || "").trim()
    );

    // 4단계 가사·박자 시트가 작성되었으면 그대로 사용, 아직 비어 있으면 2단계 구성표를 자동 확장해 빈 종이 방지
    let sheetRowsToPrint = lyricRows;
    if (!hasCustomLyricSheet) {
      const reps = Math.max(1, Number(st.routineRepeats) || 2);
      const startRows = (st.rows || []).filter((r) => r.label === "시작");
      const endRows = (st.rows || []).filter((r) => r.label === "마무리");
      const coreRows = (st.rows || []).filter((r) => r.label !== "시작" && r.label !== "마무리");
      const fallbackRows = [];
      const addFrom2 = (r, partName) => {
        const totalB = Math.max(0, Number(r.beats) || 0) * Math.max(1, Number(r.repeats) || 1);
        const stepShort = getStepShortNameById(r.stepId, st);
        fallbackRows.push({
          part: partName,
          timeCue: "",
          lyrics: (r.lyrics || "").trim(),
          beats: totalB || Number(r.beats) || 8,
          sectionRef: r.label || "",
          stepText: stepShort || (r.label === "시작" ? "시작 동작" : r.label === "마무리" ? "마무리 동작" : ""),
          applied: (r.applied || "").trim(),
          direction: r.direction || "정면 (앞)",
          formation: (r.formation || "").trim()
        });
      };
      startRows.forEach((r) => addFrom2(r, "전주 (시작)"));
      for (let c = 1; c <= reps; c += 1) {
        coreRows.forEach((r, i) => addFrom2(r, reps > 1 ? `${c}회차-${i + 1}` : `구간 ${i + 1}`));
      }
      endRows.forEach((r) => addFrom2(r, "마무리 (끝)"));
      if (fallbackRows.length > 0) sheetRowsToPrint = fallbackRows;
    }

    let runningBeat = 0;
    const rowsHtml = sheetRowsToPrint
      .map((r) => {
        const b = Math.max(0, Number(r.beats) || 0);
        const startBeat = runningBeat + 1;
        const endBeat = runningBeat + b;
        runningBeat = endBeat;

        const partStr = (r.part || "").trim();
        const isEdge =
          partStr.includes("전주") ||
          partStr.includes("시작") ||
          partStr.includes("마무리") ||
          r.sectionRef === "시작" ||
          r.sectionRef === "마무리";

        const lyricsVal = (r.lyrics || "").trim();
        const lyricsHtml = lyricsVal
          ? `<span class="ds-lyrics-cell">${escapeHtml(lyricsVal)}</span>`
          : `<span class="ds-lyrics-empty">(가사 직접 적기)</span>`;

        const countRange = b > 0 ? `${startBeat}~${endBeat}박` : "";
        const seqBadgeHtml = (r.sectionRef || "").trim()
          ? `<span class="ds-seq-badge">${escapeHtml(r.sectionRef.trim())}</span>`
          : `<span class="ds-lyrics-empty">—</span>`;

        return `
          <tr class="${isEdge ? "ds-row-edge" : ""}">
            <td class="ds-row-label">
              <div>${escapeHtml(partStr || "구간")}</div>
              ${(r.timeCue || "").trim() ? `<span class="ds-part-time">${escapeHtml(r.timeCue.trim())}</span>` : ""}
            </td>
            <td>${lyricsHtml}</td>
            <td>
              <span class="ds-beats-main">${b > 0 ? `${b}박` : "—"}</span>
              ${countRange ? `<span class="ds-beats-sub">${escapeHtml(countRange)}</span>` : ""}
            </td>
            <td>${seqBadgeHtml}</td>
            <td class="ds-step-name">${escapeHtml((r.stepText || "").trim() || "—")}</td>
            <td>${escapeHtml((r.applied || "").trim() || "—")}</td>
            <td style="white-space:nowrap;">${escapeHtml(r.direction || "정면 (앞)")}</td>
            <td>${escapeHtml((r.formation || "").trim() || "—")}</td>
            <td class="ds-check-boxes">☐☐☐</td>
          </tr>
        `;
      })
      .join("");

    // 선택한 기본 스텝 + 구성표에 쓰인 기본 스텝 발 순서 요약 (치트시트)
    const usedIds = Array.from(new Set([...(st.selectedSteps || []), ...Object.keys(metrics.stepCounts)]));
    const cheatCardsHtml = usedIds
      .map((id) => basicSteps.find((b) => b.id === id))
      .filter(Boolean)
      .map((b) => {
        const shortTitle = b.stepMeta.shortName.split(" (")[0];
        const cnt = metrics.stepCounts[b.id] || 0;
        return `
          <div class="ds-step-card">
            <div class="ds-step-card-head">
              <strong>${escapeHtml(shortTitle)}</strong>
              <span>${escapeHtml(b.stepMeta.beats)}박자 · 총 ${cnt}회</span>
            </div>
            <p>${escapeHtml(b.stepMeta.footOrder)}</p>
          </div>
        `;
      })
      .join("");

    return `
      <article class="dance-sheet">
        <header class="ds-header">
          <div class="ds-title-wrap">
            <span class="ds-kicker">5학년 체육 라인댄스 프로젝트 · 모둠 연습용 안무 시트 (필수 조건 ${passCount}/${checks.length} 충족)</span>
            <h2 class="ds-title">${escapeHtml((st.alias || group.name).trim())} 안무 연습 시트</h2>
            <div class="ds-members">모둠원: ${escapeHtml(membersText || "출석번호 미등록")}</div>
          </div>
          <div class="ds-music-box">
            <div class="ds-music-title">♪ ${escapeHtml(musicTitle)}</div>
            <div class="ds-music-meta">${escapeHtml(bpmText)} · 구간: ${escapeHtml(rangeText)}</div>
            <div class="ds-music-meta">예상 길이: ${escapeHtml(timeText)} · 기본 안무 ${metrics.routineReps}회 반복 (총 ${metrics.totalBeats}박)</div>
          </div>
        </header>

        <section class="ds-overview-grid">
          <div class="ds-overview-card">
            <strong>대형 변화 흐름 (3가지 이상)</strong>
            <span>${escapeHtml(formationFlow)}</span>
          </div>
          <div class="ds-overview-card">
            <strong>우리 모둠 시작 동작</strong>
            <span>${escapeHtml((st.startMove || "").trim() || "(미입력)")}</span>
          </div>
          <div class="ds-overview-card">
            <strong>우리 모둠 마무리 동작</strong>
            <span>${escapeHtml((st.endMove || "").trim() || "(미입력)")}</span>
          </div>
        </section>

        <div class="ds-section-title">
          <span>1. 가사 · 박자 실전 안무 시트 (노래를 들으며 가사와 박자에 맞춰 춰요!)</span>
          <span class="ds-section-sub">연습 성공할 때마다 오른쪽 ☐에 체크하세요 (총 ${runningBeat}박)</span>
        </div>
        <table class="ds-table">
          <thead>
            <tr>
              <th style="width:10%;">노래 구간</th>
              <th style="width:18%;">노래 가사 (신호)</th>
              <th style="width:9%;">박자</th>
              <th style="width:8%;">순서</th>
              <th style="width:13%;">기본 스텝</th>
              <th style="width:14%;">응용 동작</th>
              <th style="width:10%;">방향</th>
              <th style="width:11%;">대형</th>
              <th style="width:7%;text-align:center;">연습</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        ${
          cheatCardsHtml
            ? `
              <div class="ds-section-title">
                <span>2. 우리 모둠 기본 스텝 발 순서 한눈에 보기</span>
                <span class="ds-section-sub">발이 헷갈릴 때 아래 순서를 보고 맞춰 보세요!</span>
              </div>
              <div class="ds-steps-cheat">${cheatCardsHtml}</div>
            `
            : ""
        }

        <div class="ds-memo-box">
          <strong>3. 연습하면서 발견한 고칠 점 · 우리 모둠 약속 메모</strong>
          <div class="ds-memo-line"></div>
          <div class="ds-memo-line"></div>
        </div>
      </article>
    `;
  }

  function openComposerPrintPreview() {
    const group = getCurrentGroupObject();
    if (!group) return;
    const st = loadComposerState(group);
    const html = buildPrintSheetHtml(group, st);

    const previewBody = document.getElementById("print-sheet-preview-body");
    const printRoot = document.getElementById("print-sheet-root");
    const modal = document.getElementById("print-preview-modal");
    if (previewBody) previewBody.innerHTML = html;
    if (printRoot) printRoot.innerHTML = html;
    if (modal) modal.hidden = false;
  }

  function initComposerPrintAndShare() {
    const btnExport = document.getElementById("btn-export-composer-code");
    const btnPrint = document.getElementById("btn-print-composer-sheet");
    const btnOpenImport = document.getElementById("btn-open-import-code");

    const importModal = document.getElementById("import-code-modal");
    const importClose = document.getElementById("import-modal-close");
    const importTextarea = document.getElementById("import-code-textarea");
    const btnImportAndPrint = document.getElementById("btn-confirm-import-print");
    const btnImportOnly = document.getElementById("btn-confirm-import-only");

    const printModal = document.getElementById("print-preview-modal");
    const printClose = document.getElementById("print-preview-close");
    const btnTriggerPrint = document.getElementById("btn-trigger-print");

    if (btnExport) {
      btnExport.addEventListener("click", () => {
        const group = getCurrentGroupObject();
        if (!group) return;
        const st = loadComposerState(group);
        try {
          const codeText = encodeComposerShareCode(group, st);
          copyTextRobust(
            codeText,
            () => showToast(`${group.name} 제출 코드를 복사했어요! 선생님께 붙여넣어 보내세요.`),
            () => showToast("복사에 실패했어요. 다시 한 번 눌러 주세요.")
          );
        } catch (_) {
          showToast("제출 코드를 만드는 중 오류가 발생했어요.");
        }
      });
    }

    if (btnPrint) {
      btnPrint.addEventListener("click", openComposerPrintPreview);
    }

    if (btnOpenImport && importModal) {
      btnOpenImport.addEventListener("click", () => {
        if (importTextarea) importTextarea.value = "";
        importModal.hidden = false;
        if (importTextarea) setTimeout(() => importTextarea.focus(), 60);
      });
    }

    function applyImportedCode(openPreviewAfter) {
      if (!importTextarea) return;
      const raw = importTextarea.value.trim();
      if (!raw) {
        showToast("모둠장이 보낸 제출 코드를 먼저 붙여넣어 주세요.");
        return;
      }
      try {
        const parsed = decodeComposerShareCode(raw);
        const groups = unit.groups || [];
        const targetGroup = groups.find((g) => g.id === parsed.groupId) || getCurrentGroupObject();
        if (!targetGroup) {
          showToast("모둠 정보를 찾을 수 없습니다.");
          return;
        }
        const def = createDefaultComposerState(targetGroup);
        const rawRows = Array.isArray(parsed.data.rows) && parsed.data.rows.length > 0 ? parsed.data.rows : def.rows;
        const merged = Object.assign(def, parsed.data, {
          selectedSteps: Array.isArray(parsed.data.selectedSteps) ? parsed.data.selectedSteps : [],
          customSteps: normalizeCustomSteps(parsed.data.customSteps),
          rows: rawRows.map((r) => Object.assign({ lyrics: "" }, r)),
          lyricSheet: normalizeLyricSheetRows(parsed.data.lyricSheet),
          manualChecks: Object.assign(def.manualChecks, parsed.data.manualChecks || {})
        });

        saveComposerState(targetGroup.id, merged);
        currentGroupId = targetGroup.id;
        renderSelectedGroup();
        if (importModal) importModal.hidden = true;
        showToast(`${targetGroup.name} 작품 구성표를 성공적으로 불러왔어요!`);
        if (openPreviewAfter) {
          openComposerPrintPreview();
        }
      } catch (err) {
        showToast(err && err.message ? err.message : "제출 코드를 읽을 수 없어요. 전체 코드를 다시 복사해 주세요.");
      }
    }

    if (btnImportAndPrint) {
      btnImportAndPrint.addEventListener("click", () => applyImportedCode(true));
    }
    if (btnImportOnly) {
      btnImportOnly.addEventListener("click", () => applyImportedCode(false));
    }

    if (importClose && importModal) {
      importClose.addEventListener("click", () => {
        importModal.hidden = true;
      });
      importModal.addEventListener("click", (e) => {
        if (e.target === importModal) importModal.hidden = true;
      });
    }

    if (printClose && printModal) {
      printClose.addEventListener("click", () => {
        printModal.hidden = true;
      });
      printModal.addEventListener("click", (e) => {
        if (e.target === printModal) printModal.hidden = true;
      });
    }

    if (btnTriggerPrint) {
      btnTriggerPrint.addEventListener("click", () => {
        window.print();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (importModal && !importModal.hidden) importModal.hidden = true;
        if (printModal && !printModal.hidden) printModal.hidden = true;
      }
    });
  }

  // ================= 초기화 =================
  function init() {
    initNavigation();
    renderHome();
    renderCriteriaTab();
    initResourceControls();
    initModal();
    initGroups();
    initComposer();
    initComposerPrintAndShare();
    initPersonalLog();
    initBeatCounter();
    renderPresentation();
    initPeerEvaluation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
