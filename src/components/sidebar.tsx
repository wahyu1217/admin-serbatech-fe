"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Megaphone, FileText } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Ringkasan", icon: LayoutDashboard, exact: true },
  { href: "/products", label: "Produk", icon: Package },
  { href: "/promotions", label: "Banner & Popup", icon: Megaphone },
  { href: "/page-contents", label: "Konten Halaman", icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface md:flex">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
          <Image
            src="/serbatech-logo.png"
            alt="Serbatech"
            width={160}
            height={54}
            className="h-full w-full object-contain"
          />
        </div>
        <p className="text-xs font-medium text-muted leading-tight">
          Admin Panel
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
