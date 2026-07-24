import Link from "next/link";
import ModitShell from "../components/modit-shell";

export default function SignInPage() {
  return (
    <ModitShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-lg">
          <div className="text-sm font-semibold text-emerald-300">Welcome back</div>
          <h1 className="mt-2 text-3xl font-black">Sign in to your MODIT workspace</h1>
          <p className="mt-2 max-w-xl text-sm text-slate-300">
            Access procurement, quotation comparison, supplier insights, and order tracking from one secure login.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-4 text-sm">📦 Active orders: 128</div>
            <div className="rounded-2xl bg-white/10 p-4 text-sm">💬 Support: 24/7</div>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 text-2xl font-black text-slate-950">Sign In</div>
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Email</span>
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="you@company.com" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Password</span>
              <input type="password" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="••••••••" />
            </label>
            <div className="flex items-center justify-between text-sm">
              <Link href="/register" className="font-semibold text-orange-600">Create account</Link>
              <Link href="/forgot" className="font-semibold text-slate-600">Forgot password?</Link>
            </div>
            <button className="w-full rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white">Continue</button>
          </div>
        </div>
      </div>
    </ModitShell>
  );
}
