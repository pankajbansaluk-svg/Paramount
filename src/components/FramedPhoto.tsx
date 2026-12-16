import type { CSSProperties } from "react";
import DriveImg from "./DriveImg";
import { imageCrops, type ImageCrop } from "../data/images";
import { CANVAS_ASPECT, frameOptions, type FrameFinish } from "../data/products";
import { cn } from "../utils/cn";

const [aw, ah] = CANVAS_ASPECT.split("/").map(Number);
const PORTRAIT_RATIO = aw / ah;

/**
 * Shows only the artwork part of a photo, filling the canvas like object-fit: cover.
 * A box with the artwork's own shape covers the canvas, and the photo is placed in
 * that box so the artwork fills it exactly, so nothing is stretched.
 */
function cropStyles(c: ImageCrop, canvasRatio: number): { box: CSSProperties; img: CSSProperties } {
  const artRatio = (c.w / c.h) * c.ar;
  const boxW = artRatio > canvasRatio ? (artRatio / canvasRatio) * 100 : 100;
  const boxH = artRatio > canvasRatio ? 100 : (canvasRatio / artRatio) * 100;
  return {
    box: {
      position: "absolute",
      width: `${boxW}%`,
      height: `${boxH}%`,
      left: `${(100 - boxW) / 2}%`,
      top: `${(100 - boxH) / 2}%`,
    },
    img: {
      position: "absolute",
      maxWidth: "none",
      width: `${100 / c.w}%`,
      height: `${100 / c.h}%`,
      left: `${(-c.x / c.w) * 100}%`,
      top: `${(-c.y / c.h) * 100}%`,
    },
  };
}

interface FramedPhotoProps {
  imageId: string;
  finish: FrameFinish;
  alt?: string;
  className?: string;
  imgWidth?: number;
  hoverLift?: boolean;
  /** Turn the frame on its side, for wide pictures. */
  landscape?: boolean;
}

// "Frameless" floating frame, proportioned like the sample photo: a ~6% face, a ~2%
// recessed channel (the frame's own inner wall, in shadow) and the canvas floating
// inside. Sizes are shares of the frame's width so thumbnails and large previews match.
// A landscape frame is wider, so the same moulding is a smaller share of its width.
const FACE = { portrait: "max(4px, 6%)", landscape: "max(4px, 4%)" };
const CHANNEL = { portrait: "max(2px, 2%)", landscape: "max(2px, 1.35%)" };

export default function FramedPhoto({
  imageId,
  finish,
  alt = "",
  className,
  imgWidth = 800,
  hoverLift = false,
  landscape = false,
}: FramedPhotoProps) {
  const shape = landscape ? "landscape" : "portrait";
  const ratio = landscape ? 1 / PORTRAIT_RATIO : PORTRAIT_RATIO;
  const opt = frameOptions.find((f) => f.id === finish) ?? frameOptions[0];
  const crop = imageCrops[imageId];
  const cs = crop && cropStyles(crop, ratio);

  return (
    <div
      className={cn(
        "relative transition-transform duration-500",
        hoverLift && "group-hover:-translate-y-1.5",
        className
      )}
      style={{
        padding: FACE[shape],
        background: opt.moulding,
        boxShadow:
          "0 30px 50px -20px rgba(0,0,0,.45), 0 12px 20px -12px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.25), inset 0 -1px 0 rgba(0,0,0,.35)",
      }}
    >
      {/* recessed channel: frame colour in shadow, darkest under the top lip; no glass */}
      <div
        style={{
          padding: CHANNEL[shape],
          background: `linear-gradient(rgba(0,0,0,.22), rgba(0,0,0,.22)), ${opt.moulding}`,
          boxShadow:
            "0 0 0 1px rgba(255,255,255,.3), inset 0 4px 5px -1px rgba(0,0,0,.55), inset 3px 0 4px -1px rgba(0,0,0,.3), inset 0 0 0 1px rgba(0,0,0,.2)",
        }}
      >
        {/* the canvas sets the shape; the frame wraps around it */}
        <div
          className="relative w-full overflow-hidden rounded-[2px] bg-neutral-300"
          style={{ aspectRatio: ratio, boxShadow: "0 2px 3px rgba(0,0,0,.45)" }}
        >
          {cs ? (
            <div style={cs.box}>
              <DriveImg key={imageId} id={imageId} width={imgWidth} alt={alt} style={cs.img} />
            </div>
          ) : (
            <DriveImg key={imageId} id={imageId} width={imgWidth} alt={alt} className="h-full w-full object-cover" />
          )}
          {/* wrapped canvas edges: catching light along the top, shaded down the sides */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2px]"
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,.55), inset 1px 0 2px rgba(0,0,0,.35), inset -1px 0 2px rgba(0,0,0,.25), inset 0 -1px 2px rgba(0,0,0,.3)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
