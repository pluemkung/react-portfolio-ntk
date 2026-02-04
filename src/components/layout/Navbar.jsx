import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // เรียกใช้ ScrollSpy ปกติ
  const rawActiveSection = useScrollSpy(NAV_LINKS.map(link => link.id))

  // Logic: ถ้าอยู่บนสุดของหน้า (Hero) ไม่ต้องโชว์สถานะ Active
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // ถ้าเลื่อนลงมาน้อยกว่า 200px ให้ล้างสถานะ Active
      if (window.scrollY < 200) {
        setActiveSection("")
      } else {
        setActiveSection(rawActiveSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [rawActiveSection]);

  const handleNavClick = (sectionId) => {
    setIsMenuOpen(false);

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      // 🟢 ปรับให้ทุกหน้าใช้ค่าเดียวกับ Resume เพื่อให้ขยับขึ้นมาพอดีสายตา
      // โดยตั้งค่า offset เป็น 0 เพื่อให้เลื่อนไปถึงขอบบนของ Section นั้นๆ ทันที
      const offset = 0; 
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-black/90 border-white/10 py-2 shadow-2xl'
          : 'bg-transparent border-transparent py-4'
      } backdrop-blur-md`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">

        {/* [ซ้าย]: Logo */}
        <div className='flex items-center'>
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-md transition-all group-hover:rotate-[10deg]">
              <img
                src="/images/NTK_LOGO_icon.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-white font-black text-xl tracking-tighter italic uppercase group-hover:text-primary transition-colors">
              {PERSONAL_INFO.name.split(' ')[0]}
            </span>
          </button>
        </div>

        {/* [กลาง]: Nav Links - กลับไปใช้สีขาว (bg-white) เมื่อ Active */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-xl p-1 rounded-full border border-white/10">
          {NAV_LINKS.filter(link => link.id !== 'home').map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-5 py-2 text-[12px] uppercase tracking-widest font-black transition-all duration-300 rounded-full ${
                activeSection === link.id
                  ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* [ขวา]: Contact Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNavClick('contact')}
            className={`hidden sm:block px-6 py-2 bg-primary hover:bg-primary-dark text-black font-black text-[11px] rounded-full transition-all transform hover:-translate-y-0.5 active:scale-95 uppercase tracking-tighter shadow-lg shadow-primary/20 ${
              activeSection === 'contact' ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''
            }`}
          >
            ทักมาที่
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-black/98 backdrop-blur-2xl transition-all duration-500 overflow-hidden shadow-3xl ${
          isMenuOpen ? 'max-h-screen border-t border-white/10' : 'max-h-0'
        }`}
      >
        <div className="p-6 space-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all ${
                activeSection === link.id
                  ? 'bg-white text-black' // 🟢 ปรับสี Active บนมือถือเป็นสีขาวตามที่คุณต้องการ
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar