import { Menu, Search } from "lucide-react";
import { usePaletteShortcutLabel } from "./CommandPalette";

export function TopBar({
  breadcrumb,
  onGenerateKey,
  onSearch,
  onMenu,
}: {
  breadcrumb: string[];
  onGenerateKey: () => void;
  onSearch: () => void;
  onMenu: () => void;
}) {
  const shortcut = usePaletteShortcutLabel();
  return (
    <div className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-text/[0.08] bg-bg px-4 md:px-8">
      <div className="flex min-w-0 items-center gap-3 text-[12px]">
        <button type="button" onClick={onMenu} aria-label="Open navigation" className="rounded-[4px] p-1.5 text-text/60 hover:text-text md:hidden">
          <Menu size={18} />
        </button>
        <span className="hidden min-w-0 items-center truncate sm:flex">
          {breadcrumb.map((c, i) => {
            const last = i === breadcrumb.length - 1;
            return (
              <span key={i} className="flex items-center">
                {last ? (
                  <span className="text-[12px] text-text">{c}</span>
                ) : (
                  <>
                    <span className="text-[12px] text-text/55">{c}</span>
                    <span className="mx-2 text-[12px] text-text/30">/</span>
                  </>
                )}
              </span>
            );
          })}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-4">
        <button
          type="button"
          onClick={onSearch}
          className="flex h-8 items-center gap-2 rounded-[4px] border border-text/[0.14] bg-surface px-3 text-[12px] text-text/60 transition-colors duration-100 hover:text-text"
        >
          <Search size={14} aria-hidden />
          <span>Search</span>
          <kbd className="font-mono text-[10px] text-text/40">{shortcut}</kbd>
        </button>
        <button
          type="button"
          onClick={onGenerateKey}
          className="cursor-pointer text-[12px] text-text/55 transition-colors hover:text-text"
        >
          Get API key
        </button>
      </div>
    </div>
  );
}
