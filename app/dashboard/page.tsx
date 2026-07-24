import ModitLayout from "../components/modit-layout";

const metrics = [
  { label: "Active orders", value: "128" },
  { label: "Inventory signals", value: "1,284" },
  { label: "Demand forecast", value: "91%" },
  { label: "Invoice cycle", value: "14 min" },
];

export default function DashboardPage() {
  return (
    <ModitLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-slate-950 p-6 text-white">
          <div className="text-sm font-semibold text-sky-300">Supplier Dashboard</div>
          <h1 className="mt-2 text-3xl font-black">Inventory, leads, demand prediction, and financing pulse</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            This dashboard view helps suppliers manage procurement demand, inventory pressure, pricing confidence, and customer follow-up from a single MODIT business command center.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm text-slate-500">{metric.label}</div>
              <div className="mt-2 text-3xl font-black text-slate-950">{metric.value}</div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-lg font-black text-slate-950">AI Recommended Action</div>
          <div className="mt-2 text-sm text-slate-600">
            Reprice premium cement inventory in Noida and trigger repeat reminder for active contractors in East Delhi. This maximizes conversion while keeping delivery commitments intact.
          </div>
        </div>
      </div>
    </ModitLayout>
  );
}
