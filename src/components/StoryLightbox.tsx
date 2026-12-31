"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Lightbox, { type LightboxImage } from "./Lightbox";

const OpenPhotoContext = createContext<(src: string) => void>(() => {});

// Wraps a whole story so next/previous moves through every photo on the page.
export default function StoryLightbox({
  images,
  children,
}: {
  images: LightboxImage[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const openPhoto = (src: string) =>
    setIndex(images.findIndex((image) => image.src === src));

  return (
    <OpenPhotoContext.Provider value={openPhoto}>
      {children}
      <Lightbox images={images} index={index} onIndexChange={setIndex} />
    </OpenPhotoContext.Provider>
  );
}

export function StoryPhotoButton({
  src,
  className = "",
  children,
}: {
  src: string;
  className?: string;
  children: ReactNode;
}) {
  const openPhoto = useContext(OpenPhotoContext);
  return (
    <button
      type="button"
      onClick={() => openPhoto(src)}
      className={`block w-full overflow-hidden cursor-zoom-in ${className}`}
    >
      {children}
    </button>
  );
}
