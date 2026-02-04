import React from "react"
import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Skills from "./components/sections/Skills"
import Projects from "./components/sections/Project"
import Services from "./components/sections/Services"
import Testimonials from "./components/sections/Testimonials"
import Contact from "./components/sections/Contact"
import Footer from "./components/sections/Footer"
import Resume from "./components/sections/Resume"
import Transcript from "./components/sections/Transcript"

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main>
        <Hero />
        {/* <About /> */}
        <Resume />
{/* --- 🛰 MINIMAL SCANNER LINE --- */}
<div className="relative h-20 -mt-10 -mb-10 z-50 flex items-center overflow-hidden">
    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent relative">
        {/* จุดนำสายตา (Scanning Dot) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 bg-[#08080a] px-4">
             <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
             <span className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">Sync_Active</span>
        </div>
    </div>
</div> 
        <Transcript/>
{/* --- 🛰 MINIMAL SCANNER LINE --- */}
<div className="relative h-20 -mt-10 -mb-10 z-50 flex items-center overflow-hidden">
    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent relative">
        {/* จุดนำสายตา (Scanning Dot) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 bg-[#08080a] px-4">
             <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
             <span className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">Sync_Active</span>
        </div>
    </div>
</div> 
        <Projects/>
        {/* <Skills /> */}
        {/* <Services /> */}
        {/* <Testimonials /> */}
        {/* <Contact /> */}
        
      </main>
      <Footer />
    </div>
  )
}

export default App
