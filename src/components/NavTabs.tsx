"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Início" },
  { href: "/lojas", label: "Lojas" },
  { href: "/festas", label: "Festas" },
  { href: "/agendamento", label: "Agendamento" },
] as const;

export function NavTabs() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="nav-tabs" aria-label="Navegação principal">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`nav-tab ${isActive(tab.href) ? "nav-tab--active" : ""}`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}