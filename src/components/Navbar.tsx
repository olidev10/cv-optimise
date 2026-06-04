"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <nav className="bg-white border-b border-sky-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-sky-600 text-lg">
          <span className="text-2xl">📄</span>
          <span>ResumeBuilder</span>
        </Link>
        <div className="flex-1" />
        {!isHome && (
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-sky-600 transition-colors"
          >
            ← Mes CVs
          </Link>
        )}
        {isHome && (
          <Link
            href="/resumes/new"
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            + Nouveau CV
          </Link>
        )}
      </div>
    </nav>
  );
}
