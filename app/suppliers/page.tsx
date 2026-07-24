import ModitLayout from "../components/modit-layout";

const suppliers = [
  { name: "Apex Supplies", city: "Gurugram", rating: "4.9", deliveries: "96%", materials: "Cement, Steel" },
  { name: "Delhi Civil Mart", city: "North Delhi", rating: "4.8", deliveries: "91%", materials: "Tiles, Sanitary" },
  { name: "Noida Hardware Hub", city: "Noida", rating: "4.7", deliveries: "89%", materials: "Hardware, Tools" },
];

export default function SuppliersPage() {
  return (
    <ModitLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-emerald-50 p-6">
          <div className="text-sm font-semibold text-emerald-700">Supplier Network</div>
          <h1 className="mt-2 text-3xl font-black text-slate-950">Onboard vendors and manage Delhi NCR coverage</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Match materials to preferrred vendors by location, delivery SLA, quality, pricing, and inventory readiness. MODIT enables faster supplier discovery and repeat procurement.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {suppliers.map((supplier) => (
            <div key={supplier.name} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xl font-black text-slate-950">{supplier.name}</div>
              <div className="mt-2 text-sm text-slate-500">{supplier.city}</div>
              <div className="mt-4 grid gap-3 text-sm text-slate-700">
                <div className="rounded-2xl bg-slate-100 px-3 py-2">Rating: {supplier.rating}</div>
                <div className="rounded-2xl bg-slate-100 px-3 py-2">Delivery success: {supplier.deliveries}</div>
                <div className="rounded-2xl bg-slate-100 px-3 py-2">Materials: {supplier.materials}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModitLayout>
  );
}
