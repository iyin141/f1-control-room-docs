import { useEffect, useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

type Step = "form" | "success";

export function ApiKeyModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setStep("form");
      setEmail("");
      setLoading(false);
      setError(null);
    }
  }, [open]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        key?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || data.message || `Request failed (${res.status})`);
      } else {
        setStep("success");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* We use Radix Dialog so the overlay styling can just go on DialogContent if we disable default overlay, but Radix DialogOverlay needs its own class if we override it */}
      <DialogContent
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] bg-[#111118] border border-white/[0.10] rounded-[12px] p-8 z-50 shadow-none"
        overlayClassName="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
      >
        {step === "form" ? (
          <form onSubmit={submit}>
            <h2 className="text-white text-[16px] font-medium mb-1">Get an API key</h2>
            <p className="text-white/55 text-[12px] mb-6 leading-relaxed">
              Enter your email address. Your key will be sent instantly.
            </p>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#0A0A0F] border border-white/[0.12] rounded-[6px] px-3 py-2.5 text-white text-[13px] outline-none focus:border-[#E10600] transition-colors placeholder:text-white/25"
            />
            {error && (
              <div className="mt-4 text-[#E10600] text-[12px]">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-[#E10600] text-white text-[13px] font-medium py-2.5 rounded-[6px] hover:bg-[#c10500] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={14} className="animate-spin" />}
              {loading ? "Generating…" : "Generate key"}
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="block w-full text-center mt-3 text-[12px] text-white/35 hover:text-white/55 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </form>
        ) : (
          <div>
            <h2 className="text-white text-[14px] font-medium mb-2">
              Key sent to {email}
            </h2>
            <p className="text-white/40 text-[12px] mb-6 leading-relaxed">
              Check your inbox. Keys expire after 30 days of inactivity.
            </p>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="w-full bg-white text-[#0A0A0F] text-[13px] font-medium py-2.5 rounded-[6px] hover:bg-white/90 transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}