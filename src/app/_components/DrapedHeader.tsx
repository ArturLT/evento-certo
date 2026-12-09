"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { getStoreFromPathname, storeTagSlug } from "@/lib/stores";
import { Valance } from "./Valance";

const titleVariants: Variants = {
  raised: { y: -78, opacity: 0, rotate: -7 },
  lowered: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: {
      y: { type: "spring", stiffness: 170, damping: 11, delay: 0.3 },
      rotate: { type: "spring", stiffness: 70, damping: 4.5, delay: 0.3 },
      opacity: { duration: 0.25, delay: 0.3 },
    },
  },
};

const ornamentVariants: Variants = {
  raised: { y: -46, opacity: 0, scaleX: 0.3 },
  lowered: {
    y: 0,
    opacity: 1,
    scaleX: 1,
    transition: {
      y: { type: "spring", stiffness: 220, damping: 10, delay: 0.75 },
      scaleX: { type: "spring", stiffness: 120, damping: 14, delay: 0.85 },
      opacity: { duration: 0.2, delay: 0.75 },
    },
  },
};

const hangFromTop = { originY: 0 };

type DrapedHeaderProps = {
  title: string;
};

export function DrapedHeader({ title }: DrapedHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduceMotion = useReducedMotion();
  const titleContent = <Link href="/">{title}</Link>;
  const TitleTag = isHome ? motion.p : motion.h1;
  const dominantTag = getStoreFromPathname(pathname)?.tags[0];
  const tagClass = dominantTag ? `app-header--tag-${storeTagSlug(dominantTag)}` : "";

  return (
    <motion.header
      className={`app-header app-header--${isHome ? "home" : "page"} ${tagClass}`.trim()}
      initial={reduceMotion ? false : "raised"}
      animate={isHome ? undefined : "lowered"}
      whileInView={isHome ? "lowered" : undefined}
      viewport={isHome ? { once: true, amount: 0.2 } : undefined}
    >
      <Valance />
      <TitleTag className="app-title" variants={titleVariants} style={hangFromTop}>
        {titleContent}
      </TitleTag>
      <motion.span
        className="app-title-ornament"
        variants={ornamentVariants}
        aria-hidden
      />
    </motion.header>
  );
}
