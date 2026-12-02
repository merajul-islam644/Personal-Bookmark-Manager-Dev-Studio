type ThemeChoice = "light" | "dark" | "auto";

const THEME_KEY = "blocks-app:theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readChoice(): ThemeChoice {
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" || stored === "auto" ? stored : "auto";
}

function prefersDark(): boolean {
  return window.matchMedia(DARK_QUERY).matches;
}

export function applyTheme(choice: ThemeChoice): void {
  const dark = choice === "dark" || (choice === "auto" && prefersDark());
  document.documentElement.classList.toggle("dark", dark);
}

function markActive(choice: ThemeChoice): void {
  document.querySelectorAll<HTMLElement>(".ds-theme-switch").forEach((group) => {
    group.querySelectorAll<HTMLButtonElement>("button").forEach((button) => {
      const label = (button.getAttribute("aria-label") || "").toLowerCase();
      const isActive =
        (choice === "light" && label === "light") ||
        (choice === "dark" && label === "dark") ||
        (choice === "auto" && label === "auto");
      button.classList.toggle("ds-active", isActive);
    });
  });
}

export function setTheme(choice: ThemeChoice): void {
  localStorage.setItem(THEME_KEY, choice);
  applyTheme(choice);
  markActive(choice);
}

export function initTheme(): void {
  const choice = readChoice();
  applyTheme(choice);
  markActive(choice);

  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLButtonElement>(".ds-theme-switch button");
    if (!button) return;
    const label = (button.getAttribute("aria-label") || "").toLowerCase();
    if (label === "light" || label === "dark" || label === "auto") {
      setTheme(label);
    }
  });

  window.matchMedia(DARK_QUERY).addEventListener("change", () => {
    if (readChoice() === "auto") {
      applyTheme("auto");
      markActive("auto");
    }
  });
}
