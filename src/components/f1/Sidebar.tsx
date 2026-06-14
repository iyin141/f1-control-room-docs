import { NAV_SECTIONS } from "@/content/sections";
import { MethodBadge } from "./MethodBadge";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import logoIcon from "@/Logo_icon.png";

export function Sidebar({
  activeId,
  onSelect,
  onGenerateKey,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  onGenerateKey?: () => void;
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
    <aside className="w-[220px] h-screen bg-[#111118] border-r border-white/[0.06] flex flex-col fixed left-0 top-0 z-40">
      <div className="h-16 flex items-center px-4 border-b border-white/[0.06]">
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
                className="w-full text-left px-4 pt-5 pb-1 text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium flex items-center justify-between"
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
                              ? "flex items-center h-9 px-4 text-[12px] text-white border-l-2 border-[#E10600] bg-[#E10600]/[0.05] cursor-pointer"
                              : "flex items-center h-9 px-4 text-[12px] text-white/35 border-l-2 border-transparent hover:text-white/60 hover:bg-white/[0.02] transition-colors duration-100 cursor-pointer",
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

      <div className="mt-auto p-4 border-t border-white/[0.06] flex flex-col gap-3">
        <a
          href="https://app.f1controlroomdocs.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left"
        >
          display project →
        </a>
        <a
          href="https://api.f1controlroomdocs.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left"
        >
          backend api →
        </a>
        <a
          href="https://api.f1controlroomdocs.com/api/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left"
        >
          swagger docs →
        </a>
        {onGenerateKey && (
          <button
            onClick={onGenerateKey}
            className="text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left"
          >
            Get API key →
          </button>
        )}
      </div>
    </aside>
  );
}