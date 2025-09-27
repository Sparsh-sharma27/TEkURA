import React from 'react'

const services = [
  { title: "Custom Web Apps", bullets: ["React, Next.js, Vite", "Node/Express APIs", "PostgreSQL/MongoDB"] },
  { title: "Mobile Development", bullets: ["React Native", "Fastlane & CI", "Play Store & App Store"] },
  { title: "E‑commerce", bullets: ["Headless storefronts", "Payment gateways", "Catalog & inventory"] },
  { title: "Cloud & DevOps", bullets: ["Docker & Kubernetes", "CI/CD pipelines", "Monitoring & alerting"] },
  { title: "UI/UX Design", bullets: ["Wireframes to hi‑fi", "Design systems", "Usability testing"] },
  { title: "Support & AMC", bullets: ["Bug fixes", "Performance tuning", "Security & backups"] },
]

export default function Services() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Our Services</h1>
        <p className="section-subtitle">Flexible engagement—fixed scope, T&M, or dedicated teams.</p>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className="p-6 rounded-2xl border border-slate-200 bg-white">
              <div className="h-10 w-10 rounded-xl bg-primary-100 grid place-items-center font-bold text-primary-700">{i+1}</div>
              <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-700 space-y-1">
                {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
