/* app.js */
import { loadState, saveState } from "./storage.js";
import { routeReady } from "./entry.js?v=4.6D";
import { Toast } from "../ui/toast.js";
import {
  bindModalInteractionLock,
  hasOpenModal,
  initAnniversaryBadge,
  initAnniversaryModal,
} from "../ui/modal.js";
import { clamp, clean, qs, setInputValue, whenReady } from "../utils/helpers.js";
import { recoveryFeature } from "./app/features/recovery.js";
import { profileFeature } from "./app/features/profile.js";
import { calculatorFeature } from "./app/features/calculator.js";
import { navigationFeature } from "./app/features/navigation.js";
import { settingsFeature } from "./app/features/settings.js";
import { notesFeature } from "./app/features/notes.js";
import { lessonsFeature } from "./app/features/lessons.js";
import { notificationsFeature } from "./app/features/notifications.js";
import { tasksFeature } from "./app/features/tasks.js";
import { normalizeNotificationState } from "../notifications/notification-state.js";

// Put the drag badge on top of the given nav button, kept inside the dock.
const positionNavDragLabel = (label, button) => {
  if (!label || !button) return;
  const dock = label.parentElement;
  if (!dock) return;
  const buttonRect = button.getBoundingClientRect();
  const dockRect = dock.getBoundingClientRect();
  if (window.matchMedia("(min-width: 1025px)").matches) {
    const y = buttonRect.top - dockRect.top + buttonRect.height / 2;
    label.style.setProperty("--nav-label-y", `${y}px`);
    return;
  }
  const half = label.offsetWidth / 2;
  const center = buttonRect.left - dockRect.left + buttonRect.width / 2;
  const min = half + 4;
  const max = dockRect.width - half - 4;
  const x = Math.max(min, Math.min(max, center));
  label.style.setProperty("--nav-label-x", `${x}px`);
};

