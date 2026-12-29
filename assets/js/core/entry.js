import { loadState } from "./storage.js";
import { getRouteForProfile } from "./route-policy.js";

const currentPage = window.location.pathname.split("/").pop() || "index.html";

async function route() {
  const state = await loadState();
  const targetPage = getRouteForProfile(state.profile);
  if (currentPage !== targetPage) {
    window.location.replace(targetPage);
    return { page: "redirecting", state };
  }

  document.documentElement.classList.remove("route-pending");
  return { page: targetPage === "index.html" ? "app" : "login", state };
}

function showStorageNotice(message) {
  let notice = document.getElementById("storage-error-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "storage-error-notice";
    notice.className = "storage-error-notice";
    notice.setAttribute("role", "alert");
    document.body.prepend(notice);
  }
  notice.textContent = message;
}

window.addEventListener("choryak-storage-warning", (event) => {
  if (event.detail?.message) showStorageNotice(event.detail.message);
});

export const routeReady = route().catch((error) => {
  console.error("Could not check the saved profile.", error);
  showStorageNotice(
    "Маълумоти сабтшударо кушода натавонистем. Маълумот пок нашудааст; дастрасии хотираи браузерро санҷед ва саҳифаро аз нав кушоед.",
  );
  document.documentElement.classList.remove("route-pending");
  return { page: "error", state: null };
});
// Created by Abdughafur - Believe GOD
