import React, { useState, useRef } from 'react'; // 1. เพิ่ม useRef
import emailjs from '@emailjs/browser'; // 2. import library
import { Mail, MapPin, Github, Linkedin, Twitter, Send, MessageSquare, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

const Contact = () => {
    const form = useRef(); // สำหรับอ้างอิงฟอร์ม
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // ตรวจสอบข้อมูลเบื้องต้น
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', message: 'ERROR: INVALID_INPUT_DATA' });
            return;
        }

        setStatus({ type: 'loading', message: 'TRANSMITTING_DATA...' });

        // 3. ส่งข้อมูลเข้า Email จริงๆ
        emailjs.sendForm(
            'service_kank3yi',   // แทนที่ด้วย Service ID ของคุณ
            'template_a98300e',  // แทนที่ด้วย Template ID ของคุณ
            form.current,
            '9_GqOXWB6vlsf3EEK'    // แทนที่ด้วย Public Key ของคุณ
        )
        .then(() => {
            setStatus({ type: 'success', message: 'TRANSMISSION_COMPLETE: MESSAGE_SENT' });
            setFormData({ name: '', email: '', message: '' });
        })
        .catch((error) => {
            console.error('EmailJS Error:', error);
            setStatus({ type: 'error', message: 'CONNECTION_FAILED: RETRY_LATER' });
        })
        .finally(() => {
            setTimeout(() => setStatus({ type: '', message: '' }), 5000);
        });
    };

    return (
        <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5 scroll-mt-20">
            {/* Background เดิมคงไว้ ... */}
            
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section เดิมคงไว้ ... */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <FadeIn delay={100} direction="right">
                        <div className="relative p-[1px] rounded-[2.5rem] overflow-hidden group">
                            <div className="relative bg-[#0A0A0A]/90 backdrop-blur-xl p-8 md:p-10 rounded-[2.4rem] border border-white/10 shadow-2xl">
                                {/* 4. ใส่ ref={form} ที่นี่เพื่อให้ EmailJS อ่านค่าได้ */}
                                <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] text-primary font-black uppercase tracking-widest ml-1">Identifier / Name</label>
                                        <input
                                            type="text"
                                            name="name" // ชื่อต้องตรงกับใน Template ID
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/40 transition-all duration-300"
                                            placeholder="กรุณากรอกชื่อของคุณ"
                                        />
                                    </div>

                                    {/* ส่วนของ Email และ Message คงเดิมเหมือนโค้ดก่อนหน้า แต่ให้เช็คค่า name="..." ให้ดี */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] text-primary font-black uppercase tracking-widest ml-1">E-mail Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/40 transition-all duration-300"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] text-primary font-black uppercase tracking-widest ml-1">Transmission / Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={4}
                                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/40 transition-all duration-300 resize-none"
                                            placeholder="พิมพ์ข้อความที่ต้องการส่ง..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status.type === 'loading'}
                                        className={`w-full group relative flex items-center justify-center gap-4 bg-primary text-black px-8 py-4 rounded-2xl font-black text-md transition-all duration-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] active:scale-95 overflow-hidden ${status.type === 'loading' ? 'opacity-50 cursor-wait' : ''}`}
                                    >
                                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-[-20deg]" />
                                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        <span className="uppercase tracking-[0.1em]">
                                            {status.type === 'loading' ? 'Establishing Connection...' : 'Transmit Message'}
                                        </span>
                                    </button>

                                    {status.message && (
                                        <div className={`p-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-center border ${
                                            status.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 
                                            status.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 
                                            'bg-blue-500/10 border-blue-500/20 text-blue-400 animate-pulse'
                                        }`}>
                                            {status.message}
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Right Side: Contact Info เดิมคงไว้ ... */}
                </div>
            </div>
        </section>
    );
}

export default Contact;