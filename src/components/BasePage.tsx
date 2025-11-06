import React from "react";
import HoverBorderPanel from "./HoverBorderPanel";

export interface BasePageProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

/**
 * BasePage - Komponen base untuk semua page ERP
 * Menyediakan layout konsisten dengan theme-aware styling
 */
export const BasePage: React.FC<BasePageProps> = ({
  title,
  subtitle,
  children,
  actions,
  className = "",
}) => {
  return (
    <div className={`base-page min-h-full ${className}`}>
      {/* Page Header */}
      <div className="themed-surface p-6 mb-6 rounded-lg border border-(--editor-border)">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--editor-fg)" }}>
              {title}
            </h1>
            {subtitle && (
              <p className="themed-text-muted text-sm">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex gap-2 items-center">{actions}</div>}
        </div>
      </div>

      {/* Page Content */}
      <HoverBorderPanel className="min-h-[400px]">
        <div className="space-y-4">{children}</div>
      </HoverBorderPanel>
    </div>
  );
};
