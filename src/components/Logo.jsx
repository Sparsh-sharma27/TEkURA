import React from 'react'

export default function Logo({ className = 'h-8 w-auto' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img src="/images/TekuraLogo.png" alt="Tekura Logo" className="w-50 h-20" />
    
    </div>
  )
}
