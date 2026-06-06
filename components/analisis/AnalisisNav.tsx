"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ANALISIS_NAV } from "@/lib/analisis";

export default function AnalisisNav() {
  const pathname = usePathname();

  return (
    <div className="mt-10 flex flex-wrap gap-2">
      {ANALISIS_NAV.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-300 ${
              active
                ? "border-ink bg-ink text-white"
                : "border-line bg-base text-ink/70 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
