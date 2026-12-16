import { useEffect, useState } from "react";
import FramedPhoto from "./FramedPhoto";
import {
  CANVAS_SIZE,
  CANVAS_SIZE_LANDSCAPE,
  DELIVERY_UK,
  PRICE,
  formatGBP,
  frameOptions,
  whatsappLink,
  type FrameFinish,
  type Product,
} from "../data/products";
import { cn } from "../utils/cn";

interface Props {
  product: Product | null;
  /** Frame chosen in the header; takes priority over the product's default. */
  preferredFinish?: FrameFinish | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProductModal({ product, preferredFinish, onClose, onPrev, onNext }: Props) {
  const [finish, setFinish] = useState<FrameFinish>("black");

  useEffect(() => {
    if (product) setFinish(preferredFinish ?? product.defaultFrame);
  }, [product, preferredFinish]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose, onNext, onPrev]);

  if (!product) return null;

  const frameOpt = frameOptions.find((f) => f.id === finish)!;
  const price = PRICE + frameOpt.priceDelta;
  const total = price + DELIVERY_UK;
  const size = product.landscape ? CANVAS_SIZE_LANDSCAPE : CANVAS_SIZE;

  const message = `Hi Paramount Print & Art! I'd like to order "${product.title}" (${product.collection} Collection) on canvas in a ${frameOpt.label} floating frame, size ${size}. Total: ${formatGBP(total)} (${formatGBP(price)} + ${formatGBP(DELIVERY_UK)} UK mainland delivery). If I am outside UK mainland, please tell me the delivery charge.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/80 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#f6f3ed] shadow-2xl grid lg:grid-cols-[1.15fr_1fr]"
      >
        {/* Wall preview */}
        <div
          className="relative flex items-center justify-center p-10 sm:p-14 min-h-[360px] lg:min-h-[560px]"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 0%, #ece7dd 0%, #d9d2c5 60%, #c9c1b2 100%)",
          }}
        >
          <div className={product.landscape ? "w-[90%] max-w-[520px]" : "w-[62%] max-w-[340px]"}>
            <FramedPhoto imageId={product.imageId} finish={finish} alt={product.title} imgWidth={1200} landscape={product.landscape} />
          </div>
          {/* floor line */}
          <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-stone-400/40 to-transparent" />

          <button
            onClick={onPrev}
            aria-label="Previous"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/70 hover:bg-white p-2 shadow"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            onClick={onNext}
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/70 hover:bg-white p-2 shadow"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>

        {/* Configurator */}
        <div className="p-6 sm:p-10 flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[.2em] text-amber-700 font-semibold">
                {product.collection} Collection
              </p>
              <h3 className="mt-1 font-serif text-3xl text-stone-900">{product.title}</h3>
            </div>
            <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-stone-200 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <p className="mt-4 text-sm text-stone-600 leading-relaxed">
            Printed on canvas, glued onto 9 mm MDF board or stretched on a wooden frame to make it lighter,
            then mounted in a hand-made floating frame,
            hand-finished in your chosen colour with three layers of colour for a richer texture.
            No glass. Ready to hang.
          </p>

          {/* Finish */}
          <div className="mt-7">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-stone-900">Floating frame colour</span>
              <span className="text-stone-500">{frameOpt.label}</span>
            </div>
            <div className="mt-3 flex gap-3">
              {frameOptions.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFinish(f.id)}
                  title={f.label}
                  aria-label={f.label}
                  className={cn(
                    "h-10 w-10 rounded-full ring-offset-2 ring-offset-[#f6f3ed] transition",
                    finish === f.id ? "ring-2 ring-stone-900 scale-110" : "ring-1 ring-stone-300 hover:scale-105"
                  )}
                  style={{ background: f.moulding }}
                />
              ))}
            </div>
          </div>

          {/* Size: one size only */}
          <div className="mt-7 flex justify-between text-sm">
            <span className="font-medium text-stone-900">Size</span>
            <span className="text-stone-500">{size}</span>
          </div>

          <div className="mt-5 flex justify-between text-sm">
            <span className="font-medium text-stone-900">Canvas and frame</span>
            <span className="text-stone-500">{formatGBP(price)}</span>
          </div>

          <div className="mt-5 flex justify-between gap-4 text-sm">
            <span className="font-medium text-stone-900">Delivery</span>
            <span className="text-right text-stone-500">
              {formatGBP(DELIVERY_UK)} in UK mainland
              <br />
              Other countries on request
            </span>
          </div>

          {/* Price + CTA */}
          <div className="mt-auto pt-8">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs text-stone-500">Total incl. UK mainland delivery</div>
                <div className="font-serif text-3xl text-stone-900">{formatGBP(total)}</div>
              </div>
              <div className="text-xs text-stone-500 text-right">
                Ships in 5–7 days
              </div>
            </div>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
