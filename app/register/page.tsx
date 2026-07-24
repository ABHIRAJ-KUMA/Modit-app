import Link from "next/link";
import ModitShell from "../components/modit-shell";

export default function RegisterPage() {
  return (
    <ModitShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[28px] bg-[linear-gradient(135deg,#f97316_0%,#fb923c_100%)] p-6 text-white shadow-lg">
          <div className="text-sm font-semibold text-orange-100">Create your account</div>
          <h1 className="mt-2 text-3xl font-black">Join MODIT as contractor, supplier, or merchant</h1>
          <p className="mt-2 max-w-xl text-sm text-orange-50">
            Register to request quotations, compare pricing, manage orders, and grow your procurement network in Delhi NCR.
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 text-2xl font-black text-slate-950">Register</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Full name</span>
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="Amit Sharma" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Business type</span>
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400">
                <option>Contractor</option>
                <option>Supplier</option>
                <option>Architect</option>
                <option>Retailer</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Email</span>
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="you@company.com" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Phone</span>
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="+91 98xxxxxx" />
            </label>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <Link href="/signin" className="font-semibold text-orange-600">Already have account?</Link>
            <Link href="/forgot" className="font-semibold text-slate-600">Forgot password?</Link>
          </div>
          <button className="mt-5 w-full rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white">Create account</button>
        </div>
      </div>
    </ModitShell>
  );
}
