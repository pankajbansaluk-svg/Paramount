import { frameOptions, type FrameFinish } from "../data/products";
import { cn } from "../utils/cn";

interface FrameChooserProps {
  value: FrameFinish | null;
  /** Called with the picked finish, or null when the current one is clicked again. */
  onChange: (finish: FrameFinish | null) => void;
  className?: string;
}

// L-shaped moulding corner, like the frame samples: arms 32% thick, mitred at the corner.
const CORNER = "polygon(100% 0,100% 100%,0 100%,0 68%,68% 68%,68% 0)";

export default function FrameChooser({ value, onChange, className }: FrameChooserProps) {
  const chosen = frameOptions.find((f) => f.id === value);

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="whitespace-nowrap text-[10px] xl:text-[11px] uppercase tracking-[.15em] xl:tracking-[.2em] font-semibold text-amber-700">
        Choose your frame
        {chosen && (
          <span className="hidden xl:inline normal-case tracking-normal font-medium text-stone-600"> · {chosen.label}</span>
        )}
      </span>
      <div className="flex items-center gap-1 xl:gap-2">
        {frameOptions.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onChange(value === f.id ? null : f.id)}
            title={f.label}
            aria-label={`${f.label} frame`}
            aria-pressed={value === f.id}
            className={cn(
              "h-7 w-7 xl:h-8 xl:w-8 rounded-md p-[5px] transition",
              value === f.id ? "bg-white ring-2 ring-stone-900" : "hover:bg-stone-200/70 hover:-translate-y-0.5"
            )}
          >
            <span className="block h-full w-full" style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,.35))" }}>
              <span className="relative block h-full w-full" style={{ background: f.moulding, clipPath: CORNER }}>
                {/* mitre joint */}
                <span
                  className="absolute left-[68%] top-[68%] h-[32%] w-[32%]"
                  style={{ background: "linear-gradient(to top right, transparent 44%, rgba(0,0,0,.3) 50%, transparent 56%)" }}
                />
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
