import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CommandPalette, type PaletteTarget } from "@/components/f1/CommandPalette";
import { SECTIONS } from "@/content/sections";
import { Sidebar } from "@/components/f1/Sidebar";
import { TopBar } from "@/components/f1/TopBar";
import { DocPage } from "@/components/f1/DocPage";
import { EndpointSectionView } from "@/components/f1/EndpointSectionView";
import { ApiKeyModal } from "@/components/f1/ApiKeyModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "F1 API · Docs" },
      { name: "description", content: "F1 API documentation — races, drivers, telemetry, and more." },
      { property: "og:title", content: "F1 API · Docs" },
      { property: "og:description", content: "F1 API documentation — races, drivers, telemetry, and more." },
    ],
  }),
  component: F1DocsApp,
});

function F1DocsApp() {
  const [activeId, setActiveId] = useState<string>("introduction");
  const [modalOpen, setModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const section = SECTIONS[activeId] ?? SECTIONS.introduction;

  const select = (id: string) => {
    setActiveId(id);
    setNavOpen(false);
    window.scrollTo({ top: 0 });
  };
  // Endpoint picked in the palette: open its section, then scroll to the endpoint once it has rendered.
  const jump = ({ sectionId, anchor }: PaletteTarget) => {
    select(sectionId);
    if (anchor) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" })));
  };

  return (
    <div className="flex min-h-screen bg-bg text-text antialiased md:ml-[220px]">
      <Sidebar activeId={activeId} onSelect={select} onGenerateKey={() => setModalOpen(true)} mobileOpen={navOpen} onClose={() => setNavOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          breadcrumb={section.breadcrumb}
          onGenerateKey={() => setModalOpen(true)}
          onSearch={() => setPaletteOpen(true)}
          onMenu={() => setNavOpen(true)}
        />
        <div className="flex flex-1">
          <main className="w-full min-w-0 flex-1 px-4 py-8 md:px-12 md:py-10">
            {section.kind === "doc" ? (
              <DocPage id={section.id} onSelect={select} />
            ) : (
              <EndpointSectionView
                section={section}
              />
            )}
          </main>
        </div>
      </div>

      <ApiKeyModal open={modalOpen} onOpenChange={setModalOpen} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} onPick={jump} />
    </div>
  );
}
