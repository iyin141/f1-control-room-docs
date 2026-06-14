import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
  const section = SECTIONS[activeId] ?? SECTIONS.introduction;

  return (
    <div className="flex min-h-screen bg-[#0A0A0F] text-white font-sans antialiased ml-[220px]">
      <Sidebar activeId={activeId} onSelect={setActiveId} onGenerateKey={() => setModalOpen(true)} />

      <div className="flex flex-1 flex-col">
        <TopBar breadcrumb={section.breadcrumb} onGenerateKey={() => setModalOpen(true)} />
        <div className="flex flex-1">
          <main className="flex-1 w-full px-12 py-10">
            {section.kind === "doc" ? (
              <DocPage id={section.id} onSelect={setActiveId} />
            ) : (
              <EndpointSectionView
                section={section}
              />
            )}
          </main>
        </div>
      </div>

      <ApiKeyModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
