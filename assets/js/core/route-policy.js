export function getRouteForProfile(profile) {
  return profile?.name && profile?.surname && profile?.school
    ? "index.html"
    : "login.html";
}
