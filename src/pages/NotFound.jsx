import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container text-center">
        <h1 className="text-6xl font-extrabold">404</h1>
        <p className="mt-3 text-slate-600">The page you are looking for doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex btn btn-primary">Go Home</Link>
      </div>
    </section>
  )
}
