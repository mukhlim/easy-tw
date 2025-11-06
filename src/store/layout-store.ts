import { makeAutoObservable, runInAction } from "mobx";

export type ThemeName = "dark" | "light" | "blueblack" | "acrylic" | "blackmetal" | "darkviolet" | "greenforest" | "metallic" | "silver";

interface Theme {
  layoutBg: string;
  themeClasses: string;
  hasGlow?: boolean;
}

const tailwindFgMap: Record<string, string> = {
  "text-gray-100": "#f5f5f5",
  "text-gray-900": "#0a0a0a",
  "text-gray-800": "#1e1e1e",
  "text-blue-50": "#EAF2FF",
  "text-white": "#ffffff",
};

class LayoutStore {
  sidebarWidth = 260;
  sidebarCollapsed = false;

  layoutBg = "rgba(17,17,17,0.9)";
  layoutFg = "#f5f5f5";
  themeClasses = "text-gray-100";
  hasGlow = false;

  currentTheme: ThemeName = "dark";

  themes: Record<ThemeName, Theme> = {
    dark: { layoutBg: "rgba(17,17,17,0.95)", themeClasses: "text-white" },
    light: { layoutBg: "rgba(255,255,255,0.95)", themeClasses: "text-gray-900" },
    blueblack: { layoutBg: "rgba(12,20,40,0.95)", themeClasses: "text-blue-50" },
    acrylic: { layoutBg: "rgba(240,248,255,0.85)", themeClasses: "text-gray-900" },
    blackmetal: { layoutBg: "rgba(10,10,10,0.98)", themeClasses: "text-gray-100" },
    darkviolet: { layoutBg: "rgba(19,10,26,0.96)", themeClasses: "text-gray-100" },
    greenforest: { layoutBg: "rgba(232,245,233,0.9)", themeClasses: "text-gray-900" },
    metallic: { layoutBg: "rgba(28,32,38,0.98)", themeClasses: "text-gray-100" },
    silver: { layoutBg: "rgb(33,33,33)", themeClasses: "text-gray-100" },
  };

  constructor() {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("layout_state");
      if (saved) {
        try {
          const s = JSON.parse(saved);
          if (typeof s.sidebarWidth === "number") this.sidebarWidth = s.sidebarWidth;
          if (typeof s.sidebarCollapsed === "boolean") this.sidebarCollapsed = s.sidebarCollapsed;
          if (typeof s.theme === "string") this.currentTheme = s.theme;
        } catch (err) {
          console.warn("Failed to parse layout_state", err);
        }
      }
    }
    makeAutoObservable(this);
    this.setTheme(this.currentTheme, false);
  }

  save = () => {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(
      "layout_state",
      JSON.stringify({
        sidebarWidth: this.sidebarWidth,
        sidebarCollapsed: this.sidebarCollapsed,
        theme: this.currentTheme,
      }),
    );
  };

  setTheme = (name: ThemeName | 'blueblackGlow', save: boolean = true) => {
    const key = (name === 'blueblackGlow' ? 'acrylic' : name) as ThemeName;
    const theme = this.themes[key];
    if (!theme) return this;

    runInAction(() => {
      this.currentTheme = key;
      this.layoutBg = theme.layoutBg;
      this.themeClasses = theme.themeClasses;
      this.layoutFg =
        tailwindFgMap[theme.themeClasses] ||
        (key === "light" || key === 'acrylic' ? "#000" : "#fff");
      this.hasGlow = !!theme.hasGlow;
    });

    if (typeof document !== "undefined") {
      const el = document.documentElement;
      el.classList.remove("theme-dark", "theme-light", "theme-blueblack", "theme-blueblackGlow", "theme-acrylic", "theme-blackmetal", "theme-darkviolet", "theme-greenforest", "theme-metallic", "theme-silver");
      el.classList.add(`theme-${key}`);
    }

    if (save) this.save();
    return this;
  };

  toggleSidebar = () => {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    this.save();
    return this;
  };

  setSidebarCollapsed = (value: boolean) => {
    this.sidebarCollapsed = value;
    this.save();
    return this;
  };

  setSidebarWidth = (width: number) => {
    const min = 180;
    const max = 600;
    this.sidebarWidth = Math.min(Math.max(width, min), max);
    this.save();
    return this;
  };

  getCalendarColors() {
    switch (this.currentTheme) {
      case "light":
      case "acrylic":
      case "greenforest":
        return { bg: "#ffffff", fg: "#0a0a0a", accent: "#2563eb" };
      case "blueblack":
        return { bg: "#1a2238", fg: "#EAF2FF", accent: "#3b82f6" };
      case "darkviolet":
        return { bg: "#130a1a", fg: "#f5f3ff", accent: "#991b1b" };
      case "blackmetal":
        return { bg: "#0a0a0a", fg: "#e0e0e0", accent: "#9ca3af" };
      case "metallic":
        return { bg: "#1c2026", fg: "#e8eaed", accent: "#78909c" };
      case "silver":
        return { bg: "rgb(33,33,33)", fg: "#f5f5f5", accent: "#a8a8a8" };
      case "dark":
      default:
        return { bg: "#111", fg: "#fff", accent: "#3b82f6" };
    }
  }
}

export const layoutStore = new LayoutStore();
