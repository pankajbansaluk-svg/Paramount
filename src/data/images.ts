/** The shop's categories, in the order they are shown. */
export const categories = ["Spiritual", "Animals & Birds", "Landscapes & Nature", "Modern Art"] as const;
export type Category = (typeof categories)[number];

export interface Artwork {
  /** Google Drive file id, or "art/….jpg" for a photo stored in public/art. */
  id: string;
  name: string;
  category: Category;
}

const inPublicFolder = (id: string) => id.startsWith("art/");

/**
 * Everything on sale. "No. 01", "No. 02"… follow this order, so add new pieces at the end.
 * To add one: put the photo in public/art and list it here with its category.
 */
export const artworks: Artwork[] = [
  // from the shared Google Drive folder "Bhayia Website images"
  // https://drive.google.com/drive/folders/1ItMgh1qZNcHzr4Tx-Js1TEyrj2kTnOiH
  { id: "1HJG8-m67Qmn2EsJy1Gd6-x2G3aqvAr9N", name: "Abstract music", category: "Modern Art" },
  { id: "1UUiDpf8eMmvWRxKt6Xm9PJsifUYtPgzX", name: "Starry staircase", category: "Modern Art" },
  { id: "1snmliOKMGDlKp4_PjYFy6FkkxtlN-CmT", name: "Pink and gold abstract", category: "Modern Art" },
  { id: "1XFcy6zI7cIDYUIFbtmG8mR6A1oBi12gB", name: "Dancer at sunset", category: "Modern Art" },
  { id: "1LGhuk8ve5cl52LJm54Dfe5tw7spUb2Vj", name: "Two horses with gold bridles", category: "Animals & Birds" },
  { id: "1-hPOw11_jUZbgw-I4CKAUPJ3wRKTpHcp", name: "Guitarist by moonlight", category: "Modern Art" },
  { id: "1PLMxYFy2L8gMY3gziiAc9RgVVwE6u3QB", name: "Butterfly", category: "Animals & Birds" },
  { id: "1cFaxzGlIHtncookzEck0HlVZy1EbXgqA", name: "Buddha and moon", category: "Spiritual" },
  { id: "1RofBrc82r9NYSdD-YG6Fx3w4Qe2YJztv", name: "Peacocks", category: "Animals & Birds" },
  { id: "1KhsL_SVsmj8mVRHETWirloUsQDKH9jVb", name: "Cranes", category: "Animals & Birds" },
  { id: "1fG38FjfYtUW0cBgPVlNLCekZ3D1qQxpp", name: "White flowers", category: "Landscapes & Nature" },
  { id: "1AKDlB38tzZR6J8W7KrHyd2RXBs6Cys9M", name: "Black and white horses", category: "Animals & Birds" },
  { id: "1A0Yfz81xnFwt8D82F14ptjcy7QRkOTgy", name: "Running horses", category: "Animals & Birds" },
  { id: "1zZ_pikhkogTkBzdamYhrTSwOrdGHziYs", name: "Buddha in front of a halo", category: "Spiritual" },
  // new stock, 16 December 2026
  { id: "art/golden-buddha.jpg", name: "Golden Buddha", category: "Spiritual" },
  { id: "art/mosaic-birds.jpg", name: "Mosaic birds", category: "Animals & Birds" },
  { id: "art/red-horse.jpg", name: "Horse on red", category: "Animals & Birds" },
  { id: "art/zebra.jpg", name: "Zebra", category: "Animals & Birds" },
  { id: "art/royal-elephant.jpg", name: "Royal elephant", category: "Animals & Birds" },
  { id: "art/seven-horses.jpg", name: "Seven horses", category: "Animals & Birds" },
  { id: "art/sunset-harbour.jpg", name: "Sunset harbour", category: "Landscapes & Nature" },
  { id: "art/mosaic-lady.jpg", name: "Mosaic lady", category: "Modern Art" },
  { id: "art/villa-by-the-water.jpg", name: "Villa by the water", category: "Landscapes & Nature" },
  { id: "art/palm-island-sunset.jpg", name: "Palm island sunset", category: "Landscapes & Nature" },
  { id: "art/wine-and-glass.jpg", name: "Wine and glass", category: "Modern Art" },
  { id: "art/radha-krishna-flute.jpg", name: "Radha Krishna with flute", category: "Spiritual" },
  { id: "art/parrot.jpg", name: "Parrot", category: "Animals & Birds" },
  { id: "art/radha-krishna-pink.jpg", name: "Radha Krishna in pink", category: "Spiritual" },
  { id: "art/baby-krishna.jpg", name: "Baby Krishna with calf", category: "Spiritual" },
  { id: "art/radha-krishna-gold.jpg", name: "Radha Krishna in gold", category: "Spiritual" },
  { id: "art/shiva-lightning.jpg", name: "Shiva in lightning", category: "Spiritual" },
  { id: "art/surya-chariot.jpg", name: "Surya chariot", category: "Spiritual" },
  { id: "art/hanuman.jpg", name: "Hanuman", category: "Spiritual" },
  { id: "art/shiva-himalaya.jpg", name: "Shiva in the Himalayas", category: "Spiritual" },
  { id: "art/shiva-neon.jpg", name: "Shiva in neon", category: "Spiritual" },
  { id: "art/shiva-blue.jpg", name: "Shiva in blue", category: "Spiritual" },
  { id: "art/ram-lalla-gold.jpg", name: "Ram Lalla in gold", category: "Spiritual" },
  { id: "art/ram-lalla.jpg", name: "Ram Lalla", category: "Spiritual" },
];

/** True for the latest stock, which carries the "New" tag. */
export const isNewStock = (a: Artwork) => inPublicFolder(a.id);

/**
 * Where the artwork sits inside photos that show more than the artwork (phone
 * screenshots with black bars or app buttons, canvases photographed in a room).
 * x/y/w/h are shares of the photo's width and height; ar is the photo's width ÷ height.
 * Photos not listed here are artwork edge to edge.
 */
export interface ImageCrop {
  x: number;
  y: number;
  w: number;
  h: number;
  ar: number;
}

export const imageCrops: Record<string, ImageCrop> = {
  // Dancer: thin bar along the bottom
  "1XFcy6zI7cIDYUIFbtmG8mR6A1oBi12gB": { x: 0, y: 0, w: 1, h: 0.99, ar: 600 / 1074 },
  // Butterfly: wooden frame on a white wall
  "1PLMxYFy2L8gMY3gziiAc9RgVVwE6u3QB": { x: 0.07, y: 0.075, w: 0.86, h: 0.855, ar: 600 / 593 },
  // Peacocks: white strips down both sides
  "1RofBrc82r9NYSdD-YG6Fx3w4Qe2YJztv": { x: 0.012, y: 0, w: 0.976, h: 1, ar: 600 / 900 },
  // Running horses: canvas photographed in a kitchen
  "1A0Yfz81xnFwt8D82F14ptjcy7QRkOTgy": { x: 0.12, y: 0.06, w: 0.745, h: 0.905, ar: 600 / 800 },
  // Buddha in front of a halo: canvas photographed at an angle in a kitchen
  "1zZ_pikhkogTkBzdamYhrTSwOrdGHziYs": { x: 0.105, y: 0.085, w: 0.685, h: 0.855, ar: 600 / 800 },
};

/** Addresses to try for a photo, best first. */
export const imageSources = (id: string, width = 1600): string[] =>
  inPublicFolder(id)
    ? [id]
    : [
        `https://lh3.googleusercontent.com/d/${id}=w${width}`,
        `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`,
      ];
