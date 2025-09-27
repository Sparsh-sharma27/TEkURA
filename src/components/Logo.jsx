import React from 'react'

export default function Logo({ className = 'h-8 w-auto' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img src="/images/Logo.svg" alt="Infinity Logo" className="w-20 h-20" />
      <span className="text-lg font-semibold tracking-tight">TEKURA</span>
    </div>
  )
}
