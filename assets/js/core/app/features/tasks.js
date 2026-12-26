import { clean, escapeHtml, qs, setInputValue, uid } from "../../../utils/helpers.js";
import { CALENDAR_MONTHS } from "../shared.js";
import {
  TASK_RETENTION_OPTIONS,
  completeTask,
  dateFromKey,
  deleteTask,
  isDateKey,
  localDateKey,
  normalizeRetentionDays,
  normalizeTask,
  normalizeTasks,
  purgeExpiredFinishedTasks,
  purgeTask,
  restoreTask,
} from "../../../tasks/task-state.js";

const TASK_FILTERS = ["active", "finished", "deleted"];

const TASK_FILTER_META = {
  active: {
    label: "Фаъол",
    full: "Вазифаҳои фаъол",
    emptyTitle: "Ҳоло вазифаи фаъол нест",
    emptyText:
      "Вазифаи нав созед — он дар ҳамин ҷо ва дар тақвим пайдо мешавад.",
  },
  finished: {
    label: "Анҷомшуда",
    full: "Вазифаҳои анҷомшуда",
    emptyTitle: "Ҳоло вазифаи анҷомшуда нест",
    emptyText:
      "Вазифаҳои анҷомшуда дар ҳамин ҷо нигоҳ дошта мешаванд. Шумо метавонед онҳоро барқарор кунед.",
  },
  deleted: {
    label: "Тозашуда",
    full: "Вазифаҳои тозашуда",
    emptyTitle: "Бахши тозашуда холӣ аст",
    emptyText:
      "Вазифаҳои несткардашуда муддате дар ҳамин ҷо нигоҳ дошта мешаванд.",
  },
};

