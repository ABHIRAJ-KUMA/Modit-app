import Link from "next/link";
import ModitShell from "../components/modit-shell";

export default function CheckoutPage() {
  return (
    <ModitShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-orange-700">Purchase</div>
          <h1 className="mt-2 text-3xl font-black text-slate-950">Complete your order</h1>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Delivery Address</span>
              <textarea className="min-h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400" placeholder="House no, street, city" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">Payment Method</span>
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-400">
                <option>UPI / Card</option>
                <option>BNPL / Credit</option>
                <option>Cash on Delivery</option>
              </select>
            </label>
            <button className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-bold text-white">Pay now</button>
          </div>
        </div>

        <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-lg">
          <div className="text-sm font-semibold text-emerald-300">Order Summary</div>
          <div className="mt-3 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between"><span>Material Set</span><span>₹9,090</span></div>
            <div className="flex items-center justify-between"><span>Delivery ETA</span><span>Today 7 PM</span></div>
            <div className="flex items-center justify-between"><span>Supplier</span><span>Apex Supplies</span></div>
          </div>
          <div className="mt-5 rounded-2xl bg-white/10 p-4 text-sm">✅ GST invoice and tracking will be generated instantly after purchase.</div>
          <Link href="/orders" className="mt-5 inline-flex rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950">View Order Status</Link>
        </div>
      </div>
    </ModitShell>
  );
}
