import { motion } from 'motion/react';
import { ArrowRight, Play, Camera, Film, MonitorPlay, MoveUpRight, Quote, Instagram, Twitter, Mail, Linkedin, Figma, Code, Cloud, Github, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { MagicalCursor } from './components/MagicalCursor';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#work' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#services' },
  { name: 'Education', href: '#education' },
];

const CIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2l8.66 5v10l-8.66 5l-8.66-5V7z" />
    <path d="M15 8a5 5 0 1 0 0 8" />
  </svg>
);

const skillsList = [
  { name: 'HTML5', icon: <Code className="w-10 h-10" /> },
  { name: 'CSS', icon: <MonitorPlay className="w-10 h-10" /> },
  { name: 'C', icon: <CIcon className="w-10 h-10" /> },
  { name: 'Figma', icon: <Figma className="w-10 h-10" /> },
  { name: 'Netlify', icon: <Cloud className="w-10 h-10" /> }
];

const FadeIn = ({ children, delay = 0, className, ...props }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 120px roughly matches the scroll distance to the "Aspiring Web Developer" line
      setIsScrolled(window.scrollY > 120);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-black font-sans">
      <MagicalCursor />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 md:px-12 transition-colors duration-300 ${isScrolled ? 'bg-[#0a0a0a]' : 'bg-transparent'}`}>
        <div className="flex items-center gap-8">
          <a href="#" className="font-serif text-2xl font-bold italic tracking-tighter hover:opacity-80 transition-opacity text-[#46dd31]">DB.</a>
          <div className="hidden md:flex items-center gap-6 text-[10px] tracking-[0.2em] uppercase opacity-60 font-semibold">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:opacity-100 transition-opacity duration-300">
                {link.name}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase font-semibold">
          <a 
            href="#contact" 
            className="bg-white text-black px-4 py-2 rounded-full cursor-pointer hover:bg-white/90 transition-transform active:scale-95"
          >
            Get in touch
          </a>
        </div>
      </nav>

      <main className="relative z-0">
        <div 
          className="absolute top-0 left-0 w-full h-[110vh] bg-cover bg-center bg-no-repeat opacity-60 z-[-1] pointer-events-none"
          style={{ backgroundImage: `url('/images/bg2.png')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/10 via-[#0A0A0A]/80 to-[#0A0A0A]"></div>
        </div>

        {/* Hero Section */}
        <section className="pt-48 pb-20 px-6 md:px-12 max-w-5xl mx-auto relative z-10">
          <div className="absolute -right-20 md:-right-40 top-20 text-[120px] md:text-[200px] font-serif font-bold text-outline select-none pointer-events-none opacity-20 leading-none">
          
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={isScrolled ? { opacity: 0, y: 50 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: isScrolled ? 0 : 0.8, ease: "easeOut" }}
            className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right items-center gap-4 text-[9px] tracking-[0.5em] uppercase opacity-20 font-bold"
          >
            <span>Scroll To Explore</span>
            <div className="h-[1px] w-24 bg-white opacity-40"></div>
          </motion.div>

          
          <div className="flex flex-col gap-6 relative z-10 w-full">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={isScrolled ? { opacity: 0, x: -100 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: isScrolled ? 0 : 0.2, ease: "easeOut" }}
              className="text-[11px] tracking-[0.4em] uppercase opacity-40 mb-6 flex items-center gap-4"
            >
              <span className="h-[1px] w-12 bg-white opacity-20"></span>
              Aspiring Web Developer
            </motion.p>
            
            <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-serif leading-[0.9] italic flex flex-col gap-2">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={isScrolled ? { opacity: 0, x: -100 } : { opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                ~Hey <span className="not-italic font-sans font-light opacity-80">there,</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={isScrolled ? { opacity: 0, x: 100 } : { opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 1, delay: isScrolled ? 0 : 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="md:pl-20 block"
              >
                I'm Dipa Barpete.
              </motion.span>
            </h1>
            
            <div className="flex flex-col md:flex-row justify-start items-start mt-12 gap-8">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="flex flex-col gap-3 w-full md:w-48"
              >
                <span className="text-xl font-serif">About Me</span>
                <div className="flex gap-4 opacity-40">
                  <a href="mailto:dipabarpete15@gmail.com" target="_top" className="hover:opacity-100 hover:text-[#00FFFF] active:text-[#00FFFF] transition-all"><Mail className="w-4 h-4" /></a>
                  <a href="https://www.linkedin.com/in/dipa-barpete-1b2232405/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-[#00FFFF] active:text-[#00FFFF] transition-all"><Linkedin className="w-4 h-4" /></a>
                  <a href="https://www.instagram.com/dippaaa.b/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-[#00FFFF] active:text-[#00FFFF] transition-all"><Instagram className="w-4 h-4" /></a>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex-1 border-l border-white/10 pl-6 md:pl-8 max-w-sm"
              >
                <p className="text-sm leading-relaxed opacity-60">
                 I’m a BCA student and aspiring web developer focused on building clean and user-friendly websites. I enjoy learning through projects, improving my problem-solving skills, and exploring how design and development work together to create better user experiences.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Selected Works - Bento Grid */}
        <section id="work" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex flex-col mb-16 gap-6">
              <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight">Skills & <span className="not-italic font-sans font-light opacity-80">Abilities</span></h2>
            </div>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {skillsList.map((skill, index) => (
              <FadeIn key={skill.name} delay={index * 0.1}>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 w-32 h-32 md:w-36 md:h-36 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-white/10 transition-colors duration-500 hover:border-white/20"
                >
                  <motion.div 
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="text-white/40 group-hover:text-white transition-colors duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0)] group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  >
                    {skill.icon}
                  </motion.div>
                  <span className="font-sans font-semibold tracking-wider text-xs md:text-sm opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                    {skill.name}
                  </span>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-t border-white/10">
          <FadeIn>
            <div className="flex flex-col mb-16 gap-6">
              <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight">Projects</h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <motion.div 
              animate={{ 
                boxShadow: ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 15px rgba(255,255,255,0.05)", "0px 0px 0px rgba(255,255,255,0)"]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="w-full flex items-center justify-center py-32 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <motion.span 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="font-serif italic text-2xl md:text-3xl tracking-widest text-[#46dd31]"
              >
                Coming soon...
              </motion.span>
            </motion.div>
          </FadeIn>
        </section>

        {/* Services & Expertise */}
        <section id="services" className="py-32 px-6 md:px-12 relative border-t border-white/10">
          <div className="absolute left-0 top-20 text-[100px] md:text-[200px] font-serif font-bold text-outline select-none pointer-events-none opacity-10 leading-none overflow-hidden h-64 flex items-center">
            EXPERIENCE
          </div>
          <div className="max-w-4xl mx-auto relative z-10">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight mb-20">Experience</h2>
            </FadeIn>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              
              {/* SGSU Hackathon */}
              <FadeIn delay={0.1}>
                <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-white/20 transition-colors duration-500 hover:bg-white/10 h-full flex flex-col mx-auto max-w-[400px] w-full">
                  <div className="p-6 pb-4 block">
                    <h3 className="text-xl md:text-2xl font-serif italic mb-2">SGSU Navonmesh Hackathon</h3>
                    <div className="h-[2px] w-12 bg-[#46dd31] mt-4 opacity-50 group-hover:w-24 group-hover:opacity-100 transition-all duration-500"></div>
                  </div>
                  <div className="px-6 pb-6 flex-grow">
                    <div className="flex flex-col items-center justify-center relative py-4 px-2 h-full">
                      {/* Photo stack container */}
                      <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.03] hover:z-50 active:z-50 z-10 -rotate-6 w-[85%] cursor-pointer group/photo">
                        <img src="/img1.jpeg" alt="SGSU Hackathon 1" className="w-full h-auto grayscale-[50%] group-hover/photo:grayscale-0 transition-all duration-700 pointer-events-none" />
                      </div>
                      <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.03] hover:z-50 active:z-50 z-20 rotate-3 -mt-16 sm:-mt-20 w-[85%] cursor-pointer group/photo">
                        <img src="/img2.jpeg" alt="SGSU Hackathon 2" className="w-full h-auto grayscale-[50%] group-hover/photo:grayscale-0 transition-all duration-700 pointer-events-none" />
                      </div>
                      <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.03] hover:z-50 active:z-50 z-30 -rotate-2 -mt-16 sm:-mt-20 w-[85%] cursor-pointer group/photo">
                        <img src="/img3.jpeg" alt="SGSU Hackathon 3" className="w-full h-auto grayscale-[50%] group-hover/photo:grayscale-0 transition-all duration-700 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* TIT Srijan Hackathon */}
              <FadeIn delay={0.3}>
                <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-white/20 transition-colors duration-500 hover:bg-white/10 h-full flex flex-col mx-auto max-w-[400px] w-full">
                  <div className="p-6 pb-4 block">
                    <h3 className="text-xl md:text-2xl font-serif italic mb-2">TIT Srijan 2026 Hackathon</h3>
                    <div className="h-[2px] w-12 bg-[#46dd31] mt-4 opacity-50 group-hover:w-24 group-hover:opacity-100 transition-all duration-500"></div>
                  </div>
                  <div className="px-6 pb-6 flex-grow">
                    <div className="flex flex-col items-center justify-center relative py-4 px-2 h-full">
                      {/* Photo stack container */}
                      <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.03] hover:z-50 active:z-50 z-10 -rotate-3 w-[85%] cursor-pointer group/photo">
                        <img src="/img4.jpeg" alt="TIT Srijan Hackathon 1" className="w-full h-auto grayscale-[50%] group-hover/photo:grayscale-0 transition-all duration-700 pointer-events-none" />
                      </div>
                      <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.03] hover:z-50 active:z-50 z-20 rotate-3 -mt-16 sm:-mt-20 w-[85%] cursor-pointer group/photo">
                        <img src="/img5.jpeg" alt="TIT Srijan Hackathon 2" className="w-full h-full object-cover grayscale-[50%] group-hover/photo:grayscale-0 transition-all duration-700 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 px-6 md:px-12 max-w-4xl mx-auto border-t border-white/10 relative">
          <div className="relative pl-8 md:pl-12">
            {/* Timeline Line */}
            <motion.div 
              className="absolute left-0 top-[24px] bottom-0 w-[2px] bg-gradient-to-b from-[#4bd435] via-[#4bd435]/50 to-transparent origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            
            {/* Timeline dot for header */}
            <div className="absolute -left-[5px] top-[24px] w-3 h-3 rounded-full bg-[#4bd435] shadow-[0_0_10px_#4bd435]" />

            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight mb-16 text-white ml-2 md:ml-0">Education</h2>
            </FadeIn>
            
            <div className="flex flex-col gap-12 relative">
              <FadeIn delay={0.4} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-[-37px] md:left-[-53px] top-8 w-3 h-3 rounded-full bg-white border border-[#4bd435] shadow-[0_0_10px_rgba(75,212,53,0.5)] z-10" />
                <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-white/20 transition-colors duration-500 hover:bg-white/10 ml-2 md:ml-0">
                  <h3 className="text-2xl font-serif italic mb-2">PM Shri Kendriya Vidyalaya</h3>
                  <p className="text-sm opacity-60 tracking-wider">Schooling</p>
                </div>
              </FadeIn>

              <FadeIn delay={0.8} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-[-37px] md:left-[-53px] top-8 w-3 h-3 rounded-full bg-white border border-[#4bd435] shadow-[0_0_10px_rgba(75,212,53,0.5)] z-10" />
                <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-white/20 transition-colors duration-500 hover:bg-white/10 ml-2 md:ml-0">
                  <h3 className="text-2xl font-serif italic mb-2">Laxmi Narain College of Technology, Bhopal</h3>
                  <p className="text-sm opacity-60 tracking-wider">Bachelor's of Computer Applications • 2025 - 2028</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="pt-32 pb-12 px-6 md:px-12 border-t border-white/10 mt-12 bg-neutral-900/10">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <FadeIn>
            <div className="text-center mb-24 relative">
              <h2 className="text-6xl md:text-[7rem] font-serif italic leading-none mb-12 hover:opacity-80 transition-opacity cursor-pointer">
                Let's <span className="not-italic font-sans font-light opacity-80 text-[#ffffff]">Connect.</span>
              </h2>
              <div className="flex gap-8 justify-center items-center opacity-60">
                <a href="https://www.linkedin.com/in/dipa-barpete-1b2232405/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-[#46dd31] active:text-[#46dd31] transition-all"><Linkedin className="w-8 h-8" /></a>
                <a href="mailto:dipabarpete15@gmail.com" target="_top" className="hover:opacity-100 hover:text-[#46dd31] active:text-[#46dd31] transition-all"><Mail className="w-8 h-8" /></a>
                <a href="https://www.instagram.com/dippaaa.b/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-[#46dd31] active:text-[#46dd31] transition-all"><Instagram className="w-8 h-8" /></a>
                <a href="https://github.com/dipabarpete" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-[#46dd31] active:text-[#46dd31] transition-all"><Github className="w-8 h-8" /></a>
              </div>
            </div>
          </FadeIn>

          <div className="w-full flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8 md:gap-0">
            <div className="text-[10px] tracking-widest uppercase opacity-40">
              designed by dipa barpete :)
            </div>
            <div className="text-center md:text-right">
              <p className="text-[10px] opacity-20 mb-1">ALL RIGHTS RESERVED {new Date().getFullYear()} ©</p>
              <p className="flex items-center justify-center md:justify-end gap-1 text-[10px] opacity-40 font-semibold tracking-tighter">
                <MapPin className="w-3 h-3" /> BHOPAL, MADHYA PRADESH
              </p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
