import React, { useEffect, useRef, useState } from "react";
import { observer } from "mobx-react-lite";
import { layoutStore } from "@/store/layout-store";
import { Calendar, Menu, Search } from "lucide-react";
import SidebarMenu from "@/components/SidebarMenu";
import ContentPanel from "@/components/ContentPanel";
import { ThemeDropdown } from "@/components/ThemeDropdown";
import { DatePicker } from "@/components/DatePicker";
import clsx from "clsx";
import { FuturisticTitle } from "@/components/FuturisticTitle";

const RootLayout = observer(({ footer, children }: any) => {
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const isResizing = useRef(false);

  // 🧠 Deteksi Mobile (cellphone only ≤768px)
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      layoutStore.setSidebarCollapsed(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const startResize = (e: React.MouseEvent) => {
    if (layoutStore.sidebarCollapsed) return;
    isResizing.current = true;
    document.body.style.cursor = "col-resize";
    e.preventDefault();
  };

  const stopResize = () => {
    isResizing.current = false;
    document.body.style.cursor = "default";
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing.current) layoutStore.setSidebarWidth(e.clientX);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopResize);
    };
  }, []);

  const textColor = layoutStore.layoutFg || "#f5f5f5";

  return (
    <div
      className={clsx(
        "transition-colors duration-700 w-screen h-screen flex flex-col overflow-hidden relative",
        layoutStore.themeClasses,
      )}
      style={{
        background: layoutStore.layoutBg,
        color: textColor,
        ["--editor-bg" as any]:
          layoutStore.currentTheme === "light" || layoutStore.currentTheme === "acrylic"
            ? "rgba(240,248,255,0.7)"
            : layoutStore.currentTheme === "greenforest"
            ? "rgba(232,245,233,0.8)"
            : "rgba(30,30,30,1)",
        ["--editor-fg" as any]: layoutStore.layoutFg,
        ["--editor-border" as any]:
          layoutStore.currentTheme === "light" || layoutStore.currentTheme === "acrylic"
            ? "rgba(0,24,69,0.15)"
            : layoutStore.currentTheme === "greenforest"
            ? "rgba(6,78,59,0.16)"
            : "rgba(255,255,255,0.12)",
        ["--editor-muted" as any]:
          layoutStore.currentTheme === "light" || layoutStore.currentTheme === "acrylic"
            ? "rgba(0,24,69,0.5)"
            : layoutStore.currentTheme === "greenforest"
            ? "rgba(6,78,59,0.65)"
            : "rgba(255,255,255,0.6)",
        ["--editor-accent" as any]:
          layoutStore.currentTheme === "greenforest" ? "#16a34a" : "#3b82f6",
      }}
    >
      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3 bg-transparent border-b border-transparent transition-all duration-500">
        <div className="flex items-center gap-3">
          <button
            onClick={() => layoutStore.toggleSidebar()}
            className="p-2 rounded hover:bg-gray-700/40 transition"
            style={{ color: textColor }}
          >
            <Menu size={22} />
          </button>
          <FuturisticTitle primary="EasyGL" secondary="2025" />
        </div>

        {/* 🔍 Search + 📅 Date (Desktop Only) */}
        <div className="hidden md:flex flex-1 mx-4 max-w-xl items-center gap-3">
          <div className="flex items-center h-[38px] flex-1 border rounded-full border-(--editor-border) hover:border-(--editor-accent)/40 transition-colors relative">
            <Search
              className="absolute left-3 w-4 h-4"
              style={{ color: "var(--editor-muted)" }}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-transparent pl-9 pr-4 text-sm focus:outline-none"
              style={{ color: "var(--editor-fg)" }}
            />
          </div>

          <div className="flex items-center h-[38px] rounded-full border border-(--editor-border) hover:border-(--editor-accent)/40 transition-colors px-3">
            <DatePicker />
          </div>
        </div>

        {/* 📱 Mobile Icons */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setShowSearch(true)}
            className="p-2 rounded hover:bg-gray-700/40 transition"
            style={{ color: textColor }}
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            onClick={() => setShowDate(true)}
            className="p-2 rounded hover:bg-gray-700/40 transition"
            style={{ color: textColor }}
            aria-label="Calendar"
          >
            <Calendar size={20} />
          </button>
        </div>
      </header>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* SIDEBAR */}
        <aside
          className={clsx(
            "h-full transition-all duration-500 ease-in-out overflow-hidden z-40",
            layoutStore.sidebarCollapsed
              ? "w-0 opacity-0"
              : "opacity-100",
            isMobile && !layoutStore.sidebarCollapsed
              ? "absolute left-0 top-0 w-full h-full bg-[var(--editor-bg)]"
              : "",
          )}
          style={{
            width:
              isMobile && !layoutStore.sidebarCollapsed
                ? "100%"
                : layoutStore.sidebarCollapsed
                ? "0px"
                : `${layoutStore.sidebarWidth}px`,
            color: textColor,
          }}
        >
          <SidebarMenu />
        </aside>

        {/* SPLITTER (desktop & tablet only) */}
        {!isMobile && !layoutStore.sidebarCollapsed && (
          <div
            onMouseDown={startResize}
            className="w-1.5 relative cursor-col-resize select-none transition-colors duration-300"
          />
        )}

        {/* CONTENT (fade only on cellphone) */}
        <main
          className={clsx(
            "flex-1 flex flex-col overflow-visible bg-transparent transition-all duration-500 px-4",
            isMobile && !layoutStore.sidebarCollapsed
              ? "opacity-0 pointer-events-none scale-95"
              : "opacity-100 scale-100",
          )}
          style={{
            color: textColor,
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          <div className="flex-1 overflow-auto pb-4">
            <ContentPanel>{children}</ContentPanel>
          </div>
        </main>
      </div>

      {/* FOOTER */}
      {footer && (
        <footer className="text-center py-1 bg-transparent border-t border-transparent transition-all duration-500">
          {footer}
        </footer>
      )}

      {/* THEME DROPDOWN */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col-reverse items-center gap-3 z-50">
        <ThemeDropdown />
      </div>

      {/* 🔍 Mobile Search Popup */}
      {showSearch && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={() => setShowSearch(false)}
        >
          <div
            className="bg-[var(--editor-bg)] p-4 rounded-xl w-11/12 max-w-md shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full px-4 py-2 rounded-lg border border-[var(--editor-border)] bg-transparent text-[var(--editor-fg)] focus:ring-2 focus:ring-[var(--editor-accent)] outline-none"
            />
          </div>
        </div>
      )}

      {/* 📅 Mobile Date Picker Popup */}
      {showDate && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={() => setShowDate(false)}
        >
          <div
            className="bg-[var(--editor-bg)] p-4 rounded-xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <DatePicker />
          </div>
        </div>
      )}
    </div>
  );
});

export default RootLayout;
