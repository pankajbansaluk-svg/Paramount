import { driveImages } from "./images";

export type FrameFinish = "black" | "white" | "grey" | "slate" | "oak" | "walnut";

export interface FrameOption {
  id: FrameFinish;
  label: string;
  /** CSS gradient / colour of the moulding */
  moulding: string;
  priceDelta: number;
}

// The six hand-finished floating frame colours, in the order of the sample photo.
// Mid tones are measured from the lit faces of the mouldings in that photo.
export const frameOptions: FrameOption[] = [
  {
    id: "black",
    label: "Black",
    moulding: "linear-gradient(135deg,#262624 0%,#0b0b09 50%,#1c1c1a 100%)",
    priceDelta: 0,
  },
  {
    id: "white",
    label: "White",
    moulding: "linear-gradient(135deg,#f4f3ef 0%,#e5e4df 50%,#eeede8 100%)",
    priceDelta: 0,
  },
  {
    id: "grey",
    label: "Light Grey",
    moulding: "linear-gradient(135deg,#94968a 0%,#838577 50%,#8c8e81 100%)",
    priceDelta: 0,
  },
  {
    id: "slate",
    label: "Slate Grey",
    moulding: "linear-gradient(135deg,#4f5b5d 0%,#3f4b4d 50%,#485456 100%)",
    priceDelta: 0,
  },
  {
    id: "oak",
    label: "Honey Oak",
    moulding: "linear-gradient(135deg,#d49d5a 0%,#c68e4b 50%,#b57c33 100%)",
    priceDelta: 0,
  },
  {
    id: "walnut",
    label: "Dark Walnut",
    moulding: "linear-gradient(135deg,#5a3f34 0%,#4a3229 50%,#3a241b 100%)",
    priceDelta: 0,
  },
];

/** We make one size only: every canvas is 20" × 32". */
export const CANVAS_SIZE = '20" × 32"';
/** On-screen shape of the photo; the owner picked 2:3 over the exact 5:8 as looking right. */
export const CANVAS_ASPECT = "2 / 3";
export const PRICE = 55;

export interface Product {
  id: string;
  imageId: string;
  title: string;
  collection: string;
  defaultFrame: FrameFinish;
  tag?: "Bestseller" | "New" | "Limited";
}

const collections = ["Heritage", "Studio", "Classic", "Signature"] as const;
const finishes: FrameFinish[] = ["black", "walnut", "oak", "slate", "white", "grey"];

export const products: Product[] = driveImages.map((img, i) => {
  const collection =
    img.name.includes("2026-10-01")
      ? "Heritage"
      : img.name.includes("2026-10-10")
      ? "Studio"
      : img.name.includes("2026-10-08")
      ? "Classic"
      : "Signature";

  return {
    id: `frame-${String(i + 1).padStart(2, "0")}`,
    imageId: img.id,
    title: `No. ${String(i + 1).padStart(2, "0")}`,
    collection,
    defaultFrame: finishes[i % finishes.length],
    tag: i % 7 === 0 ? "Bestseller" : i % 11 === 3 ? "Limited" : i < 3 ? "New" : undefined,
  };
});

export const collectionNames = [...collections];

export const WHATSAPP_NUMBER = "+447961890475"; // replace with the real number

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const formatGBP = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
