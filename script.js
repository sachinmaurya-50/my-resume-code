function setTheme(mode) {
  if (mode === "light") {
    document.documentElement.style.setProperty("--bg", "#f8fafc");
    document.documentElement.style.setProperty("--card", "#ffffff");
    document.documentElement.style.setProperty("--text", "#020617");
    document.documentElement.style.setProperty("--accent", "#4338ca");
  } else {
    document.documentElement.style.setProperty("--bg", "#0f172a");
    document.documentElement.style.setProperty("--card", "#020617");
    document.documentElement.style.setProperty("--text", "#e5e7eb");
    document.documentElement.style.setProperty("--accent", "#4f46e5");
  }
}

function setAccent(color) {
  document.documentElement.style.setProperty("--accent", color);
}
