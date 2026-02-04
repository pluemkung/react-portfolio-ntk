import React, { useState, useRef } from 'react'
import { projects, categories } from '../../data/project';
import { Briefcase, Sparkles, Target, Globe, Palette, Zap, ChevronLeft, ChevronRight, Cpu, LayoutGrid } from 'lucide-react';
import ProjectCard from '../ui/ProjectCard';
import FadeIn from '../animations/FadeIn';

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollContainerRef = useRef(null);

    // เลเยอร์ลายน้ำชื่อเหมือนหน้าอื่นๆ เพื่อความต่อเนื่อง (Signature)
    const textRow = Array(12).fill("Natthakit  ").join("  ");
    const rows = Array(12).fill(0);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(project => project.category === activeCategory);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setCurrentIndex(0);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const scrollToIndex = (index) => {
        setCurrentIndex(index);
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const cardWidth = container.offsetWidth / (window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3);
            container.scrollTo({
                left: cardWidth * index,
                behavior: 'smooth'
            });
        }
    };

    const nextSlide = () => {
        const itemsVisible = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
        const maxIndex = Math.max(0, filteredProjects.length - itemsVisible);
        const newIndex = Math.min(currentIndex + 1, maxIndex);
        scrollToIndex(newIndex);
    };

    const prevSlide = () => {
        const newIndex = Math.max(currentIndex - 1, 0);
        scrollToIndex(newIndex);
    };

    const categoryIcons = {
        'All': LayoutGrid,
        'Web Apps': Globe,
        'UI Components': Palette,
        'Full Stack': Zap
    };

    return (
        <section id="projects" className="relative py-24 bg-[#080808] overflow-hidden border-t border-white/5 scroll-mt-20">
            
            {/* --- 🟢 ZENLESS SIGNATURE BACKGROUND --- */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#080808_100%)] opacity-80" />
                
                {/* ลายน้ำชื่อเอียง 15 องศา (Hero Theme) */}
                <div className="absolute inset-0 flex flex-col justify-center opacity-[0.02] select-none rotate-[-15deg] scale-150">
                    {rows.map((_, i) => (
                        <div key={i} className="text-white text-7xl font-black whitespace-nowrap tracking-tighter uppercase"
                             style={{ transform: `translateX(${i % 2 === 0 ? '-10%' : '5%'})`, lineHeight: '1.2' }}>
                            {textRow}
                        </div>
                    ))}
                </div>

                {/* แสง Glow สีส้มและขาวนวลแจ้มเข้ามา */}
                <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/10 blur-[130px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 left-[-10%] w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section: ดีไซน์แบบระบบวิเคราะห์ข้อมูล */}
                <div className="mb-20">
                    <FadeIn>
                        <div className="flex flex-col items-center">
                            <div className="inline-flex items-center gap-3 px-3 py-1 bg-white text-black font-black text-[10px] uppercase tracking-[0.3em] skew-x-[-15deg] mb-6">
                                <Cpu className="w-3.5 h-3.5" />
                                Deployment_Records.dll
                            </div>
                            <h2 className="text-5xl lg:text-7xl font-black text-white italic tracking-tighter uppercase text-center leading-none">
                                PRO<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-500 to-white">JECTS</span>
                            </h2>
                            <div className="mt-4 flex items-center gap-4">
                                <div className="h-px w-12 bg-primary/50" />
                                <span className="text-[10px] font-mono text-white/30 tracking-[0.5em] uppercase">Archive_Sec_03</span>
                                <div className="h-px w-12 bg-primary/50" />
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* Category Filter: ปรับปุ่มให้ดูเหมือนเมนูเลือกภารกิจ */}
                <FadeIn delay={100}>
                    <div className="flex flex-wrap justify-center gap-6 mb-20">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => handleCategoryChange(category)}
                                className={`group relative px-8 py-3 transition-all duration-300 ${
                                    activeCategory === category ? 'text-black scale-105' : 'text-white/40 hover:text-white'
                                }`}
                            >
                                {/* แถบสีพื้นหลังเฉลียง */}
                                <div className={`absolute inset-0 skew-x-[-20deg] border-2 transition-all duration-500 ${
                                    activeCategory === category 
                                    ? 'bg-white border-white shadow-[8px_8px_0px_rgba(249,115,22,0.4)]' 
                                    : 'bg-transparent border-white/10 group-hover:border-white/30'
                                }`} />
                                
                                <div className="relative flex items-center gap-3 font-black text-[11px] uppercase tracking-widest italic">
                                    {React.createElement(categoryIcons[category] || Target, { 
                                        className: `w-4 h-4 transition-transform duration-300 ${activeCategory === category ? 'rotate-12' : 'group-hover:rotate-12'}` 
                                    })}
                                    <span>{category}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Projects Carousel */}
                <FadeIn delay={200}>
                    <div className="relative group/carousel px-4">
                        <div
                            ref={scrollContainerRef}
                            className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
                        >
                            <div className="flex gap-10 pb-16">
                                {filteredProjects.map((project) => (
                                    <div
                                        key={project.id}
                                        className="w-full md:w-[calc(50%-20px)] lg:w-[calc(33.333%-26px)] shrink-0 snap-center"
                                    >
                                        <ProjectCard project={project} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Arrows: ดีไซน์ใหม่แบบเหลี่ยมขอบตัด */}
                        {filteredProjects.length > 1 && (
                            <>
                                <button
                                    onClick={prevSlide}
                                    disabled={currentIndex === 0}
                                    className="absolute left-[-20px] top-1/2 -translate-y-1/2 w-14 h-14 bg-white text-black skew-x-[-10deg] flex items-center justify-center transition-all hover:bg-primary disabled:opacity-0 z-20 shadow-2xl"
                                >
                                    <ChevronLeft className="w-8 h-8" />
                                </button>

                                <button
                                    onClick={nextSlide}
                                    className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-14 h-14 bg-white text-black skew-x-[-10deg] flex items-center justify-center transition-all hover:bg-primary z-20 shadow-2xl"
                                >
                                    <ChevronRight className="w-8 h-8" />
                                </button>
                            </>
                        )}

                        {/* Pagination Bar: ปรับให้เหมือนแถบโหลดข้อมูล */}
                        <div className="flex items-center justify-center gap-2 mt-8">
                            {Array.from({ length: filteredProjects.length }).map((_, index) => (
                                <div
                                    key={index}
                                    className={`h-1.5 transition-all duration-700 ${
                                        index === currentIndex ? 'bg-primary w-12' : 'bg-white/5 w-4'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
            
            <style jsx>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </section>
    )
}
export default Projects