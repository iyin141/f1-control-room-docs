import { NAV_SECTIONS } from "@/content/sections";
import { MethodBadge } from "./MethodBadge";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import logoIcon from "@/Logo_icon.png";

export function Sidebar({
  activeId,
  onSelect,
  onGenerateKey,
  mobileOpen = false,
  onClose,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  onGenerateKey?: () => void;
  /** Phones and tablets: the sidebar is a drawer opened from the top bar. */
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  // Initialize active group to open
  useEffect(() => {
    const initialOpen: Record<string, boolean> = {};
    NAV_SECTIONS.forEach((section) => {
      if (section.items.some((item) => item.id === activeId)) {
        initialOpen[section.label] = true;
      }
    });
    setOpenGroups((prev) => ({ ...prev, ...initialOpen }));
  }, [activeId]);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <>
    {mobileOpen ? <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={onClose} aria-hidden /> : null}
    <aside
      className={cn(
        "w-[260px] md:w-[220px] h-screen bg-surface border-r border-text/[0.08] flex-col fixed left-0 top-0 z-50 md:z-40 md:flex",
        mobileOpen ? "flex" : "hidden",
      )}
      aria-label="Docs navigation"
    >
      <div className="h-16 flex items-center px-4 border-b border-text/[0.06]">
        <img src={logoIcon} alt="F1 Control Room API" className="" />
        
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {NAV_SECTIONS.map((section) => {
          const isOpen = openGroups[section.label];
          return (
            <div key={section.label} className="mb-2">
              <button
                type="button"
                onClick={() => toggleGroup(section.label)}
                className="w-full text-left px-4 pt-5 pb-1 text-[10px] uppercase tracking-[0.12em] text-text/30 font-medium flex items-center justify-between"
              >
                {section.label}
                <span className="text-[12px]">{isOpen ? '∨' : '›'}</span>
              </button>
              
              {isOpen && (
                <ul className="mt-1">
                  {section.items.map((item) => {
                    const active = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onSelect(item.id)}
                          className={cn(
                            active
                              ? "flex items-center h-9 px-4 text-[12px] text-text border-l-2 border-accent bg-surface-up cursor-pointer"
                              : "flex items-center h-9 px-4 text-[12px] text-text/35 border-l-2 border-transparent hover:text-text/60 hover:bg-text/[0.02] transition-colors duration-100 cursor-pointer",
                            "w-full text-left"
                          )}
                        >
                          <span className="truncate">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="mt-auto p-4 border-t border-text/[0.06] flex flex-col gap-3">
        <a
          href="https://app.f1controlroomdocs.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-text/35 hover:text-text/60 transition-colors cursor-pointer w-full text-left"
        >
          display project →
        </a>
        <a
          href="https://api.f1controlroomdocs.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-text/35 hover:text-text/60 transition-colors cursor-pointer w-full text-left"
        >
          backend api →
        </a>
        <a
          href="https://api.f1controlroomdocs.com/api/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-text/35 hover:text-text/60 transition-colors cursor-pointer w-full text-left"
        >
          swagger docs →
        </a>
        {onGenerateKey && (
          <button
            onClick={onGenerateKey}
            className="text-[12px] text-text/35 hover:text-text/60 transition-colors cursor-pointer w-full text-left"
          >
            Get API key →
          </button>
        )}
      </div>
    </aside>
    </>
  );
}