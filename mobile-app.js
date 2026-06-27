// BQ Mobile v2 — Combined App
// TODAY tab: phone day tasks (unchanged from v1)
// MAP tab: full 24-month curriculum map with accordion + ticks + search
// Storage: bqMobile_v1 (same key — no data loss on upgrade)

class BQMobile {
  constructor() {
    this.state       = this.loadState();
    this._deferTimer = null;
    this._recognition = null;
    this._deferInstall = null;
    this.selectedTime  = 20;
    this.activeTab     = 'today';
    this._searchQuery  = '';
    this.init();
  }

  // ═══════════════════════════════════════════════
  // STATE
  // ═══════════════════════════════════════════════
  defaultState() {
    return {
      phase: 1, month: 1, week: 1,
      logs: [],
      todayDone:  false,
      todayLog:   '',
      todayDate:  '',
      dismissedInstall: false,
      // MAP tick state — all reversible
      tickedWeeks:  {},   // key: "phase-month-week" → true
      tickedMonths: {},   // key: "phase-month"      → true
      tickedPhases: {},   // key: "phase"             → true
      // MAP open state — accordion memory
      openPhases:  {},   // key: "phase"             → true
      openMonths:  {},   // key: "phase-month"       → true
      openWeeks:   {},   // key: "phase-month-week"  → true
    };
  }

  loadState() {
    try {
      const s = localStorage.getItem('bqMobile_v1');
      if (s) {
        const p = JSON.parse(s);
        const d = this.defaultState();
        return {
          ...d, ...p,
          tickedWeeks:  p.tickedWeeks  || {},
          tickedMonths: p.tickedMonths || {},
          tickedPhases: p.tickedPhases || {},
          openPhases:   p.openPhases   || {},
          openMonths:   p.openMonths   || {},
          openWeeks:    p.openWeeks    || {},
        };
      }
    } catch(e) {}
    return this.defaultState();
  }

  save() {
    try { localStorage.setItem('bqMobile_v1', JSON.stringify(this.state)); } catch(e) {}
  }

  debounce(fn, ms = 400) {
    clearTimeout(this._deferTimer);
    this._deferTimer = setTimeout(fn, ms);
  }

  today() { return new Date().toISOString().split('T')[0]; }

  // ═══════════════════════════════════════════════
  // INIT
  // ═══════════════════════════════════════════════
  init() {
    this.resetTodayIfNewDay();
    this.renderPosition();
    this.renderWeekGoal();
    this.renderTask();
    this.renderActionArea();
    this.renderRecentLogs();
    this.restoreLogInput();
    this.setupInstallBanner();
  }

  resetTodayIfNewDay() {
    const t = this.today();
    if (this.state.todayDate !== t) {
      this.state.todayDate = t;
      this.state.todayDone = false;
      this.state.todayLog  = '';
      this.save();
    }
  }

  // ═══════════════════════════════════════════════
  // TAB SWITCHING
  // ═══════════════════════════════════════════════
  switchTab(tab) {
    this.activeTab = tab;

    // Panes
    document.getElementById('pane-today').classList.toggle('active', tab === 'today');
    document.getElementById('pane-today').classList.toggle('hidden', tab !== 'today');
    document.getElementById('pane-map').classList.toggle('active',  tab === 'map');
    document.getElementById('pane-map').classList.toggle('hidden',  tab !== 'map');

    // Tab buttons
    document.getElementById('tab-today').classList.toggle('active', tab === 'today');
    document.getElementById('tab-map').classList.toggle('active',   tab === 'map');

    // Lazy render map only when first opened
    if (tab === 'map') {
      const mapContent = document.getElementById('map-content');
      if (mapContent && !mapContent.dataset.rendered) {
        this.renderMap();
        mapContent.dataset.rendered = 'yes';
      }
      this.renderMapProgress();
    }
  }

  // ═══════════════════════════════════════════════
  // HEADER POSITION PILL
  // ═══════════════════════════════════════════════
  renderPosition() {
    const pill = document.getElementById('position-pill');
    if (pill) pill.textContent = `P${this.state.phase} · M${this.state.month} · W${this.state.week}`;
  }

