import { useState } from 'react'
import { Star, ArrowRight } from 'lucide-react'
import { PERSONAL_INFO, STATS } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'
import FadeIn from '../animations/FadeIn'

// 1. เลเยอร์พื้นหลัง (รวมจาก RadialGradientBackground)
const HeroBackground = () => {
  const textRow = Array(12).fill("Natthakit  ").join("  ");
  const rows = Array(18).fill(0);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#08080a]">
      {/* Text Watermark */}
      <div
        className="absolute inset-0 flex flex-col justify-center opacity-[0.04] select-none rotate-[-15deg] scale-150"
        style={{ lineHeight: '1.2' }}
      >
        {rows.map((_, i) => (
          <div
            key={i}
            className="text-white text-7xl font-black whitespace-nowrap tracking-tighter uppercase"
            style={{ transform: `translateX(${i % 2 === 0 ? '-10%' : '5%'})` }}
          >
            {textRow}
          </div>
        ))}
      </div>

      {/* Orange Glow */}
      <div
        className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, transparent 70%)`,
          filter: "blur(100px)",
        }}
      />

      {/* Overlay Dark Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#08080a_100%)] opacity-70" />
    </div>
  );
};

// 2. คลื่น Parallax พร้อมฐานสีขาวนิ่ง
const AnimatedWave = () => (
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
    <svg
      className="relative block w-full h-[80px] md:h-[150px]"
      viewBox="0 24 150 24"
      preserveAspectRatio="none"
    >
      <defs>
        <path id="wave-path" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
      </defs>
      <g className="parallax">
        <use href="#wave-path" x="48" y="0" className="fill-white/10 animate-[wave_20s_linear_infinite]" />
        <use href="#wave-path" x="48" y="0.5" className="fill-white/40 animate-[wave_12s_linear_infinite]" />
        <use href="#wave-path" x="48" y="1" className="fill-white animate-[wave_10s_linear_infinite]" />
      </g>
    </svg>
    {/* ฐานสีขาวนิ่งที่เป็นรองรับ Stats */}
    <div className="bg-white h-[10px] md:h-[160px] w-full -mt-10" />

    <style jsx>{`
      @keyframes wave {
        0% { transform: translate3d(-90px,0,0); }
        100% { transform: translate3d(85px,0,0); }
      }
    `}</style>
  </div>
)

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* 🟢 เลเยอร์ 0: พื้นหลัง */}
      <HeroBackground />

      {/* Background Ambient Glow เฉพาะจุด */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full z-1" />

      {/* 🟢 เลเยอร์ 20: เนื้อหาหลัก */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column - Content */}
          <div className="text-left">
            <FadeIn delay={0}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 mb-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
                <Star className="w-4 h-4 text-primary fill-primary animate-pulse" />
                <span className="text-xs md:text-sm text-gray-300 font-medium tracking-widest uppercase">
                  {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                Natthakit
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-orange-500 ml-3 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                  Moonwong
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg text-gray-400 max-w-[550px] mb-10 leading-relaxed font-light">
                สนใจการสร้างเทคโนโลยีทุกรูปแบบตั้งแต่ฮาร์ดแวร์ อิเล็กทรอนิกส์ <br className="hidden md:block" />
                ไปจนถึงเว็บแอปและซอฟต์แวร์ ชอบทดลอง เรียนรู้ และเปลี่ยนไอเดียให้กลายเป็นของจริง
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex flex-wrap items-center gap-6 mb-20 relative z-50">
                {/* ปุ่ม Get in Touch */}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="group relative flex items-center gap-3 bg-primary text-black px-10 py-4 rounded-2xl font-black uppercase italic tracking-wider transition-all duration-500 transform hover:-translate-y-2 shadow-[0_0_30px_rgba(255,184,0,0.4)] overflow-hidden"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform"></span>
                  <span className="relative z-10 flex items-center gap-2">
                    Get in Touch
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </button>

                {/* ปุ่ม View Projects (สู้พื้นหลังขาวด้วย Glassmorphism) */}
                <button
                  onClick={() => scrollToSection('projects')}
                  className="group relative px-10 py-4 rounded-2xl font-black uppercase italic tracking-wider text-white transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-md rounded-2xl border-2 border-primary/30 group-hover:border-primary group-hover:bg-primary/10 transition-all duration-500 shadow-[0_0_15px_rgba(255,184,0,0.1)]"></div>
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                    View Projects
                  </span>
                </button>
              </div>
            </FadeIn>

            {/* 🟢 เลเยอร์ 30: Stats วางบนพื้นขาวนิ่ง (ปรับตำแหน่งตามรูปของคุณ) */}
            <FadeIn delay={400}>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 relative z-30 lg:ml-[15%] -mt-10 lg:-mt-5">
                {STATS.map((stat, index) => (
                  <div key={index} className="group border-l-2 lg:border-l-4 border-neutral-200 pl-6">
                    <div className="text-4xl md:text-6xl font-black text-white lg:text-neutral-900 group-hover:text-primary transition-colors duration-300 tracking-tighter italic leading-none">
                      {stat.value}
                    </div>

                    <div className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] text-neutral-400 lg:text-neutral-500 font-black mt-3">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Image */}
          <FadeIn delay={200} direction="left">
            <div className="relative group max-w-[480px] ml-auto">
              <div className="relative p-[2px] overflow-hidden rounded-[2.5rem] bg-black/20 shadow-2xl">
                <div
                  className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_150deg,var(--color-primary)_180deg,transparent_210deg,transparent_360deg)] animate-[spin_4s_linear_infinite]"
                  style={{ '--color-primary': '#FFB800' }}
                ></div>

                <div className="relative z-10 bg-[#050505] rounded-[2.4rem] overflow-hidden">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src="/images/developer-portrait.jpg"
                      alt="Developer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60" />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* 🟢 เลเยอร์ 10: คลื่น Parallax */}
      <AnimatedWave />

      <style jsx global>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

export default Hero