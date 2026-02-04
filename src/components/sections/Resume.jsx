import React from 'react';
import { Download, FileText, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

const Resume = () => {
    // 🟢 สร้างตัวแปรลายน้ำชื่อเหมือนหน้า Hero
    const textRow = Array(12).fill("Resume  ").join("  ");
    const rows = Array(12).fill(0);

    return (
        <section id="resume" className="relative py-24 bg-[#08080a] overflow-hidden border-t border-white/5">
            
            {/* --- 🌌 HERO-STYLE BACKGROUND LAYER --- */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* 1. Text Watermark - ลายน้ำชื่อเอียง 15 องศา เหมือนหน้า Hero */}
                <div 
                    className="absolute inset-0 flex flex-col justify-center opacity-[0.03] select-none rotate-[-15deg] scale-150"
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

                {/* 2. Zenless Glow - แสงส้ม Ambient จางๆ */}
                <div className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full opacity-20"
                     style={{ background: `radial-gradient(circle, rgba(249, 115, 22, 0.2) 0%, transparent 70%)`, filter: "blur(100px)" }} />
                
                {/* 3. Overlay Dark Gradient - ให้พื้นหลังดูมืดเนียนตา */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#08080a_100%)] opacity-70" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section: Urban Tech Design */}
                <div className="mb-16 flex flex-col items-center lg:items-start lg:pl-4">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-primary px-3 py-1 rounded-sm rotate-[-2deg] shadow-[4px_4px_0_rgba(255,255,255,0.2)]">
                                <span className="text-[10px] font-black text-black uppercase tracking-tighter italic">Proxy Level: 60</span>
                            </div>
                            <div className="h-px w-20 bg-white/20" />
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-white mb-2 italic tracking-tighter uppercase flex items-center gap-4">
                            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">MY</span> 
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-white">ARCHIVE</span>
                        </h2>
                        <p className="text-[10px] text-white/40 uppercase tracking-[0.6em] font-black italic">Encrypted Documentation // Ver 2.0.26</p>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">

                    {/* --- 🟢 Left Column: PDF Preview (Focus Mode & แก้ปัญหาขอบบัง) --- */}
                    <div className="lg:col-span-6 flex justify-center">
                        <FadeIn direction="right">
                            {/* p-[4px] ช่วยสร้างระยะห่างระหว่างไฟวิ่งกับตัว PDF ไม่ให้ทับเนื้อหา */}
                            <div className="relative group p-[4px] bg-[#1a1a1a] rounded-[2.2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full max-w-[500px]">
                                
                                {/* แสงวิ่งรอบกรอบ (Spinning Border) */}
                                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_150deg,#f97316_180deg,transparent_210deg,transparent_360deg)] animate-[spin_4s_linear_infinite]" />

                                {/* ตัว Content PDF */}
                                <div className="relative z-10 bg-white rounded-[2rem] overflow-hidden flex flex-col aspect-[1/1.41]">
                                    
                                    {/* แถบบนสไตล์หน้าต่างโปรแกรม */}
                                    <div className="bg-[#f5f5f5] px-5 py-3 flex justify-between items-center border-b border-black/5">
                                        <div className="flex gap-2">
                                            <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                                            <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                                        </div>
                                        <span className="text-[9px] font-mono font-black text-black/40 uppercase tracking-widest italic">Signal_Archive_v.2.exe</span>
                                    </div>

                                    <div className="relative flex-1 bg-white overflow-hidden">
                                        <iframe
                                            src={`${PERSONAL_INFO.resume}#view=FitH`} 
                                            title="Resume Preview"
                                            className="w-full h-full border-none"
                                            style={{ 
                                                pointerEvents: 'auto', // ให้เลื่อนดูรายละเอียดภายในได้
                                                transform: 'scale(1.01)', // ลบเส้นขอบเทาจางๆ ของ iframe
                                                filter: 'contrast(1.05)'
                                            }}
                                        ></iframe>
                                    </div>

                                    {/* แถบล่าง (Footer) แบบ Industrial */}
                                    <div className="bg-white text-black p-5 flex items-center justify-between border-t border-black/5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 bg-black animate-pulse" />
                                            <span className="text-[11px] font-black uppercase tracking-[0.2em] italic">USER_DATA_LOAD.EXE</span>
                                        </div>
                                        <FileText className="w-5 h-5 opacity-40" />
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* --- 🟢 Right Column: Info & Action --- */}
                    <div className="lg:col-span-6 space-y-8 lg:pl-6">
                        <FadeIn delay={200} direction="left">
                            <div className="p-[1px] w-full bg-gradient-to-br from-white/20 via-transparent to-primary/20 rounded-[3rem]">
                                <div className="p-10 md:p-14 bg-[#0c0c0c]/90 backdrop-blur-3xl rounded-[2.9rem] relative overflow-hidden group border border-white/5">
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.03] -rotate-12 translate-x-12 -translate-y-12" />
                                    
                                    <div className="flex items-center gap-4 mb-10">
                                        <Sparkles className="text-primary w-8 h-8 animate-pulse" />
                                        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                                    </div>

                                    <h3 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase italic tracking-tighter leading-none">
                                        Download <br /> <span className="text-primary underline decoration-white/10 underline-offset-8">Protocol</span>
                                    </h3>
                                    
                                    <p className="text-white/50 text-base leading-relaxed mb-12 font-medium">
                                        Accessing the personal data core. Complete records of <span className="text-white italic">Technical Capabilities</span> and <span className="text-white italic">Mission History</span> are ready for synchronization.
                                    </p>

                                    <div className="relative group/btn">
                                        <button
                                            onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
                                            className="w-full relative z-10 flex items-center justify-center gap-4 bg-white text-black px-10 py-6 rounded-2xl font-black text-xl transition-all duration-500 hover:bg-primary active:scale-95 group shadow-2xl"
                                        >
                                            <Download className="w-7 h-7 group-hover:translate-y-1 transition-transform" />
                                            <span className="uppercase tracking-[0.2em] italic">Get Data Core</span>
                                        </button>
                                        <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-white/10 rounded-2xl -z-0 group-hover/btn:border-primary/50 transition-all" />
                                    </div>

                                    <div className="flex justify-between items-center mt-12 border-t border-white/5 pt-6">
                                        <div className="text-[10px] text-white/20 font-black uppercase tracking-[0.5em]">Sector: Archive_01</div>
                                        <div className="text-[10px] text-primary font-black uppercase tracking-[0.5em] animate-pulse italic">Encryption: Stable</div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Resume;