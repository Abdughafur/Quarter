/* login.js */
/* Created by Abdughafur - ЧОРЯК v4.6D */
import { clean, qs, setInputValue } from "../utils/helpers.js";
import { routeReady } from "./entry.js?v=4.6D";
import {
  saveState,
  loadState,
  DEFAULT_PROFILE,
  restoreBackupData,
} from "./storage.js";
import { readBackupFile } from "./backup.js";
import { bindAvatarPicker } from "../ui/avatar-picker.js";
import { bindModalInteractionLock } from "../ui/modal.js";
import { Toast } from "../ui/toast.js";

const SCHOOL_INPUT_IDS = [
  "profileSchoolInput",
  "profileSchool2Input",
  "profileSchool3Input",
  "profileSchool4Input",
  "profileSchool5Input",
];

async function saveProfile(profile) {
  const state = await loadState();
  return saveState({
    grades: state.grades,
    settings: {
      ...state.settings,
      theme: window.loginSelectedTheme || state.settings.theme || "light",
    },
    pct: state.pct,
    info: state.info,
    profile,
    notes: state.notes,
    lessons: state.lessons,
    notifications: state.notifications,
    tasks: state.tasks,
  });
}

function cleanSchoolNumber(value) {
  const school = String(value || "").replace(/\D/g, "").slice(0, 4);
  return school && Number(school) > 0 ? school : "";
}

function schoolsAreEqual(a, b) {
  return Boolean(a) && Boolean(b) && Number(a) === Number(b);
}

function bindSchoolNumberInput(id) {
  qs(id)?.addEventListener("input", (event) => {
    event.target.value = cleanSchoolNumber(event.target.value);
  });
}

const LOGIN_DRAFT_KEY = "quarter-login-profile-draft";

function readLoginDraft() {
  try {
    return JSON.parse(sessionStorage.getItem(LOGIN_DRAFT_KEY) || "null") || {};
  } catch {
    return {};
  }
}

function writeLoginDraft(patch = {}) {
  const draft = { ...readLoginDraft(), ...patch };
  try {
    sessionStorage.setItem(LOGIN_DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    console.warn("Could not persist the login form draft.", error);
  }
  return draft;
}

function normalizeNameValue(value) {
  const letters = String(value || "")
    .replace(/[^\p{L}\p{M}]/gu, "")
    .slice(0, 32);
  if (!letters) return "";
  return (
    letters[0].toLocaleUpperCase("tg") +
    letters.slice(1).toLocaleLowerCase("tg")
  );
}

function sanitizeLettersOnly(event) {
  const input = event.target;
  if (!input) return;
  input.value = normalizeNameValue(input.value);
  writeLoginDraft({
    name: qs("profileNameInput")?.value || "",
    surname: qs("profileSurnameInput")?.value || "",
  });
}

function splitGraphemes(text) {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    return Array.from(
      new Intl.Segmenter("tg", { granularity: "grapheme" }).segment(text),
      (part) => part.segment,
    );
  }
  return Array.from(text);
}

function getHeadingAriaText(heading) {
  const clone = heading.cloneNode(true);
  clone.querySelectorAll("br").forEach((br) => br.replaceWith(" "));
  return (clone.textContent || "").replace(/\s+/g, " ").trim();
}

