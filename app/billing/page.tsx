import ModitLayout from "../components/modit-layout";

const invoices = [
  { number: "GST-INV-2407", vendor: "Apex Supplies", amount: "₹18,400", status: "Paid" },
  { number: "GST-INV-2408", vendor: "Noida Hardware Hub", amount: "₹7,980", status: "Pending" },
  { number: "GST-INV-2409", vendor: "Delhi Civil Mart", amount: "₹31,600", status: "Draft" },
];

export default function BillingPage() {
  return (
    <ModitLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-slate-950 p-6 text-white">
          <div className="text-sm font-semibold text-amber-300">GST Billing & Finance</div>
          <h1 className="mt-2 text-3xl font-black">GST-ready invoice and payment management</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Generate GST invoices, maintain billing logs, track pending payments, and manage finance reconciliation for multiple suppliers and sites.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {invoices.map((invoice) => (
            <div key={invoice.number} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">{invoice.number}</div>
              <div className="mt-3 text-xl font-black text-slate-950">{invoice.vendor}</div>
              <div className="mt-4 text-2xl font-black text-amber-700">{invoice.amount}</div>
              <div className="mt-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{invoice.status}</div>
            </div>
          ))}
        </div>
      </div>
    </ModitLayout>
  );
}
