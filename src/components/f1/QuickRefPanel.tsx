import { useEffect, useState } from 'react';

export function QuickRefPanel() {
  const [activeEndpointId, setActiveEndpointId] = useState<string | null>(null);

  useEffect(() => {
    // Basic IntersectionObserver to track active endpoint
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveEndpointId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    const elements = document.querySelectorAll('[data-endpoint-id]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="hidden xl:block w-[280px] shrink-0 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto border-l border-white/[0.06] px-6 py-8 bg-[#0A0A0F]">
      <div className="text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-4">
        REQUEST
      </div>
      
      {activeEndpointId ? (
        <div className="bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] font-mono text-[11px] text-white/70 mb-6">
          GET /api/{activeEndpointId}
        </div>
      ) : (
        <div className="bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] font-mono text-[11px] text-white/70 mb-6">
          Select an endpoint
        </div>
      )}

      <div className="text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-3">
        RESPONSE SHAPE
      </div>

      <div className="bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] font-mono text-[11px] text-white/70">
        {`{ ... }`}
      </div>
    </div>
  );
}