function createHeadingTypewriter() {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activeSessions = new Map();

  const createRestSpan = (text) => {
    const span = document.createElement("span");
    span.className = "login-type-rest";
    span.setAttribute("aria-hidden", "true");
    span.textContent = text;
    return span;
  };

  const createCaretSpan = () => {
    const span = document.createElement("span");
    span.className = "login-type-caret";
    span.setAttribute("aria-hidden", "true");
    return span;
  };

  const replaceSlot = (slot, nodes) => {
    if (
      nodes.length === slot.mounted.length &&
      nodes.every((node, index) => node === slot.mounted[index])
    ) {
      return;
    }
    const first = slot.mounted[0];
    const parent = first?.parentNode;
    if (!parent) return;
    const fragment = document.createDocumentFragment();
    nodes.forEach((node) => fragment.appendChild(node));
    parent.insertBefore(fragment, first);
    slot.mounted.forEach((node) => node.remove());
    slot.mounted = nodes;
  };

  const restoreHeading = (heading) => {
    if (!heading) return;
    const session = activeSessions.get(heading);
    if (!session) return;
    if (session.timer) window.clearTimeout(session.timer);
    if (session.caretTimer) window.clearTimeout(session.caretTimer);
    session.slots.forEach((slot) => {
      slot.originalNode.nodeValue = slot.fullText;
      replaceSlot(slot, [slot.originalNode]);
    });
    if (session.hadAriaLabel) {
      heading.setAttribute("aria-label", session.prevAriaLabel);
    } else {
      heading.removeAttribute("aria-label");
    }
    activeSessions.delete(heading);
  };

  const cancel = (section) => {
    const heading = section?.querySelector(":scope > h1");
    restoreHeading(heading);
  };

  const play = (section) => {
    const heading = section?.querySelector(":scope > h1");
    if (!heading || section.hidden) return;
    restoreHeading(heading);
    if (prefersReducedMotion) return;

    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const slots = [];
    let current = walker.nextNode();
    while (current) {
      const fullText = current.nodeValue || "";
      if (fullText.length > 0) {
        slots.push({
          originalNode: current,
          fullText,
          chars: splitGraphemes(fullText),
          mounted: [current],
        });
      }
      current = walker.nextNode();
    }

    const totalChars = slots.reduce((sum, slot) => sum + slot.chars.length, 0);
    const totalVisible = slots.reduce(
      (sum, slot) =>
        sum + slot.chars.filter((char) => !/\s/u.test(char)).length,
      0,
    );
    if (!totalChars || !totalVisible) return;

    const charDelay = Math.max(
      14,
      Math.min(34, Math.round(1350 / totalVisible)),
    );
    const hadAriaLabel = heading.hasAttribute("aria-label");
    const prevAriaLabel = heading.getAttribute("aria-label") || "";
    heading.setAttribute("aria-label", getHeadingAriaText(heading));

    slots.forEach((slot) => {
      replaceSlot(slot, [createRestSpan(slot.fullText)]);
    });

    const session = {
      slots,
      timer: 0,
      caretTimer: 0,
      hadAriaLabel,
      prevAriaLabel,
    };
    activeSessions.set(heading, session);

    let slotIndex = 0;
    let charIndex = 0;
    let revealed = 0;

    const tick = () => {
      if (activeSessions.get(heading) !== session) return;

      while (
        slotIndex < slots.length &&
        charIndex >= slots[slotIndex].chars.length
      ) {
        replaceSlot(slots[slotIndex], [slots[slotIndex].originalNode]);
        slotIndex += 1;
        charIndex = 0;
      }

      if (slotIndex >= slots.length) return;

      const slot = slots[slotIndex];
      charIndex += 1;
      revealed += 1;

      const ch = slot.chars[charIndex - 1];
      const head = slot.chars.slice(0, charIndex).join("");
      const tail = slot.chars.slice(charIndex).join("");
      const caret = createCaretSpan();
      const isDone = revealed >= totalChars;
      if (isDone) caret.classList.add("is-done");

      const nextNodes = [];
      if (head) nextNodes.push(document.createTextNode(head));
      nextNodes.push(caret);
      if (tail) nextNodes.push(createRestSpan(tail));
      replaceSlot(slot, nextNodes);

      if (isDone) {
        session.caretTimer = window.setTimeout(
          () => restoreHeading(heading),
          480,
        );
        return;
      }

      let delay = /\s/u.test(ch) ? 0 : charDelay;
      if (ch === "." || ch === "?" || ch === "!") {
        delay += 45;
      }
      session.timer = window.setTimeout(tick, delay);
    };

    const initialCaret = createCaretSpan();
    const firstSlot = slots[0];
    replaceSlot(firstSlot, [initialCaret, createRestSpan(firstSlot.fullText)]);
    session.timer = window.setTimeout(tick, 80);
  };

  return { play, cancel };
}

