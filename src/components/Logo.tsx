import logoSrc from "../assets/paramount-logo.webp";
import { cn } from "../utils/cn";

// The source artwork is 1672×941 and also carries the website/phone row,
// so each variant shows a cropped region of it (in source pixels).
const SRC_W = 1672;
const crops = {
  /** Mountains, trident, PARAMOUNT, PRINT & ART */
  mark: { x: 195, y: 15, w: 1285, h: 625 },
  /** Mark plus tagline and gold swoosh */
  full: { x: 195, y: 15, w: 1285, h: 770 },
};

interface LogoProps {
  variant?: keyof typeof crops;
  alt?: string;
  /** Size it by height (e.g. "h-16"); width follows the crop's aspect ratio. */
  className?: string;
}

export default function Logo({ variant = "mark", alt = "", className }: LogoProps) {
  const c = crops[variant];
  return (
    <span className={cn("relative block overflow-hidden", className)} style={{ aspectRatio: `${c.w} / ${c.h}` }}>
      {/* multiply drops the artwork's white background onto light surfaces */}
      <img
        src={logoSrc}
        alt={alt}
        className="absolute max-w-none mix-blend-multiply"
        style={{
          width: `${(SRC_W / c.w) * 100}%`,
          left: `${(-c.x / c.w) * 100}%`,
          top: `${(-c.y / c.h) * 100}%`,
        }}
      />
    </span>
  );
}
