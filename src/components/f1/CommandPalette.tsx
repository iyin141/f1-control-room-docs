import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { ENDPOINT_SECTIONS } from "@/content/endpoints";
import { NAV_SECTIONS } from "@/content/sections";
import { MethodBadge } from "./MethodBadge";

export type PaletteTarget = { sectionId: string; anchor?: string };

/** Cmd+K (Ctrl+K) palette over every docs page and endpoint. Picking an endpoint opens its section and scrolls to it. */
export function CommandPalette({ open, onOpenChange, onPick }: { open: boolean; onOpenChange: (o: boolean) => void; onPick: (t: PaletteTarget) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const pick = (t: PaletteTarget) => {
    onOpenChange(false);
    onPick(t);
  };
  const item =
    "flex cursor-pointer items-center gap-3 rounded-[4px] px-3 py-2 text-[13px] text-text/70 data-[selected=true]:bg-surface-up data-[selected=true]:text-text";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Content
          className="fixed left-1/2 top-[12vh] z-50 w-[min(640px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-[6px] border border-text/[0.14] bg-surface"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Search the docs</Dialog.Title>
          <Command label="Search the docs" loop>
            <div className="flex items-center gap-2 border-b border-text/[0.10] px-3">
              <Search size={16} className="shrink-0 text-text/50" aria-hidden />
              <Command.Input
                autoFocus
                placeholder="Search endpoints and pages, e.g. telemetry, chaos, /drivers"
                className="h-12 w-full bg-transparent text-[14px] text-text outline-none placeholder:text-text/40"
              />
            </div>
            <Command.List className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-center text-[13px] text-text/50">No match.</Command.Empty>
              <Command.Group heading="Pages" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-text/40">
                {NAV_SECTIONS.flatMap((s) => s.items).map((i) => (
                  <Command.Item key={i.id} value={`page ${i.label} ${i.id}`} onSelect={() => pick({ sectionId: i.id })} className={item}>
                    {i.label}
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Endpoints" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-text/40">
                {ENDPOINT_SECTIONS.flatMap((s) =>
                  s.endpoints.map((e) => {
                    const anchor = e.method + e.path.replace(/\//g, "-");
                    return (
                      <Command.Item
                        key={anchor}
                        value={`${e.method} ${e.path} ${s.label} ${e.description}`}
                        onSelect={() => pick({ sectionId: s.id, anchor })}
                        className={item}
                      >
                        <MethodBadge method={e.method} />
                        <span className="min-w-0 flex-1 truncate font-mono text-[12px]">{e.path}</span>
                        <span className="shrink-0 text-[11px] text-text/40">{s.label}</span>
                      </Command.Item>
                    );
                  }),
                )}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Opens the palette from a button; shows the platform's shortcut. */
export function usePaletteShortcutLabel() {
  const [label, setLabel] = useState("Ctrl K");
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setLabel("⌘K");
  }, []);
  return label;
}
