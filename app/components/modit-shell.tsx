import Link from "next/link";
import type { ReactNode } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/billing", label: "GST Billing" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function ModitShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f6f8fb_0%,#edf6ff_100%)] px-3 py-4 text-slate-900 md:px-5">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.09)]">
        <header className="border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl shadow-sm">🧰</div>
              <div>
                <div className="text-2xl font-black tracking-tight text-slate-950">MOD<span className="text-orange-500">IT</span></div>
                <div className="text-[11px] font-semibold text-slate-500">Delhi NCR Building Material Platform</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              <span>🚚 Delivery Tomorrow by 1 PM</span>
              <span className="text-slate-300">|</span>
              <span>📍 110001</span>
            </div>

            <div className="hidden flex-1 items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 md:flex md:max-w-md">
              <span className="mr-2 text-slate-400">🔍</span>
              <input
                type="text"
                placeholder="Search products or brands"
                className="w-full border-none bg-transparent text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://wa.me/919876543210?text=Hi%20MODIT%2C%20I%20want%20to%20connect%20for%20material%20support."
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
              >
                Direct Connect
              </a>
              <Link href="/cart" className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-200">🛒 Cart</Link>
              <Link href="/signin" className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-200">👤 Sign In</Link>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
            <div className="flex w-full items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
              <span className="mr-2 text-slate-400">🔍</span>
              <input
                type="text"
                placeholder="Search products or brands"
                className="w-full border-none bg-transparent text-sm outline-none"
              />
            </div>
          </div>
        </header>

        <nav className="border-b border-slate-200 bg-slate-50/80 px-4 py-3 md:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <main className="p-4 md:p-8">{children}</main>

        <footer className="border-t border-slate-200 bg-slate-50 px-4 py-5 md:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-lg font-black text-slate-950">MODIT</div>
              <div className="text-sm text-slate-500">Building material platform · Delhi NCR</div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
              <span className="rounded-full bg-white px-3 py-2">📄 GST Billing</span>
              <span className="rounded-full bg-white px-3 py-2">📦 Order Management</span>
              <span className="rounded-full bg-white px-3 py-2">📈 Supplier Dashboard</span>
              <span className="rounded-full bg-white px-3 py-2">💳 BNPL / Credit</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
