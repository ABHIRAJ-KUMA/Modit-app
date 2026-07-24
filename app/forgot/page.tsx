import Link from "next/link";
import ModitShell from "../components/modit-shell";

export default function ForgotPage() {
  return (
    <ModitShell>
      <div className="mx-auto max-w-2xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-semibold text-emerald-700">Account recovery</div>
        <h1 className="mt-2 text-3xl font-black text-slate-950">Forgot your password?</h1>
        <p className="mt-2 text-sm text-slate-600">Enter your registered email and we will send a secure reset link to help you get back into the MODIT workspace.</p>

        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-slate-700">Registered Email</span>
            <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="you@company.com" />
          </label>
          <button className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-bold text-white">Send reset link</button>
          <div className="flex items-center justify-between text-sm">
            <Link href="/signin" className="font-semibold text-orange-600">Back to sign in</Link>
            <Link href="/register" className="font-semibold text-slate-600">Create new account</Link>
          </div>
        </div>
      </div>
    </ModitShell>
  );
}
