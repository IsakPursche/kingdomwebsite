(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var toggleLabel = document.getElementById("theme-toggle-label");
  var prompt = document.getElementById("theme-prompt");
  var useDarkBtn = document.getElementById("theme-prompt-use-dark");
  var dismissBtn = document.getElementById("theme-prompt-dismiss");
  var darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(value) {
    try {
      localStorage.setItem("theme", value);
    } catch (e) {
      /* storage unavailable, theme will not persist across visits */
    }
  }

  function promptDismissed() {
    try {
      return localStorage.getItem("darkPromptDismissed") === "1";
    } catch (e) {
      return true;
    }
  }

  function dismissPrompt() {
    try {
      localStorage.setItem("darkPromptDismissed", "1");
    } catch (e) {
      /* ignore, prompt may reappear next visit */
    }
  }

  function currentTheme() {
    var stored = getStoredTheme();
    if (stored === "dark" || stored === "light") {
      return stored;
    }
    return darkMediaQuery.matches ? "dark" : "light";
  }

  function updateToggleLabel() {
    toggleLabel.textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode";
    toggle.setAttribute("aria-pressed", currentTheme() === "dark" ? "true" : "false");
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    setStoredTheme(theme);
    updateToggleLabel();
  }

  function hidePrompt() {
    if (prompt) {
      prompt.hidden = true;
    }
  }

  function showPromptIfNeeded() {
    if (!prompt) {
      return;
    }
    if (!darkMediaQuery.matches && !getStoredTheme() && !promptDismissed()) {
      prompt.hidden = false;
    }
  }

  if (toggle) {
    updateToggleLabel();

    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
      dismissPrompt();
      hidePrompt();
    });
  }

  if (useDarkBtn) {
    useDarkBtn.addEventListener("click", function () {
      applyTheme("dark");
      dismissPrompt();
      hidePrompt();
    });
  }

  if (dismissBtn) {
    dismissBtn.addEventListener("click", function () {
      dismissPrompt();
      hidePrompt();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && prompt && !prompt.hidden) {
      dismissPrompt();
      hidePrompt();
    }
  });

  showPromptIfNeeded();
})();
