import { useCallback, useMemo, useState } from "react";
import FrameChooser from "./components/FrameChooser";
import FramedPhoto from "./components/FramedPhoto";
import Logo from "./components/Logo";
import ProductModal from "./components/ProductModal";
import {
  CANVAS_SIZE,
  PRICE,
  collectionNames,
  formatGBP,
  frameOptions,
  products,
  whatsappLink,
  type FrameFinish,
  type Product,
} from "./data/products";
import { cn } from "./utils/cn";

const BRAND = "Paramount Print & Art";
/** Frame shown on each collection cover until a frame is chosen in the header. */
const COVER_FINISHES: FrameFinish[] = ["walnut", "black", "oak", "slate"];

export default function App() {
  const [filter, setFilter] = useState<string>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Frame colour picked in the header; null keeps each piece's own default.
  const [frame, setFrame] = useState<FrameFinish | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.collection === filter)),
    [filter]
  );

  const activeIndex = visible.findIndex((p) => p.id === activeId);
  const active: Product | null = activeIndex >= 0 ? visible[activeIndex] : null;

  const close = useCallback(() => setActiveId(null), []);
  const next = useCallback(() => {
    if (activeIndex < 0) return;
    setActiveId(visible[(activeIndex + 1) % visible.length].id);
  }, [activeIndex, visible]);
  const prev = useCallback(() => {
    if (activeIndex < 0) return;
    setActiveId(visible[(activeIndex - 1 + visible.length) % visible.length].id);
  }, [activeIndex, visible]);

  // Gallery wall of 20" × 32" canvases: left/width are % of the wall's width, top is % of its height.
  const heroWall: { product: Product; finish: FrameFinish; left: number; top: number; width: number }[] = [
    { product: products[0], finish: "walnut", left: 5, top: 17, width: 30 },
    { product: products[13], finish: "black", left: 41, top: 6, width: 20 },
    { product: products[16], finish: "slate", left: 67, top: 12, width: 26 },
    { product: products[1], finish: "oak", left: 41, top: 51, width: 17 },
    { product: products[20], finish: "white", left: 64, top: 67, width: 14 },
  ];

  return (
    <div className="min-h-screen bg-[#f6f3ed] text-stone-900 antialiased selection:bg-amber-200">
      {/* ───────── NAV ───────── */}
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#f6f3ed]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 h-24">
          <a href="#" className="flex items-center">
            <Logo alt={BRAND} className="h-16 sm:h-20" />
          </a>
          <FrameChooser value={frame} onChange={setFrame} className="hidden xl:flex flex-col gap-1.5" />
          <nav className="hidden md:flex items-center gap-8 text-sm text-stone-600">
            <a href="#shop" className="hover:text-stone-900">Shop</a>
            <a href="#collections" className="hover:text-stone-900">Collections</a>
            <a href="#custom" className="hover:text-stone-900">Custom Framing</a>
            <a href="#process" className="hover:text-stone-900">Process</a>
            <a
              href={whatsappLink(`Hi ${BRAND}! I have a question about your framed photos.`)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-stone-900 px-4 py-2 text-white hover:bg-stone-700 transition"
            >
              Enquire
            </a>
          </nav>
          <button className="md:hidden p-2" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
        {/* below xl the header has no room beside the nav, so the picker gets its own row */}
        <div className="xl:hidden flex justify-center border-t border-stone-200/70 px-5 py-2">
          <FrameChooser value={frame} onChange={setFrame} />
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-stone-200 px-5 py-4 flex flex-col gap-3 text-sm">
            {["shop", "collections", "custom", "process"].map((s) => (
              <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)} className="capitalize py-1">
                {s === "custom" ? "Custom Framing" : s}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ───────── HERO ───────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-10 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold">
              Hand-finished · Ready to hang
            </p>
            <h1 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
              Moments worth <em className="italic text-amber-800">framing.</em>
            </h1>
            <p className="mt-6 max-w-md text-stone-600 leading-relaxed">
              Fine art prints on canvas, set in floating frames that are hand-made and hand-finished
              in the colour you choose. Pick a piece from our collection or send us your own photograph.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#shop"
                className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-700 transition"
              >
                Shop the collection
              </a>
              <a
                href="#custom"
                className="rounded-full border border-stone-400 px-6 py-3 text-sm font-medium hover:bg-white transition"
              >
                Frame my photo
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-stone-500">
              <span>★★★★★ 4.9 · 1,200+ frames delivered</span>
              <span className="hidden sm:inline">Free delivery across India</span>
            </div>
          </div>

          {/* Gallery wall */}
          <div
            className="relative rounded-3xl p-6 sm:p-10 overflow-hidden"
            style={{
              background: "radial-gradient(100% 80% at 50% 0%, #ebe5d9 0%, #d8d0c1 65%, #c7beae 100%)",
            }}
          >
            <div className="relative" style={{ aspectRatio: "6 / 5" }}>
              {heroWall.map(({ product, finish, left, top, width }) => (
                <button
                  key={product.id}
                  onClick={() => { setFilter("All"); setActiveId(product.id); }}
                  className="group absolute"
                  style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
                >
                  <FramedPhoto imageId={product.imageId} finish={frame ?? finish} hoverLift />
                </button>
              ))}
            </div>
            <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-stone-500/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* ───────── TRUST STRIP ───────── */}
      <section className="border-y border-stone-200 bg-white/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {[
            ["Printed on canvas", "Mounted on pine wood frames"],
            ["Floating frames", "Hand-made & hand-finished"],
            ["No glass", "Nothing between you and the canvas"],
            ["Ready to hang", "Hardware included"],
          ].map(([t, s]) => (
            <div key={t} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              <div>
                <div className="font-medium">{t}</div>
                <div className="text-xs text-stone-500">{s}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── COLLECTIONS ───────── */}
      <section id="collections" className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold">Collections</p>
            <h2 className="mt-2 font-serif text-4xl">Curated series</h2>
          </div>
          <a href="#shop" className="text-sm underline underline-offset-4 hover:text-amber-800">View all 35 Arts to choose</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {collectionNames.map((c, i) => {
            const items = products.filter((p) => p.collection === c);
            const cover = items[0];
            return (
              <a
                key={c}
                href="#shop"
                onClick={() => setFilter(c)}
                className="group relative overflow-hidden rounded-2xl p-6 pt-10 flex flex-col items-center"
                style={{
                  background: i % 2 ? "linear-gradient(180deg,#e8e1d4,#d8cfbe)" : "linear-gradient(180deg,#dfd8cb,#cbc1b0)",
                }}
              >
                <div className="w-[70%]">
                  <FramedPhoto
                    imageId={cover.imageId}
                    finish={frame ?? COVER_FINISHES[i]}
                    hoverLift
                    imgWidth={600}
                  />
                </div>
                <div className="mt-8 text-center">
                  <h3 className="font-serif text-2xl">{c}</h3>
                  <p className="text-xs text-stone-600 mt-1">
                    {items.length} Arts to choose · {formatGBP(PRICE)} each
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ───────── SHOP ───────── */}
      <section id="shop" className="bg-[#efeae0] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold">Shop</p>
              <h2 className="mt-2 font-serif text-4xl">Framed canvas prints</h2>
              <p className="mt-2 text-sm text-stone-600">
                Click any piece to preview it on a wall and choose your frame colour. Every canvas is {CANVAS_SIZE}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", ...collectionNames].map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm transition border",
                    filter === c
                      ? "bg-stone-900 text-white border-stone-900"
                      : "bg-white/70 border-stone-300 hover:border-stone-500"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {visible.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className="group text-left focus:outline-none"
              >
                <div
                  className="rounded-xl p-5 sm:p-7 flex items-center justify-center"
                  style={{ background: "radial-gradient(100% 80% at 50% 0%, #e9e3d7 0%, #d5ccbc 100%)" }}
                >
                  <div className="w-[82%]">
                    <FramedPhoto
                      imageId={p.imageId}
                      finish={frame ?? p.defaultFrame}
                      alt={p.title}
                      hoverLift
                      imgWidth={600}
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <div className="font-serif text-lg leading-tight">{p.title}</div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {p.collection} · {frameOptions.find((f) => f.id === (frame ?? p.defaultFrame))?.label}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{formatGBP(PRICE)}</div>
                    {p.tag && (
                      <span
                        className={cn(
                          "mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide",
                          p.tag === "Bestseller" && "bg-amber-100 text-amber-800",
                          p.tag === "New" && "bg-emerald-100 text-emerald-800",
                          p.tag === "Limited" && "bg-stone-900 text-white"
                        )}
                      >
                        {p.tag}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINISHES ───────── */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold">Floating frames</p>
            <h2 className="mt-2 font-serif text-4xl">Six colours, finished by hand.</h2>
            <p className="mt-4 text-stone-600 leading-relaxed">
              Every floating frame is hand-made and hand-coloured in the finish you choose, with
              three layers of colour for a richer texture. Your canvas is glued onto 9 mm MDF board,
              then mounted into the frame — no glass, so the canvas stays on show.
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5">
            {frameOptions.map((f, i) => (
              <div key={f.id} className="text-center">
                <FramedPhoto
                  imageId={products[(i * 6) % products.length].imageId}
                  finish={f.id}
                  imgWidth={400}
                />
                <div className="mt-3 text-xs sm:text-sm font-medium">{f.label}</div>
                <div className="text-[11px] text-stone-500">
                  {f.priceDelta ? `+${formatGBP(f.priceDelta)}` : "Included"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROCESS ───────── */}
      <section id="process" className="bg-stone-900 text-stone-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] uppercase tracking-[.25em] text-amber-400 font-semibold">How it works</p>
          <h2 className="mt-2 font-serif text-4xl">From screen to wall in four steps</h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              ["01", "Choose", "Pick a piece from the collection, or upload your own photograph."],
              ["02", "Customise", `Choose your floating frame colour. Every canvas is ${CANVAS_SIZE}. See a live preview.`],
              ["03", "We craft", "Printed on canvas, glued onto 9 mm MDF board and mounted in a floating frame hand-finished with three layers of colour."],
              ["04", "Hang & enjoy", "Delivered safely to your door with hanging hardware included."],
            ].map(([n, t, d]) => (
              <div key={n} className="border-t border-stone-700 pt-6">
                <div className="font-serif text-3xl text-amber-400">{n}</div>
                <div className="mt-3 text-lg font-medium">{t}</div>
                <p className="mt-2 text-sm text-stone-400 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CUSTOM FRAMING ───────── */}
      <section id="custom" className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center rounded-3xl bg-white p-8 sm:p-14 border border-stone-200">
          <div
            className="rounded-2xl p-10 flex items-center justify-center"
            style={{ background: "radial-gradient(100% 80% at 50% 0%, #ebe5d9 0%, #d3cabb 100%)" }}
          >
            <div className="w-[60%]">
              <FramedPhoto imageId={products[24].imageId} finish={frame ?? "oak"} imgWidth={800} />
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold">Custom framing</p>
            <h2 className="mt-2 font-serif text-4xl">Have a photo you love?</h2>
            <p className="mt-4 text-stone-600 leading-relaxed">
              Send us your photograph on WhatsApp — a wedding portrait, a family memory, a
              travel shot — and we'll print it on canvas and mount it on a pine wood frame or in a
              hand-finished floating frame, to the same standard as our collection. Every canvas
              is made at {CANVAS_SIZE}.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-stone-700">
              {["Colour-corrected by our print team", "Proof shared before printing", "Multi-photo collage frames available", "Bulk & corporate orders welcome"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-amber-700"><path d="m5 12 5 5L20 7" /></svg>
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(`Hi ${BRAND}! I'd like to get my own photo framed. Here are the details:`)}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition"
            >
              Send your photo on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ───────── TESTIMONIALS ───────── */}
      <section className="bg-[#efeae0] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] uppercase tracking-[.25em] text-amber-700 font-semibold text-center">Reviews</p>
          <h2 className="mt-2 font-serif text-4xl text-center">Loved on walls everywhere</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              ["Priya S.", "Mumbai", "The walnut frame is gorgeous and the print quality is far better than I expected. Already ordered two more."],
              ["Arjun M.", "Bengaluru", "Sent them a 15-year-old photo of my parents. They restored the colours and framed it beautifully. My mother cried."],
              ["Neha & Karan", "Delhi", "Ordered 9 frames for our living room gallery wall. Packaging was superb and every piece arrived perfect."],
            ].map(([n, c, q]) => (
              <figure key={n} className="rounded-2xl bg-white p-7 border border-stone-200">
                <div className="text-amber-500 text-sm tracking-widest">★★★★★</div>
                <blockquote className="mt-4 text-stone-700 leading-relaxed">“{q}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-medium">{n}</span>
                  <span className="text-stone-500"> · {c}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA + FOOTER ───────── */}
      <footer className="bg-stone-900 text-stone-300">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
          <div>
            <div className="inline-block rounded-xl bg-[#f6f3ed] px-5 py-4">
              <Logo variant="full" alt={BRAND} className="h-28" />
            </div>
            <p className="mt-4 max-w-sm text-sm text-stone-400 leading-relaxed">
              Canvas prints, hand-finished floating frames and custom framing. Made with care,
              delivered across India.
            </p>
          </div>
          <div className="text-sm">
            <div className="text-white font-medium mb-3">Explore</div>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#shop" className="hover:text-white">Shop</a></li>
              <li><a href="#collections" className="hover:text-white">Collections</a></li>
              <li><a href="#custom" className="hover:text-white">Custom framing</a></li>
              <li><a href="#process" className="hover:text-white">How it works</a></li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="text-white font-medium mb-3">Contact</div>
            <ul className="space-y-2 text-stone-400">
              <li>
                <a href={whatsappLink(`Hi ${BRAND}!`)} target="_blank" rel="noreferrer" className="hover:text-white">
                  WhatsApp us
                </a>
              </li>
              <li>hello@devanarts.co.uk</li>
              <li>Mon–Sat, 10am–7pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 text-xs text-stone-500 flex flex-col sm:flex-row justify-between gap-2">
            <span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span>
            <span>Prices include GST · Free shipping on all orders</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={whatsappLink(`Hi ${BRAND}!`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-13 w-13 place-items-center rounded-full bg-emerald-600 p-3.5 text-white shadow-xl hover:bg-emerald-700 transition"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>
      </a>

      <ProductModal product={active} preferredFinish={frame} onClose={close} onNext={next} onPrev={prev} />
    </div>
  );
}
