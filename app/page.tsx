"use client";

import Link from "next/link";
import ModitShell from "./components/modit-shell";

const categories = [
	"Tiles",
	"Electrics",
	"Power & Hand Tools",
	"Plywood & Laminates",
	"Hardware",
	"Paints",
	"Lighting & Fans",
	"Bathroom",
	"Plumbing",
	"Kitchen",
	"Appliances",
];

const stats = [
	{ value: "5 Cr+", label: "Savings", icon: "🏷️" },
	{ value: "1L+", label: "Orders", icon: "📦" },
	{ value: "10k+", label: "Happy customers", icon: "😊" },
	{ value: "4.8", label: "Avg. rating", icon: "⭐" },
];

const products = [
	{ name: "UltraTech", price: "₹440", old: "₹480" },
	{ name: "UltraTech", price: "₹385", old: "₹420" },
	{ name: "RAMCO", price: "₹400", old: "₹440" },
	{ name: "SUPERGRADE", price: "₹365", old: "₹395" },
	{ name: "MAHA", price: "₹360", old: "₹400" },
	{ name: "CEMENT", price: "₹325", old: "₹355" },
];

const featureCards = [
	{ icon: "📋", label: "BOQ/BOM reader", desc: "Upload & get material list" },
	{ icon: "⚖️", label: "Price negotiation", desc: "Compare quotes & negotiate" },
	{ icon: "🚚", label: "Vendor-matching", desc: "Location, price, delivery" },
	{ icon: "🎤", label: "Voice ordering", desc: "For contractors & supervisors" },
	{ icon: "🔄", label: "Smart reorder", desc: "Ongoing site management" },
	{ icon: "📊", label: "AI dashboard", desc: "Demand prediction & inventory" },
];

export default function Home() {
	return (
		<ModitShell>
			<div className="space-y-6">
				<section className="rounded-[30px] border border-orange-100 bg-[linear-gradient(135deg,rgba(255,247,237,1),rgba(255,251,235,1))] p-6 shadow-sm md:p-8">
					<div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
						<div className="flex items-center gap-4">
							<div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
								⚡
							</div>
							<div>
								<div className="text-3xl font-black tracking-tight text-slate-950">
									<span className="text-orange-500">POLYCAB</span> WIRES
								</div>
								<div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
									<span className="rounded-full bg-orange-500 px-3 py-1 font-bold text-white">
										UP TO 55% OFF
									</span>
									<span className="text-slate-500">(incl GST)</span>
								</div>
							</div>
						</div>

						<div className="grid gap-3 sm:grid-cols-2">
							<div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
								<span className="font-black text-slate-950">90 M</span>{" "}
								PolycabMaxima+ Green Wire
							</div>
							<div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
								<span className="font-black text-slate-950">180 M</span>{" "}
								Project wire FR - LHS
							</div>
						</div>
					</div>
				</section>

				<section className="rounded-[26px] border border-blue-200 bg-blue-50 p-4">
					<div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
						<div className="flex items-center gap-3">
							<div className="text-3xl">🚚</div>
							<div>
								<div className="text-lg font-black text-slate-950">
									Express Delivery in 4 Hours
								</div>
								<div className="text-sm text-slate-600">
									Order before 6 PM to receive your order in 4 Hours
								</div>
							</div>
						</div>
						<div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
							*On select pincodes & products
						</div>
					</div>
				</section>

				<section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
					{stats.map((item) => (
						<div
							key={item.label}
							className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm"
						>
							<div className="flex items-center gap-3">
								<div className="text-2xl">{item.icon}</div>
								<div>
									<div className="text-lg font-black text-slate-950">
										{item.value}
									</div>
									<div className="text-xs text-slate-500">
										{item.label}
									</div>
								</div>
							</div>
						</div>
					))}
				</section>

				<section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
					<div className="mb-4 flex items-center justify-between gap-3">
						<div>
							<div className="text-2xl font-black text-slate-950">
								🔥 Bulk Prices
							</div>
							<div className="text-sm text-slate-500">
								Slashed for active project procurement
							</div>
						</div>
						<Link
							href="/products"
							className="text-sm font-bold text-orange-500"
						>
							View All
						</Link>
					</div>

					<div className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
						{products.map((item) => (
							<div
								key={`${item.name}-${item.price}`}
								className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-center"
							>
								<div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
									🧱
								</div>
								<div className="mt-3 text-sm font-semibold text-slate-700">
									{item.name}
								</div>
								<div className="mt-1 text-lg font-black text-slate-950">
									{item.price}
								</div>
								<div className="text-xs text-slate-400 line-through">
									{item.old}
								</div>
							</div>
						))}
					</div>
				</section>

				<section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
					<div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
						<div className="mb-4 flex items-center justify-between">
							<div className="text-xl font-black text-slate-950">
								Browse Categories
							</div>
							<div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
								230+ suppliers
							</div>
						</div>
						<div className="grid gap-3 sm:grid-cols-3">
							{categories.map((cat, index) => (
								<div
									key={cat}
									className="rounded-[22px] border border-slate-200 bg-slate-50 p-4 text-center text-sm font-semibold text-slate-700"
								>
									<div className="mb-2 text-2xl">
										{index % 2 === 0 ? "🧱" : "🔧"}
									</div>
									{cat}
								</div>
							))}
						</div>
					</div>

					<div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-lg">
						<div className="mb-5 flex items-center gap-2 text-xl font-black">
							<span>🤖</span>
							<span>Agentic AI · MODIT</span>
						</div>
						<div className="space-y-3">
							{featureCards.map((card) => (
								<div
									key={card.label}
									className="rounded-2xl border border-white/10 bg-white/5 p-4"
								>
									<div className="flex items-center gap-3">
										<div className="text-2xl">{card.icon}</div>
										<div>
											<div className="text-sm font-bold">
												{card.label}
											</div>
											<div className="text-xs text-slate-300">
												{card.desc}
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
						<button className="mt-5 w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-black text-white">
							📄 Quotation & Consultation
						</button>
					</div>
				</section>

				<section className="rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm">
					<div className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
						<span className="rounded-full bg-slate-100 px-3 py-2">📄 GST billing</span>
						<span className="rounded-full bg-slate-100 px-3 py-2">📦 Order management</span>
						<span className="rounded-full bg-slate-100 px-3 py-2">📈 Supplier dashboard</span>
						<span className="rounded-full bg-slate-100 px-3 py-2">💳 BNPL / Credit</span>
						<span className="rounded-full bg-slate-100 px-3 py-2">📍 Delhi NCR mapping</span>
					</div>
				</section>
			</div>
		</ModitShell>
	);
}