  // ═══════════════════════════════════════════════
  // WEEK GOAL BAR (TODAY tab)
  // ═══════════════════════════════════════════════
  renderWeekGoal() {
    const bar = document.getElementById('week-goal-bar');
    if (!bar) return;
    const goals = MOBILE_DATA.weekGoals[this.state.month];
    const goal  = goals ? goals[this.state.week] : null;
    if (goal) {
      bar.textContent = '🎯 ' + goal;
      bar.classList.add('visible');
    } else {
      bar.classList.remove('visible');
    }
  }

  // ═══════════════════════════════════════════════
  // TODAY TAB — TASK SYSTEM (unchanged from v1)
  // ═══════════════════════════════════════════════
  getMonthData()   { return MOBILE_DATA.months[this.state.month] || null; }
  getWeekTasks()   {
    const md = this.getMonthData();
    if (!md) return [];
    const wd = md.weeks[this.state.week];
    return wd ? (wd.tasks || []) : [];
  }

  checkGate(gate) {
    switch(gate) {
      case 'firstPostPublished':   return this.state.postsPublished > 0 || this.state.month >= 2;
      case 'hasEmailSubscribers':  return this.state.emailSubs > 0       || this.state.month >= 5;
      case 'hasAtLeastOneProject': return this.state.projectsShipped > 0 || this.state.month >= 4;
      case 'hasPromptLibrary':     return this.state.month >= 6;
      default: return true;
    }
  }

  getAvailableTasks() {
    return this.getWeekTasks().filter(t =>
      !t.gates || t.gates.length === 0 || t.gates.every(g => this.checkGate(g))
    );
  }

  getCurrentTask() {
    const tasks = this.getAvailableTasks();
    if (!tasks.length) return null;
    const logsThisWeek = this.state.logs.filter(
      l => l.month === this.state.month && l.week === this.state.week
    ).length;
    return tasks[logsThisWeek % tasks.length];
  }

  renderTask() {
    const section = document.getElementById('task-section');
    const detail  = document.getElementById('task-detail');
    if (!section || !detail) return;

    const task      = this.getCurrentTask();
    const phaseData = MOBILE_DATA.meta.phases.find(p => p.id === this.state.phase);

    if (!task) {
      section.innerHTML = `
        <div class="task-label"><div class="task-label-dot"></div>TODAY'S PHONE TASK</div>
        <div class="task-title">No tasks available</div>
        <div class="task-phase-badge">${phaseData ? phaseData.name : ''} · M${this.state.month} W${this.state.week}</div>`;
      detail.innerHTML = `<div class="task-empty">Open ⚙ to set your current month and week.</div>`;
      return;
    }

    section.innerHTML = `
      <div class="task-label"><div class="task-label-dot"></div>TODAY'S PHONE TASK</div>
      <div class="task-title">${task.title}</div>
      <div class="task-phase-badge">${phaseData ? phaseData.name : ''} · M${this.state.month} W${this.state.week}</div>`;

    this.renderTaskDetail(task, this.selectedTime);
  }

  renderTaskDetail(task, time) {
    const detail = document.getElementById('task-detail');
    if (!detail || !task) return;
    const text = time === 20 ? task.full : time === 5 ? task.micro : task.think;
    detail.innerHTML = `<div class="task-detail-text">${text || ''}</div>`;
  }

  selectTime(btn, time) {
    this.selectedTime = time;
    document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const task = this.getCurrentTask();
    if (task) this.renderTaskDetail(task, time);
  }

  // Log input
  restoreLogInput() {
    const input = document.getElementById('log-input');
    if (input && this.state.todayLog) {
      input.value = this.state.todayLog;
      this.updateCharCount(this.state.todayLog.length);
    }
  }

  onLogInput() {
    const input = document.getElementById('log-input');
    if (!input) return;
    this.state.todayLog = input.value;
    this.updateCharCount(input.value.length);
    this.debounce(() => this.save(), 500);
  }

  updateCharCount(n) {
    const el = document.getElementById('char-count');
    if (el) el.textContent = `${n} / 500`;
  }

