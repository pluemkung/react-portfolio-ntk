import React from 'react';
import { Download, FileText, GraduationCap, Terminal, Sparkles, Activity } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

const Transcript = () => {
    // 🟢 เลเยอร์ลายน้ำชื่อจากหน้า Hero
    const textRow = Array(12).fill("Transcript  ").join("  ");
    const rows = Array(12).fill(0);

    return (
        <section id="transcript" className="relative py-24 bg-[#080808] overflow-hidden border-t border-white/5">

            {/* --- 🌌 SIGNATURE BACKGROUND --- */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#121212_0%,#080808_100%)]" />
                {/* ลายน้ำชื่อเอียง 15 องศาแบบหน้า Hero */}
                <div className="absolute inset-0 flex flex-col justify-center opacity-[0.02] select-none rotate-[-15deg] scale-150">
                    {rows.map((_, i) => (
                        <div key={i} className="text-white text-7xl font-black whitespace-nowrap tracking-tighter uppercase"
                             style={{ transform: `translateX(${i % 2 === 0 ? '-10%' : '5%'})`, lineHeight: '1.1' }}>
                            {textRow}
                        </div>
                    ))}
                </div>
                {/* แสงส้ม Ambient เฉพาะจุด */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* 1. Header: ปรับให้อยู่กึ่งกลางแบบเรียบหรู */}
                <div className="mb-12 flex flex-col items-center text-center">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-md mb-4">
                            <Activity className="w-3 h-3 text-primary animate-spin" />
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Data Synchronization: Active</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-white mb-4 italic tracking-tighter uppercase leading-none">
                            ACADEMIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">RECORDS</span>
                        </h2>
                        <div className="h-1 w-24 bg-primary rounded-full mb-2" />
                        <p className="text-[10px] text-white/30 uppercase tracking-[0.6em] font-bold italic">Official Transcript // Secure Access</p>
                    </FadeIn>
                </div>

                {/* 2. Main Presentation: PDF ขนาดใหญ่ด้านบน (ไม่ซ้ำหน้า 2) */}
                <div className="max-w-4xl mx-auto mb-10">
                    <FadeIn delay={200}>
                        <div className="relative group p-[2px] bg-white/10 rounded-2xl overflow-hidden border border-white/5 shadow-3xl">
                            {/* Window Header */}
                            <div className="bg-white px-6 py-3 flex justify-between items-center">
                                <div className="flex gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-black/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-black/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-black/20" />
                                </div>
                                <span className="text-[9px] font-black text-black/40 uppercase tracking-widest font-mono">Archive_Stream_v.2.exe</span>
                            </div>

                            <div className="relative bg-white aspect-[16/10] md:aspect-[16/7] overflow-hidden group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.1)] transition-all">
                                <iframe
                                    src={`${PERSONAL_INFO.transcript}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                                    title="Transcript View"
                                    className="w-full h-full border-none"
                                    
                                ></iframe>
                                {/* Scanline Effect */}
                                <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* 3. Action Control Panel: แถบควบคุมด้านล่าง (Industrial Design) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    
                    {/* ข้อมูลสถิติวิชาการ */}
                    <FadeIn delay={300} direction="right">
                        <div className="p-6 bg-[#0c0c0c] border-l-2 border-primary rounded-xl flex flex-col justify-center h-full">
                            <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-2">Performance Index</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-black text-white italic tracking-tighter uppercase">Verified</span>
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            </div>
                        </div>
                    </FadeIn>

                    {/* ปุ่ม Download ดีไซน์ ZZO */}
                    <FadeIn delay={400}>
                        <div className="relative group/btn h-full">
                            <button
                                onClick={() => window.open(PERSONAL_INFO.transcript, '_blank')}
                                className="w-full h-full relative z-10 flex items-center justify-center gap-4 bg-white text-black px-6 py-6 rounded-xl font-black text-xl transition-all duration-300 hover:bg-primary hover:scale-[1.02] active:scale-95 group shadow-2xl uppercase italic"
                            >
                                <Download className="w-6 h-6 group-hover:animate-bounce" />
                                <span>Get Data Core</span>
                            </button>
                            <div className="absolute -bottom-1.5 -right-1.5 w-full h-full border-2 border-white/20 rounded-xl -z-0" />
                        </div>
                    </FadeIn>

                    {/* รายละเอียดไฟล์ */}
                    <FadeIn delay={500} direction="left">
                        <div className="p-6 bg-white/[0.03] border border-white/5 rounded-xl flex flex-col justify-center text-right">
                            <span className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-1">Archive Format</span>
                            <div className="text-sm text-primary font-bold italic tracking-tighter uppercase">Academic_PDF_Protocol</div>
                            <span className="text-[8px] text-white/10 font-mono mt-1 tracking-tighter font-black">STABLE_CONNECTION_09</span>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </section>
    );
};

export default Transcript;