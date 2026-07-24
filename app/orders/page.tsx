import ModitLayout from "../components/modit-layout";

const orders = [
  { id: "MOD-1024", item: "Cement + Steel bundle", status: "In transit", amount: "₹42,900", date: "24 Jul 2026" },
  { id: "MOD-1025", item: "Tiles and sanitary set", status: "Packed", amount: "₹18,240", date: "24 Jul 2026" },
  { id: "MOD-1026", item: "Electrical hardware", status: "Quotation pending", amount: "₹11,500", date: "23 Jul 2026" },
];

export default function OrdersPage() {
  return (
    <ModitLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-emerald-50 p-6">
          <div className="text-sm font-semibold text-emerald-700">Order Management</div>
          <h1 className="mt-2 text-3xl font-black text-slate-950">Track orders, dispatch, and site delivery</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Manage multi-site order status, dispatch coordination, payment follow-ups, and repeat procurement workflows from one operational view.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {orders.map((order) => (
            <div key={order.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-500">{order.id}</div>
                <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{order.status}</div>
              </div>
              <div className="mt-4 text-xl font-black text-slate-950">{order.item}</div>
              <div className="mt-3 text-sm text-slate-500">Order date: {order.date}</div>
              <div className="mt-4 text-2xl font-black text-emerald-700">{order.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </ModitLayout>
  );
}