  // Mark done
  renderActionArea() {
    const doneBtn = document.getElementById('btn-done');
    const copyBtn = document.getElementById('btn-copy');
    const undoRow = document.getElementById('undo-row');
    if (!doneBtn) return;

    if (this.state.todayDone) {
      doneBtn.textContent = '✓ Done for Today';
      doneBtn.classList.add('completed');
      if (copyBtn) copyBtn.classList.remove('hidden');
      if (undoRow) undoRow.innerHTML = `<button class="undo-btn" onclick="app.undoDone()">undo mark done</button>`;
    } else {
      doneBtn.textContent = '✓ Mark Done & Save';
      doneBtn.classList.remove('completed');
      if (copyBtn) copyBtn.classList.add('hidden');
      if (undoRow) undoRow.innerHTML = '';
    }
  }

  markDone() {
    const input = document.getElementById('log-input');
    const log   = input ? input.value.trim() : '';
    const task  = this.getCurrentTask();
    const entry = {
      phase: this.state.phase, month: this.state.month,
      week:  this.state.week, taskTitle: task ? task.title : 'Phone Day',
      log, date: this.today(), time: this.selectedTime
    };
    this.state.logs = this.state.logs.filter(l => l.date !== this.today());
    this.state.logs.push(entry);
    this.state.todayDone = true;
    this.state.todayLog  = log;
    this.save();
    const doneBtn = document.getElementById('btn-done');
    if (doneBtn) {
      doneBtn.classList.add('done-flash');
      setTimeout(() => doneBtn.classList.remove('done-flash'), 700);
    }
    this.renderActionArea();
    this.renderRecentLogs();
  }

  undoDone() {
    if (!confirm('Undo mark done?')) return;
    this.state.todayDone = false;
    this.state.logs = this.state.logs.filter(l => l.date !== this.today());
    this.save();
    this.renderActionArea();
    this.renderRecentLogs();
  }

