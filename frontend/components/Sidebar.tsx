"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Interview" },
  { href: "/history", label: "History" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="hidden md:flex w-52 shrink-0 flex-col gap-1 border-r border-zinc-800 bg-zinc-950 px-4 py-6">
      <span className="mb-6 px-2 text-lg font-bold text-zinc-100">InterviewRAG</span>
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={
            path === l.href
              ? "rounded-lg px-3 py-2 text-sm bg-zinc-800 text-white"
              : "rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-white"
          }
        >
          {l.label}
        </Link>
      ))}
    </aside>
  );
}