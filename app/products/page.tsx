import ModitLayout from "../components/modit-layout";

const products = [
  { name: "UltraTech Cement", category: "Cement", price: "₹440 / bag", eta: "6 hrs", stock: "91%" },
  { name: "Tata Tiscon Steel", category: "Steel", price: "₹105 / kg", eta: "8 hrs", stock: "87%" },
  { name: "Rajasthan Sand", category: "Sand", price: "₹1,820 / truck", eta: "12 hrs", stock: "76%" },
  { name: "Kajaria Tiles", category: "Tiles", price: "₹68 / sq ft", eta: "18 hrs", stock: "84%" },
  { name: "Hindware Sanitary", category: "Sanitary", price: "₹2,450 / unit", eta: "24 hrs", stock: "71%" },
];

export default function ProductsPage() {
  return (
    <ModitLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-slate-950 p-6 text-white">
          <div className="text-sm font-semibold text-emerald-300">Product Discovery</div>
          <h1 className="mt-2 text-3xl font-black">Discover and compare building materials</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Explore live pricing, stock readiness, dispatch ETA, and trusted vendor options across Delhi NCR. MODIT helps contractors and site supervisors compare the best offer in one place.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((item) => (
            <div key={item.name} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">{item.category}</div>
                  <div className="mt-2 text-xl font-black text-slate-950">{item.name}</div>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{item.stock} stock</div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-500">Price</div>
                  <div className="text-2xl font-black text-slate-950">{item.price}</div>
                </div>
                <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">ETA {item.eta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModitLayout>
  );
}
