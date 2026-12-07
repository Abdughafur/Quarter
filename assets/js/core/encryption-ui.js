import {
  getEncryptionBootstrapInfo,
  initializeEncryptedStorage,
  verifyStatePassphrase,
} from "./storage.js";

let bootstrapPromise = null;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function friendlyEncryptionError(error) {
  const message = String(error?.message || "").toLowerCase();
  if (message.includes("passphrase is incorrect") || message.includes("damaged")) {
    return "Passphrase нодуруст аст ё маълумоти рамзшуда осеб дидааст.";
  }
  if (message.includes("secure encryption is unavailable")) {
    return "Рамзгузории бехатар дастрас нест. Барномаро бо HTTPS ё localhost кушоед.";
  }
  if (message.includes("could not be read completely")) {
    return "Маълумоти қаблӣ пурра хонда нашуд. Он пок карда нашуд; дастрасии хотираи браузерро санҷед.";
  }
  if (message.includes("database could not be checked")) {
    return "Пойгоҳи додаҳо санҷида нашуд. Маълумоти қаблӣ тағйир дода нашуд.";
  }
  return "Рамзгузорӣ анҷом нашуд. Нусхаҳои аслии маълумот пок карда нашуданд; дастрасии хотираи браузерро санҷед ва дубора кӯшиш кунед.";
}

