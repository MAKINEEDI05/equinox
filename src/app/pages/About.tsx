import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  BarChart3, 
  Github, 
  Linkedin, 
  Activity, 
  PieChart, 
  ShieldCheck,
  Triangle,
  ArrowRight
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  },
};

// Continuous background animation
const blobVariants = {
  animate: {
    x: [0, 30, -20, 0],
    y: [0, -40, 20, 0],
    transition: {
      duration: 15,
      repeat: Infinity,
      ease: "linear" as const
    }
  }
};

const blobVariants2 = {
  animate: {
    x: [0, -30, 40, 0],
    y: [0, 50, -30, 0],
    transition: {
      duration: 18,
      repeat: Infinity,
      ease: "linear" as const
    }
  }
};

export function About() {
  return (
    <div className="relative w-full min-h-screen bg-bg-base overflow-hidden selection:bg-indigo-500/30 selection:text-text-primary transition-colors duration-300">
      
      {/* Animated Ambient Background Glows */}
      <motion.div 
        variants={blobVariants}
        animate="animate"
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full mix-blend-normal pointer-events-none opacity-[0.15] blur-[120px]"
        style={{ background: '#6366f1' }}
      />
      <motion.div 
        variants={blobVariants2}
        animate="animate"
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full mix-blend-normal pointer-events-none opacity-[0.15] blur-[140px]"
        style={{ background: '#a855f7' }}
      />
      
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center 0px, var(--accent) 0%, transparent 70%)',
          opacity: 0.15
        }}
      />

      <motion.div 
        className="relative z-10 w-full max-w-[760px] mx-auto px-4 sm:px-8 pt-[80px] pb-[100px] flex flex-col gap-[56px]"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        
        {/* SECTION 1 — HERO / HEADER */}
        <motion.section variants={itemVariants} className="flex flex-col items-center text-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent blur-[100px] pointer-events-none -z-10" />
          
          <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-[32px] shadow-[0_0_20px_rgba(99,102,241,0.15)] backdrop-blur-md">
            <span className="relative flex h-[10px] w-[10px]">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-[10px] w-[10px] bg-indigo-500"></span>
            </span>
            <span className="text-[13px] font-[600] text-accent tracking-[0.05em] uppercase">Equinox v1.0.0</span>
          </div>
          
          <h1 className="text-[44px] sm:text-[56px] font-[800] tracking-[-0.03em] mb-[20px] leading-[1.1] bg-clip-text text-transparent bg-gradient-to-r from-text-primary via-text-primary to-indigo-400 drop-shadow-sm">
            About This Project
          </h1>
          
          <p className="text-[18px] sm:text-[20px] font-[400] text-text-secondary leading-[1.6] max-w-[600px]">
            A modern finance dashboard designed for clarity, built with pristine code, and crafted for a pixel-perfect user experience.
          </p>
          
          <div 
            className="w-[140px] h-[1px] mt-[32px]"
            style={{ background: 'linear-gradient(90deg, transparent 0%, var(--border-color) 50%, transparent 100%)' }}
          />
        </motion.section>

        {/* SECTION 2 — ABOUT THE APP */}
        <motion.section variants={itemVariants}>
          <div className="group relative bg-[var(--bg-glass)] backdrop-blur-[24px] rounded-[24px] p-[40px] border border-border hover:border-indigo-500/30 transition-all duration-500 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(99,102,241,0.1)]">
            {/* Ambient hover glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Accent left border */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-[3px]"
              style={{ background: 'linear-gradient(180deg, #6366f1 0%, #a855f7 100%)' }}
            />
            
            <div className="relative z-10">
              <div className="text-[12px] font-[600] uppercase tracking-[0.1em] text-accent mb-[20px]">
                The Vision
              </div>
              
              <div className="text-[15px] font-[400] text-text-secondary leading-[1.8] space-y-[20px]">
                <p>
                  Equinox was designed to make personal finance feel approachable and empowering. 
                  Instead of overwhelming spreadsheets and dense tables, it presents your data through 
                  beautiful visualizations and intelligent insights — so you spend less time 
                  number-crunching and more time making strategic decisions.
                </p>
                  <p>
                    The focus is on uncompromising simplicity, clarity, and an interface that feels 
                    effortless to navigate. Every chart, card, and interaction was crafted to surface 
                    what matters most at a single glance.
                  </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 3 — CREATOR CARD */}
        <motion.section variants={itemVariants}>
          <div className="group bg-[var(--bg-glass)] backdrop-blur-[20px] rounded-[20px] p-[32px] sm:p-[40px] border border-border hover:border-border-hover transition-all duration-500 shadow-card flex flex-col sm:flex-row items-center sm:items-start gap-[32px]">
            
            {/* Avatar Area */}
            <div className="relative shrink-0">
              <div className="w-[100px] h-[100px] rounded-full p-[3px] bg-gradient-to-br from-[#6366f1] to-[#a855f7] shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                <div className="w-full h-full rounded-full overflow-hidden border-[4px] border-bg-base bg-bg-surface">
                  <ImageWithFallback 
                    src="/profile.jpeg" 
                    alt="Lakshmi Narayana Makineedi"
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                  />
                </div>
              </div>
              {/* Floating decorative elements */}
              <div className="absolute -top-[10px] -right-[10px] bg-bg-surface rounded-full p-[6px] border border-border shadow-card">
                <div className="w-[16px] h-[16px] rounded-full bg-emerald-400 flex items-center justify-center">
                  <div className="w-[8px] h-[8px] rounded-full bg-white animate-pulse" />
                </div>
              </div>
            </div>

            {/* Text Area */}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1">
              <div className="flex flex-col items-center sm:items-start gap-[8px] mb-[12px]">
                <h2 className="text-[24px] font-[600] text-text-primary tracking-tight">Lakshmi Narayana Makineedi</h2>
                <div className="inline-block">
                  <span className="px-[12px] py-[4px] rounded-full text-[12px] font-[600] text-accent bg-indigo-500/10 border border-indigo-500/20">
                    Frontend Developer
                  </span>
                </div>
              </div>
              
              <p className="text-[15px] font-[400] text-text-secondary leading-[1.7] max-w-[480px] mb-[24px]">
                Crafted as a modern frontend showcase, demonstrating my ability to design intuitive 
                interfaces, structure scalable React applications, and deliver smooth, user-centric experiences.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-[12px]">
                <a href="https://github.com/MAKINEEDI05" target="_blank" rel="noreferrer" className="w-[40px] h-[40px] rounded-full bg-bg-surface border border-border flex items-center justify-center text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary hover:border-border-hover hover:-translate-y-[2px] transition-all duration-300 shadow-card">
                  <Github size={18} />
                </a>
                <a href="https://www.linkedin.com/in/lakshmi-narayana-makineedi/" target="_blank" rel="noreferrer" className="w-[40px] h-[40px] rounded-full bg-bg-surface border border-border flex items-center justify-center text-text-secondary hover:bg-[#0a66c2]/10 hover:text-[#0a66c2] hover:border-[#0a66c2]/30 hover:-translate-y-[2px] transition-all duration-300 shadow-card">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 4 — TECH STACK */}
        <motion.section variants={itemVariants} className="flex flex-col items-center">
          <div className="text-[12px] font-[600] uppercase tracking-[0.1em] text-text-muted mb-[32px] flex items-center gap-[16px]">
            <div className="w-[40px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, var(--border-color))' }} />
            POWERED BY
            <div className="w-[40px] h-[1px]" style={{ background: 'linear-gradient(270deg, transparent, var(--border-color))' }} />
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-[16px]">
            {/* React Official Logo */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[22px] h-[22px] group-hover:rotate-180 transition-transform duration-1000 ease-in-out">
                <circle cx="0" cy="0" r="2" fill="#61dafb"></circle>
                <g stroke="#61dafb" strokeWidth="1" fill="none">
                  <ellipse rx="10" ry="4.5"></ellipse>
                  <ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse>
                  <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
                </g>
              </svg>
              <span className="text-[14px] font-[500] text-text-primary">React</span>
            </div>

            {/* Tailwind CSS Official Logo */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <svg viewBox="0 0 54 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300">
                <path fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" fill="#38BDF8"/>
              </svg>
              <span className="text-[14px] font-[500] text-text-primary">Tailwind</span>
            </div>

            {/* Recharts */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <BarChart3 className="w-[20px] h-[20px] text-[#ff6384] group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
              <span className="text-[14px] font-[500] text-text-primary">Recharts</span>
            </div>

            {/* Vite Official Logo */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <svg viewBox="0 0 410 404" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] group-hover:scale-110 transition-transform duration-300">
                <path d="M399.641 43.3323L211.332 396.947C208.307 402.628 199.98 402.502 197.126 396.711L3.9065 5.9221C0.778841 -0.42157 7.02534 -5.58434 13.2982 -1.82193L202.973 111.972C205.86 113.704 209.431 113.628 212.24 111.783L390.81 6.83605C397.027 -0.230784 402.77 43.3323 399.641 43.3323Z" fill="url(#vite-paint0)"/>
                <path d="M298.152 46.5413L208.791 292.179C206.591 298.223 197.809 298.053 195.834 291.89L135.253 102.783C133.561 97.4925 138.805 92.5855 143.916 94.6293L202.43 118.026C205.518 119.261 209.053 119.066 211.954 117.514L288.75 76.4357C293.896 73.6823 299.88 78.5085 298.152 46.5413Z" fill="url(#vite-paint1)"/>
                <defs>
                  <linearGradient id="vite-paint0" x1="5.14088" y1="0.671391" x2="202.046" y2="400.069" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#41D1FF"/>
                    <stop offset="1" stopColor="#BD34FE"/>
                  </linearGradient>
                  <linearGradient id="vite-paint1" x1="135.253" y1="102.783" x2="208.791" y2="292.179" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFEA83"/>
                    <stop offset="0.0833333" stopColor="#FFDD35"/>
                    <stop offset="1" stopColor="#FFA800"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-[14px] font-[500] text-text-primary">Vite</span>
            </div>

            {/* Motion */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] group-hover:scale-110 transition-transform duration-300">
                <path d="M0 0H16V16H0V0Z" fill="url(#framer-gradient)"/>
                <path d="M3.5 12.5L8 8L3.5 3.5V12.5Z" fill="currentColor" className="text-text-primary"/>
                <path d="M12.5 3.5L8 8L12.5 12.5V3.5Z" fill="currentColor" className="text-text-primary"/>
                <defs>
                  <linearGradient id="framer-gradient" x1="0" y1="0" x2="16" y2="16" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF00AA"/>
                    <stop offset="1" stopColor="#00AEEF"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-[14px] font-[500] text-text-primary">Motion</span>
            </div>
            
            {/* Zustand */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <span className="text-[20px] leading-none group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-300">🐻</span>
              <span className="text-[14px] font-[500] text-text-primary">Zustand</span>
            </div>

            {/* Vercel */}
            <div className="group flex items-center gap-[10px] bg-[var(--bg-glass)] backdrop-blur-[12px] border border-border rounded-[12px] px-[24px] py-[12px] hover:bg-bg-surface hover:border-border-hover hover:-translate-y-[4px] shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <Triangle className="w-[18px] h-[18px] fill-current text-text-primary group-hover:scale-110 group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
              <span className="text-[14px] font-[500] text-text-primary">Vercel</span>
            </div>
          </div>
        </motion.section>

        {/* SECTION 5 — KEY FEATURES */}
        <motion.section variants={itemVariants} className="flex flex-col items-center">
          <div className="text-[12px] font-[600] uppercase tracking-[0.1em] text-text-muted mb-[32px] flex items-center gap-[16px]">
            <div className="w-[40px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, var(--border-color))' }} />
            KEY FEATURES
            <div className="w-[40px] h-[1px]" style={{ background: 'linear-gradient(270deg, transparent, var(--border-color))' }} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full">
            
            {/* Feature 1 */}
            <div className="group relative bg-[var(--bg-glass)] backdrop-blur-[16px] rounded-[16px] p-[28px] border border-border hover:border-emerald-500/30 transition-all duration-500 text-center flex flex-col items-center min-h-[220px] overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-emerald-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 w-[48px] h-[48px] rounded-full bg-emerald-500/10 flex items-center justify-center mb-[20px] group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-500">
                <Activity className="text-emerald-500" size={24} />
              </div>
              <h3 className="relative z-10 text-[16px] font-[600] text-text-primary mb-[12px] group-hover:text-emerald-500 transition-colors">Real-Time Tracking</h3>
              <p className="relative z-10 text-[14px] font-[400] text-text-secondary leading-[1.6]">
                Monitor your income and expenses exactly as they happen with robust live updates.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-[var(--bg-glass)] backdrop-blur-[16px] rounded-[16px] p-[28px] border border-border hover:border-indigo-500/30 transition-all duration-500 text-center flex flex-col items-center min-h-[220px] overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-indigo-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 w-[48px] h-[48px] rounded-full bg-indigo-500/10 flex items-center justify-center mb-[20px] group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-500">
                <PieChart className="text-indigo-500" size={24} />
              </div>
              <h3 className="relative z-10 text-[16px] font-[600] text-text-primary mb-[12px] group-hover:text-indigo-500 transition-colors">Visual Insights</h3>
              <p className="relative z-10 text-[14px] font-[400] text-text-secondary leading-[1.6]">
                Interactive and beautifully rendered charts that make dense financial data easy to understand.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-[var(--bg-glass)] backdrop-blur-[16px] rounded-[16px] p-[28px] border border-border hover:border-amber-500/30 transition-all duration-500 text-center flex flex-col items-center min-h-[220px] overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-amber-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 w-[48px] h-[48px] rounded-full bg-amber-500/10 flex items-center justify-center mb-[20px] group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-500">
                <ShieldCheck className="text-amber-500" size={24} />
              </div>
              <h3 className="relative z-10 text-[16px] font-[600] text-text-primary mb-[12px] group-hover:text-amber-500 transition-colors">Role-Based Access</h3>
              <p className="relative z-10 text-[14px] font-[400] text-text-secondary leading-[1.6]">
                Secure administrative and viewer roles with sophisticated permission gating UI.
              </p>
            </div>
            
          </div>
        </motion.section>

        {/* SECTION 6 — CTA / DASHBOARD LINK */}
        <motion.section variants={itemVariants} className="flex flex-col items-center mt-[24px]">
          <Link 
            to="/" 
            className="group relative flex items-center justify-center gap-[12px] px-[32px] py-[16px] rounded-full bg-text-primary text-bg-base font-[600] text-[15px] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-bg-base" />
            <span className="relative z-10">Return to Dashboard</span>
            <ArrowRight className="relative z-10 w-[18px] h-[18px] group-hover:translate-x-[4px] transition-transform duration-300" />
          </Link>
        </motion.section>

        {/* SECTION 7 — FOOTER NOTE */}
        <motion.section variants={itemVariants} className="flex flex-col items-center text-center mt-[12px]">
          <div 
            className="w-[120px] h-[1px] mb-[32px]"
            style={{ background: 'linear-gradient(90deg, transparent 0%, var(--border-color) 50%, transparent 100%)' }}
          />
          <p className="text-[14px] font-[400] text-text-secondary mb-[8px]">
            Designed & developed with ❤️ by Lakshmi Narayana Makineedi
          </p>
          <p className="text-[13px] font-[400] text-text-muted">
            © 2026 Equinox
          </p>
        </motion.section>
        
      </motion.div>
    </div>
  );
}