async function init(initialState) {
  const headingTypewriter = createHeadingTypewriter();
  const initialRestore =
    new URLSearchParams(window.location.search).get("restore") === "1";
  const initialDraft = readLoginDraft();
  const initialWelcome = qs("loginWelcome");
  let welcomeStarted = false;
  if (!initialRestore && !initialDraft.step && initialWelcome && !initialWelcome.hidden) {
    headingTypewriter.play(initialWelcome);
    welcomeStarted = true;
  }

  bindModalInteractionLock();
  const profile = initialState.profile || DEFAULT_PROFILE;
  const loginDraft = readLoginDraft();
  setInputValue(
    "profileNameInput",
    normalizeNameValue(loginDraft.name || profile.name || ""),
  );
  setInputValue(
    "profileSurnameInput",
    normalizeNameValue(loginDraft.surname || profile.surname || ""),
  );
  const schools = Array.isArray(profile.schools)
    ? profile.schools
    : [profile.school, profile.school2, profile.school3];
  SCHOOL_INPUT_IDS.forEach((id, index) => {
    setInputValue(
      id,
      loginDraft.schools?.[index] || schools[index] || "",
    );
  });

  const avatarImg = qs("profileAvatarPreview");
  const avatarFallback = qs("profileAvatarPreviewFallback");
  const toast = new Toast();

  const hasDraftAvatar = Object.prototype.hasOwnProperty.call(
    loginDraft,
    "avatar",
  );
  const draftAvatar = hasDraftAvatar ? loginDraft.avatar : profile.avatar;
  profile.avatar = draftAvatar || "";
  if (profile.avatar && avatarImg) {
    avatarImg.src = profile.avatar;
    avatarImg.style.display = "block";
    if (avatarFallback) avatarFallback.style.display = "none";
  }

  const clearSelectedAvatar = () => {
    profile.avatar = "";
    writeLoginDraft({ avatar: "" });
    const avatarInput = qs("profileAvatarInput");
    if (avatarInput) avatarInput.value = "";
    if (avatarImg) {
      avatarImg.removeAttribute("src");
      avatarImg.style.display = "none";
    }
    if (avatarFallback) avatarFallback.style.display = "";
  };

  function showNotice(message, type = "error") {
    toast.show(message, type === "success" ? 1600 : 3500);
  }

  let pendingBackupData = null;
  const restoreModal = qs("loginRestoreModal");
  const restoreFileInput = qs("loginRestoreFileInput");
  const restoreStatus = qs("loginRestoreStatus");
  const restoreButton = qs("confirmLoginRestore");
  const restoreFileName = qs("loginRestoreFileName");
  const welcome = qs("loginWelcome");
  const themeSetup = qs("loginTheme");
  const themeLight = qs("loginThemeLight");
  const themeDark = qs("loginThemeDark");
  const backupSetup = qs("loginBackup");
  const profileNameStep = qs("loginProfileName");
  const profileSurnameStep = qs("loginProfileSurname");
  const profileAvatarStep = qs("loginProfileAvatar");
  const profileSchoolStep = qs("loginProfileSchool");
  const profileOtherSchoolStep = qs("loginProfileOtherSchool");
  const profileSecondSchoolStep = qs("loginProfileSecondSchool");
  const profileConfirmStep = qs("loginProfileConfirm");
  const profileFullName = qs("loginProfileFullName");
  const profileAvatarName = qs("loginProfileAvatarName");
  const profileOtherSchoolName = qs("loginProfileOtherSchoolName");
  const profileConfirmName = qs("loginProfileConfirmName");
  const confirmAvatarImage = qs("loginConfirmAvatarImage");
  const confirmAvatarFallback = qs("loginConfirmAvatarFallback");
  const profileNameInput = qs("profileNameInput");
  const profileSurnameInput = qs("profileSurnameInput");
  const draft = readLoginDraft();

  const showProfileStep = (step) => {
    [
      profileNameStep,
      profileSurnameStep,
      profileAvatarStep,
      profileSchoolStep,
      profileOtherSchoolStep,
      profileSecondSchoolStep,
      profileConfirmStep,
    ].forEach((section) => {
      if (section) section.hidden = section !== step;
    });
    if (step?.id) {
      writeLoginDraft({ step: step.id });
    }
  };
  const updateProfileFullName = () => {
    [
      profileSchoolStep,
      profileAvatarStep,
      profileOtherSchoolStep,
      profileConfirmStep,
    ].forEach((section) => headingTypewriter.cancel(section));
    const name = clean(profileNameInput?.value || "");
    const surname = clean(profileSurnameInput?.value || "");
    const fullName = [name, surname].filter(Boolean).join(" ");
    if (profileFullName) {
      profileFullName.textContent = fullName || "Ному насаб";
    }
    if (profileAvatarName) profileAvatarName.textContent = fullName || "Ному насаб";
    if (profileOtherSchoolName) profileOtherSchoolName.textContent = fullName || "Ному насаб";
    if (profileConfirmName) profileConfirmName.textContent = fullName || "Ному насаб";
  };
  const updateProfileConfirm = () => {
    updateProfileFullName();
    if (confirmAvatarImage) {
      if (profile.avatar) {
        confirmAvatarImage.src = profile.avatar;
        confirmAvatarImage.style.display = "block";
        if (confirmAvatarFallback) confirmAvatarFallback.style.display = "none";
      } else {
        confirmAvatarImage.src = "assets/images/minai/smile.webp";
        confirmAvatarImage.style.display = "block";
        if (confirmAvatarFallback) confirmAvatarFallback.style.display = "none";
      }
    }
  };

  const MAX_SCHOOLS = SCHOOL_INPUT_IDS.length;
  const readSchoolSlots = () =>
    SCHOOL_INPUT_IDS.map((id) => cleanSchoolNumber(qs(id)?.value));
  const getAdditionalSchoolInput = () => qs("profileAdditionalSchoolInput");
  let additionalSchoolIndex = -1;

  const prepareAdditionalSchoolStep = () => {
    const slots = readSchoolSlots();
    const nextIndex = slots.findIndex(
      (value, index) => index > 0 && !value,
    );
    if (nextIndex === -1) {
      additionalSchoolIndex = -1;
      return false;
    }
    additionalSchoolIndex = nextIndex;
    const input = getAdditionalSchoolInput();
    if (input) input.value = slots[nextIndex] || "";
    return true;
  };

  const clearAdditionalSchoolDraftSlot = () => {
    if (additionalSchoolIndex > 0) {
      const slot = qs(SCHOOL_INPUT_IDS[additionalSchoolIndex]);
      if (slot) slot.value = "";
    }
    const input = getAdditionalSchoolInput();
    if (input) input.value = "";
    additionalSchoolIndex = -1;
    writeLoginDraft({ schools: readSchoolSlots() });
  };

  const openAdditionalSchoolStep = () => {
    if (!prepareAdditionalSchoolStep()) {
      showNotice("Шумо метавонед то 5 мактаб илова кунед.", "error");
      updateProfileConfirm();
      showProfileStep(profileConfirmStep);
      return;
    }
    showProfileStep(profileSecondSchoolStep);
    getAdditionalSchoolInput()?.focus();
  };

  const draftProfileStep = {
    loginProfileName: profileNameStep,
    loginProfileSurname: profileSurnameStep,
    loginProfileAvatar: profileAvatarStep,
    loginProfileSchool: profileSchoolStep,
    loginProfileOtherSchool: profileOtherSchoolStep,
    loginProfileSecondSchool: profileSecondSchoolStep,
    loginProfileConfirm: profileConfirmStep,
  }[draft.step];
  if (draftProfileStep && !new URLSearchParams(window.location.search).has("restore")) {
    if (welcome) welcome.hidden = true;
    if (themeSetup) themeSetup.hidden = true;
    if (backupSetup) backupSetup.hidden = true;
    updateProfileFullName();
    updateProfileConfirm();
    if (draftProfileStep === profileSecondSchoolStep) {
      if (prepareAdditionalSchoolStep()) {
        showProfileStep(profileSecondSchoolStep);
      } else {
        showProfileStep(profileConfirmStep);
      }
    } else {
      showProfileStep(draftProfileStep);
    }
  }

  const closeRestoreModal = () => {
    restoreModal?.classList.remove("open");
    if (restoreModal) restoreModal.hidden = true;
    if (backupSetup) backupSetup.hidden = false;
    pendingBackupData = null;
  };

  qs("loginContinueButton")?.addEventListener("click", () => {
    if (welcome) welcome.hidden = true;
    if (themeSetup) themeSetup.hidden = false;
  });
  qs("loginThemeBackButton")?.addEventListener("click", () => {
    if (themeSetup) themeSetup.hidden = true;
    if (welcome) welcome.hidden = false;
  });
  qs("loginThemeContinueButton")?.addEventListener("click", () => {
    if (themeSetup) themeSetup.hidden = true;
    if (backupSetup) backupSetup.hidden = false;
  });
  qs("loginBackupBackButton")?.addEventListener("click", () => {
    if (backupSetup) backupSetup.hidden = true;
    if (themeSetup) themeSetup.hidden = false;
  });
  qs("loginBackupNoButton")?.addEventListener("click", () => {
    if (backupSetup) backupSetup.hidden = true;
    showProfileStep(profileNameStep);
  });
  qs("loginBackupYesButton")?.addEventListener("click", () => {
    if (backupSetup) backupSetup.hidden = true;
    if (restoreModal) {
      restoreModal.hidden = false;
    }
  });
  [themeLight, themeDark].forEach((option) => {
    option?.addEventListener("change", () => {
      if (!option.checked) return;
      const theme = option.value;
      document.body.dataset.theme = theme;
      document.querySelector(".login-theme")?.setAttribute("data-theme", theme);
      window.loginSelectedTheme = theme;
    });
  });

  qs("loginNameContinueButton")?.addEventListener("click", () => {
    if (!clean(profileNameInput?.value || "")) {
      showNotice("Лутфан номро ворид кунед.", "error");
      profileNameInput?.focus();
      return;
    }
    showProfileStep(profileSurnameStep);
  });
  qs("loginNameBackButton")?.addEventListener("click", () => {
    showProfileStep(null);
    if (backupSetup) backupSetup.hidden = false;
  });
  qs("loginSurnameContinueButton")?.addEventListener("click", () => {
    if (!clean(profileSurnameInput?.value || "")) {
      showNotice("Лутфан насабро ворид кунед.", "error");
      profileSurnameInput?.focus();
      return;
    }
    updateProfileFullName();
    showProfileStep(profileAvatarStep);
  });
  qs("loginSurnameBackButton")?.addEventListener("click", () => {
    showProfileStep(profileNameStep);
  });
  qs("loginAvatarSkipButton")?.addEventListener("click", () => {
    clearSelectedAvatar();
    updateProfileFullName();
    updateProfileConfirm();
    showProfileStep(profileSchoolStep);
  });
  qs("loginAvatarContinueButton")?.addEventListener("click", () => {
    updateProfileFullName();
    updateProfileConfirm();
    showProfileStep(profileSchoolStep);
  });
  qs("loginAvatarBackButton")?.addEventListener("click", () => {
    showProfileStep(profileSurnameStep);
  });
  qs("loginSchoolBackButton")?.addEventListener("click", () => {
    showProfileStep(profileAvatarStep);
  });
  qs("loginConfirmBackButton")?.addEventListener("click", () => {
    showProfileStep(profileOtherSchoolStep);
  });
  qs("loginSchoolContinueButton")?.addEventListener("click", () => {
    const primaryInput = qs("profileSchoolInput");
    const school = cleanSchoolNumber(primaryInput?.value);
    if (!school) {
      showNotice("Лутфан рақами мактабро ворид кунед.", "error");
      primaryInput?.focus();
      return;
    }
    const duplicateAdditional = readSchoolSlots().some(
      (value, index) => index > 0 && schoolsAreEqual(value, school),
    );
    if (duplicateAdditional) {
      showNotice(
        "Ин рақами мактаб аллакай илова шудааст. Рақами дигарро ворид кунед.",
        "error",
      );
      primaryInput?.focus();
      return;
    }
    if (primaryInput) primaryInput.value = school;
    writeLoginDraft({ schools: readSchoolSlots() });
    updateProfileFullName();
    showProfileStep(profileOtherSchoolStep);
  });
  qs("loginOtherSchoolBackButton")?.addEventListener("click", () => {
    showProfileStep(profileSchoolStep);
  });
  qs("loginOtherSchoolNoButton")?.addEventListener("click", () => {
    updateProfileConfirm();
    showProfileStep(profileConfirmStep);
  });
  qs("loginOtherSchoolYesButton")?.addEventListener("click", () => {
    openAdditionalSchoolStep();
  });
  qs("loginSecondSchoolBackButton")?.addEventListener("click", () => {
    clearAdditionalSchoolDraftSlot();
    updateProfileConfirm();
    showProfileStep(profileOtherSchoolStep);
  });
  qs("loginSecondSchoolContinueButton")?.addEventListener("click", () => {
    const input = getAdditionalSchoolInput();
    const school = cleanSchoolNumber(input?.value);
    if (!school) {
      showNotice("Лутфан рақами мактабро ворид кунед.", "error");
      input?.focus();
      return;
    }
    let targetIndex = additionalSchoolIndex;
    if (targetIndex <= 0) {
      targetIndex = readSchoolSlots().findIndex(
        (value, index) => index > 0 && !value,
      );
    }
    if (targetIndex <= 0) {
      showNotice("Шумо метавонед то 5 мактаб илова кунед.", "error");
      updateProfileConfirm();
      showProfileStep(profileConfirmStep);
      return;
    }
    const duplicate = readSchoolSlots().some(
      (value, index) => index !== targetIndex && schoolsAreEqual(value, school),
    );
    if (duplicate) {
      showNotice(
        "Ин рақами мактаб аллакай илова шудааст. Рақами дигарро ворид кунед.",
        "error",
      );
      input?.focus();
      return;
    }
    additionalSchoolIndex = targetIndex;
    const targetSlot = qs(SCHOOL_INPUT_IDS[targetIndex]);
    if (targetSlot) targetSlot.value = school;
    if (input) input.value = school;
    writeLoginDraft({ schools: readSchoolSlots() });
    updateProfileFullName();
    updateProfileConfirm();
    const hasEmptySlot = readSchoolSlots().some(
      (value, index) => index > 0 && index < MAX_SCHOOLS && !value,
    );
    if (!hasEmptySlot) {
      showNotice("Шумо метавонед то 5 мактаб илова кунед.", "success");
      additionalSchoolIndex = -1;
      showProfileStep(profileConfirmStep);
      return;
    }
    additionalSchoolIndex = -1;
    showProfileStep(profileOtherSchoolStep);
  });
  document.querySelector(".login-avatar-actions [data-avatar-picker-trigger]")?.addEventListener("click", () => {
    qs("profileAvatarView")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  profileNameInput?.addEventListener("input", updateProfileFullName);
  profileSurnameInput?.addEventListener("input", updateProfileFullName);
  qs("cancelLoginRestore")?.addEventListener("click", closeRestoreModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && restoreModal && !restoreModal.hidden) {
      closeRestoreModal();
    }
  });
  if (new URLSearchParams(window.location.search).get("restore") === "1") {
    if (restoreModal) {
      if (welcome) welcome.hidden = true;
      if (themeSetup) themeSetup.hidden = true;
      if (backupSetup) backupSetup.hidden = true;
      restoreModal.hidden = false;
    }
  }

  const loginScreens = Array.from(document.querySelectorAll("main"));
  const screenVisibility = new Map(
    loginScreens.map((section) => [section, !section.hidden]),
  );
  const screenObserver = new MutationObserver(() => {
    loginScreens.forEach((section) => {
      const isVisible = !section.hidden;
      const wasVisible = screenVisibility.get(section);
      if (isVisible === wasVisible) return;
      screenVisibility.set(section, isVisible);
      if (isVisible) {
        headingTypewriter.play(section);
      } else {
        headingTypewriter.cancel(section);
      }
    });
  });
  loginScreens.forEach((section) => {
    screenObserver.observe(section, {
      attributes: true,
      attributeFilter: ["hidden"],
    });
    if (!section.hidden && !(section === initialWelcome && welcomeStarted)) {
      headingTypewriter.play(section);
    }
  });
  if (initialWelcome?.hidden) {
    headingTypewriter.cancel(initialWelcome);
  }

  restoreFileInput?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (restoreFileName) {
      restoreFileName.textContent = file?.name || "Дохил кардани нусха";
    }
    pendingBackupData = null;
    if (restoreButton) restoreButton.disabled = true;
    if (!restoreStatus) return;
    restoreStatus.dataset.state = "";
    if (!file) {
      restoreStatus.textContent = "Файли нусха интихоб нашуд.";
      return;
    }
    restoreStatus.textContent = "Нусхаро санҷида истодаем...";

    try {
      const { backup, summary } = await readBackupFile(file);
      if (!summary.hasProfile) {
        throw new Error(
          "Ин нусха профили пурра надорад. Барои ворид шудан нусхаи пурраи барномаро интихоб кунед.",
        );
      }
      pendingBackupData = backup;
      if (restoreButton) restoreButton.disabled = false;
      restoreStatus.dataset.state = "success";
      restoreStatus.textContent =
        `Нусха омода аст: ${summary.grades} баҳо, ${summary.notes} ёддошт` +
        (summary.hasProfile ? ", профил" : "") +
        (summary.hasSettings ? ", танзимот." : ".");
    } catch (error) {
      console.error("Could not read the selected login backup.", error);
      restoreStatus.textContent =
        error.message || "Файли нусхаро хонда натавонистем.";
      restoreStatus.dataset.state = "error";
      showNotice(restoreStatus.textContent);
    }
  });

  restoreButton?.addEventListener("click", async () => {
    if (!pendingBackupData) {
      showNotice("Аввал файли нусхаи эҳтиётиро интихоб кунед.");
      return;
    }
    restoreButton.disabled = true;
    try {
      const result = await restoreBackupData(pendingBackupData, "replace");
      const restoredState = await loadState();
      const restoredProfile = restoredState.profile || DEFAULT_PROFILE;
      setInputValue("profileNameInput", restoredProfile.name || "");
      setInputValue("profileSurnameInput", restoredProfile.surname || "");
      SCHOOL_INPUT_IDS.forEach((id, index) => {
        setInputValue(id, restoredProfile.schools?.[index] || "");
      });
      if (restoredProfile.avatar && avatarImg) {
        avatarImg.src = restoredProfile.avatar;
        avatarImg.style.display = "block";
        if (avatarFallback) avatarFallback.style.display = "none";
      } else {
        if (avatarImg) {
          avatarImg.removeAttribute("src");
          avatarImg.style.display = "none";
        }
        if (avatarFallback) avatarFallback.style.display = "block";
      }

      closeRestoreModal();
      if (
        restoredProfile.name &&
        restoredProfile.surname &&
        restoredProfile.school
      ) {
        showNotice(
          result.indexedDbSaved && result.localBackupSaved
            ? "Маълумот барқарор шуд. Барнома кушода мешавад."
            : "Маълумот барқарор шуд, аммо яке аз роҳҳои нигоҳдорӣ дастрас нест.",
          "success",
        );
        setTimeout(() => window.location.assign("index.html"), 700);
      } else {
        showNotice(
          "Маълумот барқарор шуд. Профилро пур карда, ворид шавед.",
          "success",
        );
      }
    } catch (error) {
      console.error("Could not restore the login backup.", error);
      restoreButton.disabled = false;
      if (restoreStatus) {
        restoreStatus.dataset.state = "error";
        restoreStatus.textContent =
          error.message || "Маълумот барқарор нашуд.";
      }
      showNotice(
        error.message ||
          "Маълумот барқарор нашуд. Маълумоти қаблӣ нигоҳ дошта шудааст.",
      );
    }
  });

  ["profileNameInput", "profileSurnameInput"].forEach((id) => {
    qs(id)?.addEventListener("input", (event) => {
      sanitizeLettersOnly(event);
    });
  });
  SCHOOL_INPUT_IDS.forEach((id) => {
    bindSchoolNumberInput(id);
    qs(id)?.addEventListener("input", () => {
      writeLoginDraft({
        schools: SCHOOL_INPUT_IDS.map((schoolId) =>
          cleanSchoolNumber(qs(schoolId)?.value),
        ),
      });
    });
  });
  bindSchoolNumberInput("profileAdditionalSchoolInput");
  getAdditionalSchoolInput()?.addEventListener("input", () => {
    if (additionalSchoolIndex > 0) {
      const slot = qs(SCHOOL_INPUT_IDS[additionalSchoolIndex]);
      if (slot) {
        slot.value = cleanSchoolNumber(getAdditionalSchoolInput()?.value);
      }
    }
    writeLoginDraft({ schools: readSchoolSlots() });
  });

  const AVATAR_SIZE = 512;
  const centerCropAvatar = (file) =>
    new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        const width0 = image.naturalWidth;
        const height0 = image.naturalHeight;
        if (!width0 || !height0) {
          reject(new Error("Empty image"));
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = AVATAR_SIZE;
        canvas.height = AVATAR_SIZE;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        const scale = Math.max(AVATAR_SIZE / width0, AVATAR_SIZE / height0);
        const width = width0 * scale;
        const height = height0 * scale;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(
          image,
          (AVATAR_SIZE - width) / 2,
          (AVATAR_SIZE - height) / 2,
          width,
          height,
        );
        const webp = canvas.toDataURL("image/webp", 0.9);
        resolve(
          webp.startsWith("data:image/webp")
            ? webp
            : canvas.toDataURL("image/png"),
        );
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Image load failed"));
      };
      image.src = url;
    });

  const applyAvatarFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showNotice(
        "Файли интихоб кардаи шумо дар формати Акс нест. Агар ҳоло ягон акс надоред метавонед бидуни акс профили худро созед ва баъдтар дар дохили барнома акси худро дохил кунед.",
        "error",
      );
      return;
    }
    try {
      const avatar = await centerCropAvatar(file);
      if (avatarImg) {
        avatarImg.src = avatar;
        avatarImg.style.display = "block";
      }
      if (avatarFallback) avatarFallback.style.display = "none";
      profile.avatar = avatar;
      writeLoginDraft({ avatar: profile.avatar });
      updateProfileFullName();
      updateProfileConfirm();
    } catch (error) {
      console.error("Could not process the selected avatar image.", error);
      showNotice(
        "Аксро хонда натавонистем. Лутфан акси дигарро интихоб кунед.",
        "error",
      );
    }
  };

  qs("profileAvatarInput")?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    applyAvatarFile(file);
    event.target.value = "";
  });

  const avatarView = qs("profileAvatarView");
  if (profileAvatarStep) {
    let dragDepth = 0;
    const setDragState = (active) => {
      avatarView?.classList.toggle("is-dragover", active);
    };
    const hasFiles = (event) =>
      Array.from(event.dataTransfer?.types || []).includes("Files");
    profileAvatarStep.addEventListener("dragenter", (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth += 1;
      setDragState(true);
    });
    profileAvatarStep.addEventListener("dragover", (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });
    profileAvatarStep.addEventListener("dragleave", () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) setDragState(false);
    });
    profileAvatarStep.addEventListener("drop", (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth = 0;
      setDragState(false);
      applyAvatarFile(event.dataTransfer?.files?.[0]);
    });
  }

  bindAvatarPicker({
    inputId: "profileAvatarInput",
    triggerSelector: "[data-avatar-picker-trigger]",
    onSelect: (avatar) => {
      if (avatarImg) {
        avatarImg.src = avatar;
        avatarImg.style.display = "block";
      }
      if (avatarFallback) avatarFallback.style.display = "none";
      profile.avatar = avatar;
      writeLoginDraft({ avatar: profile.avatar });
      updateProfileFullName();
      updateProfileConfirm();
    },
  });

  qs("saveProfileButton")?.addEventListener("click", async () => {
    const name = clean(qs("profileNameInput")?.value || "");
    const surname = clean(qs("profileSurnameInput")?.value || "");
    const schoolValues = SCHOOL_INPUT_IDS.map((id) =>
      cleanSchoolNumber(qs(id)?.value),
    );
    const seenSchoolNumbers = new Set();
    const duplicateSchoolIndex = schoolValues.findIndex((school) => {
      if (!school) return false;
      const schoolNumber = Number(school);
      if (seenSchoolNumbers.has(schoolNumber)) return true;
      seenSchoolNumbers.add(schoolNumber);
      return false;
    });
    if (duplicateSchoolIndex !== -1) {
      showNotice("Рақамҳои мактаб набояд такрор шаванд.", "error");
      qs(SCHOOL_INPUT_IDS[duplicateSchoolIndex])?.focus();
      return;
    }

    const schools = schoolValues.filter(Boolean);
    const [school = ""] = schools;

    if (!name || !surname || !school) {
      showNotice(
        "Лутфан ному насаб ва рақами мактабро пурра ворид кунед.",
        "error",
      );
      return;
    }

    if (!qs("privacyAgreementInput")?.checked) {
      showNotice("Барои идома бо сиёсати махфият розӣ шавед.", "error");
      qs("privacyAgreementInput")?.focus();
      return;
    }

    const updatedProfile = {
      ...profile,
      name,
      surname,
      school,
      schools,
    };

    try {
      const result = await saveProfile(updatedProfile);
      try {
        sessionStorage.removeItem(LOGIN_DRAFT_KEY);
      } catch {}
      if (!result.indexedDbSaved) {
        showNotice(
          "Профил дар нусхаи маҳаллии браузер сабт шуд, аммо IndexedDB дастрас нест.",
        );
      } else {
        showNotice("Профил сабт шуд.", "success");
      }
      setTimeout(() => window.location.assign("index.html"), 900);
    } catch (error) {
      console.error("Could not save the profile.", error);
      showNotice(
        "Профил сабт нашуд. Маълумоти қаблӣ нигоҳ дошта шудааст; хотираи браузерро санҷед ва дубора кӯшиш кунед.",
      );
    }
  });
}

void routeReady
  .then(({ page, state }) => (page === "login" ? init(state) : undefined))
  .catch((error) => {
    console.error("Could not initialize the profile form.", error);
    new Toast().show(
      "Маълумоти профилро кушода натавонистем. Маълумоти қаблӣ пок нашудааст; хотираи браузерро санҷед ва саҳифаро аз нав кушоед.",
      9000,
    );
  });

/* Created by Abdughafur - ЧОРЯК v4.6D */
// Created by Abdughafur - Believe GOD