function requestPassphrase({
  mode,
  message = "",
  confirmPassphrase = false,
}) {
  return new Promise((resolve, reject) => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const hadHtmlScrollLock =
      document.documentElement.classList.contains("modal-open");
    const hadBodyScrollLock = document.body.classList.contains("modal-open");
    const setup = mode === "setup";
    const backdrop = createElement(
      "div",
      "modal-backdrop encryption-dialog-backdrop open",
    );
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "encryptionDialogTitle");
    backdrop.setAttribute("aria-describedby", "encryptionDialogDescription");

    const panel = createElement("section", "ios-modal encryption-dialog");
    const heading = createElement(
      "h1",
      "",
      setup
        ? "Рамзгузории маълумот"
        : mode === "backup"
          ? "Пароли backup"
          : "Кушодани маълумот",
    );
    heading.id = "encryptionDialogTitle";
    const description = createElement(
      "p",
      "",
      setup
        ? "Барои рамзгузории маълумоти мавҷуда passphrase созед. " +
          "Агар backup-и рамзшуда доред, ҳамон passphrase-ро истифода баред."
        : mode === "backup"
          ? "Passphrase-ро барои рамзгузории ин backup ворид кунед."
          : "Passphrase-и худро ворид кунед. Бе он маълумот кушода намешавад.",
    );
    description.id = "encryptionDialogDescription";
    panel.append(heading, description);

    if (setup) {
      panel.append(
        createElement(
          "p",
          "encryption-dialog-warning",
          "Огоҳӣ: агар passphrase фаромӯш шавад, маълумоти рамзшуда ва backup-и он барқарор карда намешавад. Онро дар ҷои амн нигоҳ доред.",
        ),
      );
    }

    const form = createElement("form", "encryption-dialog-form");
    form.noValidate = false;
    const passphraseLabel = createElement("label", "encryption-dialog-field");
    passphraseLabel.append(
      createElement("span", "", setup ? "Passphrase-и нав" : "Passphrase"),
    );
    const passphraseInput = createElement("input", "input-field");
    passphraseInput.type = "password";
    passphraseInput.required = true;
    passphraseInput.minLength = setup || mode === "backup" ? 12 : 1;
    passphraseInput.autocomplete = "new-password";
    passphraseInput.autocapitalize = "none";
    passphraseInput.spellcheck = false;
    passphraseLabel.append(passphraseInput);
    form.append(passphraseLabel);

    let confirmationInput = null;
    if (setup || confirmPassphrase) {
      const confirmationLabel = createElement(
        "label",
        "encryption-dialog-field",
      );
      confirmationLabel.append(
        createElement("span", "", "Passphrase-ро такрор кунед"),
      );
      confirmationInput = createElement("input", "input-field");
      confirmationInput.type = "password";
      confirmationInput.required = true;
      confirmationInput.minLength = 12;
      confirmationInput.autocomplete = "new-password";
      confirmationInput.autocapitalize = "none";
      confirmationInput.spellcheck = false;
      confirmationLabel.append(confirmationInput);
      form.append(confirmationLabel);
    }

    let acknowledgement = null;
    if (setup) {
      const acknowledgementLabel = createElement(
        "label",
        "encryption-dialog-acknowledgement",
      );
      acknowledgement = createElement("input");
      acknowledgement.type = "checkbox";
      acknowledgement.required = true;
      acknowledgementLabel.append(
        acknowledgement,
        createElement(
          "span",
          "",
          "Ман мефаҳмам, ки бе passphrase маълумот барқарор намешавад.",
        ),
      );
      form.append(acknowledgementLabel);
    }

    const errorMessage = createElement("p", "encryption-dialog-error");
    errorMessage.setAttribute("role", "alert");
    errorMessage.hidden = true;
    if (message) {
      errorMessage.textContent = message;
      errorMessage.hidden = false;
    }
    form.append(errorMessage);

    const actions = createElement("div", "encryption-dialog-actions");
    const cancelButton = createElement(
      "button",
      "btn secondary",
      "Бекор кардан",
    );
    cancelButton.type = "button";
    const submitButton = createElement(
      "button",
      "btn",
      setup ? "Рамзгузорӣ кардан" : mode === "backup" ? "Идома" : "Кушодан",
    );
    submitButton.type = "submit";
    actions.append(cancelButton, submitButton);
    form.append(actions);
    panel.append(form);
    backdrop.append(panel);
    document.body.append(backdrop);
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");

    let settled = false;
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      document.removeEventListener("keydown", handleKeydown, true);
      backdrop.remove();
      if (!hadHtmlScrollLock) {
        document.documentElement.classList.remove("modal-open");
      }
      if (!hadBodyScrollLock) document.body.classList.remove("modal-open");
      if (previousFocus?.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
      if (error) reject(error);
      else resolve(value);
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish(new Error("Passphrase entry was canceled."));
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...panel.querySelectorAll("input, button")].filter(
        (element) => !element.disabled,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    cancelButton.addEventListener("click", () =>
      finish(new Error("Passphrase entry was canceled.")),
    );
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (
        confirmationInput &&
        confirmationInput.value !== passphraseInput.value
      ) {
        errorMessage.textContent = "Passphrase-ҳо мувофиқат намекунанд.";
        errorMessage.hidden = false;
        confirmationInput.focus();
        return;
      }
      if (acknowledgement && !acknowledgement.checked) return;
      finish(null, passphraseInput.value);
    });
    document.addEventListener("keydown", handleKeydown, true);
    passphraseInput.focus({ preventScroll: true });
  });
}

async function runEncryptionBootstrap() {
  let message = "";
  while (true) {
    const status = await getEncryptionBootstrapInfo();
    const mode = status.encryptedEnvelope ? "unlock" : "setup";
    const passphrase = await requestPassphrase({ mode, message });
    try {
      await initializeEncryptedStorage(passphrase);
      return;
    } catch (error) {
      console.error("Could not unlock or initialize encrypted storage.", error);
      message = friendlyEncryptionError(error);
    }
  }
}

export function ensureEncryptionReady() {
  if (!bootstrapPromise) {
    bootstrapPromise = runEncryptionBootstrap().catch((error) => {
      bootstrapPromise = null;
      throw error;
    });
  }
  return bootstrapPromise;
}

export function isPassphrasePromptCanceled(error) {
  return error?.message === "Passphrase entry was canceled.";
}

export function requestBackupPassphrase({ confirm = false } = {}) {
  return (async () => {
    let message = "";
    while (true) {
      const passphrase = await requestPassphrase({
        mode: "backup",
        message,
        confirmPassphrase: confirm,
      });
      try {
        await verifyStatePassphrase(passphrase);
        return passphrase;
      } catch (error) {
        console.error("Could not verify the backup passphrase.", error);
        message = friendlyEncryptionError(error);
      }
    }
  })();
}
