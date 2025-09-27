import React from 'react'
import Hero from '../components/Hero.jsx'
import OurServices from '../components/OurServices.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CTA from '../components/CTA.jsx'
import Commited from '../components/Commited.jsx';
import Techstack from '../components/TechStack.jsx'
import GetFreeSeoReport from '../components/GetFreeSeoReport.jsx'
import HS1 from '../components/HS1.jsx'
import HS2 from '../components/HS2.jsx'


export default function Home() {
  return (
    <>
      <Hero />
      <Commited />
      <Techstack /> 
      <HS1 />
      <HS2 />
      <OurServices />
      <Testimonials />
      <GetFreeSeoReport />
      <CTA />
    </>
  )
}
