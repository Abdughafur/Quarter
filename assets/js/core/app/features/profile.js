import { bindAvatarPicker } from "../../../ui/avatar-picker.js";
import {
  clean,
  escapeHtml,
  qs,
  setInputValue,
  setText,
} from "../../../utils/helpers.js";

const MAX_EXTRA_SCHOOLS = 4;
const SCHOOL_DAY_LABELS = {
  1: "Душанбе",
  2: "Сешанбе",
  3: "Чоршанбе",
  4: "Панҷшанбе",
  5: "Ҷумъа",
  6: "Шанбе",
  7: "Якшанбе",
};
const TRASH_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18" /><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /></svg>`;

function sanitizeSchoolNumber(value) {
  const digits = String(value || "")
    .replace(/\D/g, "")
    .slice(0, 4);
  return digits && Number(digits) > 0 ? digits : "";
}

function getProfileSchoolsList(profile = {}) {
  const raw = Array.isArray(profile.schools) && profile.schools.length
    ? profile.schools
    : [
        profile.school,
        profile.school2,
        profile.school3,
        profile.school4,
        profile.school5,
      ];
  const seen = new Set();
  return raw
    .map(sanitizeSchoolNumber)
    .filter((num) => {
      if (!num || seen.has(Number(num))) return false;
      seen.add(Number(num));
      return true;
    })
    .slice(0, 1 + MAX_EXTRA_SCHOOLS);
}

