"use client";

import { useState } from "react";
import Lightbox from "./Lightbox";

export interface Photo {
  thumb: string;
  full: string;
  w: number;
  h: number;
}

interface ProjectGalleryProps {
  photos: Photo[];
  projectName: string;
}

export default function ProjectGallery({ photos, projectName }: ProjectGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className="max-w-page mx-auto">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 [column-fill:_balance]">
          {photos.map((photo, i) => (
            <button
              key={photo.thumb}
              onClick={() => setLightbox(i)}
              className="mb-3 block w-full rounded-xl overflow-hidden group/th cursor-zoom-in text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.thumb}
                alt={`${projectName} — photo ${i + 1}`}
                loading={i < 4 ? "eager" : "lazy"}
                width={photo.w}
                height={photo.h}
                className="w-full h-auto transition-transform duration-500 group-hover/th:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={photos.map((photo, i) => ({
          src: photo.full,
          alt: `${projectName} — photo ${i + 1}`,
        }))}
        index={lightbox}
        onIndexChange={setLightbox}
      />
    </>
  );
}