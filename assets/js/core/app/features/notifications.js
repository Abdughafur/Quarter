import { escapeHtml, qs } from "../../../utils/helpers.js";
import { CALENDAR_MONTHS } from "../shared.js";
import { getNotificationDefinitions } from "../../../notifications/notification-data.js";
import {
  NOTIFICATION_FILTERS,
  clearNotificationState,
  countNotifications,
  getNotificationEntry,
  getNotificationStatus,
  markNotificationRead,
  normalizeNotificationState,
  restoreNotificationState,
} from "../../../notifications/notification-state.js";

const NOTIFICATION_ICONS = {
  welcome:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9-4.9-1.9 4.9-1.9L12 3.5z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
};

const NOTIFICATION_ACTION_ICONS = {
  clear:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M7 7l.8 11.2A1.8 1.8 0 0 0 9.6 20h4.8a1.8 1.8 0 0 0 1.8-1.8L17 7"/></svg>',
  restore:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2.3 6.3"/><path d="M4 5v5h5"/></svg>',
};

const NOTIFICATION_EMPTY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 5-2.5 7-2.5 7h17S18 14 18 9"/><path d="M10 20h4"/></svg>';

const NOTIFICATION_FILTER_LABELS = {
  unread: { short: "Нахонда", full: "Хонданашуда" },
  read: { short: "Хонда", full: "Хондашуда" },
  cleared: { short: "Тозашуда", full: "Тозашуда" },
};

const NOTIFICATION_EMPTY_STATES = {
  unread: {
    title: "Ҳама чиз хонда шудааст",
    text: "Ҳоло огоҳиномаи нав нест. Паёмҳои нав дар ҳамин ҷо пайдо мешаванд.",
  },
  read: {
    title: "Ҳоло огоҳиномаи хондашуда нест",
    text: "Огоҳинома пас аз кушодан ба ин бахш мегузарад.",
  },
  cleared: {
    title: "Бахши тозашуда холӣ аст",
    text: "Огоҳиномаҳое, ки шумо тоза мекунед, дар ин ҷо нигоҳ дошта мешаванд.",
  },
};

