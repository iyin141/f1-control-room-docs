export function TopBar({
  breadcrumb,
  onGenerateKey,
}: {
  breadcrumb: string[];
  onGenerateKey: () => void;
}) {
  return (
    <div className="h-14 flex items-center justify-between px-8 border-b border-white/[0.06] bg-[#0A0A0F] sticky top-0 z-30">
      <div className="flex items-center text-[12px]">
        {breadcrumb.map((c, i) => {
          const last = i === breadcrumb.length - 1;
          return (
            <span key={i} className="flex items-center">
              {last ? (
                <span className="text-white text-[12px]">{c}</span>
              ) : (
                <>
                  <span className="text-white/55 text-[12px]">{c}</span>
                  <span className="text-white/30 mx-2 text-[12px]">/</span>
                </>
              )}
            </span>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onGenerateKey}
        className="text-[12px] text-white/35 hover:text-white/55 transition-colors cursor-pointer"
      >
        Get API key
      </button>
    </div>
  );
}