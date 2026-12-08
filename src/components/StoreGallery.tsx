"use client";

import Image from "next/image";
import { useState } from "react";
import type { Store } from "@/data/stores";

type StoreGalleryProps = {
  store: Store;
};

export function StoreGallery({ store }: StoreGalleryProps) {
  const [active, setActive] = useState(0);
  const len = store.images.length;

  return (
    <div className="store-gallery" aria-roledescription="carrossel">
      <div className="store-gallery-track">
        {store.images.map((image, index) => {
          let position = index - active;
          if (position > len / 2) position -= len;
          if (position < -len / 2) position += len;
          const isCenter = position === 0;
          const hidden = Math.abs(position) > 1;

          return (
            <button
              key={image.src}
              type="button"
              className={[
                "store-gallery-card",
                isCenter ? "is-center" : "",
                hidden ? "is-hidden" : "",
                position < 0 ? "is-left" : "",
                position > 0 ? "is-right" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => {
                if (position < 0) setActive((i) => (i - 1 + len) % len);
                if (position > 0) setActive((i) => (i + 1) % len);
              }}
              aria-label={isCenter ? image.alt : `Ver: ${image.alt}`}
            >
              <span className="store-gallery-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  unoptimized
                  className="stack-image"
                  sizes="220px"
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}