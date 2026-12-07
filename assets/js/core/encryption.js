const STATE_FORMAT = "choryak-encrypted-state";
const BACKUP_FORMAT = "choryak-encrypted-backup";
const ENCRYPTION_VERSION = 1;
const KDF_NAME = "PBKDF2-SHA-256";
const KDF_ITERATIONS = 600_000;
const KEY_LENGTH = 256;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;

let stateKey = null;
let stateSalt = null;

function cryptoApi() {
  if (!globalThis.crypto?.subtle || !globalThis.crypto.getRandomValues) {
    throw new Error(
      "Secure encryption is unavailable. Open Чоряк using its HTTPS address or a supported browser.",
    );
  }
  return globalThis.crypto;
}

function encodeBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBase64(value) {
  if (typeof value !== "string" || !value) {
    throw new Error("Encrypted data is missing required fields.");
  }
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function validateEnvelope(envelope, expectedFormat) {
  if (
    !envelope ||
    envelope.format !== expectedFormat ||
    envelope.version !== ENCRYPTION_VERSION ||
    envelope.kdf !== KDF_NAME ||
    envelope.iterations !== KDF_ITERATIONS
  ) {
    throw new Error("This encrypted data uses an unsupported format.");
  }
  const salt = decodeBase64(envelope.salt);
  const iv = decodeBase64(envelope.iv);
  if (salt.length !== SALT_LENGTH || iv.length !== IV_LENGTH) {
    throw new Error("Encrypted data has invalid cryptographic parameters.");
  }
  return { salt, iv };
}

async function deriveKey(passphrase, salt) {
  if (typeof passphrase !== "string" || !passphrase) {
    throw new Error("Enter the passphrase to continue.");
  }
  const api = cryptoApi();
  const material = await api.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return api.subtle.deriveKey(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations: KDF_ITERATIONS,
    },
    material,
    { name: "AES-GCM", length: KEY_LENGTH },
    false,
    ["encrypt", "decrypt"],
  );
}

function stateAdditionalData(envelope) {
  return new TextEncoder().encode(
    `${envelope.format}|${envelope.version}|${envelope.kdf}|${envelope.iterations}|${envelope.savedAt}`,
  );
}

function backupAdditionalData(envelope) {
  return new TextEncoder().encode(
    `${envelope.format}|${envelope.version}|${envelope.kdf}|${envelope.iterations}`,
  );
}

async function decryptWithKey(envelope, key, format) {
  const { iv } = validateEnvelope(envelope, format);
  const api = cryptoApi();
  const additionalData =
    format === STATE_FORMAT
      ? stateAdditionalData(envelope)
      : backupAdditionalData(envelope);
  try {
    const plaintext = await api.subtle.decrypt(
      { name: "AES-GCM", iv, additionalData, tagLength: 128 },
      key,
      decodeBase64(envelope.ciphertext),
    );
    return new TextDecoder("utf-8", { fatal: true }).decode(plaintext);
  } catch (error) {
    throw new Error(
      "The passphrase is incorrect or the encrypted data is damaged.",
      { cause: error },
    );
  }
}

export async function initializeStateEncryption(passphrase) {
  if (typeof passphrase !== "string" || passphrase.length < 12) {
    throw new Error("The passphrase must contain at least 12 characters.");
  }
  const salt = cryptoApi().getRandomValues(new Uint8Array(SALT_LENGTH));
  stateKey = await deriveKey(passphrase, salt);
  stateSalt = salt;
}

export async function unlockStateEncryption(passphrase, envelope) {
  const { salt } = validateEnvelope(envelope, STATE_FORMAT);
  const key = await deriveKey(passphrase, salt);
  const plaintext = await decryptWithKey(envelope, key, STATE_FORMAT);
  const payload = JSON.parse(plaintext);
  if (
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    Number(payload._savedAt) !== Number(envelope.savedAt)
  ) {
    throw new Error("The encrypted application data is invalid.");
  }
  stateKey = key;
  stateSalt = salt;
  return payload;
}

export async function encryptStatePayload(payload) {
  if (!stateKey || !stateSalt) {
    throw new Error("Application data is locked. Enter the passphrase first.");
  }
  const envelope = {
    format: STATE_FORMAT,
    version: ENCRYPTION_VERSION,
    kdf: KDF_NAME,
    iterations: KDF_ITERATIONS,
    salt: encodeBase64(stateSalt),
    iv: "",
    savedAt: Number(payload?._savedAt),
    ciphertext: "",
  };
  if (!Number.isFinite(envelope.savedAt) || envelope.savedAt <= 0) {
    throw new Error("Application data has an invalid save timestamp.");
  }
  const iv = cryptoApi().getRandomValues(new Uint8Array(IV_LENGTH));
  envelope.iv = encodeBase64(iv);
  const ciphertext = await cryptoApi().subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData: stateAdditionalData(envelope),
      tagLength: 128,
    },
    stateKey,
    new TextEncoder().encode(JSON.stringify(payload)),
  );
  envelope.ciphertext = encodeBase64(new Uint8Array(ciphertext));
  return envelope;
}

export async function decryptStatePayload(envelope) {
  if (!stateKey || !stateSalt) {
    throw new Error("Application data is locked. Enter the passphrase first.");
  }
  const { salt } = validateEnvelope(envelope, STATE_FORMAT);
  if (encodeBase64(salt) !== encodeBase64(stateSalt)) {
    throw new Error("Saved data uses a different encryption key.");
  }
  const payload = JSON.parse(
    await decryptWithKey(envelope, stateKey, STATE_FORMAT),
  );
  if (
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    Number(payload._savedAt) !== Number(envelope.savedAt)
  ) {
    throw new Error("The encrypted application data is invalid.");
  }
  return payload;
}

export async function encryptBackupData(data, passphrase) {
  if (typeof passphrase !== "string" || passphrase.length < 12) {
    throw new Error("The passphrase must contain at least 12 characters.");
  }
  const salt = cryptoApi().getRandomValues(new Uint8Array(SALT_LENGTH));
  const key = await deriveKey(passphrase, salt);
  const envelope = {
    format: BACKUP_FORMAT,
    version: ENCRYPTION_VERSION,
    kdf: KDF_NAME,
    iterations: KDF_ITERATIONS,
    salt: encodeBase64(salt),
    iv: "",
    ciphertext: "",
  };
  const iv = cryptoApi().getRandomValues(new Uint8Array(IV_LENGTH));
  envelope.iv = encodeBase64(iv);
  const ciphertext = await cryptoApi().subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData: backupAdditionalData(envelope),
      tagLength: 128,
    },
    key,
    new TextEncoder().encode(JSON.stringify(data)),
  );
  envelope.ciphertext = encodeBase64(new Uint8Array(ciphertext));
  return envelope;
}

export async function decryptBackupData(envelope, passphrase) {
  const { salt } = validateEnvelope(envelope, BACKUP_FORMAT);
  const key = await deriveKey(passphrase, salt);
  return JSON.parse(
    await decryptWithKey(envelope, key, BACKUP_FORMAT),
  );
}

export function isEncryptedState(value) {
  return value?.format === STATE_FORMAT;
}

export function isEncryptedBackup(value) {
  return value?.format === BACKUP_FORMAT;
}
