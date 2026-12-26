import { escapeHtml, qs } from "../../../utils/helpers.js";
import { CALENDAR_MONTHS } from "../shared.js";
import { getNotificationDefinitions } from "../../../notifications/notification-data.js";
import {
  deleteNotification as deleteNotificationState,
  getNotificationEntry,
  markNotificationRead,
  normalizeNotificationState,
} from "../../../notifications/notification-state.js";

const NOTIFICATION_ICONS = {
  welcome:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9-4.9-1.9 4.9-1.9L12 3.5z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
};

const NOTIFICATION_DELETE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M7 7l.8 11.2A1.8 1.8 0 0 0 9.6 20h4.8a1.8 1.8 0 0 0 1.8-1.8L17 7"/></svg>';

const NOTIFICATION_EMPTY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 5-2.5 7-2.5 7h17S18 14 18 9"/><path d="M10 20h4"/></svg>';

const NOTIFICATION_EMPTY_STATE = {
  title: "Огоҳинома нест",
  text: "Паёмҳои нав дар ҳамин ҷо пайдо мешаванд.",
};

export const notificationsFeature = {
  getNotificationList() {
    return getNotificationDefinitions();
  },

  getNotificationState() {
    return normalizeNotificationState(this.notifications);
  },

  /** Every existing notification. Deleted ones are gone for good. */
  getVisibleNotifications(state = this.getNotificationState()) {
    return this.getNotificationList().filter(
      (notification) => !state.deleted.includes(notification.id),
    );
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

  onNotificationsEnter() {
    // Entering the tab must not mark any notification as read.
    this.renderNotifications();
  },

  renderNotifications() {
    const list = qs("notificationsList");
    if (!list) return;
    const state = this.getNotificationState();
    const notifications = this.getVisibleNotifications(state);

    if (!notifications.length) {
      list.innerHTML = `
        <div class="notif-empty" role="status">
          <span class="notif-empty-icon" aria-hidden="true">${NOTIFICATION_EMPTY_ICON}</span>
          <strong>${NOTIFICATION_EMPTY_STATE.title}</strong>
          <p>${NOTIFICATION_EMPTY_STATE.text}</p>
        </div>`;
      return;
    }

    list.innerHTML = notifications
      .map((notification) => {
        const id = escapeHtml(notification.id);
        const title = escapeHtml(notification.title);
        const isUnread = !getNotificationEntry(state, notification.id).read;
        const dateText = this.formatNotificationDate(notification.createdAt);
        return `
          <article class="notif-card${isUnread ? " is-unread" : ""}">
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
              </span>
              <button
                class="notif-card-action"
                type="button"
                data-action="deleteNotification"
                data-notif-id="${id}"
                aria-label="Пок кардан: ${title}"
              >
                ${NOTIFICATION_DELETE_ICON}
                <span>Пок кардан</span>
              </button>
            </div>
          </article>`;
      })
      .join("");
  },

  openNotificationDetail(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    if (!notification) return;
    if (this.getNotificationState().deleted.includes(id)) return;
    this.notificationDetailId = id;

    if (!getNotificationEntry(this.notifications, id).read) {
      this.notifications = markNotificationRead(this.notifications, id);
      this.renderNotifications();
      void this.save();
    }

    const modal = qs("notificationModal");
    if (!modal) return;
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

    const deleteButton = qs("notificationModalDelete");
    if (deleteButton) deleteButton.dataset.notifId = id;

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
    const lastId = this.notificationDetailId;
    this.notificationDetailId = null;
    modal?.classList.remove("open");
    if (!wasOpen) return;
    setTimeout(() => {
      const card = lastId
        ? document.querySelector(
            `[data-action="openNotification"][data-notif-id="${CSS.escape(lastId)}"]`,
          )
        : null;
      const target =
        card ||
        qs("notificationsList") ||
        document.querySelector('.nav-btn[data-tab="tab-notifications"]');
      target?.focus?.({ preventScroll: true });
    }, 0);
  },

  deleteNotification(id) {
    const notification = this.getNotificationList().find(
      (item) => item.id === id,
    );
    if (!notification) return;
    this.notifications = deleteNotificationState(this.notifications, id);
    if (this.notificationDetailId === id) this.closeNotificationDetail();
    this.renderNotifications();
    void this.save();
    this.toast.show("Огоҳинома пок шуд.");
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
