import Link from "next/link";
import type { ReactNode } from "react";

export default function ModitLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-4 text-slate-900">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(2,8,23,0.08)]">
        <header className="border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-2xl">🧰</div>
              <div>
                <div className="text-xl font-black tracking-tight text-slate-950">MODIT</div>
                <div className="text-xs text-slate-500">Delhi NCR Building Material Platform</div>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/">Home</Link>
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/products">Products</Link>
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/orders">Orders</Link>
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/billing">GST Billing</Link>
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/suppliers">Suppliers</Link>
              <Link className="rounded-full bg-slate-100 px-3 py-2 hover:bg-emerald-100" href="/dashboard">Dashboard</Link>
            </nav>

            <a
              className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
              href="https://wa.me/919876543210?text=Hi%20MODIT%2C%20I%20want%20to%20connect%20for%20material%20support."
              target="_blank"
              rel="noreferrer"
            >
              One-Touch WhatsApp
            </a>
          </div>
        </header>

        <div className="p-5 md:p-8">{children}</div>
      </div>
    </div>
  );
}
