import React from 'react'
import Hero from '../components/Hero.jsx'
import OurServices from '../components/OurServices.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CTA from '../components/CTA.jsx'
import Commited from '../components/Commited.jsx';
import Techstack from '../components/TechStack.jsx'
import GetFreeSeoReport from '../components/GetFreeSeoReport.jsx'
import HS1 from '../components/HS1.jsx';
import HS2 from '../components/HS2.jsx';
import WebSolutionsCard from '../components/WebSolutionsCard.jsx';
import EcommerceSolutionsCard from '../components/EcommerceSolutionsCard.jsx';
import Home7 from '../components/Home7.jsx';




export default function Home() {
  return (
    <>
      <Hero />
      <Home7 />
      <Commited />
      <WebSolutionsCard />
      {/* <Techstack />  */}
      <HS1 />
      <EcommerceSolutionsCard />
      <HS2 />
      
      
      <OurServices />
      {/* <Testimonials /> */}
      <GetFreeSeoReport />
    
      <CTA />
    </>
  )
}