function setFieldInvalid(input, invalid) {
  if (!input) return;
  input.classList.toggle("is-invalid", Boolean(invalid));
  if (invalid) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

export const profileFeature = {
  bindProfile() {
    ["profileEditNameInput", "profileEditSurnameInput"].forEach((fieldId) => {
      const input = qs(fieldId);
      input?.addEventListener("input", (event) => {
        this.sanitizeLettersOnly(event);
        const value = clean(event.target.value || "");
        if (value) event.target.dataset.wasFilled = "true";
        if (!value && event.target.dataset.wasFilled === "true") {
          setFieldInvalid(event.target, true);
        } else if (value) {
          setFieldInvalid(event.target, false);
        }
        this.syncProfileEditError();
      });
      input?.addEventListener("blur", (event) => {
        const value = clean(event.target.value || "");
        setFieldInvalid(event.target, !value);
        this.syncProfileEditError();
      });
    });

    const primarySchoolInput = qs("profileEditSchoolInput");
    primarySchoolInput?.addEventListener("input", (event) => {
      const school = sanitizeSchoolNumber(event.target.value);
      event.target.value = school;
      if (school) event.target.dataset.wasFilled = "true";
      if (!school && event.target.dataset.wasFilled === "true") {
        setFieldInvalid(event.target, true);
      } else if (school) {
        setFieldInvalid(event.target, false);
      }
      this.validateProfileSchoolDuplicates({ silent: true });
      this.syncProfileEditError();
    });
    primarySchoolInput?.addEventListener("blur", (event) => {
      const school = sanitizeSchoolNumber(event.target.value);
      setFieldInvalid(event.target, !school);
      this.validateProfileSchoolDuplicates({ silent: true });
      this.syncProfileEditError();
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("#profileMenu")) {
        this.setProfileMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (qs("schoolDeleteConfirmModal")?.classList.contains("open")) {
        this.cancelSchoolDelete();
        return;
      }
      if (qs("backupExportModal")?.classList.contains("open")) {
        this.closeBackupExportModal();
      }
      if (qs("backupRestoreModal")?.classList.contains("open")) {
        this.closeBackupRestoreModal();
      }
      if (!qs("profileMenuPanel")?.hidden) {
        this.setProfileMenuOpen(false);
        qs("profileMenuToggle")?.focus();
      }
      this.closeProfileNameModal();
    });

    qs("profileAvatarInput")?.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        this.toast.show("Лутфан як Акс интихоб кунед.");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        this.profile.avatar = reader.result || "";
        this.updateProfileUI(this.profile);
        this.save();
      };
      reader.readAsDataURL(file);
    });

    bindAvatarPicker({
      inputId: "profileAvatarInput",
      triggerSelector: "[data-avatar-picker-trigger]",
      onSelect: (avatar) => {
        this.profile.avatar = avatar;
        this.updateProfileUI(this.profile);
        this.save();
      },
    });
  },

  setProfileMenuOpen(open) {
    const panel = qs("profileMenuPanel");
    const toggle = qs("profileMenuToggle");
    if (!panel || !toggle) return;

    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  },

  getProfileExtraSchoolRows() {
    const list = qs("profileExtraSchoolsList");
    return list
      ? Array.from(list.querySelectorAll(".profile-extra-school-row"))
      : [];
  },

  getProfileSchoolInputs() {
    const primary = qs("profileEditSchoolInput");
    const extras = this.getProfileExtraSchoolRows()
      .map((row) => row.querySelector(".profile-extra-school-input"))
      .filter(Boolean);
    return primary ? [primary, ...extras] : extras;
  },

  setProfileEditError(message = "") {
    const el = qs("profileEditError");
    if (!el) return;
    const text = String(message || "").trim();
    el.textContent = text;
    el.hidden = !text;
  },

  syncProfileEditError() {
    const nameInput = qs("profileEditNameInput");
    const surnameInput = qs("profileEditSurnameInput");
    const primaryInput = qs("profileEditSchoolInput");
    const extraInputs = this.getProfileExtraSchoolRows()
      .map((row) => row.querySelector(".profile-extra-school-input"))
      .filter(Boolean);

    const hasEmptyInvalid = [nameInput, surnameInput, primaryInput, ...extraInputs].some(
      (input) =>
        input &&
        input.classList.contains("is-invalid") &&
        !String(input.value || "").trim(),
    );
    if (hasEmptyInvalid) {
      const hasEmptyExtra = extraInputs.some(
        (input) =>
          input.classList.contains("is-invalid") &&
          !sanitizeSchoolNumber(input.value),
      );
      this.setProfileEditError(
        hasEmptyExtra
          ? "Майдони мактаби иловагӣ набояд холӣ монад. Рақамро ворид кунед ё бо тугмаи сабад онро пок кунед."
          : "Лутфан майдонҳои сурхшударо пур кунед — онҳо набояд холӣ монанд.",
      );
      return;
    }

    if (this.hasDuplicateProfileSchools()) {
      this.setProfileEditError("Рақамҳои мактаб набояд такрор шаванд.");
      return;
    }

    this.setProfileEditError("");
  },

  hasDuplicateProfileSchools() {
    const seen = new Set();
    for (const input of this.getProfileSchoolInputs()) {
      const num = sanitizeSchoolNumber(input.value);
      if (!num) continue;
      const key = Number(num);
      if (seen.has(key)) return true;
      seen.add(key);
    }
    return false;
  },

  validateProfileSchoolDuplicates({ silent = false } = {}) {
    const inputs = this.getProfileSchoolInputs();
    const counts = new Map();
    inputs.forEach((input) => {
      const num = sanitizeSchoolNumber(input.value);
      if (!num) return;
      const key = Number(num);
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    let firstDuplicate = null;
    inputs.forEach((input) => {
      const num = sanitizeSchoolNumber(input.value);
      const isDuplicate = Boolean(num && counts.get(Number(num)) > 1);
      if (isDuplicate) {
        setFieldInvalid(input, true);
        if (!firstDuplicate) firstDuplicate = input;
      } else if (num) {
        setFieldInvalid(input, false);
      }
    });

    if (firstDuplicate && !silent) {
      this.setProfileEditError("Рақамҳои мактаб набояд такрор шаванд.");
    }
    return firstDuplicate;
  },

  updateProfileExtraSchoolsControls() {
    const rows = this.getProfileExtraSchoolRows();
    rows.forEach((row, idx) => {
      const title = row.querySelector(".profile-school-label strong");
      if (title) title.textContent = `Мактаби иловагӣ ${idx + 1}`;
      const input = row.querySelector(".profile-extra-school-input");
      if (input) {
        input.setAttribute("aria-label", `Рақами мактаби иловагии ${idx + 1}`);
      }
      const delBtn = row.querySelector(".profile-school-delete-btn");
      if (delBtn) {
        const current = sanitizeSchoolNumber(input?.value || "");
        const target = sanitizeSchoolNumber(row.dataset.savedSchool || "") || current;
        delBtn.setAttribute(
          "aria-label",
          target
            ? `Пок кардани мактаби №${target}`
            : `Пок кардани мактаби иловагии ${idx + 1}`,
        );
      }
    });

    const countEl = qs("profileExtraSchoolsCount");
    if (countEl) countEl.textContent = `${rows.length} / ${MAX_EXTRA_SCHOOLS}`;

    const addButton = qs("addProfileSchoolButton");
    if (addButton) {
      addButton.hidden = rows.length >= MAX_EXTRA_SCHOOLS;
    }
  },

  appendProfileSchoolRow(
    value = "",
    { savedSchool = "", wasFilled = false, focus = false } = {},
  ) {
    const list = qs("profileExtraSchoolsList");
    if (!list) return null;
    if (this.getProfileExtraSchoolRows().length >= MAX_EXTRA_SCHOOLS) {
      this.updateProfileExtraSchoolsControls();
      return null;
    }

    const sanitizedValue = sanitizeSchoolNumber(value);
    const sanitizedSaved = sanitizeSchoolNumber(savedSchool);
    const row = document.createElement("div");
    row.className = "profile-extra-school-row";
    row.dataset.savedSchool = sanitizedSaved;
    row.dataset.wasFilled = String(Boolean(wasFilled || sanitizedValue));

    row.innerHTML = `
      <label class="profile-school-field">
        <span class="profile-school-label">
          <strong>Мактаби иловагӣ</strong>
          <span>Ҳатмӣ</span>
        </span>
        <div class="profile-extra-school-input-wrap">
          <input
            class="input-field profile-extra-school-input"
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="4"
            autocomplete="off"
            placeholder="Рақами мактаб"
            required
          />
          <button
            class="profile-school-delete-btn"
            type="button"
            title="Пок кардани мактаб"
            aria-label="Пок кардани мактаб"
          >${TRASH_ICON_SVG}</button>
        </div>
      </label>
    `;

    const input = row.querySelector(".profile-extra-school-input");
    const deleteBtn = row.querySelector(".profile-school-delete-btn");
    if (input) {
      input.value = sanitizedValue;
      input.addEventListener("input", () => {
        const cleaned = sanitizeSchoolNumber(input.value);
        input.value = cleaned;
        if (cleaned) {
          row.dataset.wasFilled = "true";
          setFieldInvalid(input, false);
        } else if (row.dataset.wasFilled === "true") {
          setFieldInvalid(input, true);
        }
        this.validateProfileSchoolDuplicates({ silent: true });
        this.updateProfileExtraSchoolsControls();
        this.syncProfileEditError();
      });
      input.addEventListener("blur", () => {
        const cleaned = sanitizeSchoolNumber(input.value);
        setFieldInvalid(input, !cleaned);
        this.validateProfileSchoolDuplicates({ silent: true });
        this.syncProfileEditError();
      });
    }

    deleteBtn?.addEventListener("click", () => {
      this.requestDeleteProfileSchoolRow(row);
    });

    list.appendChild(row);
    this.updateProfileExtraSchoolsControls();
    if (focus && input) {
      requestAnimationFrame(() => input.focus());
    }
    return row;
  },

  addProfileSchoolRow() {
    const rows = this.getProfileExtraSchoolRows();
    if (rows.length >= MAX_EXTRA_SCHOOLS) {
      this.updateProfileExtraSchoolsControls();
      return;
    }

    const emptyExtra = rows
      .map((row) => row.querySelector(".profile-extra-school-input"))
      .find((input) => input && !sanitizeSchoolNumber(input.value));
    if (emptyExtra) {
      setFieldInvalid(emptyExtra, true);
      this.setProfileEditError(
        "Аввал рақами мактаби кушодашударо ворид кунед ё онро пок кунед.",
      );
      emptyExtra.focus();
      return;
    }

    const primaryInput = qs("profileEditSchoolInput");
    if (primaryInput && !sanitizeSchoolNumber(primaryInput.value)) {
      setFieldInvalid(primaryInput, true);
      this.setProfileEditError("Аввал рақами мактаби асосиро ворид кунед.");
      primaryInput.focus();
      return;
    }

    this.setProfileEditError("");
    this.appendProfileSchoolRow("", {
      savedSchool: "",
      wasFilled: false,
      focus: true,
    });
  },

  getSchoolLinkedLessons(school) {
    const list = this.lessons?.schools?.[school];
    if (!Array.isArray(list)) return [];
    return list
      .slice()
      .sort(
        (a, b) =>
          Number(a.day || 0) - Number(b.day || 0) ||
          String(a.start || "").localeCompare(String(b.start || "")),
      );
  },

  requestDeleteProfileSchoolRow(row) {
    if (!row) return;
    const savedSchool = sanitizeSchoolNumber(row.dataset.savedSchool || "");
    const inputValue = sanitizeSchoolNumber(
      row.querySelector(".profile-extra-school-input")?.value || "",
    );
    const savedLessonsForInput =
      inputValue && this.getSchoolLinkedLessons(inputValue).length > 0
        ? inputValue
        : "";
    const targetSchool = savedSchool || savedLessonsForInput;

    // Newly added row with no saved profile entry or linked data: remove immediately.
    if (!targetSchool) {
      row.remove();
      this.updateProfileExtraSchoolsControls();
      this.validateProfileSchoolDuplicates({ silent: true });
      this.syncProfileEditError();
      return;
    }

    const lessons = this.getSchoolLinkedLessons(targetSchool);
    this._pendingSchoolDelete = { row, school: targetSchool };

    setText("schoolDeleteTitle", `Пок кардани мактаби №${targetSchool}`);
    setText(
      "schoolDeleteMessage",
      lessons.length > 0
        ? "Ин мактаб ва маълумоти зерин барои ҳамеша пок карда мешаванд. Ин амал барқарор намешавад."
        : "Ин мактаб аз профили шумо пок карда мешавад. Ин амал барқарор намешавад.",
    );

    const dataBox = qs("schoolDeleteDataBox");
    if (dataBox) {
      const profileItem = `
        <div class="school-delete-summary-item">
          <span class="school-delete-dot" aria-hidden="true"></span>
          <span>Мактаби <strong>№${escapeHtml(targetSchool)}</strong> аз профил</span>
        </div>`;
      if (lessons.length > 0) {
        const previewLimit = 15;
        const lessonItems = lessons
          .slice(0, previewLimit)
          .map((lesson) => {
            const dayName = SCHOOL_DAY_LABELS[Number(lesson.day)] || "Рӯз";
            const timeRange = [lesson.start, lesson.end]
              .filter(Boolean)
              .join("–");
            const roomText = lesson.room ? ` · Синфх. ${lesson.room}` : "";
            return `
              <li class="school-delete-lesson-item">
                <strong>${escapeHtml(lesson.subject || "Дарси бе ном")}</strong>
                <span>${escapeHtml(dayName)}${timeRange ? ` · ${escapeHtml(timeRange)}` : ""}${escapeHtml(roomText)}</span>
              </li>`;
          })
          .join("");
        const moreCount = lessons.length - previewLimit;
        const moreNote =
          moreCount > 0
            ? `<p class="school-delete-more">ва боз ${moreCount} дарси дигар</p>`
            : "";
        dataBox.innerHTML = `
          ${profileItem}
          <div class="school-delete-summary-item">
            <span class="school-delete-dot school-delete-dot--danger" aria-hidden="true"></span>
            <span>Ҷадвали дарсҳо: <strong>${lessons.length} дарс</strong></span>
          </div>
          <ul class="school-delete-lessons-list">${lessonItems}</ul>
          ${moreNote}
        `;
      } else {
        dataBox.innerHTML = `
          ${profileItem}
          <p class="school-delete-empty-note">Дар ҷадвали дарсҳои ин мактаб ҳоло ягон дарс сабт нашудааст.</p>
        `;
      }
    }

    qs("schoolDeleteConfirmModal")?.classList.add("open");
    setTimeout(() => qs("schoolDeleteCancelButton")?.focus(), 40);
  },

  cancelSchoolDelete() {
    this._pendingSchoolDelete = null;
    qs("schoolDeleteConfirmModal")?.classList.remove("open");
  },

  async confirmSchoolDelete() {
    const pending = this._pendingSchoolDelete;
    if (!pending) {
      this.cancelSchoolDelete();
      return;
    }

    const { row, school } = pending;
    const lessonsCount = this.getSchoolLinkedLessons(school).length;
    const currentSchools = getProfileSchoolsList(this.profile);
    const remainingSchools = currentSchools.filter((num) => num !== school);

    const previousProfile = this.profile;
    const previousLessons = this.lessons
      ? {
          ...this.lessons,
          schools: { ...(this.lessons.schools || {}) },
        }
      : { selectedSchool: "", schools: {} };

    const nextProfile = { ...this.profile };
    delete nextProfile.school2;
    delete nextProfile.school3;
    delete nextProfile.school4;
    delete nextProfile.school5;
    nextProfile.schools = remainingSchools;
    nextProfile.school = remainingSchools[0] || "";
    this.profile = nextProfile;

    if (!this.lessons || typeof this.lessons !== "object") {
      this.lessons = { selectedSchool: "", schools: {} };
    }
    if (!this.lessons.schools || typeof this.lessons.schools !== "object") {
      this.lessons.schools = {};
    }
    delete this.lessons.schools[school];
    if (String(this.lessons.selectedSchool || "") === school) {
      this.lessons.selectedSchool = remainingSchools[0] || "";
    }

    const saved = await this.save();
    if (!saved) {
      this.profile = previousProfile;
      this.lessons = previousLessons;
      this.cancelSchoolDelete();
      return;
    }

    this.updateProfileUI(this.profile);
    this.renderLessons?.();
    row?.remove();
    this.updateProfileExtraSchoolsControls();
    this.validateProfileSchoolDuplicates({ silent: true });
    this.syncProfileEditError();
    this.cancelSchoolDelete();
    this.toast.show(
      lessonsCount > 0
        ? `Мактаби №${school} ва ${lessonsCount} дарси он пок шуд.`
        : `Мактаби №${school} аз профил пок шуд.`,
    );
  },

  openProfileNameModal() {
    this.setProfileMenuOpen(false);
    this.cancelSchoolDelete();

    const nameInput = qs("profileEditNameInput");
    const surnameInput = qs("profileEditSurnameInput");
    const primarySchoolInput = qs("profileEditSchoolInput");
    const name = this.profile.name || "";
    const surname = this.profile.surname || "";
    const schools = getProfileSchoolsList(this.profile);

    setInputValue("profileEditNameInput", name);
    setInputValue("profileEditSurnameInput", surname);
    setInputValue("profileEditSchoolInput", schools[0] || "");
    if (nameInput) {
      nameInput.dataset.wasFilled = String(Boolean(name));
      setFieldInvalid(nameInput, false);
    }
    if (surnameInput) {
      surnameInput.dataset.wasFilled = String(Boolean(surname));
      setFieldInvalid(surnameInput, false);
    }
    if (primarySchoolInput) {
      primarySchoolInput.dataset.wasFilled = String(Boolean(schools[0]));
      setFieldInvalid(primarySchoolInput, false);
    }

    const extraList = qs("profileExtraSchoolsList");
    if (extraList) extraList.innerHTML = "";
    schools.slice(1, 1 + MAX_EXTRA_SCHOOLS).forEach((school) => {
      this.appendProfileSchoolRow(school, {
        savedSchool: school,
        wasFilled: true,
      });
    });

    this.updateProfileExtraSchoolsControls();
    this.setProfileEditError("");
    qs("profileNameModal")?.classList.add("open");
    setTimeout(() => qs("profileEditNameInput")?.focus(), 80);
  },

  closeProfileNameModal() {
    this.cancelSchoolDelete();
    qs("profileNameModal")?.classList.remove("open");
  },

  async saveProfileName() {
    const nameInput = qs("profileEditNameInput");
    const surnameInput = qs("profileEditSurnameInput");
    const primarySchoolInput = qs("profileEditSchoolInput");
    const extraInputs = this.getProfileExtraSchoolRows()
      .map((row) => row.querySelector(".profile-extra-school-input"))
      .filter(Boolean);

    const name = clean(nameInput?.value || "");
    const surname = clean(surnameInput?.value || "");
    const primarySchool = sanitizeSchoolNumber(primarySchoolInput?.value || "");
    const extraSchoolValues = extraInputs.map((input) =>
      sanitizeSchoolNumber(input.value),
    );

    if (nameInput) nameInput.value = name;
    if (surnameInput) surnameInput.value = surname;
    if (primarySchoolInput) primarySchoolInput.value = primarySchool;
    extraInputs.forEach((input, idx) => {
      input.value = extraSchoolValues[idx];
    });

    let firstInvalid = null;
    const markEmpty = (input, isEmpty) => {
      setFieldInvalid(input, isEmpty);
      if (isEmpty && !firstInvalid) firstInvalid = input;
    };

    markEmpty(nameInput, !name);
    markEmpty(surnameInput, !surname);
    markEmpty(primarySchoolInput, !primarySchool);
    extraInputs.forEach((input, idx) => {
      markEmpty(input, !extraSchoolValues[idx]);
    });

    if (firstInvalid) {
      const hasEmptyExtra = extraSchoolValues.some((num) => !num);
      const message = hasEmptyExtra
        ? "Майдони мактаби иловагӣ набояд холӣ монад. Рақамро ворид кунед ё бо тугмаи сабад онро пок кунед."
        : "Лутфан ному насаб ва рақами мактаби асосиро пур кунед.";
      this.setProfileEditError(message);
      this.toast.show(message);
      firstInvalid.focus();
      return;
    }

    const firstDuplicate = this.validateProfileSchoolDuplicates();
    if (firstDuplicate) {
      this.toast.show("Рақамҳои мактаб набояд такрор шаванд.");
      firstDuplicate.focus();
      return;
    }

    const schools = [primarySchool, ...extraSchoolValues].slice(
      0,
      1 + MAX_EXTRA_SCHOOLS,
    );
    const previousProfile = this.profile;
    const nextProfile = {
      ...this.profile,
      name,
      surname,
      school: primarySchool,
      schools,
    };
    delete nextProfile.school2;
    delete nextProfile.school3;
    delete nextProfile.school4;
    delete nextProfile.school5;
    this.profile = nextProfile;

    this.updateProfileUI(this.profile);
    this.renderLessons?.();
    const result = await this.save();
    if (!result) {
      this.profile = previousProfile;
      this.updateProfileUI(this.profile);
      this.renderLessons?.();
      return;
    }

    this.closeProfileNameModal();
    this.toast.show("Профил сабт шуд.");
  },

  bindSetupOverlay() {
    ["setupNameInput", "setupSurnameInput"].forEach((fieldId) => {
      qs(fieldId)?.addEventListener("input", (event) =>
        this.sanitizeLettersOnly(event),
      );
    });

    qs("setupAvatarInput")?.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        this.toast.show("Лутфан як Акс интихоб кунед.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = qs("setupAvatarImg");
        const fallback = qs("setupAvatarFallback");
        if (img) {
          img.src = reader.result || "";
          img.style.display = "block";
        }
        if (fallback) fallback.style.display = "none";
        this._setupAvatarData = reader.result || "";
      };
      reader.readAsDataURL(file);
    });
  },

  checkFirstRun() {
    const { name, surname, school } = this.profile;
    if (!name || !surname || !school) {
      if (window.location.protocol !== "file:") {
        window.location.assign("landing.html");
        return true;
      }
    }
    return false;
  },

  saveSetupProfile() {
    const name = clean(qs("setupNameInput")?.value || "");
    const surname = clean(qs("setupSurnameInput")?.value || "");
    const school = clean(qs("setupSchoolInput")?.value || "");

    if (!name || !surname || !school) {
      this.toast.show(
        "Лутфан ному насаб ва рақами мактабро пурра ворид кунед.",
      );
      return;
    }

    this.profile = {
      ...this.profile,
      name,
      surname,
      school,
      avatar: this._setupAvatarData || this.profile.avatar || "",
    };
    this._setupAvatarData = null;

    this.save();
    this.updateProfileUI(this.profile);

    const overlay = qs("profileSetupOverlay");
    if (overlay) {
      overlay.classList.add("profile-setup-overlay--exit");
      setTimeout(() => {
        overlay.style.display = "none";
        overlay.classList.remove("profile-setup-overlay--exit");
      }, 380);
    }

    this.toast.show("Профил сохта шуд! Ба барнома хуш омадед 🎉");
  },

  updateProfileUI(info = {}) {
    const name = clean(info.name || "");
    const surname = clean(info.surname || "");
    const schools = (Array.isArray(info.schools)
      ? info.schools
      : [info.school, info.school2, info.school3]
    )
      .map((number) => String(number || "").replace(/\D/g, "").slice(0, 4))
      .filter((number) => number && Number(number) > 0)
      .filter((number, index, list) => list.indexOf(number) === index)
      .slice(0, 5);
    const school = schools[0] || "";
    const schoolSummary =
      schools.length === 1
        ? `Мактаби №${schools[0]}`
        : schools.length > 1
          ? `Мактабҳои ${schools.map((number) => `№${number}`).join(", ")}`
          : "Рақами мактаб илова нашудааст";
    const avatar = String(info.avatar || "");
    const fullName = `${name}${surname ? ` ${surname}` : ""}`.trim();
    const fallback = fullName ? fullName.trim()[0].toUpperCase() : "Ч";

    setText("headerTitle", fullName || "Чоряк");
    // eyebrow shows fixed label; put school number into headerSchoolNumber
    setText("headerSchoolNumber", school ? `№${school}` : "");
    setText("headerFallback", fallback);
    setText("moreProfileName", fullName || "Чоряк");
    setText(
      "moreProfileSchool",
      school ? `Мактаби №${school}` : "Рақами мактаб илова нашудааст",
    );
    setText("profileDisplayName", fullName || "Чоряк");
    setText("profileDisplaySchool", schoolSummary);
    setText("profileAvatarPreviewFallback", fallback);

    const moreProfilePhoto = qs("moreProfilePhoto");
    const moreProfileFallback = qs("moreProfileFallback");
    if (avatar && moreProfilePhoto) {
      moreProfilePhoto.src = avatar;
      moreProfilePhoto.style.display = "block";
      if (moreProfileFallback) moreProfileFallback.style.display = "none";
    } else if (moreProfilePhoto) {
      moreProfilePhoto.style.display = "none";
      if (moreProfileFallback) moreProfileFallback.style.display = "block";
    }

    const headerPhoto = qs("headerPhoto");
    const headerFallbackEl = qs("headerFallback");
    if (avatar && headerPhoto) {
      headerPhoto.src = avatar;
      headerPhoto.style.display = "block";
      if (headerFallbackEl) headerFallbackEl.style.display = "none";
    } else if (headerPhoto) {
      headerPhoto.style.display = "none";
      if (headerFallbackEl) headerFallbackEl.style.display = "block";
    }

    const avatarImg = qs("profileAvatarPreview");
    const avatarFallback = qs("profileAvatarPreviewFallback");
    if (avatar && avatarImg) {
      avatarImg.src = avatar;
      avatarImg.style.display = "block";
      if (avatarFallback) avatarFallback.style.display = "none";
    } else if (avatarImg) {
      avatarImg.style.display = "none";
      if (avatarFallback) avatarFallback.style.display = "block";
    }
  },


};
