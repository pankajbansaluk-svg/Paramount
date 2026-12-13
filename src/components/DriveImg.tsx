import { useState, type ImgHTMLAttributes } from "react";
import { driveImageUrl, driveThumbUrl } from "../data/images";
import { cn } from "../utils/cn";

interface DriveImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  id: string;
  width?: number;
}

export default function DriveImg({ id, width = 1600, className, alt = "", ...rest }: DriveImgProps) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [loaded, setLoaded] = useState(false);

  const src =
    stage === 0 ? driveImageUrl(id, width) : stage === 1 ? driveThumbUrl(id, width) : undefined;

  if (stage === 2) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-neutral-200 text-neutral-500 text-xs",
          className
        )}
      >
        Image unavailable
      </div>
    );
  }

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setStage((s) => (s === 0 ? 1 : 2))}
      className={cn(
        "transition-opacity duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );
}