export const notificationsFeature = {
  getNotificationList() {
    return getNotificationDefinitions();
  },

  getNotificationIcon(name) {
    return NOTIFICATION_ICONS[name] || NOTIFICATION_ICONS.bell;
  },

  formatNotificationDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return `${date.getDate()} ${CALENDAR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  },

  bindNotifications() {
    const tablist = document.querySelector(".notif-tabs");
    if (!tablist || tablist.dataset.bound === "true") return;
    tablist.dataset.bound = "true";
    tablist.addEventListener("keydown", (event) => {
      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft")
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      this.setNotificationFilter(nextTab.dataset.notifFilter);
      nextTab.focus();
    });
  },

  onNotificationsEnter() {
    // Entering the tab must not mark any notification as read.
    this.renderNotifications();
  },

  renderNotifications() {
    const list = qs("notificationsList");
    const notifications = this.getNotificationList();
    const state = normalizeNotificationState(this.notifications);
    const counts = countNotifications(
      state,
      notifications.map((notification) => notification.id),
    );
    const filter = NOTIFICATION_FILTERS.includes(this.notificationFilter)
      ? this.notificationFilter
      : "unread";
    this.notificationFilter = filter;

    document
      .querySelectorAll('[data-action="notificationsFilter"]')
      .forEach((tab) => {
        const value = tab.dataset.notifFilter;
        if (!NOTIFICATION_FILTERS.includes(value)) return;
        const selected = value === filter;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        tab.classList.toggle("is-active", selected);
        const count = counts[value] ?? 0;
        const countElement = tab.querySelector(".notif-tab-count");
        if (countElement) countElement.textContent = String(count);
        tab.setAttribute(
          "aria-label",
          `${NOTIFICATION_FILTER_LABELS[value].full}: ${count}`,
        );
      });

    document
      .querySelectorAll("#notificationsNavBadge, #notificationsTabletBadge")
      .forEach((badge) => {
        badge.textContent = counts.unread > 99 ? "99+" : String(counts.unread);
        badge.hidden = counts.unread === 0;
      });
    document
      .querySelectorAll(
        '.nav-btn[data-tab="tab-notifications"], .tablet-notify-trigger',
      )
      .forEach((navButton) => {
        navButton.classList.toggle("has-unread", counts.unread > 0);
        navButton.setAttribute(
          "aria-label",
          counts.unread > 0
            ? `Огоҳиномаҳо — ${counts.unread} хонданашуда`
            : "Огоҳиномаҳо",
        );
      });
    const summary = qs("notificationsSummary");
    if (summary) {
      summary.textContent = counts.unread
        ? `${counts.unread} хонданашуда`
        : counts.total
          ? "Ҳама хонда шудаанд"
          : "Огоҳинома нест";
    }
    const panel = qs("notificationsPanel");
    const activeTab = document.querySelector(
      `[data-action="notificationsFilter"][data-notif-filter="${filter}"]`,
    );
    if (panel && activeTab?.id) {
      panel.setAttribute("aria-labelledby", activeTab.id);
    }

    if (!list) return;
    const visible = notifications.filter(
      (notification) =>
        getNotificationStatus(state, notification.id) === filter,
    );

    if (!visible.length) {
      const empty = NOTIFICATION_EMPTY_STATES[filter];
      list.innerHTML = `
        <div class="notif-empty" role="status">
          <span class="notif-empty-icon" aria-hidden="true">${NOTIFICATION_EMPTY_ICON}</span>
          <strong>${empty.title}</strong>
          <p>${empty.text}</p>
        </div>`;
      return;
    }

    list.innerHTML = visible
      .map((notification) => {
        const id = escapeHtml(notification.id);
        const title = escapeHtml(notification.title);
        const status = getNotificationStatus(state, notification.id);
        const entry = getNotificationEntry(state, notification.id);
        const isUnread = status === "unread";
        const isCleared = status === "cleared";
        const dateText = this.formatNotificationDate(notification.createdAt);
        const actionLabel = isCleared ? "Барқарор кардан" : "Пок кардан";
        const actionName = isCleared
          ? "restoreNotification"
          : "clearNotification";
        const actionIcon = isCleared
          ? NOTIFICATION_ACTION_ICONS.restore
          : NOTIFICATION_ACTION_ICONS.clear;
        const statusChip = isCleared
          ? `<span class="notif-status-chip${entry.read ? " is-read" : " is-unread"}">${
              entry.read ? "Хонда" : "Нахонда"
            }</span>`
          : "";
        return `
          <article class="notif-card${isUnread ? " is-unread" : ""}${isCleared ? " is-cleared" : ""}">
            <button
              class="notif-card-open"
              type="button"
              data-action="openNotification"
              data-notif-id="${id}"
              aria-label="${title} — кушодан"
            >
              <span class="notif-icon" aria-hidden="true">${this.getNotificationIcon(notification.icon)}</span>
              <span class="notif-content">
                <span class="notif-heading">
                  ${isUnread ? '<span class="notif-dot" aria-hidden="true"></span>' : ""}
                  <strong class="notif-title">${title}</strong>
                </span>
                <span class="notif-message">${escapeHtml(notification.message)}</span>
              </span>
            </button>
            <div class="notif-card-footer">
              <span class="notif-meta">
                ${
                  dateText
                    ? `<time class="notif-date" datetime="${escapeHtml(notification.createdAt)}">${dateText}</time>`
                    : ""
                }
                ${statusChip}
              </span>
              <button
                class="notif-card-action"
                type="button"
                data-action="${actionName}"
                data-notif-id="${id}"
                aria-label="${actionLabel}: ${title}"
              >
                ${actionIcon}
                <span>${actionLabel}</span>
              </button>
            </div>
          </article>`;
      })
      .join("");
  },

  setNotificationFilter(filter) {
    if (!NOTIFICATION_FILTERS.includes(filter)) return;
    this.notificationFilter = filter;
    this.renderNotifications();
    this.tone?.(520, "sine", 0.035);
  },

  openNotificationDetail(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    if (!notification) return;
    this.notificationDetailId = id;

    if (!getNotificationEntry(this.notifications, id).read) {
      this.notifications = markNotificationRead(this.notifications, id);
      this.renderNotifications();
      void this.save();
    }

    const modal = qs("notificationModal");
    if (!modal) return;
    const entry = getNotificationEntry(this.notifications, id);
    const dateText = this.formatNotificationDate(notification.createdAt);

    const icon = qs("notificationModalIcon");
    if (icon) icon.innerHTML = this.getNotificationIcon(notification.icon);
    const title = qs("notificationModalTitle");
    if (title) title.textContent = notification.title;
    const message = qs("notificationModalMessage");
    if (message) message.textContent = notification.message;
    const date = qs("notificationModalDate");
    if (date) {
      date.textContent = dateText;
      date.hidden = !dateText;
      if (dateText) date.dateTime = notification.createdAt;
    }

    const clearButton = qs("notificationModalClear");
    if (clearButton) {
      clearButton.dataset.notifId = id;
      clearButton.dataset.action = entry.cleared
        ? "restoreNotification"
        : "clearNotification";
      const label = clearButton.querySelector("span");
      const text = entry.cleared ? "Барқарор кардан" : "Пок кардан";
      if (label) label.textContent = text;
      else clearButton.textContent = text;
      const iconSlot = clearButton.querySelector(".notif-detail-action-icon");
      if (iconSlot) {
        iconSlot.innerHTML = entry.cleared
          ? NOTIFICATION_ACTION_ICONS.restore
          : NOTIFICATION_ACTION_ICONS.clear;
      }
    }

    const actionSlot = qs("notificationModalAction");
    if (actionSlot) {
      const action = notification.action;
      if (action) {
        actionSlot.hidden = false;
        actionSlot.innerHTML = action.href
          ? `<a class="btn notif-detail-link" href="${escapeHtml(action.href)}"${
              /^https?:/i.test(action.href)
                ? ' target="_blank" rel="noopener noreferrer"'
                : ""
            }>${escapeHtml(action.label)}</a>`
          : `<button class="btn notif-detail-link" type="button" data-action="runNotificationAction" data-notif-id="${escapeHtml(id)}">${escapeHtml(action.label)}</button>`;
      } else {
        actionSlot.hidden = true;
        actionSlot.innerHTML = "";
      }
    }

    modal.classList.add("open");
    setTimeout(() => qs("notificationModalClose")?.focus(), 60);
  },

  closeNotificationDetail() {
    const modal = qs("notificationModal");
    const wasOpen = Boolean(modal?.classList.contains("open"));
    this.notificationDetailId = null;
    modal?.classList.remove("open");
    if (wasOpen) {
      setTimeout(() => {
        document
          .querySelector('.notif-tab[aria-selected="true"]')
          ?.focus({ preventScroll: true });
      }, 0);
    }
  },

  clearNotification(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    if (!notification) return;
    this.notifications = clearNotificationState(this.notifications, id);
    if (this.notificationDetailId === id) this.closeNotificationDetail();
    this.renderNotifications();
    void this.save();
    this.toast.show("Огоҳинома тоза шуд.");
  },

  restoreNotification(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    if (!notification) return;
    this.notifications = restoreNotificationState(this.notifications, id);
    if (this.notificationDetailId === id) this.closeNotificationDetail();
    this.renderNotifications();
    void this.save();
    this.toast.show("Огоҳинома барқарор шуд.");
  },

  runNotificationAction(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    const action = notification?.action;
    if (!action) return;
    this.closeNotificationDetail();
    if (action.action) this.action(action.action);
    else if (action.href) window.open(action.href, "_blank", "noopener");
  },
};
