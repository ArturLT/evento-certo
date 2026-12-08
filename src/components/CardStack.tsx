"use client";

import Image from "next/image";
import {
  animate,
  motion,
  type PanInfo,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";

export type StackImageItem = {
  src: string;
  alt?: string;
};

type CardStackProps = {
  images: StackImageItem[];
  showHint?: boolean;
};

const SWIPE_THRESHOLD = 90;
const VISIBLE = 3;

export function CardStack({ images, showHint = true }: CardStackProps) {
  const [order, setOrder] = useState(() => images.map((_, i) => i));
  const cycling = useRef(false);

  if (images.length === 0) {
    return null;
  }

  const cycle = () => {
    if (cycling.current) return;
    cycling.current = true;
    setOrder((prev) => [...prev.slice(1), prev[0]]);
    window.setTimeout(() => {
      cycling.current = false;
    }, 280);
  };

  const visible = order.slice(0, Math.min(VISIBLE, order.length));

  return (
    <div className="stack-wrap">
      <ul className="stack" aria-label="Galeria de fotos">
        {visible.map((imageIndex, stackPos) => {
          const image = images[imageIndex];
          return (
            <StackCard
              key={`${image.src}-${imageIndex}`}
              src={image.src}
              alt={image.alt ?? ""}
              stackPos={stackPos}
              onDismiss={cycle}
            />
          );
        })}
      </ul>
      {showHint && (
        <p className="stack-hint">Deslize a foto para o lado</p>
      )}
    </div>
  );
}

type StackCardProps = {
  src: string;
  alt: string;
  stackPos: number;
  onDismiss: () => void;
};

function StackCard({ src, alt, stackPos, onDismiss }: StackCardProps) {
  const isTop = stackPos === 0;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-180, 0, 180], [-14, 0, 14]);
  const opacity = useTransform(x, [-240, -80, 0, 80, 240], [0.35, 1, 1, 1, 0.35]);
  const dragging = useRef(false);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const shouldDismiss =
      Math.abs(info.offset.x) > SWIPE_THRESHOLD ||
      Math.abs(info.velocity.x) > 650;

    if (shouldDismiss) {
      const direction = info.offset.x >= 0 || info.velocity.x > 0 ? 1 : -1;
      animate(x, direction * 420, { duration: 0.28, ease: "easeOut" }).then(
        onDismiss,
      );
      return;
    }

    animate(x, 0, { type: "spring", stiffness: 380, damping: 28 });
  };

  return (
    <motion.li
      className="stack-item"
      style={{
        zIndex: 20 - stackPos,
        x: isTop ? x : stackPos % 2 === 0 ? 10 : -12,
        rotate: isTop ? rotate : stackPos % 2 === 0 ? -5 : 6,
        opacity: isTop ? opacity : 1,
        scale: 1 - stackPos * 0.07,
        y: stackPos * 18,
      }}
      drag={isTop ? "x" : false}
      dragListener={isTop}
      dragElastic={1}
      dragMomentum={false}
      dragConstraints={{ left: -400, right: 400 }}
      onDrag={
        isTop
          ? (_, info) => {
              if (Math.abs(info.offset.x) > 10) dragging.current = true;
            }
          : undefined
      }
      onDragEnd={
        isTop
          ? (event, info) => {
              handleDragEnd(event, info);
              window.setTimeout(() => {
                dragging.current = false;
              }, 50);
            }
          : undefined
      }
      onClick={
        isTop
          ? () => {
              if (!dragging.current) onDismiss();
            }
          : undefined
      }
      whileTap={isTop ? { cursor: "grabbing" } : undefined}
      role={isTop ? "button" : undefined}
      aria-label={isTop ? "Próxima foto" : undefined}
    >
      <div className="stack-image-frame">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="stack-image"
          sizes="280px"
          draggable={false}
          loading="eager"
          fetchPriority={isTop ? "high" : "auto"}
        />
      </div>
    </motion.li>
  );
}