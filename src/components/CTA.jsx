import React from 'react'
import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold">Ready to build something great?</h3>
            <p className="mt-2 text-white/90">Tell us about your goals. We’ll share a plan and timeline.</p>
          </div>
          <Link to="/contact" className="btn bg-white text-primary-700 hover:bg-white/90">Get Started</Link>
        </div>
      </div>
    </section>
  )
}