  copyForMainApp() {
    const todayEntry = this.state.logs.find(l => l.date === this.today());
    const log  = todayEntry ? todayEntry.log : this.state.todayLog;
    const task = this.getCurrentTask();
    const text = `[Phone Day] M${this.state.month} W${this.state.week} · ${task ? task.title : 'Phone Day'}\n${log || 'Completed phone day tasks.'}`;
    const btn  = document.getElementById('btn-copy');
    const confirmCopy = () => {
      if (btn) { const o = btn.textContent; btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = o, 2000); }
    };
    navigator.clipboard.writeText(text).then(confirmCopy).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      document.execCommand('copy'); ta.remove(); confirmCopy();
    });
  }

  // Recent logs
  renderRecentLogs() {
    const el = document.getElementById('recent-logs');
    if (!el) return;
    const recent = [...this.state.logs].reverse().slice(0, 5);
    if (!recent.length) {
      el.innerHTML = `<div class="no-logs">No phone days logged yet. Complete your first one above.</div>`;
      return;
    }
    el.innerHTML = recent.map(l => {
      const d = l.date ? new Date(l.date + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short' }) : '';
      return `<div class="log-entry">
        <div class="log-entry-meta">
          <span class="log-entry-badge">M${l.month} W${l.week}</span>
          <span class="log-entry-date">${d} · ${l.time || 20}min</span>
        </div>
        <div class="log-entry-text">${l.log || '<em>No log written</em>'}</div>
        <div class="log-entry-task">${l.taskTitle || ''}</div>
      </div>`;
    }).join('');
  }

  // Voice
  startVoice() {
    const SR   = window.SpeechRecognition || window.webkitSpeechRecognition;
    const mic  = document.getElementById('mic-btn');
    const inp  = document.getElementById('log-input');
    if (!SR) { alert('Voice input needs Chrome on Android.'); return; }
    if (this._recognition) {
      this._recognition.stop(); this._recognition = null;
      if (mic) mic.classList.remove('recording'); return;
    }
    const r = new SR();
    r.lang = 'en-IN'; r.interimResults = false; r.maxAlternatives = 1;
    r.onstart  = ()  => mic && mic.classList.add('recording');
    r.onresult = (e) => {
      const t = e.results[0][0].transcript;
      if (inp) { inp.value += (inp.value ? ' ' : '') + t; this.state.todayLog = inp.value; this.updateCharCount(inp.value.length); this.save(); }
    };
    r.onerror = r.onend = () => { if (mic) mic.classList.remove('recording'); this._recognition = null; };
    this._recognition = r; r.start();
  }

  // ═══════════════════════════════════════════════
  // SETTINGS (shared between tabs)
  // ═══════════════════════════════════════════════
  openSettings() {
    const ov = document.getElementById('settings-overlay');
    if (ov) ov.classList.remove('hidden');
    this.renderPhaseSelector();
    this.renderSteppers();
  }

  closeSettings(e) {
    const sheet = document.getElementById('settings-sheet');
    if (e && sheet && sheet.contains(e.target)) return;
    const ov = document.getElementById('settings-overlay');
    if (ov) ov.classList.add('hidden');
  }

  renderPhaseSelector() {
    const el = document.getElementById('phase-selector');
    if (!el) return;
    el.innerHTML = MOBILE_DATA.meta.phases.map(p => `
      <button class="phase-btn ${p.id === this.state.phase ? 'active' : ''}"
              onclick="app.selectPhase(${p.id})">
        P${p.id}<span>${p.months}</span>
      </button>`).join('');
  }

  selectPhase(id) {
    this.state.phase = id;
    const starts = { 1:1, 2:4, 3:10, 4:19 };
    this.state.month = starts[id] || 1;
    this.state.week  = 1;
    this.renderPhaseSelector();
    this.renderSteppers();
  }

  renderSteppers() {
    const mEl = document.getElementById('step-month');
    const wEl = document.getElementById('step-week');
    if (mEl) mEl.textContent = this.state.month;
    if (wEl) wEl.textContent = this.state.week;
  }

  stepField(field, delta) {
    if (field === 'month') {
      const limits = { 1:[1,3], 2:[4,9], 3:[10,18], 4:[19,24] };
      const [min, max] = limits[this.state.phase] || [1, 24];
      this.state.month = Math.min(max, Math.max(min, this.state.month + delta));
    } else {
      this.state.week = Math.min(4, Math.max(1, this.state.week + delta));
    }
    this.renderSteppers();
  }

  saveSettings() {
    this.save();
    this.closeSettings({});
    this.renderPosition();
    this.renderWeekGoal();
    this.renderTask();
    this.renderRecentLogs();
    // Re-render map if already opened (position changed)
    const mc = document.getElementById('map-content');
    if (mc && mc.dataset.rendered) {
      mc.dataset.rendered = '';
      if (this.activeTab === 'map') { this.renderMap(); mc.dataset.rendered = 'yes'; this.renderMapProgress(); }
    }
  }

  // ═══════════════════════════════════════════════
  // MAP TAB — PROGRESS BAR
  // ═══════════════════════════════════════════════
  renderMapProgress() {
    const el = document.getElementById('map-progress-wrap');
    if (!el) return;
    const totalWeeks   = 96; // 24 months × 4 weeks
    const tickedCount  = Object.values(this.state.tickedWeeks).filter(Boolean).length;
    const pct          = Math.round((tickedCount / totalWeeks) * 100);
    el.innerHTML = `
      <div class="map-progress-label">
        <span>Journey Progress</span>
        <span>${tickedCount} / ${totalWeeks} weeks · ${pct}%</span>
      </div>
      <div class="map-progress-bar">
        <div class="map-progress-fill" style="width:${pct}%"></div>
      </div>`;
  }

  // ═══════════════════════════════════════════════
  // MAP TAB — FULL RENDER
  // ═══════════════════════════════════════════════
  renderMap() {
    const el = document.getElementById('map-content');
    if (!el) return;
    el.innerHTML = MAP_DATA.phases.map(phase => this.renderPhaseBlock(phase)).join('');
  }

  renderPhaseBlock(phase) {
    const phaseKey  = `${phase.id}`;
    const isOpen    = !!this.state.openPhases[phaseKey];
    const isTicked  = !!this.state.tickedPhases[phaseKey];
    const isCurrent = phase.id === this.state.phase;
    const colorClass = `p${phase.id}`;

    return `
      <div class="phase-block ${isOpen ? 'open' : ''}" id="phase-block-${phase.id}">
        <div class="phase-header" onclick="app.togglePhase(${phase.id})">
          <div class="phase-header-left">
            <div class="phase-number ${colorClass}">P${phase.id}</div>
            <div>
              <div class="phase-title">${isCurrent ? '<span class="here-dot"></span>' : ''}${phase.name}</div>
              <div class="phase-sub">${phase.months} · ${phase.identity}</div>
            </div>
          </div>
          <div class="phase-right">
            <div class="phase-tick ${isTicked ? 'ticked' : ''}"
                 onclick="event.stopPropagation();app.toggleTick('phase',${phase.id})"
                 title="${isTicked ? 'Mark undone' : 'Mark phase done'}">
              ${isTicked ? '✓' : ''}
            </div>
            <div class="phase-chevron">▶</div>
          </div>
        </div>
        <div class="phase-body" id="phase-body-${phase.id}">
          ${this.renderPhaseMilestone(phase)}
          ${phase.months_data.map(m => this.renderMonthBlock(phase.id, m)).join('')}
        </div>
      </div>`;
  }

  renderPhaseMilestone(phase) {
    return `<div class="milestone-card">🏆 ${phase.milestone}</div>`;
  }

  renderMonthBlock(phaseId, month) {
    const monthKey  = `${phaseId}-${month.num}`;
    const isOpen    = !!this.state.openMonths[monthKey];
    const isTicked  = !!this.state.tickedMonths[monthKey];
    const isCurrent = month.num === this.state.month && phaseId === this.state.phase;

    return `
      <div class="month-block ${isOpen ? 'open' : ''}" id="month-block-${monthKey}">
        <div class="month-header" onclick="app.toggleMonth('${monthKey}')">
          <div class="month-header-left">
            <div class="month-num ${isCurrent ? 'current' : ''}">M${month.num}</div>
            <div>
              <div class="month-title">${isCurrent ? '<span class="here-dot"></span>' : ''}${month.theme}</div>
              <div class="month-project">${month.project}</div>
            </div>
          </div>
          <div class="month-right">
            <div class="month-tick ${isTicked ? 'ticked' : ''}"
                 onclick="event.stopPropagation();app.toggleTick('month','${monthKey}')"
                 title="${isTicked ? 'Mark undone' : 'Mark month done'}">
              ${isTicked ? '✓' : ''}
            </div>
            <div class="month-chevron">▶</div>
          </div>
        </div>
        <div class="month-body" id="month-body-${monthKey}">
          <div class="month-deliverable">📦 <strong>Deliverable:</strong> ${month.deliverable}</div>
          ${month.weeks.map(w => this.renderWeekBlock(phaseId, month.num, w)).join('')}
        </div>
      </div>`;
  }

  renderWeekBlock(phaseId, monthNum, week) {
    const weekKey   = `${phaseId}-${monthNum}-${week.num}`;
    const isOpen    = !!this.state.openWeeks[weekKey];
    const isTicked  = !!this.state.tickedWeeks[weekKey];
    const isCurrent = phaseId === this.state.phase && monthNum === this.state.month && week.num === this.state.week;

    return `
      <div class="week-block ${isOpen ? 'open' : ''}" id="week-block-${weekKey}">
        <div class="week-header" onclick="app.toggleWeek('${weekKey}')">
          <div class="week-header-left">
            <div class="week-label ${isCurrent ? 'current' : ''}">W${week.num}</div>
            <div class="week-theme ${isCurrent ? 'current' : ''}">${isCurrent ? '<span class="here-dot"></span>' : ''}${week.theme}</div>
          </div>
          <div class="week-right">
            <div class="week-time">${week.readTime || ''}</div>
            <div class="week-tick ${isTicked ? 'ticked' : ''}"
                 onclick="event.stopPropagation();app.toggleTick('week','${weekKey}')"
                 title="${isTicked ? 'Untick week' : 'Tick week done'}">
              ${isTicked ? '✓' : ''}
            </div>
            <div class="week-chevron">▶</div>
          </div>
        </div>
        <div class="week-body" id="week-body-${weekKey}">
          ${this.renderWeekBody(phaseId, monthNum, week, weekKey, isTicked)}
        </div>
      </div>`;
  }

  renderWeekBody(phaseId, monthNum, week, weekKey, isTicked) {
    let html = '';

    // Week Goal
    html += `<div class="week-section-label">🎯 Week Goal</div>
             <div class="week-goal-text">${week.goal}</div>`;

    // Concepts
    if (week.concepts && week.concepts.length) {
      html += `<div class="week-section-label">💡 Key Concepts</div>`;
      html += week.concepts.map(c => `
        <div class="concept-item">
          <div class="concept-dot"></div>
          <span>${c}</span>
        </div>`).join('');
    }

    // Resources
    if (week.resources && week.resources.length) {
      html += `<div class="week-section-label">📚 Resources</div>`;
      html += week.resources.map(r => `
        <div class="resource-item">
          <div class="resource-icon">${r.icon}</div>
          <div class="resource-text">
            <div class="resource-title">${r.title}</div>
            <div class="resource-desc">${r.desc}</div>
            <span class="resource-tag">${r.tag}</span>
          </div>
        </div>`).join('');
    }

    // Free Time Tasks
    if (week.freeTasks && week.freeTasks.length) {
      html += `<div class="week-section-label">📱 Free Time Tasks (phone)</div>`;
      html += week.freeTasks.map(t => `
        <div class="free-item">
          <div class="free-bullet">→</div>
          <span>${t}</span>
        </div>`).join('');
    }

    // Tags
    if (week.tags && week.tags.length) {
      html += `<div class="tag-row">
        ${week.tags.map(t => `<span class="concept-tag" onclick="app.searchByTag('${t}')">${t}</span>`).join('')}
      </div>`;
    }

    // Tick button
    html += `
      <button class="week-tick-btn ${isTicked ? 'ticked' : ''}"
              onclick="app.toggleTick('week','${weekKey}')">
        ${isTicked ? '✓ Week Complete — tap to undo' : '○ Mark Week Done'}
      </button>`;

    return html;
  }

  // ═══════════════════════════════════════════════
  // MAP — ACCORDION TOGGLES
  // ═══════════════════════════════════════════════
  togglePhase(id) {
    const key   = `${id}`;
    const block = document.getElementById(`phase-block-${id}`);
    const isOpen = block && block.classList.contains('open');
    this.state.openPhases[key] = !isOpen;
    if (block) block.classList.toggle('open', !isOpen);
    this.save();
  }

  toggleMonth(monthKey) {
    const block  = document.getElementById(`month-block-${monthKey}`);
    const isOpen = block && block.classList.contains('open');
    this.state.openMonths[monthKey] = !isOpen;
    if (block) block.classList.toggle('open', !isOpen);
    this.save();
  }

  toggleWeek(weekKey) {
    const block  = document.getElementById(`week-block-${weekKey}`);
    const isOpen = block && block.classList.contains('open');
    this.state.openWeeks[weekKey] = !isOpen;
    if (block) block.classList.toggle('open', !isOpen);
    this.save();
  }

  // ═══════════════════════════════════════════════
  // MAP — TICK SYSTEM (reversible)
  // ═══════════════════════════════════════════════
  toggleTick(level, key) {
    if (level === 'phase') {
      this.state.tickedPhases[key] = !this.state.tickedPhases[key];
      const el = document.querySelector(`#phase-block-${key} > .phase-header .phase-tick`);
      if (el) { el.classList.toggle('ticked', !!this.state.tickedPhases[key]); el.textContent = this.state.tickedPhases[key] ? '✓' : ''; }
    } else if (level === 'month') {
      this.state.tickedMonths[key] = !this.state.tickedMonths[key];
      const el = document.querySelector(`#month-block-${key} > .month-header .month-tick`);
      if (el) { el.classList.toggle('ticked', !!this.state.tickedMonths[key]); el.textContent = this.state.tickedMonths[key] ? '✓' : ''; }
    } else if (level === 'week') {
      this.state.tickedWeeks[key] = !this.state.tickedWeeks[key];
      // Update header tick
      const hEl = document.querySelector(`#week-block-${key} > .week-header .week-tick`);
      if (hEl) { hEl.classList.toggle('ticked', !!this.state.tickedWeeks[key]); hEl.textContent = this.state.tickedWeeks[key] ? '✓' : ''; }
      // Update body tick button
      const bEl = document.querySelector(`#week-body-${key} .week-tick-btn`);
      if (bEl) {
        bEl.classList.toggle('ticked', !!this.state.tickedWeeks[key]);
        bEl.textContent = this.state.tickedWeeks[key] ? '✓ Week Complete — tap to undo' : '○ Mark Week Done';
      }
      this.renderMapProgress();
    }
    this.save();
  }

  // ═══════════════════════════════════════════════
  // MAP — SEARCH
  // ═══════════════════════════════════════════════
  searchMap(query) {
    this._searchQuery = query.trim().toLowerCase();

    if (!this._searchQuery) {
      // Clear search — restore all visibility
      document.querySelectorAll('.week-block, .month-block, .phase-block').forEach(el => {
        el.classList.remove('search-hidden');
      });
      return;
    }

    // Search through all week blocks
    MAP_DATA.phases.forEach(phase => {
      let phaseHasMatch = false;
      phase.months_data.forEach(month => {
        let monthHasMatch = false;
        month.weeks.forEach(week => {
          const weekKey = `${phase.id}-${month.num}-${week.num}`;
          const weekEl  = document.getElementById(`week-block-${weekKey}`);
          if (!weekEl) return;

          // Build searchable text for this week
          const searchText = [
            week.theme, week.goal,
            ...(week.concepts  || []),
            ...(week.freeTasks || []),
            ...(week.tags      || []),
            ...(week.resources ? week.resources.map(r => r.title + ' ' + r.desc) : [])
          ].join(' ').toLowerCase();

          const match = searchText.includes(this._searchQuery);
          weekEl.classList.toggle('search-hidden', !match);

          if (match) {
            monthHasMatch = true;
            phaseHasMatch = true;
            // Auto-open parent month and phase if match found
            const monthKey  = `${phase.id}-${month.num}`;
            const monthEl   = document.getElementById(`month-block-${monthKey}`);
            const phaseEl   = document.getElementById(`phase-block-${phase.id}`);
            if (monthEl) monthEl.classList.add('open');
            if (phaseEl) phaseEl.classList.add('open');
          }
        });

        const monthKey = `${phase.id}-${month.num}`;
        const monthEl  = document.getElementById(`month-block-${monthKey}`);
        if (monthEl) monthEl.classList.toggle('search-hidden', !monthHasMatch);
      });

      const phaseEl = document.getElementById(`phase-block-${phase.id}`);
      if (phaseEl) phaseEl.classList.toggle('search-hidden', !phaseHasMatch);
    });
  }

  searchByTag(tag) {
    // Switch to map tab if not already there
    if (this.activeTab !== 'map') this.switchTab('map');
    const searchInput = document.getElementById('map-search');
    const cleanTag = tag.replace('#', '');
    if (searchInput) searchInput.value = cleanTag;
    this.searchMap(cleanTag);
    // Scroll to top of map
    const mapScroll = document.querySelector('.map-scroll');
    if (mapScroll) mapScroll.scrollTop = 0;
  }

  // ═══════════════════════════════════════════════
  // PWA INSTALL
  // ═══════════════════════════════════════════════
  setupInstallBanner() {
    if (this.state.dismissedInstall) return;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this._deferInstall = e;
      setTimeout(() => {
        const b = document.getElementById('install-banner');
        if (b) b.classList.remove('hidden');
      }, 30000);
    });
  }

  installPWA() {
    if (!this._deferInstall) return;
    this._deferInstall.prompt();
    this._deferInstall.userChoice.then(() => { this._deferInstall = null; this.dismissInstall(); });
  }

  dismissInstall() {
    const b = document.getElementById('install-banner');
    if (b) b.classList.add('hidden');
    this.state.dismissedInstall = true;
    this.save();
  }
}

// Boot
let app;
document.addEventListener('DOMContentLoaded', () => { app = new BQMobile(); });
