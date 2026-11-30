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

  function initNavigation() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.goto));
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
        return `
          <article class="stage-card ${isCurrent ? "current" : ""}">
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
        const haystack = `${item.title} ${item.summary} ${item.topic} ${item.source}`.toLowerCase();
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

        return `
          <article class="resource-card">
            <div class="card-badges">
              <span class="badge badge-topic">${escapeHtml(item.topic)}</span>
              <span class="badge badge-diff-${item.difficulty}">${diffText}</span>
              <span class="badge badge-type ${escapeHtml(item.type)}">${typeInfo.label}</span>
            </div>

            <h3 class="resource-title">${escapeHtml(item.title)}</h3>
            ${diagramHtml}
            <p class="resource-summary">${escapeHtml(item.summary)}</p>

            <div class="resource-action">
              ${actionBtn}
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
      .map((m) => `<span class="member-tag">${escapeHtml(m)}</span>`)
      .join("");

    // 모둠별 지정 유튜브 음악 링크 박스 렌더링
    const musicBox = document.getElementById("group-music-box");
    if (musicBox) {
      if (group.musicUrl) {
        const sourceText = group.musicSource ? `출처: ${escapeHtml(group.musicSource)}` : "교사 등록 모둠 음악 링크";
        musicBox.innerHTML = `
          <div class="group-music-info">
            <strong><span class="material-symbols-rounded">music_video</span> ${escapeHtml(group.musicTitle || "우리 모둠 발표 음악")}</strong>
            <p>${sourceText}</p>
          </div>
          <a class="pill-btn accent" href="${escapeHtml(group.musicUrl)}" target="_blank" rel="noopener noreferrer">
            <span class="material-symbols-rounded">smart_display</span>
            <span>우리 모둠 음악 열기</span>
          </a>
        `;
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

      const summary = [
        `[${group.name}] 연습 기록`,
        `- 모둠원: ${(group.members || []).join(", ")}`,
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
  function renderPresentation() {
    const pres = unit.presentation || {};
    const groups = unit.groups || [];

    // 모둠 데이터(groups)와 연동하여 발표 순서표 자동 생성 (모둠명·유튜브 음악 링크 동기화)
    const rows = groups.length > 0
      ? groups.map((g, idx) => ({
          order: idx + 1,
          groupName: g.name,
          song: g.musicTitle || "음악 선정 전",
          musicUrl: g.musicUrl || "",
          formation: g.formation || "자유 대형"
        }))
      : (pres.order || []);

    document.getElementById("presentation-order-body").innerHTML = rows
      .map((row) => {
        const songCell = row.musicUrl
          ? `<a class="table-music-link" href="${escapeHtml(row.musicUrl)}" target="_blank" rel="noopener noreferrer">
               <span class="material-symbols-rounded">smart_display</span>
               <span>${escapeHtml(row.song)}</span>
             </a>`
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

  // ================= 내 아이패드 개인 연습 기록장 =================
  function initPersonalLog() {
    const STORAGE_KEY = "linedance_v1_personal_log";
    const nameInput = document.getElementById("personal-name-input");
    const practiceInput = document.getElementById("personal-practice-input");
    const reflectionInput = document.getElementById("personal-reflection-input");
    const copyBtn = document.getElementById("btn-copy-personal");
    const resetBtn = document.getElementById("btn-reset-personal");
    if (!nameInput || !practiceInput || !reflectionInput) return;

    function loadPersonal() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          nameInput.value = data.name || "";
          practiceInput.value = data.practice || "";
          reflectionInput.value = data.reflection || "";
        }
      } catch (_) {}
    }

    function savePersonal() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            name: nameInput.value,
            practice: practiceInput.value,
            reflection: reflectionInput.value
          })
        );
      } catch (_) {}
    }

    [nameInput, practiceInput, reflectionInput].forEach((el) => {
      el.addEventListener("input", savePersonal);
    });

    copyBtn.addEventListener("click", () => {
      const text = [
        `[나의 라인댄스 연습 기록]`,
        `- 이름: ${nameInput.value || "(미입력)"}`,
        `- 오늘 연습한 동작/노래: ${practiceInput.value || "(미입력)"}`,
        `- 소감 및 아이디어:\n${reflectionInput.value || "(작성된 내용 없음)"}`
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast("내 연습 기록을 복사했어요!"),
          () => showToast("복사에 실패했어요. 직접 선택해 복사해 주세요.")
        );
      } else {
        showToast("이 브라우저에서는 자동 복사를 지원하지 않아요.");
      }
    });

    resetBtn.addEventListener("click", () => {
      if (!window.confirm("내 아이패드에 저장된 개인 연습 기록을 지울까요?")) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      nameInput.value = "";
      practiceInput.value = "";
      reflectionInput.value = "";
      showToast("내 연습 기록을 지웠어요.");
    });

    loadPersonal();
  }

  // ================= 다른 모둠 평가·응원하기 (예시) =================
  function initPeerEvaluation() {
    const groups = unit.groups || [];
    const evalItems = (unit.presentation && unit.presentation.peerEvaluationItems) || [];
    const selector = document.getElementById("eval-group-selector");
    const listEl = document.getElementById("peer-eval-items");
    const commentInput = document.getElementById("eval-comment-input");
    if (!selector || !listEl || !commentInput || groups.length === 0) return;

    const RATING_LABELS = {
      1: "★ 노력해요",
      2: "★★ 잘했어요",
      3: "★★★ 최고예요"
    };

    let selectedEvalGroupId = groups[0].id;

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

    function renderEvalForGroup() {
      selector.querySelectorAll(".group-chip").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.evalGroup === selectedEvalGroupId);
      });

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

    selector.innerHTML = groups
      .map((g) => `<button class="group-chip" type="button" data-eval-group="${escapeHtml(g.id)}">${escapeHtml(g.name)}</button>`)
      .join("");

    selector.querySelectorAll(".group-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedEvalGroupId = btn.dataset.evalGroup;
        renderEvalForGroup();
      });
    });

    commentInput.addEventListener("input", () => {
      const latest = loadEval(selectedEvalGroupId);
      latest.comment = commentInput.value;
      saveEval(selectedEvalGroupId, latest);
    });

    function formatGroupEval(group) {
      const data = loadEval(group.id);
      const lines = evalItems.map((item) => {
        const s = data.scores && data.scores[item.id];
        return `  · ${item.label}: ${s ? RATING_LABELS[s] : "미평가"}`;
      });
      return [
        `[${group.name} 평가]`,
        ...lines,
        `  · 응원 메시지: ${data.comment || "(없음)"}`
      ].join("\n");
    }

    document.getElementById("btn-copy-eval").addEventListener("click", () => {
      const group = groups.find((g) => g.id === selectedEvalGroupId);
      if (!group) return;
      const text = formatGroupEval(group);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`${group.name} 평가를 복사했어요!`),
          () => showToast("복사에 실패했어요.")
        );
      }
    });

    document.getElementById("btn-copy-all-eval").addEventListener("click", () => {
      const allText = groups.map(formatGroupEval).join("\n\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(allText).then(
          () => showToast("전체 모둠 평가를 복사했어요!"),
          () => showToast("복사에 실패했어요.")
        );
      }
    });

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

    renderEvalForGroup();
  }

  // ================= 초기화 =================
  function init() {
    initNavigation();
    renderHome();
    initResourceControls();
    initModal();
    initGroups();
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