export const app = {
  ...recoveryFeature,
  ...profileFeature,
  ...calculatorFeature,
  ...navigationFeature,
  ...settingsFeature,
  ...  notesFeature,
  ...lessonsFeature,
  ...notificationsFeature,
  ...tasksFeature,
  grades: [],
  pct: { total: 0, counts: {} },
  settings: {},
  audioCtx: null,
  toast: new Toast(),
  updateFrame: null,
  shouldBump: false,
  shouldScrollGrades: false,
  initialized: false,
  storageWarningShown: false,
  logoutInProgress: false,
  reopenLogoutAfterBackup: false,
  logoutSwipeReset: null,
  pendingBackupData: null,
  mobileMorePreviousTab: null,
  notes: [],
  lessons: { selectedSchool: "", schools: {} },
  lessonsSaveTimer: null,
  notifications: { version: 2, items: {}, deleted: [] },
  tasks: [],
  taskFilter: "active",
  editingTaskId: null,
  taskPendingDeleteId: null,
  taskDeleteMode: "",
  notificationDetailId: null,
  calendarMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  calendarSelectedDate: new Date(),
  calendarPickerYear: new Date().getFullYear(),
  calendarPickerOpen: false,
  calendarPickerMode: "months",
  calendarPickerHeading: "Интихоби моҳ",
  selectedNoteId: null,
  editingNoteId: null,
  creatingNoteInline: false,
  noteAutosaveTimer: null,
  activeNoteId: null,
  noteHistory: [],
  noteHistoryIndex: -1,
  info: {},
  profile: {
    name: "",
    surname: "",
    school: "",
    avatar: "",
  },

  async init(initialState) {
    if (this.initialized) return;
    this.initialized = true;
    bindModalInteractionLock();

    window.addEventListener("choryak-storage-warning", (event) => {
      if (this.storageWarningShown) return;
      this.storageWarningShown = true;
      this.toast.show(
        event.detail?.message ||
          "Сабти маълумот бо мушкил рӯ ба рӯ шуд. Маълумоти мавҷуда нигоҳ дошта шуд.",
        7000,
      );
    });

    const state = initialState || (await loadState());
    this.grades = state.grades;
    this.pct = state.pct;
    this.settings = state.settings;
    this.notes = Array.isArray(state.notes) ? state.notes : [];
    this.lessons = state.lessons || {};
    this.notifications = normalizeNotificationState(state.notifications);
    this.tasks = Array.isArray(state.tasks) ? state.tasks : [];
    this.activeNoteId = null;

    this.systemThemeQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    const handleSystemThemeChange = () => {
      if (this.settings.theme === "system") this.applySettings();
    };
    if (this.systemThemeQuery?.addEventListener) {
      this.systemThemeQuery.addEventListener("change", handleSystemThemeChange);
    } else if (this.systemThemeQuery?.addListener) {
      this.systemThemeQuery.addListener(handleSystemThemeChange);
    }

    const splash = qs("splash");
    initAnniversaryBadge();
    let splashDuration = 700;
    if (splash) {
      const progress = splash.querySelector(".splash-progress");
      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const progressDelay = reducedMotion ? 80 : 250;
      const progressDuration = reducedMotion ? 160 : 800;
      splashDuration = reducedMotion ? 500 : 1400;

      requestAnimationFrame(() => splash.classList.add("showing"));
      if (progress) {
        setTimeout(() => {
          const startedAt = performance.now();
          const updateProgress = (now) => {
            const value = Math.min(
              100,
              Math.round(((now - startedAt) / progressDuration) * 100),
            );
            progress.setAttribute("aria-valuenow", String(value));
            if (value < 100) requestAnimationFrame(updateProgress);
          };
          requestAnimationFrame(updateProgress);
        }, progressDelay);
      }

      setTimeout(() => {
        progress?.setAttribute("aria-valuenow", "100");
        splash.classList.add("fading");
        setTimeout(() => {
          splash.classList.add("hide");
          splash.setAttribute("aria-hidden", "true");
        }, 360);
      }, splashDuration);
    }

    this.bind(state.info);
    this.bindTasks();
    this.bindBackupControls();
    this.bindLogoutSwipe();
    this.info = state.info || {};
    this.profile = state.profile || this.profile;
    if (this.checkFirstRun()) return;
    const savePendingChanges = () => {
      if (this.logoutInProgress) return;
      this.flushNoteAutosave();
      this.flushLessonsSave();
      void this.save();
    };
    window.addEventListener("pagehide", savePendingChanges);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") savePendingChanges();
    });
    window.addEventListener("error", (event) => {
      console.error("An application runtime error occurred.", event.error);
      savePendingChanges();
    });
    window.addEventListener("unhandledrejection", (event) => {
      console.error("An application operation failed.", event.reason);
      savePendingChanges();
    });
    this.bindProfile();
    this.updateProfileUI(this.profile);
    this.buildKeypad();
    this.buildPercentRows();
    this.applySettings();
    if (this.cleanupExpiredTasks()) void this.save();
    this.updateAll();
    this.renderNotes();
    this.bindLessons();
    this.renderLessons();
    this.renderTasks();
    this.renderCalendar();
    this.renderNotifications();
    this.bindCalendarSwipe();
    this.bindCalendarMenuHover();

    this.bindCustomTooltips();
    this.bindAppUpdateNotifications();
    // initialize nav highlight and draggable behavior
    this.setupNavDrag();
    initAnniversaryModal(splashDuration + 500);
  },

  bindCustomTooltips() {
    if (this.customTooltipsBound) return;
    this.customTooltipsBound = true;

    const tooltip = document.createElement("div");
    tooltip.className = "app-tooltip";
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    document.body.append(tooltip);

    let activeItem = null;
    let activeTitle = "";
    const hideTooltip = () => {
      if (!activeItem) return;
      activeItem.setAttribute("title", activeTitle);
      activeItem = null;
      activeTitle = "";
      tooltip.hidden = true;
      tooltip.textContent = "";
    };
    const showTooltip = (item) => {
      const title = item.getAttribute("title");
      if (!title) return;
      if (activeItem === item) return;
      hideTooltip();

      activeItem = item;
      activeTitle = title;
      item.removeAttribute("title");
      tooltip.textContent = title;
      tooltip.hidden = false;

      const rect = item.getBoundingClientRect();
      const tipRect = tooltip.getBoundingClientRect();
      const left = Math.max(
        8,
        Math.min(
          rect.left + rect.width / 2 - tipRect.width / 2,
          window.innerWidth - tipRect.width - 8,
        ),
      );
      const top =
        rect.top - tipRect.height - 8 >= 8
          ? rect.top - tipRect.height - 8
          : rect.bottom + 8;
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    };
    const itemFromTarget = (target) =>
      target instanceof Element ? target.closest("[title]") : null;

    document.addEventListener("pointerover", (event) => {
      if (event.pointerType !== "mouse") return;
      const item = itemFromTarget(event.target);
      if (
        !item ||
        (event.relatedTarget instanceof Node &&
          item.contains(event.relatedTarget))
      )
        return;
      showTooltip(item);
    });
    document.addEventListener("pointerout", (event) => {
      if (event.pointerType !== "mouse" || !activeItem) return;
      if (
        event.relatedTarget instanceof Node &&
        activeItem.contains(event.relatedTarget)
      )
        return;
      hideTooltip();
    });
  },

  setupNavDrag() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    const buttons = Array.from(nav.querySelectorAll(".nav-btn"));
    const moreTrigger = document.querySelector(".mobile-more-trigger");
    const bellTrigger = document.querySelector(".tablet-notify-trigger");
    const allButtons = [buttons, moreTrigger, bellTrigger].flat().filter(Boolean);
    const isTabletLayout = () =>
      window.matchMedia("(min-width: 761px) and (max-width: 1024px)").matches;
    // Tablet: one drag moves over both bars (icons, then bell and More).
    const dockDragItems = () => {
      const list = [...visibleButtons()];
      if (isTabletLayout()) {
        [bellTrigger, moreTrigger].forEach((item) => {
          if (item && item.getClientRects().length) list.push(item);
        });
      }
      if (this.isPanelLayout?.()) {
        if (moreTrigger && moreTrigger.getClientRects().length) {
          list.push(moreTrigger);
        }
      }
      return list;
    };
    if (!buttons.length) return;
    const visibleButtons = () =>
      buttons.filter(
        (button) =>
          button.getClientRects().length > 0 &&
          !(
            this.isPhoneLayout() &&
            button.classList.contains("mobile-more-trigger")
          ),
      );
    const navigationTarget = (button) =>
      ["tab-calendar", "tab-lessons"].includes(button?.dataset.tab) &&
      this.isPhoneLayout()
        ? moreTrigger
        : button;

    const indicator = nav.querySelector(".nav-active-indicator");
    let activeButton = nav.querySelector(".nav-btn.active") || buttons[0];
    const updateIndicator = (button) => {
      if (!indicator || !button) return;
      if (button === moreTrigger || button === bellTrigger) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.opacity = "";
      const navRect = nav.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      if (this.isPanelLayout?.()) {
        const paddingTop =
          Number.parseFloat(getComputedStyle(nav).paddingTop) || 0;
        const indicatorTop = navRect.top + nav.clientTop + paddingTop;
        indicator.style.setProperty(
          "--nav-indicator-y",
          `${buttonRect.top - indicatorTop}px`,
        );
        indicator.style.setProperty(
          "--nav-indicator-height",
          `${buttonRect.height}px`,
        );
        return;
      }
      const paddingLeft =
        Number.parseFloat(getComputedStyle(nav).paddingLeft) || 0;
      const indicatorOrigin = navRect.left + nav.clientLeft + paddingLeft;

      indicator.style.setProperty(
        "--nav-indicator-x",
        `${buttonRect.left - indicatorOrigin}px`,
      );
      indicator.style.setProperty(
        "--nav-indicator-width",
        `${buttonRect.width}px`,
      );
    };
    const updatePosition = (button) => {
      const target = navigationTarget(button);
      activeButton = target;
      allButtons.forEach((item) => {
        const selected = item === target;
        item.classList.toggle("active", selected);
        if (selected) item.setAttribute("aria-current", "page");
        else item.removeAttribute("aria-current");
      });
      updateIndicator(target);
    };
    const active = nav.querySelector(".nav-btn.active") || buttons[0];
    updatePosition(active);
    document.body.dataset.activeTab =
      document.querySelector(".tab.active")?.id || active.dataset.tab || "";

    this.updateNavHighlight = (button) => {
      updatePosition(
        button || nav.querySelector(".nav-btn.active") || buttons[0],
      );
    };

    let pointerId = null;
    let dragging = false;
    let pendingFrame = false;
    let currentX = 0;
    let currentY = 0;
    let startX = 0;
    let startY = 0;
    let navRect = null;
    let buttonCenters = [];
    let suppressNextClick = false;
    let moreLongPressTimer = null;
    let moreLongPressFired = false;
    let morePressPointerId = null;
    let morePressStartX = 0;
    let morePressStartY = 0;
    let suppressMoreGestureClick = false;
    let suppressMoreGestureClickTimer = null;
    let highlightMoreMenuOption = null;
    let clearMoreMenuHighlight = null;

    if (moreTrigger && moreTrigger.dataset.longPressBound !== "true") {
      moreTrigger.dataset.longPressBound = "true";

      moreTrigger.addEventListener("pointerdown", (event) => {
        if (!this.isPhoneLayout() || event.pointerType === "mouse" && event.button !== 0) {
          return;
        }

        morePressPointerId = event.pointerId;
        morePressStartX = event.clientX;
        morePressStartY = event.clientY;
        moreLongPressFired = false;
        moreTrigger.classList.add("is-long-pressing");
        clearTimeout(moreLongPressTimer);
        moreLongPressTimer = setTimeout(() => {
          if (morePressPointerId !== event.pointerId) return;
          moreLongPressFired = true;
          moreTrigger.classList.remove("is-long-pressing");
          this.openMobileMoreMenu();
          navigator.vibrate?.(10);
        }, 550);
      });

      moreTrigger.addEventListener("contextmenu", (event) => {
        if (!this.isPhoneLayout()) return;
        event.preventDefault();
        moreLongPressFired = true;
        this.openMobileMoreMenu();
      });
    }

    const moreMenu = qs("mobileMoreMenu");
    const moreMenuOptionAtPoint = (clientX, clientY) => {
      const option = document
        .elementFromPoint(clientX, clientY)
        ?.closest(".mobile-more-menu-option");
      return moreMenu?.contains(option) ? option : null;
    };

    if (moreMenu && moreMenu.dataset.dragBound !== "true") {
      moreMenu.dataset.dragBound = "true";
      const menuOptions = () =>
        Array.from(moreMenu.querySelectorAll(".mobile-more-menu-option"));
      let menuDragPointerId = null;
      let menuDragTimer = null;
      let menuDragActive = false;
      let menuDragStartY = 0;
      let menuDragStartX = 0;
      let menuDragLastVibrated = null;

      const clearMenuDragStyles = () => {
        menuOptions().forEach((option) => {
          option.classList.remove("is-drag-selected", "is-drag-near");
        });
        moreMenu.classList.remove("is-dragging");
      };

      const nearestMenuOption = (clientX, clientY) =>
        menuOptions().reduce((nearest, option) => {
          const rect = option.getBoundingClientRect();
          if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
          ) {
            return option;
          }
          if (!nearest) return option;
          const nearestRect = nearest.getBoundingClientRect();
          const nearestY =
            Math.min(
              Math.abs(clientY - nearestRect.top),
              Math.abs(clientY - nearestRect.bottom),
            );
          const optionY =
            Math.min(
              Math.abs(clientY - rect.top),
              Math.abs(clientY - rect.bottom),
            );
          return optionY < nearestY ? option : nearest;
        }, null);

      const highlightMenuDragTarget = (option) => {
        if (!option) return;
        const options = menuOptions();
        const selectedIndex = options.indexOf(option);
        options.forEach((item, index) => {
          item.classList.toggle("is-drag-selected", item === option);
          item.classList.toggle(
            "is-drag-near",
            item !== option && Math.abs(index - selectedIndex) === 1,
          );
        });
        if (menuDragLastVibrated !== option) {
          menuDragLastVibrated = option;
          navigator.vibrate?.(5);
        }
      };
      highlightMoreMenuOption = highlightMenuDragTarget;
      clearMoreMenuHighlight = () => {
        menuOptions().forEach((option) => {
          option.classList.remove("is-drag-selected", "is-drag-near");
        });
      };

      moreMenu.addEventListener("pointerdown", (event) => {
        if (
          !this.isPhoneLayout() ||
          (event.pointerType === "mouse" && event.button !== 0)
        ) {
          return;
        }
        const option = event.target.closest(".mobile-more-menu-option");
        if (!option) return;
        menuDragPointerId = event.pointerId;
        menuDragStartX = event.clientX;
        menuDragStartY = event.clientY;
        menuDragActive = false;
        menuDragLastVibrated = null;
        clearTimeout(menuDragTimer);
        menuDragTimer = setTimeout(() => {
          if (menuDragPointerId !== event.pointerId) return;
          menuDragActive = true;
          moreMenu.classList.add("is-dragging");
          highlightMenuDragTarget(option);
        }, 220);
      });

      window.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerId !== menuDragPointerId) return;
          const distance =
            Math.abs(event.clientX - menuDragStartX) +
            Math.abs(event.clientY - menuDragStartY);
          if (!menuDragActive && distance > 7) {
            menuDragActive = true;
            moreMenu.classList.add("is-dragging");
            clearTimeout(menuDragTimer);
          }
          if (!menuDragActive) return;
          event.preventDefault();
          const target = nearestMenuOption(event.clientX, event.clientY);
          if (target) highlightMenuDragTarget(target);
        },
        { passive: false },
      );

      window.addEventListener("pointerup", (event) => {
        if (event.pointerId !== menuDragPointerId) return;
        clearTimeout(menuDragTimer);
        const wasActive = menuDragActive;
        const selected = wasActive
          ? moreMenuOptionAtPoint(event.clientX, event.clientY)
          : null;
        menuDragPointerId = null;
        menuDragActive = false;
        clearMenuDragStyles();
        if (!wasActive) return;

        event.preventDefault();
        moreMenu.dataset.suppressClick = "true";
        setTimeout(() => {
          delete moreMenu.dataset.suppressClick;
        }, 0);
        if (selected) this.navigateFromMobileMore(selected.dataset.targetTab);
      });

      window.addEventListener("pointercancel", (event) => {
        if (event.pointerId !== menuDragPointerId) return;
        clearTimeout(menuDragTimer);
        menuDragPointerId = null;
        menuDragActive = false;
        clearMenuDragStyles();
      });

      moreMenu.addEventListener(
        "click",
        (event) => {
          if (moreMenu.dataset.suppressClick !== "true") return;
          event.preventDefault();
          event.stopImmediatePropagation();
        },
        true,
      );
    }

    if (moreTrigger) {
      window.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerId !== morePressPointerId) return;

          if (!moreLongPressFired) {
            if (
              Math.abs(event.clientX - morePressStartX) > 10 ||
              Math.abs(event.clientY - morePressStartY) > 10
            ) {
              clearTimeout(moreLongPressTimer);
              morePressPointerId = null;
              moreTrigger.classList.remove("is-long-pressing");
            }
            return;
          }

          event.preventDefault();
          moreMenu?.classList.add("is-dragging");
          const option = moreMenuOptionAtPoint(event.clientX, event.clientY);
          if (option) highlightMoreMenuOption?.(option);
          else clearMoreMenuHighlight?.();
        },
        { passive: false },
      );

      window.addEventListener("pointerup", (event) => {
        if (event.pointerId !== morePressPointerId) return;

        const didLongPress = moreLongPressFired;
        const selectedOption = didLongPress
          ? moreMenuOptionAtPoint(event.clientX, event.clientY)
          : null;
        clearTimeout(moreLongPressTimer);
        morePressPointerId = null;
        moreLongPressFired = false;
        moreTrigger.classList.remove("is-long-pressing");
        moreMenu?.classList.remove("is-dragging");
        clearMoreMenuHighlight?.();

        if (!didLongPress) return;

        event.preventDefault();
        if (selectedOption) selectedOption.click();
        suppressMoreGestureClick = true;
        clearTimeout(suppressMoreGestureClickTimer);
        suppressMoreGestureClickTimer = setTimeout(() => {
          suppressMoreGestureClick = false;
        }, 0);

        if (!selectedOption) this.openMobileMoreMenu();
      });

      window.addEventListener("pointercancel", (event) => {
        if (event.pointerId !== morePressPointerId) return;
        clearTimeout(moreLongPressTimer);
        morePressPointerId = null;
        moreLongPressFired = false;
        moreTrigger.classList.remove("is-long-pressing");
        moreMenu?.classList.remove("is-dragging");
        clearMoreMenuHighlight?.();
      });

      document.addEventListener(
        "click",
        (event) => {
          if (!suppressMoreGestureClick) return;
          suppressMoreGestureClick = false;
          event.preventDefault();
          event.stopImmediatePropagation();
        },
        true,
      );
    }

    const refreshButtonData = () => {
      navRect = nav.getBoundingClientRect();
      const panel = this.isPanelLayout?.();
      buttonCenters = dockDragItems().map((button) => {
        const rect = button.getBoundingClientRect();
        return {
          btn: button,
          center: panel
            ? rect.top - navRect.top + rect.height / 2
            : rect.left - navRect.left + rect.width / 2,
        };
      });
    };
    const nearestButton = (clientX, clientY) => {
      const panel = this.isPanelLayout?.();
      const point = panel ? clientY - navRect.top : clientX - navRect.left;
      return buttonCenters.reduce((nearest, item) =>
        Math.abs(item.center - point) < Math.abs(nearest.center - point)
          ? item
          : nearest,
      );
    };
    const moveIndicator = (clientX, clientY) => {
      if (!indicator || !navRect || !buttonCenters.length) return;
      const visible = visibleButtons();
      if (this.isPanelLayout?.()) {
        const firstButton = visible[0].getBoundingClientRect();
        const lastButton = visible[visible.length - 1].getBoundingClientRect();
        const navStyle = getComputedStyle(nav);
        const paddingTop = Number.parseFloat(navStyle.paddingTop) || 0;
        const originY = navRect.top + nav.clientTop + paddingTop;
        const height = firstButton.height;
        const minY = firstButton.top - originY;
        const maxY = Math.max(minY, lastButton.bottom - originY - height);
        const y = Math.max(
          minY,
          Math.min(maxY, clientY - originY - height / 2),
        );
        indicator.style.setProperty("--nav-indicator-y", `${y}px`);
        indicator.style.setProperty("--nav-indicator-height", `${height}px`);
        return;
      }
      const firstButton = visible[0].getBoundingClientRect();
      const lastButton = visible[visible.length - 1].getBoundingClientRect();
      const navStyle = getComputedStyle(nav);
      const paddingLeft = Number.parseFloat(navStyle.paddingLeft) || 0;
      const origin = navRect.left + nav.clientLeft + paddingLeft;
      const width = firstButton.width;
      const minX = firstButton.left - origin;
      const maxX = Math.max(minX, lastButton.right - origin - width);
      const x = Math.max(minX, Math.min(maxX, clientX - origin - width / 2));
      indicator.style.setProperty("--nav-indicator-x", `${x}px`);
    };
    const canDrag = () =>
      !document.body.classList.contains("more-subview-open") &&
      !document.body.classList.contains("mobile-more-menu-open") &&
      !hasOpenModal();
    const startDragging = (event) => {
      dragging = true;
      nav.classList.add("is-dragging");
      refreshButtonData();
      try {
        nav.setPointerCapture(event.pointerId);
      } catch (error) {
        console.warn("Navigation drag pointer capture failed.", error);
      }
    };
    // Badge above the dock: shows the tab name during and after a drag.
    const dragLabel = document.querySelector("#navDragLabel");
    const labelNameOf = (button) => {
      const target = button ? navigationTarget(button) : null;
      return (
        target?.dataset?.dragLabel ||
        target?.getAttribute("aria-label") ||
        target?.getAttribute("title") ||
        ""
      );
    };
    let dragLabelButton = null;
    let dragLabelTimer = null;
    const showDragLabel = (text, button) => {
      if (!dragLabel || !text) return;
      dragLabel.textContent = text;
      dragLabel.hidden = false;
      positionNavDragLabel(dragLabel, button);
    };
    const hideDragLabel = () => {
      [bellTrigger, moreTrigger].forEach((item) =>
        item?.classList.remove("is-drag-target"),
      );
      if (!dragLabel) return;
      dragLabel.hidden = true;
      dragLabel.textContent = "";
    };
    const updateDragLabel = (button) => {
      if (!button || button === dragLabelButton) return;
      dragLabelButton = button;
      clearTimeout(dragLabelTimer);
      showDragLabel(labelNameOf(button), button);
      [bellTrigger, moreTrigger].forEach((item) =>
        item?.classList.toggle("is-drag-target", item === button),
      );
    };
    const updateDrag = () => {
      pendingFrame = false;
      if (!dragging) return;
      moveIndicator(currentX, currentY);
      updateDragLabel(nearestButton(currentX, currentY)?.btn);
    };
    const onPointerDown = (event) => {
      if (!canDrag()) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const button = event.target.closest(".nav-btn, .tablet-notify-trigger");
      if (
        !button ||
        (this.isPhoneLayout() && button.classList.contains("mobile-more-trigger"))
      )
        return;
      pointerId = event.pointerId;
      startX = currentX = event.clientX;
      startY = currentY = event.clientY;
      dragging = false;
      refreshButtonData();
    };
    const onPointerMove = (event) => {
      if (event.pointerId !== pointerId) return;
      if (!canDrag()) {
        pointerId = null;
        dragging = false;
        nav.classList.remove("is-dragging");
        dragLabelButton = null;
        hideDragLabel();
        updatePosition(nav.querySelector(".nav-btn.active") || buttons[0]);
        return;
      }
      currentX = event.clientX;
      currentY = event.clientY;
      if (!dragging) {
        const deltaX = Math.abs(currentX - startX);
        const deltaY = Math.abs(currentY - startY);
        const panel = this.isPanelLayout?.();
        if (panel ? deltaY < 8 || deltaY <= deltaX : deltaX < 8 || deltaX <= deltaY)
          return;
        startDragging(event);
      }
      if (!pendingFrame) {
        pendingFrame = true;
        requestAnimationFrame(updateDrag);
      }
    };
    const onPointerUp = (event) => {
      if (event.pointerId !== pointerId) return;
      const wasDragging = dragging;
      pointerId = null;
      dragging = false;
      nav.classList.remove("is-dragging");
      if (!wasDragging) {
        dragLabelButton = null;
        return;
      }

      try {
        if (nav.hasPointerCapture?.(event.pointerId)) {
          nav.releasePointerCapture?.(event.pointerId);
        }
      } catch (error) {
        console.warn("Navigation drag pointer release failed.", error);
      }

      if (event.type === "pointercancel" || !canDrag()) {
        dragLabelButton = null;
        hideDragLabel();
        updatePosition(nav.querySelector(".nav-btn.active") || buttons[0]);
        return;
      }

      refreshButtonData();
      const nearest = nearestButton(event.clientX, event.clientY);
      suppressNextClick = true;
      setTimeout(() => {
        suppressNextClick = false;
      }, 0);
      if (nearest.btn.dataset.tab) {
        this.nav(nearest.btn.dataset.tab, nearest.btn);
      }
      dragLabelButton = null;
      showDragLabel(labelNameOf(nearest.btn), nearest.btn);
      clearTimeout(dragLabelTimer);
      dragLabelTimer = setTimeout(hideDragLabel, 1100);
    };

    const blockClickAfterDrag = (event) => {
      if (!suppressNextClick) return;
      suppressNextClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    nav.addEventListener("pointerdown", onPointerDown);
    nav.addEventListener("click", blockClickAfterDrag, true);
    if (bellTrigger) {
      bellTrigger.addEventListener("pointerdown", onPointerDown);
      bellTrigger.addEventListener("click", blockClickAfterDrag, true);
    }
    if (moreTrigger) {
      moreTrigger.addEventListener("pointerdown", onPointerDown);
      moreTrigger.addEventListener("click", blockClickAfterDrag, true);
    }
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    const refreshActiveIndicator = () => {
      const selected =
        activeButton || nav.querySelector(".nav-btn.active") || buttons[0];
      updateIndicator(navigationTarget(selected));
    };
    window.addEventListener("resize", refreshActiveIndicator);
    window
      .matchMedia("(min-width: 1025px)")
      .addEventListener?.("change", refreshActiveIndicator);
  },

  bind(info = {}) {
    setInputValue("modalPupilInput", info.pupil || "");
    setInputValue("modalSubjectInput", info.subject || "");
    setInputValue("modalGradeInput", info.grade || "");

    qs("calendarGoToDate")?.addEventListener("click", () => {
      this.openCalendarPicker("date", "Гузариш ба сана");
    });

    ["modalPupilInput", "modalSubjectInput"].forEach((fieldId) => {
      qs(fieldId)?.addEventListener("input", (event) =>
        this.sanitizeTextInput(event),
      );
    });

    qs("modalGradeInput")?.addEventListener("input", (event) => {
      const input = event.target;
      const value = String(input.value || "")
        .replace(/\D/g, "")
        .replace(/^0+(?=\d)/, "");

      if (!value) {
        input.value = "";
        return;
      }

      if (Number(value) > 11) {
        input.value = "";
        return;
      }

      input.value = value;
    });

    qs("percentExportClass")?.addEventListener("input", (event) => {
      const input = event.target;
      const value = String(input.value || "")
        .replace(/\D/g, "")
        .replace(/^0+(?=\d)/, "");
      input.value =
        value && Number(value) >= 1 && Number(value) <= 11 ? value : "";
    });

    ["percentExportTeacher", "percentExportSubject"].forEach((fieldId) => {
      qs(fieldId)?.addEventListener("input", (event) => {
        const input = event.target;
        input.value = String(input.value || "")
          .replace(/[^\p{L}\p{M}\s]/gu, "")
          .replace(/\s{2,}/g, " ")
          .trimStart();
      });
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("#mobileMoreBackdrop")) {
        this.closeMobileMoreMenu(false, true);
        return;
      }

      const mobileMoreTrigger = event.target.closest(".mobile-more-trigger");
      if (mobileMoreTrigger && this.isPhoneLayout()) {
        event.preventDefault();
        this.toggleMobileMoreMenu();
        return;
      }

      if (
        !event.target.closest("#mobileMoreMenu") &&
        !qs("mobileMoreMenu")?.hidden
      ) {
        this.closeMobileMoreMenu();
      }

      const actionButton = event.target.closest("[data-action]");
      if (actionButton?.dataset.dragged) {
        delete actionButton.dataset.dragged;
        return;
      }
      if (actionButton)
        this.action(actionButton.dataset.action, actionButton.dataset);
      if (event.target.closest(".notif-detail-link")) {
        this.closeNotificationDetail();
      }
      if (event.target.id === "notificationModal") {
        this.closeNotificationDetail();
      }
      if (event.target.id === "taskModal") this.closeTaskModal();
      if (event.target.id === "taskDeleteModal") {
        this.closeTaskDeleteModal();
      }
      if (event.target.id === "shareModal") this.closeShareModal();
      if (event.target.id === "resultDetailsModal")
        this.closeResultDetailsModal();
      if (event.target.id === "gradeChartModal")
        this.closeGradeChartModal();
      if (event.target.id === "calendarPickerModal") this.closeCalendarPicker();
      if (!event.target.closest(".calendar-period-controls")) {
        this.closeCalendarMonthMenu();
      }
      if (!event.target.closest(".calendar-year-control")) {
        this.closeCalendarYearMenu();
      }
      if (event.target.id === "lessonsModal") this.closeLessonsEditor();
      if (event.target.id === "backupExportModal") {
        this.closeBackupExportModal();
      }
      if (event.target.id === "backupRestoreModal") {
        this.closeBackupRestoreModal();
      }

      const tabButton = event.target.closest("[data-tab]");
      if (tabButton) this.nav(tabButton.dataset.tab, tabButton);
    });

    qs("calendarDateForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      this.goToCalendarDate();
    });
    document.querySelectorAll(".calendar-date-part").forEach((input) => {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(0, input.maxLength);
      });
    });

    const shareQrCode = qs("shareQrCode");
    const shareQrFallback = qs("shareQrFallback");
    shareQrCode?.addEventListener("load", () => {
      shareQrCode.hidden = false;
      if (shareQrFallback) shareQrFallback.hidden = true;
    });
    shareQrCode?.addEventListener("error", () => {
      shareQrCode.hidden = true;
      if (shareQrFallback) shareQrFallback.hidden = false;
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        document.getElementById("developerPhotoLightbox")?.classList.remove("open");
        if (qs("appUpdateModal")?.classList.contains("open")) {
          this.deferAppUpdate();
        }
        if (qs("taskDeleteModal")?.classList.contains("open")) {
          this.closeTaskDeleteModal();
        }
        this.closeTaskModal();
        this.closeNotificationDetail();
        this.closeShareModal();
        this.closeResultDetailsModal();
        this.closeGradeChartModal();
        this.closeCalendarPicker();
        this.closeCalendarMonthMenu();
        this.closeCalendarYearMenu();
        const lessonsModalOpen = qs("lessonsModal")?.classList.contains("open");
        if (
          lessonsModalOpen &&
          document.querySelector("[data-time-popover]:not([hidden])")
        ) {
          this.closeLessonsTimePicker();
          return;
        }
        this.closeLessonsEditor();
        this.closeLessonsSchoolMenu(!lessonsModalOpen);
        if (!qs("mobileMoreMenu")?.hidden) {
          this.closeMobileMoreMenu(true, true);
        }
      }
    });

    qs("notesList")?.addEventListener("click", (event) => {
      const noteCard = event.target.closest(".note-item");
      if (!noteCard) return;
      const noteId = noteCard.dataset.noteId;
      if (!noteId) return;
      noteCard.focus({ preventScroll: true });
      this.selectNote(noteId);
    });

    qs("notesList")?.addEventListener("keydown", (event) => {
      const noteCard = event.target.closest(".note-item");
      if (!noteCard) return;
      const noteItems = [...qs("notesList").querySelectorAll(".note-item")];
      const currentIndex = noteItems.indexOf(noteCard);
      if (currentIndex < 0) return;

      let nextIndex = currentIndex;
      if (event.key === "ArrowDown") {
        nextIndex = Math.min(currentIndex + 1, noteItems.length - 1);
      } else if (event.key === "ArrowUp") {
        nextIndex = Math.max(currentIndex - 1, 0);
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = noteItems.length - 1;
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        this.selectNote(noteCard.dataset.noteId);
        return;
      } else {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const nextNote = noteItems[nextIndex];
      nextNote.focus({ preventScroll: true });
      this.selectNote(nextNote.dataset.noteId);
    });

    qs("noteSearchInput")?.addEventListener("input", () => this.renderNotes());

    if (this.settings.fs) {
      document.addEventListener(
        "pointerdown",
        () => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {
              this.settings.fs = false;
              this.applySettings();
            });
          }
        },
        { once: true },
      );
    }

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && this.settings.fs) {
        this.settings.fs = false;
        this.applySettings();
        this.save();
      }
    });

    qs("pupilCountInput")?.addEventListener("input", () =>
      this.setPupilTotal(),
    );
    document.addEventListener("keydown", (event) => this.keyboard(event));
    window.addEventListener("pagehide", () => this.flushNoteAutosave());
    this.bindSwitches();
    this.bindThemeSelector();
  },

  bindThemeSelector() {
    const group = qs("themeOptions");
    if (!group) return;

    let pointerId = null;
    let startX = 0;
    let dragged = false;
    let selectedIndex = 0;
    const options = [...group.querySelectorAll(".theme-option")];

    const selectAt = (clientX) => {
      const rect = group.getBoundingClientRect();
      const position = Math.max(
        0,
        Math.min(1, (clientX - rect.left) / rect.width),
      );
      selectedIndex = Math.round(position * (options.length - 1));
      options.forEach((option, index) => {
        const selected = index === selectedIndex;
        option.classList.toggle("is-active", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      group.style.setProperty("--theme-offset", `${selectedIndex * 100}%`);
      const theme = options[selectedIndex]?.dataset.themeValue;
      if (theme) {
        this.settings.theme = theme;
        this.applySettings();
      }
    };

    group.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      dragged = false;
      group.dataset.dragging = "true";
      try {
        group.setPointerCapture?.(pointerId);
      } catch (error) {}
      selectAt(event.clientX);
    });

    group.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointerId) return;
      if (Math.abs(event.clientX - startX) > 5) dragged = true;
      if (dragged) {
        event.preventDefault();
        selectAt(event.clientX);
      }
    });

    const finishDrag = (event) => {
      if (event.pointerId !== pointerId) return;
      try {
        group.releasePointerCapture?.(pointerId);
      } catch (error) {}
      pointerId = null;
      delete group.dataset.dragging;
      if (!dragged) return;

      const theme = options[selectedIndex]?.dataset.themeValue;
      if (theme) this.setTheme(theme);
      group.dataset.dragged = "true";
      setTimeout(() => delete group.dataset.dragged, 0);
    };

    group.addEventListener("pointerup", finishDrag);
    group.addEventListener("pointercancel", finishDrag);
    group.addEventListener(
      "click",
      (event) => {
        if (!group.dataset.dragged) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        delete group.dataset.dragged;
      },
      true,
    );
  },

  bindSwitches() {
    const switches = Array.from(
      document.querySelectorAll(
        "#soundToggle, #vibrationToggle, #fsToggle, #diagramToggle, #minaiCalculatorToggle, #minaiPercentToggle, #taskAutoDeleteToggle",
      ),
    );

    switches.forEach((input) => {
      let dragging = false;
      let pointerId = null;
      let startX = 0;
      let startChecked = false;
      let moved = false;
      let ignoreChange = false;
      let suppressClick = false;
      let suppressTimer = 0;
      let maxTravel = 22;
      let lastThumbX = 0;

      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      const measureTravel = () => {
        const computed = getComputedStyle(input);
        const borderX =
          (Number.parseFloat(computed.borderLeftWidth) || 0) +
          (Number.parseFloat(computed.borderRightWidth) || 0);
        const innerWidth = Math.max(
          0,
          input.getBoundingClientRect().width - borderX,
        );
        return Math.max(0, innerWidth - 24 - 4);
      };
      const setVisualState = (thumbX) => {
        input.style.setProperty("--switch-thumb-x", `${thumbX}px`);
        const isPreviewOn = thumbX >= maxTravel / 2;
        input.classList.toggle("is-drag-on", isPreviewOn);
        input.classList.toggle("is-drag-off", !isPreviewOn);
      };
      const resetDragState = () => {
        input.classList.remove("is-dragging", "is-drag-on", "is-drag-off");
        input.style.removeProperty("--switch-thumb-x");
      };

      const onPointerDown = (event) => {
        if (input.disabled) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        dragging = true;
        pointerId = event.pointerId;
        startX = event.clientX;
        startChecked = input.checked;
        moved = false;
        suppressClick = false;
        ignoreChange = false;
        maxTravel = measureTravel() || 22;
        lastThumbX = startChecked ? maxTravel : 0;
        try {
          input.setPointerCapture?.(pointerId);
        } catch {}
      };

      const onPointerMove = (event) => {
        if (!dragging || event.pointerId !== pointerId) return;
        const delta = event.clientX - startX;
        if (!moved && Math.abs(delta) < 4) return;
        if (!moved) {
          moved = true;
          input.classList.add("is-dragging");
        }
        const base = startChecked ? maxTravel : 0;
        lastThumbX = clamp(base + delta, 0, maxTravel);
        setVisualState(lastThumbX);
      };

      const finishDrag = (event, cancelled = false) => {
        if (!dragging || event.pointerId !== pointerId) return;
        dragging = false;
        const activePointerId = pointerId;
        pointerId = null;
        try {
          if (input.hasPointerCapture?.(activePointerId)) {
            input.releasePointerCapture?.(activePointerId);
          }
        } catch {}

        const wasMoved = moved;
        moved = false;
        resetDragState();

        if (!wasMoved || cancelled) {
          suppressClick = false;
          if (suppressTimer) {
            window.clearTimeout(suppressTimer);
            suppressTimer = 0;
          }
          return;
        }

        if (event.cancelable) event.preventDefault();
        suppressClick = true;
        if (suppressTimer) window.clearTimeout(suppressTimer);
        suppressTimer = window.setTimeout(() => {
          suppressClick = false;
          suppressTimer = 0;
        }, 120);

        const nextChecked = lastThumbX >= maxTravel / 2;
        if (nextChecked !== input.checked) {
          input.checked = nextChecked;
          const actionName = input.dataset.action;
          if (actionName) {
            this.action(actionName, nextChecked);
          } else {
            ignoreChange = true;
            input.dispatchEvent(new Event("change", { bubbles: true }));
            ignoreChange = false;
          }
        }
      };

      input.addEventListener("click", (event) => {
        if (suppressClick) {
          event.preventDefault();
          event.stopPropagation();
          suppressClick = false;
          if (suppressTimer) {
            window.clearTimeout(suppressTimer);
            suppressTimer = 0;
          }
        }
      });

      input.addEventListener("change", () => {
        if (dragging || moved || ignoreChange) {
          moved = false;
          ignoreChange = false;
          return;
        }
        const actionName = input.dataset.action;
        if (actionName) this.action(actionName, input.checked);
      });

      input.addEventListener("pointerdown", onPointerDown);
      input.addEventListener("pointermove", onPointerMove);
      input.addEventListener("pointerup", (event) => finishDrag(event, false));
      input.addEventListener("pointercancel", (event) =>
        finishDrag(event, true),
      );
      input.addEventListener("lostpointercapture", (event) =>
        finishDrag(event, true),
      );
    });
  },

  sanitizeLettersOnly(event) {
    const input = event.target;
    if (!input) return;
    const value = String(input.value || "")
      .replace(/[^\p{L}\p{M}\s'\-]/gu, "")
      .replace(/\s{2,}/g, " ")
      .trimStart();
    input.value = value;
  },

  sanitizeTextInput(event) {
    const input = event.target;
    if (!input) return;

    const value = String(input.value || "")
      .replace(/[^\p{L}\p{M}\s'-]/gu, "")
      .replace(/\s{2,}/g, " ")
      .trimStart();

    input.value = value;
  },

  action(name, payload) {
    const actions = {
      deleteLast: () => this.deleteLast(),
      clearAll: () => this.clearAll(),
      toggleGradesView: () => this.toggleGradesView(),
      clearAllPercentages: () => {
        this.vibrate?.(26);
        this.clearAllPercentages(true);
      },
      clearPupilCount: () => this.clearPupilCount(),
      openPercentExport: () => this.openPercentExport(),
      closePercentExport: () => this.closePercentExport(),
      exportPercentCanvas: () => this.exportPercentCanvas(),
      downloadResult: () => this.ensureInfo(),
      closeModal: () => this.closeModal(),
      saveModalInfo: () => this.saveModalInfo(),
      toggleTheme: () => this.toggleTheme(payload),
      toggleSound: () => this.toggleSound(payload),
      toggleFS: () => this.toggleFS(payload),
      toggleDiagram: () => this.toggleDiagram(payload),
      setTheme: () => this.setTheme(payload.themeValue),
      toggleVibration: () => this.toggleVibration(payload),
      toggleMinaiCalculator: () => this.toggleMinaiCalculator(payload),
      toggleMinaiPercent: () => this.toggleMinaiPercent(payload),
      toggleResultDetails: () => this.toggleResultDetails(),
      closeResultDetailsModal: () => this.closeResultDetailsModal(),
      toggleGradeChartModal: () => this.toggleGradeChartModal(),
      closeGradeChartModal: () => this.closeGradeChartModal(),
      changeCalendarMonth: (payload) =>
        this.changeCalendarMonth(Number(payload.offset)),
      showCalendarToday: () => this.showCalendarToday(),
      selectCalendarDate: (payload) => this.selectCalendarDate(payload.date),
      openCalendarMonthPicker: () => this.toggleCalendarMonthMenu(),
      openCalendarYearPicker: () => this.toggleCalendarYearMenu(),
      openCalendarDatePicker: () =>
        this.openCalendarPicker("date", "Гузариш ба сана"),
      closeCalendarPicker: () => this.closeCalendarPicker(),
      selectCalendarYear: (payload) => this.selectCalendarYear(payload.year),
      selectCalendarMonth: (payload) => this.selectCalendarMonth(payload.month),
      openLessonsEditor: (payload) => this.openLessonsEditor(payload),
      closeLessonsEditor: () => this.closeLessonsEditor(),
      selectLessonsSchool: (payload) =>
        this.selectLessonsSchool(payload.school),
      editLesson: (payload) => this.openLessonsEditor(payload),
      deleteLesson: (payload) => this.deleteLesson(payload.id),
      editProfile: () => this.showSubView("more-profile-view"),
      goToProfile: () => this.showSubView("more-profile-view"),
      saveSetupProfile: () => this.saveSetupProfile(),
      showSettings: () => this.showSubView("more-settings-view"),
      showDeveloper: () => this.showSubView("more-developer-view"),
      showMoreProfile: () => this.showSubView("more-profile-view"),
      showMoreShortcuts: () => this.showSubView("more-shortcuts-view"),
      showMoreAbout: () => this.showSubView("more-about-view"),
      showAppUpdate: () => this.showAppUpdate(),
      showInstallPwa: () => this.showSubView("more-install-view"),
      checkAppUpdate: () => this.checkAppUpdate(),
      applyAppUpdate: () => this.applyAppUpdate(),
      deferAppUpdate: () => this.deferAppUpdate(),
      hideSubviews: () => this.showSubView("more-home-view"),
      showLogoutConfirm: () => this.showLogoutConfirm(),
      showBackupModal: () => this.showBackupModal(),
      showLogoutBackup: () => this.showLogoutBackup(),
      closeBackupExportModal: () => this.closeBackupExportModal(),
      downloadBackup: () => this.downloadBackup(),
      showRestoreModal: () => this.showRestoreModal(),
      closeBackupRestoreModal: () => this.closeBackupRestoreModal(),
      confirmBackupRestore: () => this.confirmBackupRestore(),
      toggleProfileMenu: () =>
        this.setProfileMenuOpen(qs("profileMenuPanel")?.hidden ?? true),
      closeProfileMenu: () => this.setProfileMenuOpen(false),
      openProfileNameModal: () => this.openProfileNameModal(),
      closeProfileNameModal: () => this.closeProfileNameModal(),
      saveProfileName: () => this.saveProfileName(),
      addProfileSchoolRow: () => this.addProfileSchoolRow(),
      cancelSchoolDelete: () => this.cancelSchoolDelete(),
      confirmSchoolDelete: () => this.confirmSchoolDelete(),
      showLogoutFinalConfirm: () => this.showLogoutFinalConfirm(),
      cancelLogout: () => this.closeLogoutModal(),
      cancelLogoutFinal: () => this.closeLogoutFinalModal(),
      scrollToShortcuts: () => this.showSubView("more-shortcuts-view"),
      shareApp: () => this.shareApp(),
      closeShareModal: () => this.closeShareModal(),
      copyShareLink: () => this.copyShareLink(),
      sendShareLink: () => this.sendShareLink(),
      installPwa: () => this.installPwa(),
      installPwaNow: () => this.installPwa(),
      navigateMobileMore: (payload) =>
        this.navigateFromMobileMore(payload?.targetTab),
      openTaskModal: (payload) => this.openTaskModal(payload?.taskId || null),
      openTaskEdit: (payload) => this.openTaskModal(payload?.taskId || null),
      closeTaskModal: () => this.closeTaskModal(),
      toggleTask: (payload) => this.toggleTask(payload?.taskId),
      restoreTask: (payload) => this.restoreTask(payload?.taskId),
      requestDeleteTask: (payload) =>
        this.requestDeleteTask(payload?.taskId),
      requestPurgeTask: (payload) =>
        this.requestPurgeTask(payload?.taskId),
      confirmTaskDelete: () => this.confirmTaskDelete(),
      cancelTaskDelete: () => this.cancelTaskDelete(),
      changeTaskRetention: (payload) =>
        this.setTaskRetention(payload?.taskRetention),
      tasksFilter: (payload) => this.setTaskFilter(payload?.filter),
      openNotification: (payload) =>
        this.openNotificationDetail(payload?.notifId),
      closeNotification: () => this.closeNotificationDetail(),
      deleteNotification: (payload) =>
        this.deleteNotification(payload?.notifId),
      runNotificationAction: (payload) =>
        this.runNotificationAction(payload?.notifId),
      openNoteModal: (payload) => this.openNoteEntry(payload?.noteId),
      closeNoteModal: () => this.closeNoteModal(),
      saveNote: () => this.saveNote(),
      deleteNote: () => this.deleteNote(),
      showDeleteConfirm: () => this.showDeleteConfirm(),
      cancelDeleteNote: () => this.cancelDeleteNote(),
      confirmDeleteNote: () => this.confirmDeleteNote(),
      editSelectedNote: () => this.startInlineNoteEdit(),
      saveSelectedNoteEdit: () => this.saveSelectedNoteEdit(),
      clearSelectedNote: () => this.requestClearSelectedNote(),
      deleteSelectedNote: () => {
        this.activeNoteId = this.selectedNoteId;
        this.showDeleteConfirm();
      },
    };

    actions[name]?.(payload);
  },

  save() {
    const savePromise = saveState({
      grades: this.grades,
      settings: this.settings,
      pct: this.pct,
      info: {
        pupil: clean(qs("modalPupilInput")?.value || ""),
        subject: clean(qs("modalSubjectInput")?.value || ""),
        grade: clean(qs("modalGradeInput")?.value || ""),
      },
      profile: this.profile,
      notes: this.notes,
      lessons: this.lessons,
      notifications: this.notifications,
      tasks: this.tasks,
    }).catch((error) => {
      console.error("Could not save app state.", error);
      if (!this.storageWarningShown) {
        this.storageWarningShown = true;
        this.toast.show(
          "Маълумот сабт нашуд. Дастрасии хотираи браузерро санҷед ва дубора кӯшиш кунед.",
          7000,
        );
      }
      return null;
    });
    this.updateProfileUI(this.profile);
    return savePromise;
  },

  tone(freq, type = "sine", duration = 0.08, force = false) {
    if (!this.settings.sound && !force) return;

    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      this.audioCtx = this.audioCtx || new AudioContextClass();

      const oscillator = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.value = freq;
      gain.gain.value = 0.045;
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.audioCtx.currentTime + duration,
      );

      oscillator.connect(gain);
      gain.connect(this.audioCtx.destination);
      oscillator.start();
      oscillator.stop(this.audioCtx.currentTime + duration);
    } catch {}
  },

  vibrate(ms = 60) {
    try {
      if (
        this.settings.vibration !== false &&
        navigator &&
        typeof navigator.vibrate === "function"
      ) {
        navigator.vibrate(Math.round(ms * 1.2));
      }
    } catch (e) {
      // ignore
    }
  },
};

whenReady(() => {
  void routeReady
    .then(({ page, state }) => (page === "app" ? app.init(state) : undefined))
    .catch((error) => {
      console.error("Could not initialize the app.", error);
      app.toast.show(
        "Маълумоти барномаро кушода натавонистем. Маълумоти мавҷуда пок нашудааст; дастрасии хотираи браузерро санҷед ва саҳифаро аз нав кушоед.",
        9000,
      );
    });
});

/*
  Copyright (c) 2026 Abdughafur Khujzoda.
  Licensed under the MIT License.
*/

// THE END
// Created by Abdughafur - Believe GOD
