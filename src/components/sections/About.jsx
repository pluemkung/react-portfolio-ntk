import React from 'react';
import { Download, Sparkles, Zap, ShieldCheck, Trophy } from 'lucide-react';
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiMongodb
} from 'react-icons/si';
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

// 1. สร้างพื้นหลังย่อยสำหรับหน้า About (แทนที่การเรียกไฟล์ภายนอก)
const AboutBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#050505]">
        {/* แสงฟุ้งสีส้มจางๆ ฝั่งซ้ายตามดีไซน์เดิม */}
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full opacity-50" />
        
        {/* แสงฟุ้งฝั่งขวาด้านล่างเพื่อให้ดูมีมิติ */}
        <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full opacity-30" />
        
        {/* Overlay บางๆ เพื่อคุมโทนหน้า About ให้สะอาดตา */}
        <div className="absolute inset-0 bg-[#050505]/50" />
    </div>
);

const About = () => {
    const skills = [
        { name: 'React.js', icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' }
    ];

    return (
        <section id="about" className="relative py-24 bg-[#050505] overflow-hidden">
            {/* 🟢 เรียกใช้พื้นหลังที่เรายุบรวมมาไว้ที่นี่ */}
            <AboutBackground />
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-24">
                    
                    {/* Left Column: Text & Experience Stats */}
                    <div className="flex flex-col gap-10">
                        <div className="space-y-6">
                            <FadeIn delay={0}>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-primary/20 bg-primary/5 backdrop-blur-md rounded-full">
                                    <Sparkles className="w-4 h-4 text-primary" />
                                    <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">My Journey</span>
                                </div>
                            </FadeIn>

                            <FadeIn delay={100}>
                                <h2 className="text-4xl lg:text-6xl font-bold text-white leading-[1.1]">
                                    Crafting Digital <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Experiences</span> That Matter
                                </h2>
                            </FadeIn>

                            <FadeIn delay={200}>
                                <div className="space-y-4 max-w-xl">
                                    {PERSONAL_INFO.bio.map((paragraph, index) => (
                                        <p key={index} className="text-lg text-gray-400 leading-relaxed font-light">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </FadeIn>
                        </div>

                        {/* Experience Highlights */}
                        <FadeIn delay={300}>
                            <div className="grid grid-cols-3 gap-6 p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl">
                                {ABOUT_STATS.map((stat, index) => (
                                    <div key={index} className="text-center group">
                                        <div className="text-3xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                                            {stat.value}
                                        </div>
                                        <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        <FadeIn delay={400}>
                            <button
                                onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
                                className="group relative flex items-center gap-3 bg-white hover:bg-primary text-black px-10 py-5 rounded-2xl font-bold transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <Download className="relative z-10 w-5 h-5 group-hover:animate-bounce" />
                                <span className="relative z-10">Download My Resume</span>
                            </button>
                        </FadeIn>
                    </div>

                    {/* Right Column: Interactive Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                        <FeatureCard 
                            icon={Zap} 
                            title="Fast Performance" 
                            desc="Optimizing for maximum speed and efficiency."
                            delay={200}
                        />
                        <FeatureCard 
                            icon={ShieldCheck} 
                            title="Clean Architecture" 
                            desc="Writing maintainable and scalable codebases."
                            delay={300}
                        />
                        <div className="sm:col-span-2">
                            <FadeIn delay={400}>
                                <div className="relative p-8 bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 rounded-[2.5rem] overflow-hidden group">
                                    <Trophy className="absolute -right-4 -bottom-4 w-32 h-32 text-primary/10 group-hover:scale-110 transition-transform duration-500" />
                                    <div className="relative z-10 flex flex-col gap-6">
                                        <h3 className="text-xl font-bold text-white uppercase tracking-tighter">Commitment to Excellence</h3>
                                        <div className="flex justify-between items-end">
                                            <StatItem label="Satisfaction" value="100%" />
                                            <StatItem label="Availability" value="24/7" />
                                            <StatItem label="Response" value="< 2h" />
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </div>

                {/* Tech Stack Area */}
                <FadeIn delay={500}>
                    <div className="space-y-12 text-center">
                        <div className="inline-block px-8 py-px bg-gradient-to-r from-transparent via-white/10 to-transparent w-full h-px mb-8" />
                        <h3 className="text-2xl font-bold text-white uppercase tracking-[0.4em]">Expertise Stack</h3>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                            {skills.map((skill, index) => (
                                <div
                                    key={index}
                                    className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/40 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2"
                                >
                                    <skill.icon 
                                        className="text-4xl mx-auto mb-4 transition-transform duration-500 group-hover:scale-110" 
                                        style={{ color: skill.color }} 
                                    />
                                    <p className="text-sm font-bold text-gray-400 group-hover:text-white uppercase tracking-wider transition-colors">
                                        {skill.name}
                                    </p>
                                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary scale-x-0 group-hover:scale-x-50 transition-transform duration-500 rounded-full mx-auto" />
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

// Helper Components
const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
    <FadeIn delay={delay}>
        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-primary/30 transition-all duration-300 h-full group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                <Icon className="w-6 h-6 text-primary group-hover:text-black transition-colors duration-500" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
        </div>
    </FadeIn>
);

const StatItem = ({ label, value }) => (
    <div>
        <div className="text-2xl font-black text-primary leading-none">{value}</div>
        <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 font-bold">{label}</div>
    </div>
);

export default About;