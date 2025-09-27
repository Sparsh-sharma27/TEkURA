import React from 'react'

const products = [
  { name: "CRM Lite", desc: "Lead capture, deals board, and simple reports.", tag: "SaaS" },
  { name: "ShopFront", desc: "Headless storefront with checkout & coupon engine.", tag: "E‑commerce" },
  { name: "FieldOps", desc: "Task assignment, route planning, and offline sync.", tag: "Operations" },
  { name: "SupportHub", desc: "Ticketing, SLAs, canned replies, and analytics.", tag: "Support" },
]

export default function Products() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Products</h1>
        <p className="section-subtitle">Pre‑built modules to accelerate your launch.</p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <div key={i} className="p-6 border border-slate-200 rounded-2xl bg-white hover:shadow-soft transition">
              <div className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full inline-block">{p.tag}</div>
              <h3 className="mt-3 font-semibold text-lg">{p.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
              <button className="mt-4 btn btn-outline">Learn more</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
