/* modal.js */
import { clean } from "../utils/helpers.js";

const OPEN_MODAL_SELECTOR = [
  ".modal-backdrop.open",
  ".note-modal-backdrop.open",
  ".avatar-picker-backdrop.open",
  ".developer-photo-lightbox.open",
  '[role="dialog"][aria-modal="true"].open',
].join(", ");
const FOCUSABLE_MODAL_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
let modalInteractionLockBound = false;

function getOpenModals() {
  return Array.from(document.querySelectorAll(OPEN_MODAL_SELECTOR));
}

function getTopmostOpenModal() {
  return getOpenModals().reduce((topmost, modal) => {
    if (!topmost) return modal;

    const modalZIndex = Number.parseInt(
      window.getComputedStyle(modal).zIndex,
      10,
    ) || 0;
    const topmostZIndex = Number.parseInt(
      window.getComputedStyle(topmost).zIndex,
      10,
    ) || 0;
    return modalZIndex >= topmostZIndex ? modal : topmost;
  }, null);
}

export function hasOpenModal() {
  return Boolean(getTopmostOpenModal());
}

export function isInsideOpenModal(target) {
  return Boolean(getTopmostOpenModal()?.contains(target));
}

function focusableElements(modal) {
  return Array.from(modal.querySelectorAll(FOCUSABLE_MODAL_SELECTOR)).filter(
    (element) =>
      !element.hidden &&
      element.getClientRects().length > 0 &&
      !element.closest("[hidden], [aria-hidden='true']"),
  );
}

function focusModal(modal, last = false) {
  const elements = focusableElements(modal);
  const target = elements.length
    ? elements[last ? elements.length - 1 : 0]
    : modal;
  if (target === modal && !modal.hasAttribute("tabindex")) {
    modal.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

export function bindModalInteractionLock() {
  if (modalInteractionLockBound || !document.body) return;
  modalInteractionLockBound = true;

  const syncModalState = () => {
    const modalOpen = hasOpenModal();
    document.documentElement.classList.toggle("modal-open", modalOpen);
    document.body.classList.toggle("modal-open", modalOpen);

    const topmostModal = getTopmostOpenModal();
    if (topmostModal && !topmostModal.contains(document.activeElement)) {
      focusModal(topmostModal);
    }
  };

  const preventOutsideInteraction = (event) => {
    const topmostModal = getTopmostOpenModal();
    if (!topmostModal || topmostModal.contains(event.target)) return;
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
  };

  const preventBackgroundScroll = (event) => {
    const topmostModal = getTopmostOpenModal();
    if (!topmostModal) return;
    const scrollContainer = event.target.closest?.(
      ".ios-modal, .note-modal-body",
    );
    if (scrollContainer && topmostModal.contains(scrollContainer)) return;
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
  };

  const trapModalKeyboard = (event) => {
    const topmostModal = getTopmostOpenModal();
    if (!topmostModal || event.key === "Escape") return;

    if (event.key === "Tab") {
      const elements = focusableElements(topmostModal);
      if (!elements.length) {
        event.preventDefault();
        focusModal(topmostModal);
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !topmostModal.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !topmostModal.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
      return;
    }

    if (!topmostModal.contains(event.target)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  const keepFocusInModal = (event) => {
    const topmostModal = getTopmostOpenModal();
    if (!topmostModal || topmostModal.contains(event.target)) return;
    focusModal(topmostModal);
    event.stopImmediatePropagation();
  };

  document.addEventListener("pointerdown", preventOutsideInteraction, true);
  document.addEventListener("click", preventOutsideInteraction, true);
  document.addEventListener("contextmenu", preventOutsideInteraction, true);
  document.addEventListener("wheel", preventBackgroundScroll, {
    capture: true,
    passive: false,
  });
  document.addEventListener("touchmove", preventBackgroundScroll, {
    capture: true,
    passive: false,
  });
  document.addEventListener("keydown", trapModalKeyboard, true);
  document.addEventListener("focusin", keepFocusInModal, true);
  document.addEventListener("keydown", (event) => {
    if (hasOpenModal() && event.key !== "Escape") {
      event.stopImmediatePropagation();
    }
  });

  const observer = new MutationObserver(syncModalState);
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true,
  });
  syncModalState();
}

export function openInfoModal(modal, pupilInput, subjectInput) {
  if (!modal) return;

  modal.classList.add("open");

  const pupil = clean(pupilInput?.value || "");
  const focusTarget = pupil ? subjectInput : pupilInput;

  setTimeout(() => focusTarget?.focus(), 80);
}

export function closeInfoModal(modal) {
  modal?.classList.remove("open");
}

let anniversaryModalBound = false;

function isAnniversaryPeriod() {
  const now = new Date();
  return (
    now.getFullYear() === 2026 &&
    now.getMonth() === 11 &&
    now.getDate() >= 20 &&
    now.getDate() <= 31
  );
}

export function initAnniversaryBadge() {
  if (!isAnniversaryPeriod()) return;
  document.querySelector(".splash-anniversary")?.removeAttribute("hidden");
}

export function initAnniversaryModal(delay = 0) {
  if (anniversaryModalBound) return;

  const modal = document.getElementById("anniversaryModal");
  if (!modal) return;

  if (!isAnniversaryPeriod()) return;

  anniversaryModalBound = true;

  let alreadyShown = false;
  try {
    alreadyShown = sessionStorage.getItem("quarter-anniversary-2026") === "seen";
  } catch (error) {
    console.warn("Anniversary modal session state is unavailable.", error);
  }
  if (alreadyShown) return;

  const closeButton = modal.querySelector(".anniversary-modal-close");
  let previousFocus = null;
  let escapeHandler = null;

  const close = () => {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (escapeHandler) {
      document.removeEventListener("keydown", escapeHandler, true);
    }
    const target = previousFocus?.isConnected ? previousFocus : document.body;
    target.focus?.({ preventScroll: true });
  };

  closeButton?.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });

  window.setTimeout(() => {
    if (modal.classList.contains("open")) return;
    previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    try {
      sessionStorage.setItem("quarter-anniversary-2026", "seen");
    } catch (error) {
      console.warn("Could not save anniversary modal session state.", error);
    }

    closeButton?.focus({ preventScroll: true });
    escapeHandler = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    document.addEventListener("keydown", escapeHandler, true);
  }, Math.max(0, delay));
}
// Created by Abdughafur - Believe GOD