const TASK_ICONS = {
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.3 4.3L19 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>',
  trash:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M7 7l.8 11.2A1.8 1.8 0 0 0 9.6 20h4.8a1.8 1.8 0 0 0 1.8-1.8L17 7"/></svg>',
  restore:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2.3 6.3"/><path d="M4 5v5h5"/></svg>',
  calendar:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3.5V6M16 3.5V6M3.5 10h17"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/></svg>',
  empty:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10.2l2.2 2.2L16 7"/><path d="M8 16h5"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

export const tasksFeature = {
  onTasksEnter() {
    this.renderTasks();
  },

  bindTasks() {
    const form = qs("taskForm");
    if (form && form.dataset.bound !== "true") {
      form.dataset.bound = "true";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        this.saveTaskForm();
      });
      form.addEventListener("input", () => {
        if (qs("taskFormError")?.hidden === false) this.clearTaskFormError();
      });
    }

    const tabs = document.querySelector(".task-tabs");
    if (tabs && tabs.dataset.bound !== "true") {
      tabs.dataset.bound = "true";
      tabs.addEventListener("keydown", (event) => {
        const tabElements = Array.from(tabs.querySelectorAll('[role="tab"]'));
        const index = tabElements.indexOf(document.activeElement);
        if (index < 0) return;
        let nextIndex = index;
        if (event.key === "ArrowRight")
          nextIndex = (index + 1) % tabElements.length;
        else if (event.key === "ArrowLeft")
          nextIndex = (index - 1 + tabElements.length) % tabElements.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabElements.length - 1;
        else return;
        event.preventDefault();
        const nextTab = tabElements[nextIndex];
        this.setTaskFilter(nextTab.dataset.filter);
        nextTab.focus();
      });
    }

    const autoDeleteToggle = qs("taskAutoDeleteToggle");
    if (autoDeleteToggle && autoDeleteToggle.dataset.bound !== "true") {
      autoDeleteToggle.dataset.bound = "true";
      autoDeleteToggle.addEventListener("change", (event) => {
        this.toggleTaskAutoDelete(Boolean(event.target.checked));
      });
    }

    const retentionSelect = qs("taskRetentionSelect");
    if (retentionSelect && retentionSelect.dataset.bound !== "true") {
      retentionSelect.dataset.bound = "true";
      retentionSelect.addEventListener("change", (event) => {
        this.setTaskRetention(event.target.value);
      });
    }
  },

  formatTaskDateKey(value) {
    const date = dateFromKey(value);
    if (!date) return "";
    return `${date.getDate()} ${CALENDAR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  },

  formatTaskTimestamp(value) {
    const timestamp = Number(value);
    if (!Number.isFinite(timestamp) || timestamp <= 0) return "";
    return this.formatTaskDateKey(localDateKey(new Date(timestamp)));
  },

  getTaskList() {
    const tasks = normalizeTasks(this.tasks);
    this.tasks = tasks;
    return tasks;
  },

  getTaskById(id) {
    return normalizeTasks(this.tasks).find((task) => task.id === id) || null;
  },

  getSortedTasksForFilter(tasks, filter) {
    const list = tasks.filter((task) => task.status === filter);
    if (filter === "active") {
      return list.sort(
        (a, b) =>
          a.scheduledDate.localeCompare(b.scheduledDate) ||
          a.createdAt - b.createdAt,
      );
    }
    if (filter === "finished") {
      return list.sort(
        (a, b) =>
          b.completedAt - a.completedAt ||
          b.scheduledDate.localeCompare(a.scheduledDate),
      );
    }
    return list.sort(
      (a, b) => b.deletedAt - a.deletedAt || b.updatedAt - a.updatedAt,
    );
  },

  taskMetaHtml(task, extraHtml = "") {
    const dateLabel = this.formatTaskDateKey(task.scheduledDate);
    const createdLabel = this.formatTaskTimestamp(task.createdAt);
    return `<div class="task-meta">
      ${dateLabel ? `<span class="task-meta-pill task-date-pill">${TASK_ICONS.calendar}<span>${escapeHtml(dateLabel)}</span></span>` : ""}
      ${task.className ? `<span class="task-meta-pill task-class-pill">${escapeHtml(task.className)}</span>` : ""}
      ${createdLabel ? `<span class="task-meta-pill task-created-pill">${TASK_ICONS.clock}<span>Сохташуда: ${escapeHtml(createdLabel)}</span></span>` : ""}
      ${extraHtml}
    </div>`;
  },

  renderTaskCard(task) {
    const id = escapeHtml(task.id);
    const title = escapeHtml(task.title);
    const isFinished = task.status === "finished";
    const description = task.description
      ? `<p class="task-description">${escapeHtml(task.description)}</p>`
      : "";
    const details = task.details
      ? `<p class="task-details">${escapeHtml(task.details)}</p>`
      : "";

    if (task.status === "deleted") {
      const originLabel =
        task.deletedFrom === "finished" ? "Анҷомшуда" : "Фаъол";
      return `<article class="task-card task-card-deleted" data-task-id="${id}" aria-label="${title}">
        <div class="task-card-main">
          <span class="task-deleted-mark" aria-hidden="true">${TASK_ICONS.trash}</span>
          <div class="task-card-body">
            <h3 class="task-title">${title}</h3>
            ${description}
            ${details}
            ${this.taskMetaHtml(task, `<span class="task-meta-pill task-origin-pill">Аз: ${escapeHtml(originLabel)}</span>`)}
          </div>
        </div>
        <div class="task-card-actions">
          <button class="task-text-btn" type="button" data-action="restoreTask" data-task-id="${id}" aria-label="Барқарор кардани вазифа: ${title}">
            ${TASK_ICONS.restore}<span>Барқарор кардан</span>
          </button>
          <button class="task-text-btn is-danger" type="button" data-action="requestPurgeTask" data-task-id="${id}" aria-label="Пок кардани ҳамешагӣ: ${title}">
            ${TASK_ICONS.trash}<span>Пок кардани ҳамешагӣ</span>
          </button>
        </div>
      </article>`;
    }

    return `<article class="task-card${isFinished ? " is-finished" : ""}" data-task-id="${id}" aria-label="${title}">
      <div class="task-card-main">
        <button class="task-check" type="button" role="checkbox" aria-checked="${isFinished}" aria-label="${isFinished ? `Барқарор кардани вазифа: ${title}` : `Анҷом додани вазифа: ${title}`}" data-action="toggleTask" data-task-id="${id}">
          ${isFinished ? TASK_ICONS.check : ""}
        </button>
        <div class="task-card-body">
          <h3 class="task-title">${title}</h3>
          ${description}
          ${details}
          ${this.taskMetaHtml(task)}
        </div>
      </div>
      <div class="task-card-actions">
        ${isFinished ? `<button class="task-text-btn" type="button" data-action="restoreTask" data-task-id="${id}" aria-label="Барқарор кардани вазифа: ${title}">${TASK_ICONS.restore}<span>Барқарор кардан</span></button>` : ""}
        <button class="task-icon-btn" type="button" data-action="openTaskEdit" data-task-id="${id}" aria-label="Таҳрири вазифа: ${title}" title="Таҳрир">${TASK_ICONS.edit}</button>
        <button class="task-icon-btn is-danger" type="button" data-action="requestDeleteTask" data-task-id="${id}" aria-label="Нест кардани вазифа: ${title}" title="Нест кардан">${TASK_ICONS.trash}</button>
      </div>
    </article>`;
  },

  renderTasks() {
    const tasks = this.getTaskList();
    const counts = { active: 0, finished: 0, deleted: 0 };
    tasks.forEach((task) => {
      counts[task.status] = (counts[task.status] || 0) + 1;
    });
    const filter = TASK_FILTERS.includes(this.taskFilter)
      ? this.taskFilter
      : "active";
    this.taskFilter = filter;

    document
      .querySelectorAll('[data-action="tasksFilter"]')
      .forEach((tab) => {
        const value = tab.dataset.filter;
        if (!TASK_FILTERS.includes(value)) return;
        const selected = value === filter;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        tab.classList.toggle("is-active", selected);
        const count = counts[value] || 0;
        const countElement = tab.querySelector(".task-tab-count");
        if (countElement) countElement.textContent = String(count);
        tab.setAttribute(
          "aria-label",
          `${TASK_FILTER_META[value].full}: ${count}`,
        );
      });

    const summary = qs("tasksSummary");
    if (summary) {
      summary.textContent = tasks.length
        ? `Фаъол: ${counts.active} · Анҷомшуда: ${counts.finished}`
        : "Ҳоло вазифа нест";
    }

    const list = qs("tasksList");
    if (!list) return;
    const visibleTasks = this.getSortedTasksForFilter(tasks, filter);
    if (!visibleTasks.length) {
      const meta = TASK_FILTER_META[filter];
      list.innerHTML = `<div class="task-empty" role="status">
        <span class="task-empty-icon" aria-hidden="true">${TASK_ICONS.empty}</span>
        <h3>${escapeHtml(meta.emptyTitle)}</h3>
        <p>${escapeHtml(meta.emptyText)}</p>
        ${filter === "active" ? `<button class="btn task-empty-add" type="button" data-action="openTaskModal">${TASK_ICONS.plus}<span>Вазифаи нав</span></button>` : ""}
      </div>`;
      return;
    }
    list.innerHTML = visibleTasks
      .map((task) => this.renderTaskCard(task))
      .join("");
  },

  renderCalendarTasks() {
    const list = qs("calendarTasksList");
    if (!list) return;
    const selectedKey = localDateKey(this.calendarSelectedDate);
    const tasks = normalizeTasks(this.tasks)
      .filter(
        (task) =>
          task.status !== "deleted" && task.scheduledDate === selectedKey,
      )
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "active" ? -1 : 1;
        return a.createdAt - b.createdAt;
      });
    const countLabel = qs("calendarTasksCount");
    if (countLabel) {
      countLabel.textContent = tasks.length ? `${tasks.length} вазифа` : "";
    }
    if (!tasks.length) {
      list.innerHTML =
        '<p class="calendar-tasks-empty">Барои ин рӯз вазифа нест.</p>';
      return;
    }
    list.innerHTML = tasks
      .map((task) => {
        const id = escapeHtml(task.id);
        const title = escapeHtml(task.title);
        const isFinished = task.status === "finished";
        return `<div class="calendar-task-item${isFinished ? " is-finished" : ""}" data-task-id="${id}">
          <button class="task-check task-check-sm" type="button" role="checkbox" aria-checked="${isFinished}" aria-label="${isFinished ? `Барқарор кардани вазифа: ${title}` : `Анҷом додани вазифа: ${title}`}" data-action="toggleTask" data-task-id="${id}">
            ${isFinished ? TASK_ICONS.check : ""}
          </button>
          <button class="calendar-task-body" type="button" data-action="openTaskEdit" data-task-id="${id}" aria-label="Таҳрири вазифа: ${title}">
            <span class="calendar-task-title">${title}</span>
            <span class="calendar-task-meta">${task.className ? `${escapeHtml(task.className)} · ` : ""}${isFinished ? "Анҷомшуда" : "Фаъол"}</span>
          </button>
        </div>`;
      })
      .join("");
  },

  refreshTaskViews() {
    this.tasks = normalizeTasks(this.tasks);
    this.renderTasks();
    this.renderCalendar();
  },

  setTaskFilter(filter) {
    if (!TASK_FILTERS.includes(filter)) return;
    this.taskFilter = filter;
    this.renderTasks();
    this.tone?.(460, "sine", 0.03);
  },

  clearTaskFormError() {
    const error = qs("taskFormError");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
    document
      .querySelectorAll("#taskForm .is-invalid")
      .forEach((field) => {
        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");
      });
  },

  showTaskFormError(message, fieldId) {
    this.clearTaskFormError();
    const error = qs("taskFormError");
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    const field = qs(fieldId);
    if (field) {
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
  },

  openTaskModal(taskId = null) {
    const task = taskId ? this.getTaskById(taskId) : null;
    if (taskId && !task) {
      this.toast.show("Вазифа ёфт нашуд.");
      return;
    }
    if (task && task.status === "deleted") return;
    this.editingTaskId = task ? task.id : null;
    const title = qs("taskModalTitle");
    if (title) title.textContent = task ? "Таҳрири вазифа" : "Вазифаи нав";
    setInputValue("taskTitleInput", task?.title || "");
    setInputValue("taskClassInput", task?.className || "");
    setInputValue(
      "taskDateInput",
      task?.scheduledDate ||
        localDateKey(this.calendarSelectedDate) ||
        localDateKey(new Date()),
    );
    setInputValue("taskDescriptionInput", task?.description || "");
    setInputValue("taskDetailsInput", task?.details || "");
    this.clearTaskFormError();
    const modal = qs("taskModal");
    if (!modal) return;
    modal.classList.add("open");
    this.tone?.(560, "sine", 0.04);
    setTimeout(() => qs("taskTitleInput")?.focus(), 60);
  },

  closeTaskModal() {
    const modal = qs("taskModal");
    if (!modal?.classList.contains("open")) return;
    modal.classList.remove("open");
    this.editingTaskId = null;
    this.clearTaskFormError();
  },

  saveTaskForm() {
    const title = clean(qs("taskTitleInput")?.value || "", 120);
    const className = clean(qs("taskClassInput")?.value || "", 32);
    const scheduledDate = String(qs("taskDateInput")?.value || "").trim();
    const description = clean(qs("taskDescriptionInput")?.value || "", 600);
    const details = clean(qs("taskDetailsInput")?.value || "", 200);

    if (!title) {
      this.showTaskFormError("Лутфан сарлавҳаи вазифаро нависед.", "taskTitleInput");
      return;
    }
    if (!scheduledDate || !isDateKey(scheduledDate)) {
      this.showTaskFormError(
        "Лутфан санаи дурусти вазифаро интихоб кунед.",
        "taskDateInput",
      );
      return;
    }

    const now = Date.now();
    const tasks = normalizeTasks(this.tasks);
    const editingId = this.editingTaskId;
    if (editingId) {
      const index = tasks.findIndex((task) => task.id === editingId);
      if (index < 0 || tasks[index].status === "deleted") {
        this.closeTaskModal();
        this.toast.show("Вазифа ёфт нашуд.");
        return;
      }
      const existing = tasks[index];
      tasks[index] = normalizeTask({
        ...existing,
        title,
        description,
        details,
        className,
        scheduledDate,
        updatedAt: now,
      });
      this.tasks = normalizeTasks(tasks);
      this.refreshTaskViews();
      void this.save();
      this.closeTaskModal();
      this.toast.show("Вазифа навсозӣ шуд.");
      this.tone?.(640, "sine", 0.05);
      return;
    }

    const id = uid();
    const task = normalizeTask({
      id,
      calendarEventId: id,
      title,
      description,
      details,
      className,
      scheduledDate,
      createdAt: now,
      updatedAt: now,
      completedAt: 0,
      status: "active",
    });
    if (!task) {
      this.showTaskFormError("Лутфан сарлавҳаи вазифаро нависед.", "taskTitleInput");
      return;
    }
    this.tasks = normalizeTasks([...tasks, task]);
    this.taskFilter = "active";
    this.refreshTaskViews();
    void this.save();
    this.closeTaskModal();
    this.toast.show("Вазифа сохта шуд.");
    this.tone?.(620, "sine", 0.05);
  },

  toggleTask(id) {
    const task = this.getTaskById(id);
    if (!task) return;
    if (task.status === "deleted") return;
    const now = Date.now();
    if (task.status === "active") {
      this.tasks = completeTask(this.tasks, id, now);
      this.refreshTaskViews();
      void this.save();
      this.toast.show("Вазифа анҷомшуда қайд шуд.");
      this.tone?.(620, "sine", 0.05);
      return;
    }
    this.tasks = restoreTask(this.tasks, id, now);
    this.refreshTaskViews();
    void this.save();
    this.toast.show("Вазифа ба бахши «Фаъол» барқарор шуд.");
    this.tone?.(520, "sine", 0.05);
  },

  restoreTask(id) {
    const task = this.getTaskById(id);
    if (!task || task.status === "active") return;
    const targetStatus =
      task.status === "deleted"
        ? task.deletedFrom === "finished"
          ? "finished"
          : "active"
        : "active";
    this.tasks = restoreTask(this.tasks, id, Date.now());
    this.refreshTaskViews();
    void this.save();
    this.toast.show(
      targetStatus === "finished"
        ? "Вазифа ба бахши «Анҷомшуда» барқарор шуд."
        : "Вазифа ба бахши «Фаъол» барқарор шуд.",
    );
    this.tone?.(520, "sine", 0.05);
  },

  openTaskDeleteModal() {
    const modal = qs("taskDeleteModal");
    if (!modal) return;
    modal.classList.add("open");
    setTimeout(() => qs("taskDeleteCancelButton")?.focus(), 60);
  },

  closeTaskDeleteModal() {
    qs("taskDeleteModal")?.classList.remove("open");
    this.taskPendingDeleteId = null;
    this.taskDeleteMode = "";
  },

  setTaskDeleteModalCopy(mode, task) {
    const title = qs("taskDeleteTitle");
    const message = qs("taskDeleteMessage");
    const confirmButton = qs("taskDeleteConfirmButton");
    if (title) {
      title.textContent =
        mode === "purge" ? "Пок кардани ҳамешагӣ" : "Нест кардани вазифа";
    }
    if (message) {
      message.textContent =
        mode === "purge"
          ? `Вазифа «${task.title}» ҳамешагӣ нест карда мешавад. Ин амал барқарор карда намешавад.`
          : `Вазифа «${task.title}» ба бахши «Тозашуда» интиқол дода мешавад ва аз тақвим гирифта мешавад.`;
    }
    if (confirmButton) {
      confirmButton.textContent =
        mode === "purge" ? "Пок кардани ҳамешагӣ" : "Нест кардан";
      confirmButton.classList.toggle("is-danger", mode === "purge");
    }
  },

  requestDeleteTask(id) {
    const task = this.getTaskById(id);
    if (!task || task.status === "deleted") return;
    this.taskPendingDeleteId = task.id;
    this.taskDeleteMode = "delete";
    this.setTaskDeleteModalCopy("delete", task);
    this.openTaskDeleteModal();
  },

  requestPurgeTask(id) {
    const task = this.getTaskById(id);
    if (!task || task.status !== "deleted") return;
    this.taskPendingDeleteId = task.id;
    this.taskDeleteMode = "purge";
    this.setTaskDeleteModalCopy("purge", task);
    this.openTaskDeleteModal();
  },

  confirmTaskDelete() {
    const id = this.taskPendingDeleteId;
    const mode = this.taskDeleteMode;
    if (!id) {
      this.closeTaskDeleteModal();
      return;
    }
    const task = this.getTaskById(id);
    if (!task) {
      this.closeTaskDeleteModal();
      return;
    }
    if (mode === "purge") {
      this.tasks = purgeTask(this.tasks, id);
      this.toast.show("Вазифа ҳамешагӣ нест карда шуд.");
    } else {
      this.tasks = deleteTask(this.tasks, id, Date.now());
      this.toast.show("Вазифа ба бахши «Тозашуда» интиқол ёфт.");
    }
    this.closeTaskDeleteModal();
    this.refreshTaskViews();
    void this.save();
    this.tone?.(320, "sine", 0.06);
  },

  cancelTaskDelete() {
    this.closeTaskDeleteModal();
    this.tone?.(420, "sine", 0.03);
  },

  cleanupExpiredTasks(now = Date.now()) {
    if (this.settings?.taskAutoDelete !== true) return false;
    const result = purgeExpiredFinishedTasks(
      this.tasks,
      normalizeRetentionDays(this.settings?.taskRetentionDays),
      now,
    );
    if (!result.removedIds.length) return false;
    this.tasks = result.tasks;
    return true;
  },

  toggleTaskAutoDelete(value) {
    const enabled =
      typeof value === "boolean" ? value : !this.settings.taskAutoDelete;
    this.settings.taskAutoDelete = enabled;
    this.applySettings();
    const removed = this.cleanupExpiredTasks();
    if (removed) this.refreshTaskViews();
    void this.save();
    if (enabled) {
      this.toast.show(
        removed
          ? "Несткунии худкор фаъол шуд. Вазифаҳои кӯҳнаи анҷомшуда нест карда шуданд."
          : "Несткунии худкори вазифаҳои анҷомшуда фаъол шуд.",
      );
    } else {
      this.toast.show(
        "Несткунии худкор хомӯш шуд. Вазифаҳои анҷомшуда нигоҳ дошта мешаванд.",
      );
    }
    this.tone?.(560, "sine", 0.04);
  },

  setTaskRetention(value) {
    const days = normalizeRetentionDays(value);
    this.settings.taskRetentionDays = days;
    if (!TASK_RETENTION_OPTIONS.includes(Number(value))) {
      this.toast.show("Мӯҳлати интихобшуда дастгирӣ намешавад.");
    }
    this.applySettings();
    const removed = this.cleanupExpiredTasks();
    if (removed) this.refreshTaskViews();
    void this.save();
    this.toast.show(`Мӯҳлати нигоҳдории вазифаҳои анҷомшуда: ${days} рӯз.`);
  },
};
