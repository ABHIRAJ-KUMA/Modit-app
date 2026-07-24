import Link from "next/link";
import ModitShell from "../components/modit-shell";

const cartItems = [
  { name: "UltraTech Cement", qty: "4 Bags", price: "₹1,760" },
  { name: "Tata Tiscon Steel", qty: "12 Rods", price: "₹3,900" },
  { name: "Kajaria Tiles", qty: "12 Packs", price: "₹2,160" },
];

export default function CartPage() {
  return (
    <ModitShell>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-lg">
            <div className="text-sm font-semibold text-emerald-300">Cart</div>
            <h1 className="mt-2 text-3xl font-black">Your material basket</h1>
          </div>

          {cartItems.map((item) => (
            <div key={item.name} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xl font-black text-slate-950">{item.name}</div>
                  <div className="text-sm text-slate-500">Quantity: {item.qty}</div>
                </div>
                <div className="text-2xl font-black text-emerald-700">{item.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-2xl font-black text-slate-950">Order Summary</div>
          <div className="mt-5 space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between"><span>Subtotal</span><span>₹7,820</span></div>
            <div className="flex items-center justify-between"><span>Delivery</span><span>₹290</span></div>
            <div className="flex items-center justify-between"><span>GST</span><span>₹980</span></div>
            <div className="mt-4 border-t border-slate-200 pt-4 flex items-center justify-between text-lg font-black text-slate-950"><span>Total</span><span>₹9,090</span></div>
          </div>
          <Link href="/checkout" className="mt-5 block rounded-full bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white">Proceed to Purchase</Link>
        </div>
      </div>
    </ModitShell>
  );
}
