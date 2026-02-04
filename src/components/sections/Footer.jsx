import React from 'react'
import { ShieldCheck, Heart } from 'lucide-react'
import { PERSONAL_INFO } from '../../utils/constants'
import FadeIn from '../animations/FadeIn'

const Footer = () => {
    return (
        <footer className="relative bg-[#050505] overflow-hidden border-t border-white/5">
            
            {/* 1. SEAMLESS TOP MARQUEE - เส้นขาววิ่งวน (ถ้าต้องการปิดส่วนนี้ด้วยให้ลบออกได้เลยครับ) */}
            <div className="relative h-10 bg-white overflow-hidden flex items-center">
                <div className="flex whitespace-nowrap animate-marquee" style={{ animationDuration: '60s' }}>
                    <div className="flex gap-16 items-center px-8">
                        {Array(10).fill("จบการแสดงผลข้อมูล // บันทึกโปรโตคอลเสร็จสิ้น // ขอบคุณที่รับชม // ").map((t, i) => (
                            <span key={`f1-${i}`} className="text-black font-black italic text-[11px] uppercase tracking-[0.2em]">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <FadeIn delay={100}>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        
                        {/* 2. ฝั่งซ้าย: Copyright & Status (ตามภาพ image_7836f9.png) */}
                        <div className="flex flex-col items-center md:items-start gap-3">
                            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-md">
                                <ShieldCheck className="w-3 h-3 text-primary" />
                                <span className="text-[10px] text-primary font-black uppercase tracking-widest italic">STABLE CONNECTION</span>
                            </div>
                            <p className="text-white/30 text-[11px] font-medium tracking-wider">
                                © {new Date().getFullYear()} <span className="text-white font-black uppercase tracking-tighter italic">{PERSONAL_INFO.name}</span>. DESIGNED FOR MISSION_OBJECTIVE.
                            </p>
                        </div>

                        {/* 3. ฝั่งขวา: Architecture & Version (ตามภาพ image_7836f9.png) */}
                        <div className="flex items-center gap-6 bg-white/[0.02] px-8 py-4 rounded-3xl border border-white/5 backdrop-blur-xl">
                            <div className="text-right">
                                <span className="text-[9px] text-white/20 font-black uppercase block tracking-[0.3em] mb-1">Architecture</span>
                                <p className="flex items-center gap-2 text-white/80 text-[11px] font-black italic tracking-tighter uppercase">
                                    REACT_ENGINE <Heart className="w-3 h-3 text-primary fill-primary animate-pulse" /> TAILWIND_CORE
                                </p>
                            </div>
                            <div className="w-[1px] h-10 bg-white/10" />
                            <div className="text-left">
                                <span className="text-[10px] text-primary font-black uppercase block tracking-tighter italic">Ver. 2.0.26</span>
                                <span className="text-[9px] text-white/30 font-bold block uppercase tracking-tighter">PROXY_LINK</span>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
                .animate-marquee {
                    display: flex;
                    width: max-content;
                    animation: marquee linear infinite;
                }
            `}</style>
        </footer>
    )
}

export default Footer