"use client";

import { usePathname } from "next/navigation";

type HomeHeroSlotProps = {
  children: React.ReactNode;
};

export function HomeHeroSlot({ children }: HomeHeroSlotProps) {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return children;
}
