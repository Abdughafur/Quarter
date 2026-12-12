/* login.js */
/* Created by Abdughafur - ЧОРЯК v4.5.5 (Beta) */
import { clean, qs, setInputValue } from "../utils/helpers.js";
import {
  saveState,
  loadState,
  DEFAULT_PROFILE,
  restoreBackupData,
} from "./storage.js";
import { readBackupFile } from "./backup.js";
import { bindAvatarPicker } from "../ui/avatar-picker.js";
import { bindModalInteractionLock } from "../ui/modal.js?v=4.5.5";
import { Toast } from "../ui/toast.js";

const SCHOOL_INPUT_IDS = [
  "profileSchoolInput",
  "profileSchool2Input",
  "profileSchool3Input",
  "profileSchool4Input",
  "profileSchool5Input",
];

async function loadProfile() {
  const state = await loadState();
  return state.profile || DEFAULT_PROFILE;
}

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
  });
}

function cleanSchoolNumber(value) {
  const school = String(value || "").replace(/\D/g, "").slice(0, 4);
  return school && Number(school) > 0 ? school : "";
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

async function init() {
  bindModalInteractionLock();
  const profile = await loadProfile();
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

  const draftAvatar = loginDraft.avatar || profile.avatar;
  if (draftAvatar) profile.avatar = draftAvatar;
  if (draftAvatar && avatarImg) {
    avatarImg.src = draftAvatar;
    avatarImg.style.display = "block";
    if (avatarFallback) avatarFallback.style.display = "none";
  }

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
    showProfileStep(draftProfileStep);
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
    updateProfileFullName();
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
    const school = cleanSchoolNumber(qs("profileSchoolInput")?.value);
    if (!school) {
      showNotice("Лутфан рақами мактабро ворид кунед.", "error");
      qs("profileSchoolInput")?.focus();
      return;
    }
    updateProfileFullName();
    showProfileStep(profileOtherSchoolStep);
  });
  qs("loginOtherSchoolNoButton")?.addEventListener("click", () => {
    qs("profileSchool2Input").value = "";
    updateProfileConfirm();
    showProfileStep(profileConfirmStep);
  });
  qs("loginOtherSchoolYesButton")?.addEventListener("click", () => {
    showProfileStep(profileSecondSchoolStep);
  });
  qs("loginSecondSchoolBackButton")?.addEventListener("click", () => {
    showProfileStep(profileOtherSchoolStep);
  });
  qs("loginSecondSchoolContinueButton")?.addEventListener("click", () => {
    const secondSchool = cleanSchoolNumber(qs("profileSchool2Input")?.value);
    if (!secondSchool) {
      showNotice("Лутфан рақами мактаби дуюмро ворид кунед.", "error");
      qs("profileSchool2Input")?.focus();
      return;
    }
    updateProfileFullName();
    updateProfileConfirm();
    showProfileStep(profileConfirmStep);
  });
  document.querySelector(".login-avatar-actions [data-avatar-picker-trigger]")?.addEventListener("click", () => {
    qs("profileAvatarView")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  profileNameInput?.addEventListener("input", updateProfileFullName);
  profileSurnameInput?.addEventListener("input", updateProfileFullName);
  qs("cancelLoginRestore")?.addEventListener("click", closeRestoreModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeRestoreModal();
  });
  restoreModal?.addEventListener("click", (event) => {
    if (event.target === restoreModal) closeRestoreModal();
  });
  if (new URLSearchParams(window.location.search).get("restore") === "1") {
    if (restoreModal) {
      if (welcome) welcome.hidden = true;
      if (themeSetup) themeSetup.hidden = true;
      if (backupSetup) backupSetup.hidden = true;
      restoreModal.hidden = false;
    }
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

  qs("profileAvatarInput")?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showNotice(
        "Файли интихоб кардаи шумо дар формати Акс нест. Агар ҳоло ягон акс надоред метавонед бидуни акс профили худро созед ва баъдтар дар дохили барнома акси худро дохил кунед.",
        "error",
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (avatarImg) {
        avatarImg.src = reader.result || "";
        avatarImg.style.display = "block";
      }
      if (avatarFallback) avatarFallback.style.display = "none";
      profile.avatar = reader.result || "";
      writeLoginDraft({ avatar: profile.avatar });
      updateProfileFullName();
      showProfileStep(profileSchoolStep);
    };
    reader.readAsDataURL(file);
  });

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
      showProfileStep(profileSchoolStep);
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

void init().catch((error) => {
  console.error("Could not initialize the profile form.", error);
  new Toast().show(
    "Маълумоти профилро кушода натавонистем. Маълумоти қаблӣ пок нашудааст; хотираи браузерро санҷед ва саҳифаро аз нав кушоед.",
    9000,
  );
});

/* Created by Abdughafur - ЧОРЯК v4.5.5 (Beta) */
// Created by Abdughafur - Believe GOD
