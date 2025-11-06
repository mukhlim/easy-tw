import * as React from "react";
import { observer } from "mobx-react-lite";
import { layoutStore } from "@/store/layout-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Moon, Sun, Sparkles, Star, Skull, Gem, Leaf, Construction, CircleDollarSign } from "lucide-react";

export const ThemeDropdown = observer(() => {
  const { currentTheme, themes, setTheme } = layoutStore;

  // Icons inherit currentColor so they adapt to theme text color
  const themeIcons: Record<string, React.ReactNode> = {
    dark: <Moon className="w-5 h-5 text-current" />,
    light: <Sun className="w-5 h-5 text-current" />,
    blueblack: <Star className="w-5 h-5 text-current" />,
    acrylic: <Sparkles className="w-5 h-5 text-current" />,
    blackmetal: <Skull className="w-5 h-5 text-current" />,
    darkviolet: <Gem className="w-5 h-5 text-current" />,
    greenforest: <Leaf className="w-5 h-5 text-current" />,
    metallic: <Construction className="w-5 h-5 text-current" />,
    silver: <CircleDollarSign className="w-5 h-5 text-current" />,
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {/* 🎨 Sticky vertical button nempel di edge kanan */}
        <button
          className="
            fixed right-0 top-1/2 -translate-y-1/2
            bg-(--editor-bg)
            text-(--editor-fg)
            border-l border-(--editor-border)
            shadow-md
            px-2 py-2
            rounded-t-full
            hover:shadow-lg transition
            select-none
            z-50
          "
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "center",
          }}
        >
          {/* Icon sesuai tema aktif */}
          <div
            style={{
              transform: "rotate(90deg)", // biar icon tetap tegak
            }}
          >
            {themeIcons[currentTheme] ?? <Sun className="w-5 h-5" />}
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="left"
        align="center"
        className="min-w-[190px] backdrop-blur-md shadow-xl rounded-xl overflow-hidden animate-in fade-in-0 zoom-in-95 border"
        style={{
          background: 'var(--theme-bg-primary)',
          color: 'var(--theme-text-primary)',
          borderColor: 'var(--theme-border-tertiary)'
        }}
      >
  <DropdownMenuLabel className="text-xs uppercase tracking-wide px-3 py-1.5" style={{ color: 'var(--theme-text-muted)' }}>
          Select Theme
        </DropdownMenuLabel>
  <DropdownMenuSeparator style={{ background: 'var(--theme-border-tertiary)' }} />

        {Object.keys(themes).map((key) => {
          const active = key === currentTheme;
          const info = themeIcons[key];
          return (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key as any)}
              className="flex items-center justify-between px-3 py-2 text-sm rounded-md cursor-pointer transition"
              style={{
                background: active ? 'var(--theme-bg-hover)' : 'transparent',
                color: active ? 'var(--editor-accent)' : 'var(--theme-text-primary)'
              }}
              onMouseEnter={(e) => !active && (e.currentTarget.style.background = 'var(--theme-bg-hover)')}
              onMouseLeave={(e) => !active && (e.currentTarget.style.background = 'transparent')}
            >
              <div className="flex items-center gap-2">
                {info}
                <span className="capitalize">
                  {key === 'acrylic'
                    ? 'Acrylic (Win 11 Light)'
                    : key === 'blackmetal'
                    ? 'Black Metal'
                    : key === 'darkviolet'
                    ? 'Dark Violet'
                    : key === 'greenforest'
                    ? 'Green Forest'
                    : key === 'metallic'
                    ? 'Metallic'
                    : key === 'silver'
                    ? 'Silver'
                    : key}
                </span>
              </div>
              {active && <span className="text-xs" style={{ color: 'var(--editor-accent)' }}>✓</span>}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
