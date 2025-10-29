import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx' // 👈 import here
import WhatsAppButton from './components/WhatsAppButton.jsx'; // 👈 import here


export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <ScrollToTop />
        <Outlet />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  )
}
