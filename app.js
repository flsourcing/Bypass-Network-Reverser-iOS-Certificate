(function () {
  const hostInput = document.getElementById("host");
  const portInput = document.getElementById("port");
  const profileLink = document.getElementById("download-profile");
  const pemLink = document.getElementById("download-pem");
  const profileUrlEl = document.getElementById("profile-url");

  const params = new URLSearchParams(window.location.search);
  if (params.get("host")) hostInput.value = params.get("host");
  if (params.get("port")) portInput.value = params.get("port");

  function baseUrl() {
    const host = hostInput.value.trim() || "127.0.0.1";
    const port = portInput.value.trim() || "9090";
    return "http://" + host + ":" + port;
  }

  function refreshLinks() {
    const base = baseUrl();
    const profile =
      base +
      "/api/intercept/ios-profile.mobileconfig?host=" +
      encodeURIComponent(hostInput.value.trim() || "127.0.0.1") +
      "&port=" +
      encodeURIComponent(portInput.value.trim() || "9090");
    profileLink.href = profile;
    pemLink.href = base + "/api/intercept/ca.pem";
    profileUrlEl.textContent = profile;
  }

  hostInput.addEventListener("input", refreshLinks);
  portInput.addEventListener("input", refreshLinks);
  refreshLinks();
})();
